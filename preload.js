const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('bvElectron', {
  isElectron: true,
  ytBase: ipcRenderer.sendSync('yt-base'),
  checkUpdate() { return ipcRenderer.invoke('check-update'); },
  onOpenFiles(cb) {
    ipcRenderer.on('open-files', (_e, list) => cb(list));
    ipcRenderer.send('renderer-ready');
  }
});
