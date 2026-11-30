const { app, BrowserWindow, ipcMain, screen, globalShortcut, shell, Tray, Menu, nativeImage } = require('electron');
const path = require('path');
const fs = require('fs');
let win, ov, cfg = null;

/* Automatyczne aktualizacje (electron-updater + GitHub Releases) */
let autoUpdater = null;
try { autoUpdater = require('electron-updater').autoUpdater; } catch (e) { autoUpdater = null; }
let upd = { s: 'idle' };
const preload = path.join(__dirname, 'preload.js');
const icon = path.join(__dirname, process.platform === 'win32' ? 'icon.ico' : 'icon.png');
app.setAppUserModelId('pl.icee.app');   // spójna ikona i grupowanie na pasku zadań Windows

/* Praca w tle: ikona w zasobniku, zamknięcie okna tylko je chowa, opcjonalny start z Windows */
const gotLock = app.requestSingleInstanceLock();   // tylko jedna kopia ICEE naraz
if (!gotLock) app.quit();
else app.on('second-instance', () => showWin());
let tray = null, quitting = false, bgOn = true, hinted = false, labels = {};
const AUTO_ARGS = ['--hidden'];
const startHidden = process.argv.includes('--hidden');
const DEFL = { open: 'Otwórz ICEE', ov: 'Celownik na ekranie', auto: 'Uruchamiaj z Windows', bg: 'Działaj w tle po zamknięciu okna',
  quit: 'Zamknij ICEE', hint: 'ICEE działa w tle. Kliknij ikonę w zasobniku, aby otworzyć okno.' };
const L = k => labels[k] || DEFL[k];
const bgFile = () => path.join(app.getPath('userData'), 'bg.json');
function loadBg() { try { bgOn = JSON.parse(fs.readFileSync(bgFile(), 'utf8')).bg !== false; } catch (e) {} }
function saveBg() { try { fs.writeFileSync(bgFile(), JSON.stringify({ bg: bgOn })); } catch (e) {} }
const autoOn = () => { try { return app.getLoginItemSettings({ args: AUTO_ARGS }).openAtLogin; } catch (e) { return false; } };
function bgState() { return { bg: bgOn, auto: autoOn(), packaged: app.isPackaged }; }
function pushBg() { win && !win.isDestroyed() && win.webContents.send('bg', bgState()); }
function setBg(v) { bgOn = !!v; saveBg(); pushBg(); }
function setAuto(v) { if (!app.isPackaged) return; try { app.setLoginItemSettings({ openAtLogin: !!v, args: AUTO_ARGS }); } catch (e) {} pushBg(); }
function showWin() { if (!win || win.isDestroyed()) return; if (win.isMinimized()) win.restore(); win.show(); win.focus(); }
function trayMenu() {
  return Menu.buildFromTemplate([
    { label: L('open'), click: showWin },
    { label: L('ov'), type: 'checkbox', checked: !!ov, click: () => setOverlay(!ov) },
    { type: 'separator' },
    { label: L('auto'), type: 'checkbox', checked: autoOn(), enabled: app.isPackaged, click: m => setAuto(m.checked) },
    { label: L('bg'), type: 'checkbox', checked: bgOn, click: m => setBg(m.checked) },
    { type: 'separator' },
    { label: L('quit'), click: () => { quitting = true; app.quit(); } }
  ]);
}
function makeTray() {
  let img = nativeImage.createFromPath(icon);
  if (process.platform !== 'win32') img = img.resize({ width: 16, height: 16 });
  tray = new Tray(img);
  tray.setToolTip('ICEE');
  tray.on('click', showWin);
  tray.on('right-click', () => tray.popUpContextMenu(trayMenu()));
}

/* Skróty profili (Keybinds): wciśnięcie klawisza podmienia celownik */
let toggleKey = 'F8', binds = [], curBind = null;
let typing = false, winFocused = true;   // gdy okno ICEE jest aktywne i trwa pisanie / ustawianie klawisza, skróty profili są wyłączone

