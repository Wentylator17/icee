const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('api', {
  hotkey: k => ipcRenderer.invoke('hotkey', k),
  keys: o => ipcRenderer.invoke('keys', o),
  hookOk: () => ipcRenderer.invoke('hook-ok'),
  openLink: u => ipcRenderer.send('open-link', u),
  typing: v => ipcRenderer.send('typing', !!v),
  bindTest: k => ipcRenderer.send('bind-test', k),
  bgGet: () => ipcRenderer.invoke('bg-get'),
  bgSet: o => ipcRenderer.invoke('bg-set', o),
  onBg: cb => ipcRenderer.on('bg', (_, v) => cb(v)),
  trayLabels: o => ipcRenderer.send('tray-labels', o),
  win: a => ipcRenderer.send('win', a),
  cx: c => ipcRenderer.send('cx', c),
  overlay: on => ipcRenderer.send('overlay', on),
  onCx: cb => ipcRenderer.on('cx', (_, c, o) => cb(c, o)),
  onAim: cb => ipcRenderer.on('aim', (_, v) => cb(!!v)),
  appInfo: () => ipcRenderer.invoke('app-info'),
  updCheck: () => ipcRenderer.send('upd-check'),
  updInstall: () => ipcRenderer.send('upd-install'),
  onUpd: cb => ipcRenderer.on('upd', (_, o) => cb(o)),
  onOverlayState: cb => ipcRenderer.on('overlay-state', (_, v) => cb(v))
});
