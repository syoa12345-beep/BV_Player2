const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('bvElectron', {
  isElectron: true,
  onOpenFiles(cb) {
    ipcRenderer.on('open-files', (_e, list) => cb(list));
    ipcRenderer.send('renderer-ready');
  }
});