/* Animacja celowania (ADS) z edytora: przytrzymanie przycisku myszy zmienia wygląd celownika */
let aiming = false, aimBtn = 0, hookOn = false, hook = null;
try { hook = require('uiohook-napi').uIOhook; } catch (e) { hook = null; }   // opcjonalny moduł: npm install
const ads = () => { const a = cfg && cfg.adv && cfg.adv.ads; return a && a.on ? a : null; };

function sendUpd(o) { upd = o; win && !win.isDestroyed() && win.webContents.send('upd', o); }
function checkUpd() {
  if (!autoUpdater || !app.isPackaged) { sendUpd({ s: 'dev' }); return; }
  try { autoUpdater.checkForUpdates().catch(() => sendUpd({ s: 'error' })); } catch (e) { sendUpd({ s: 'error' }); }
}
function initUpdater() {
  if (!autoUpdater || !app.isPackaged) return;
  autoUpdater.autoDownload = true;            // pobiera nową wersję w tle
  autoUpdater.autoInstallOnAppQuit = true;    // jeśli nie klikniesz "Zainstaluj", zainstaluje się przy zamknięciu aplikacji
  autoUpdater.on('checking-for-update', () => sendUpd({ s: 'checking' }));
  autoUpdater.on('update-available', i => sendUpd({ s: 'downloading', v: i.version, p: 0 }));
  autoUpdater.on('update-not-available', () => sendUpd({ s: 'none' }));
  autoUpdater.on('download-progress', p => sendUpd({ s: 'downloading', v: upd.v, p: Math.round(p.percent || 0) }));
  autoUpdater.on('update-downloaded', i => sendUpd({ s: 'ready', v: i.version }));
  autoUpdater.on('error', () => sendUpd({ s: 'error' }));
  setTimeout(checkUpd, 4000);
  setInterval(checkUpd, 30 * 60 * 1000);      // co 30 minut
}

function sendAim() { if (ov) ov.webContents.send('aim', aiming); }
function syncAim() {
  if (!hook) return;
  const want = !!ov && !!ads();
  if (want && !hookOn) { try { hook.start(); hookOn = true; } catch (e) {} }
  else if (!want && hookOn) { try { hook.stop(); } catch (e) {} hookOn = false; if (aiming) { aiming = false; sendAim(); } }
}
function push(fade) {
  if (ov && cfg) ov.webContents.send('cx', cfg, { fade: !!fade, ms: 120 });
  syncAim();
}
function openOverlay() {
  if (ov) return;
  const d = screen.getPrimaryDisplay();
  ov = new BrowserWindow({ ...d.bounds, transparent: true, frame: false, alwaysOnTop: true, skipTaskbar: true,
    focusable: false, resizable: false, hasShadow: false, webPreferences: { preload } });
  ov.setAlwaysOnTop(true, 'screen-saver');
  ov.setIgnoreMouseEvents(true);
  ov.loadFile('overlay.html');
  ov.webContents.on('did-finish-load', () => push(false));
  ov.on('closed', () => { ov = null; curBind = null; aiming = false; syncAim(); win && win.webContents.send('overlay-state', false); });
}
function setOverlay(on) {
  if (on) openOverlay(); else if (ov) ov.close();
  win && win.webContents.send('overlay-state', !!on);
}
function fireBind(b) {
  if (ov && curBind === b.key) { setOverlay(false); return; }   // ten sam klawisz ponownie = ukryj
  cfg = b.cfg; curBind = b.key;
  aiming = false;
  if (ov) push(true); else setOverlay(true);
}
function registerBinds() {
  if (typing && winFocused) return;
  binds.forEach(b => { if (b.key === toggleKey) return; try { globalShortcut.register(b.key, () => fireBind(b)); } catch (e) {} });
}
function bindKey(k) {
  toggleKey = k || '';
  globalShortcut.unregisterAll();
  let ok = true;
  if (k) { try { ok = globalShortcut.register(k, () => setOverlay(!ov)); } catch (e) { ok = false; } }
  registerBinds();
  return ok;
}

