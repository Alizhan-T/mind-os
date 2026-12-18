// mind-os — Secure Electron preload bridge
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('mindDesktop', {
  isDesktop: true,
  platform: process.platform,
  getVaultInfo: () => ipcRenderer.invoke('vault:info'),
  pickVaultFolder: () => ipcRenderer.invoke('vault:pick'),
  readVault: () => ipcRenderer.invoke('vault:read'),
  closeVault: () => ipcRenderer.invoke('vault:close'),
  writeNote: note => ipcRenderer.invoke('vault:write-note', note),
  writeNoteSync: note => ipcRenderer.sendSync('vault:write-note-sync', note),
  renameNote: payload => ipcRenderer.invoke('vault:rename-note', payload),
  deleteNote: relPath => ipcRenderer.invoke('vault:delete-note', relPath),
  writeInbox: inbox => ipcRenderer.invoke('vault:write-inbox', inbox),
  revealFile: relPath => ipcRenderer.invoke('vault:reveal', relPath),
  setLanguage: lang => ipcRenderer.invoke('app:set-lang', lang),
  onMenuAction: cb => {
    const handler = (_ev, action) => cb(action);
    ipcRenderer.on('menu:action', handler);
    return () => ipcRenderer.removeListener('menu:action', handler);
  }
});
