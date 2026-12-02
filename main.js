const { app, BrowserWindow, protocol, net, ipcMain, Menu, shell } = require('electron');
const http = require('http');
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');
const { setupUpdater } = require('./updater');

protocol.registerSchemesAsPrivileged([
  { scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true, corsEnabled: true } }
]);
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

const AUDIO = /\.(mp3|wav|flac|m4a|aac|ogg|opus|mp4|webm|mov|mkv)$/i;
const MIME = { mp3: 'audio/mpeg', wav: 'audio/wav', flac: 'audio/flac', m4a: 'audio/mp4', aac: 'audio/aac', ogg: 'audio/ogg', opus: 'audio/opus', mp4: 'video/mp4', webm: 'video/webm', mov: 'video/quicktime', mkv: 'video/x-matroska' };
const tokens = new Map();
let tokenSeq = 0;
const APP_DIR = path.join(__dirname, 'app');  // 아이콘 등
const PLAYER_HTML = path.join(__dirname, 'BV_MV_Player.html');  // 플레이어 본체 (기능을 고칠 때 이 파일 하나만 바꿈)

let win = null;
let ytBase = '';  // 유튜브 재생용 작은 페이지 주소 (http://127.0.0.1:포트/) - 유튜브는 app:// 주소에 끼워 넣으면 오류 153 으로 거부하므로 따로 띄움

function startYtServer() {
  return new Promise((resolve) => {
    const srv = http.createServer((req, rs) => {
      if (req.url.split('?')[0] === '/yt.html') {
        rs.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
        fs.createReadStream(path.join(__dirname, 'yt.html')).pipe(rs);
      } else { rs.writeHead(404); rs.end(); }
    });
    srv.on('error', () => resolve());
    srv.listen(0, '127.0.0.1', () => { ytBase = 'http://127.0.0.1:' + srv.address().port + '/'; resolve(); });
  });
}
ipcMain.on('yt-base', (e) => { e.returnValue = ytBase; });
let rendererReady = false;
let pending = [];

function audioArgs(argv) {
  return argv.slice(1).filter(a => a && !a.startsWith('--') && AUDIO.test(a) && fs.existsSync(a));
}

function deliver(paths) {
  if (!paths.length) return;
  if (!win || !rendererReady) { pending.push(...paths); return; }
  const list = [];
  for (const p of paths) {
    try {
      const ext = path.extname(p).slice(1).toLowerCase();
      const token = String(++tokenSeq);
      tokens.set(token, p);
      list.push({ name: path.basename(p), type: MIME[ext] || 'application/octet-stream', url: 'app://bv/__local/' + token });
    } catch (e) { console.error('파일 처리 실패:', p, e); }
  }
  if (list.length) win.webContents.send('open-files', list);
}

function createWindow() {
  win = new BrowserWindow({
    width: 560, height: 920, minWidth: 360, minHeight: 600,
    backgroundColor: '#090b13',
    title: 'BV MV Player',
    icon: path.join(__dirname, 'build', 'icon.png'),
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, backgroundThrottling: false }
  });
  win.setMenuBarVisibility(false);
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/i.test(url)) shell.openExternal(url); return { action: 'deny' }; });  // 링크(유튜브에서 열기 등)는 기본 브라우저로
  win.loadURL('app://bv/index.html');
  win.on('closed', () => { win = null; rendererReady = false; });
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', (_e, argv) => {
    if (win) { if (win.isMinimized()) win.restore(); win.focus(); }
    deliver(audioArgs(argv));
  });

  ipcMain.on('renderer-ready', () => {
    rendererReady = true;
    const p = pending; pending = [];
    deliver(p);
  });

  app.whenReady().then(async () => {
    Menu.setApplicationMenu(null);
    await startYtServer();
    protocol.handle('app', (req) => {
      let p = decodeURIComponent(new URL(req.url).pathname);
      if (p.startsWith('/__local/')) {
        const file = tokens.get(p.slice(9));
        if (!file) return new Response('not found', { status: 404 });
        return net.fetch(pathToFileURL(file).toString(), { headers: req.headers });
      }
      if (p === '/' || p === '' || p === '/index.html') return net.fetch(pathToFileURL(PLAYER_HTML).toString());
      const full = path.normalize(path.join(APP_DIR, p));
      if (!full.startsWith(APP_DIR)) return new Response('forbidden', { status: 403 });
      return net.fetch(pathToFileURL(full).toString());
    });
    pending = audioArgs(process.argv);
    createWindow();
    setupUpdater(() => win);
  });

  app.on('window-all-closed', () => app.quit());
}
