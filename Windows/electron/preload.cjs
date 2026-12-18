const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('tracoOS', {
  getDataFilePath: () => ipcRenderer.invoke('data:get-path'),
  selectDataFile: () => ipcRenderer.invoke('data:select-file'),
  readDataFile: (filePath) => ipcRenderer.invoke('data:read', filePath),
  writeDataFile: (filePath, payload) => ipcRenderer.invoke('data:write', filePath, payload),
});