app.whenReady().then(() => {
  if (!gotLock) return;
  loadBg();
  win = new BrowserWindow({ width: 1000, height: 640, minWidth: 820, minHeight: 540, backgroundColor: '#050506',
    frame: false, icon, show: false,
    webPreferences: { preload } });
  win.setMenuBarVisibility(false);
  win.loadFile('index.html');
  win.once('ready-to-show', () => { if (!startHidden) win.show(); });
  win.on('close', e => {
    if (quitting || !bgOn || !tray) return;      // zamknięcie normalne
    e.preventDefault(); win.hide();               // praca w tle: tylko chowamy okno
    if (!hinted) { hinted = true; try { tray.displayBalloon({ title: 'ICEE', content: L('hint'), iconType: 'info' }); } catch (x) {} }
  });
  win.on('closed', () => app.quit());
  win.on('focus', () => { winFocused = true; bindKey(toggleKey); });
  win.on('blur', () => { winFocused = false; bindKey(toggleKey); });

  if (hook) {
    hook.on('mousedown', e => { const a = ads(); if (a && !aiming && e.button === (a.btn || 2)) { aiming = true; aimBtn = e.button; sendAim(); } });
    hook.on('mouseup', e => { if (aiming && e.button === aimBtn) { aiming = false; sendAim(); } });
  }

  ipcMain.on('cx', (_, c) => { cfg = c; curBind = null; aiming = false; push(false); });
  ipcMain.on('win', (_, a) => { if (a === 'min') win.minimize(); else if (a === 'max') win.isMaximized() ? win.unmaximize() : win.maximize(); else if (a === 'close') win.close(); });
  ipcMain.on('overlay', (_, on) => setOverlay(on));
  ipcMain.on('bind-test', (_, k) => { const b = binds.find(x => x.key === k); if (b) fireBind(b); });
  ipcMain.on('open-link', (_, u) => { if (typeof u === 'string' && /^https:\/\/discord\.gg\//.test(u)) shell.openExternal(u); });   // tylko link Discorda
  ipcMain.on('typing', (_, v) => { typing = !!v; bindKey(toggleKey); });
  ipcMain.handle('hook-ok', () => !!hook);
  ipcMain.handle('app-info', () => ({ ver: app.getVersion(), packaged: app.isPackaged, upd }));
  ipcMain.on('upd-check', () => { if (upd.s !== 'checking' && upd.s !== 'downloading') checkUpd(); });
  ipcMain.on('upd-install', () => { if (autoUpdater && upd.s === 'ready') { quitting = true; globalShortcut.unregisterAll(); autoUpdater.quitAndInstall(true, true); } });
  ipcMain.handle('hotkey', (_, k) => bindKey(k));
  ipcMain.handle('bg-get', () => bgState());
  ipcMain.handle('bg-set', (_, o) => { if (o && 'bg' in o) setBg(o.bg); if (o && 'auto' in o) setAuto(o.auto); return bgState(); });
  ipcMain.on('tray-labels', (_, o) => { const n = {}; for (const k in DEFL) if (o && typeof o[k] === 'string') n[k] = o[k].slice(0, 160); labels = n; });
  ipcMain.handle('keys', (_, o) => {
    binds = ((o && o.binds) || []).filter(b => b && b.key && b.cfg);
    // sprawdź, które klawisze są wolne (nie zajęte przez inny program)
    globalShortcut.unregisterAll();
    const free = binds.map(b => { let ok = false; try { ok = globalShortcut.register(b.key, () => {}); } catch (e) {} return ok; });
    bindKey(toggleKey);
    return { free };
  });
  bindKey('F8');
  makeTray();
  initUpdater();
});
app.on('before-quit', () => { quitting = true; });
app.on('will-quit', () => { globalShortcut.unregisterAll(); try { hook && hookOn && hook.stop(); } catch (e) {} });
