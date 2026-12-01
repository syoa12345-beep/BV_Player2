// BV MV Player 자동 업데이트 (GitHub 릴리스에서 새 버전을 받아 설치)
// 설치된 앱을 켤 때와 4시간마다 확인하고, 받아 두었다가 "지금 업데이트"를 누르거나 앱을 끌 때 설치됩니다.
const { app, dialog, ipcMain } = require('electron');

function setupUpdater(getWindow) {
  // 화면의 'Ver.' 버튼(수동 업데이트 확인)이 부르는 창구
  ipcMain.handle('check-update', async () => {
    if (!app.isPackaged) return { state: 'dev' };
    try {
      const { autoUpdater } = require('electron-updater');
      const r = await autoUpdater.checkForUpdates();
      const v = r && r.updateInfo && r.updateInfo.version;
      if (r && r.downloadPromise) return { state: 'downloading', version: v };
      return { state: 'latest', version: v };
    } catch (e) { return { state: 'error', message: e && e.message }; }
  });
  if (!app.isPackaged) return; // 개발 중(npm start)에는 건너뜀
  let autoUpdater;
  try { ({ autoUpdater } = require('electron-updater')); } catch (e) { console.error('업데이트 모듈 없음', e); return; }
  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = true;
  autoUpdater.on('error', (e) => console.error('업데이트 확인 실패:', e && e.message));
  autoUpdater.on('update-downloaded', async (info) => {
    const win = getWindow();
    const r = await dialog.showMessageBox(win || undefined, {
      type: 'info',
      buttons: ['지금 업데이트', '나중에'],
      defaultId: 0, cancelId: 1,
      title: 'BV MV Player 업데이트',
      message: '새 버전 ' + (info && info.version ? info.version : '') + ' 이(가) 준비되었습니다.',
      detail: '지금 업데이트하면 앱이 잠시 닫혔다가 새 버전으로 다시 열립니다. 나중에를 고르면 앱을 끌 때 자동으로 설치됩니다.'
    });
    if (r.response === 0) autoUpdater.quitAndInstall(false, true);
  });
  const check = () => autoUpdater.checkForUpdates().catch(() => {});
  setTimeout(check, 8000);
  setInterval(check, 4 * 60 * 60 * 1000);
}

module.exports = { setupUpdater };
