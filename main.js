const { app, BrowserWindow, ipcMain, screen, globalShortcut, shell, Tray, Menu } = require('electron');
const path = require('path');
let win, ov, cfg = null, tray = null, quitting = false;   // quitting: true dopiero przy prawdziwym zamykaniu (menu w zasobniku)

/* Automatyczne aktualizacje (electron-updater + GitHub Releases) */
let autoUpdater = null;
try { autoUpdater = require('electron-updater').autoUpdater; } catch (e) { autoUpdater = null; }
let upd = { s: 'idle' };
const preload = path.join(__dirname, 'preload.js');
const icon = path.join(__dirname, process.platform === 'win32' ? 'icon.ico' : 'icon.png');
app.setAppUserModelId('pl.icee.app');
/* tylko jedna kopia aplikacji: ponowne uruchomienie pokazuje okno z zasobnika */
if (!app.requestSingleInstanceLock()) { app.quit(); }
app.on('second-instance', () => showWin());
function showWin() { if (!win || win.isDestroyed()) return; if (win.isMinimized()) win.restore(); win.show(); win.focus(); }
function quitApp() { quitting = true; app.quit(); }
function makeTray() {
  tray = new Tray(icon);
  tray.setToolTip('ICEE');
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: 'Otwórz ICEE', click: showWin },
    { type: 'separator' },
    { label: 'Zamknij', click: quitApp }
  ]));
  tray.on('click', showWin);
  tray.on('double-click', showWin);
}   // spójna ikona i grupowanie na pasku zadań Windows

/* Skróty profili (Keybinds): wciśnięcie klawisza podmienia celownik */
let toggleKey = 'F8', binds = [], curBind = null;
let ofs = { x: 0, y: 0 };                 // globalne przesunięcie celownika względem środka ekranu (px)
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
  if (ov) ov.webContents.send('ofs', ofs);
  if (ov && cfg) ov.webContents.send('cx', cfg, { fade: !!fade, ms: 120 });
  syncAim();
}
function openOverlay() {
  if (ov) return;
  const d = screen.getPrimaryDisplay();
  ov = new BrowserWindow({ ...d.bounds, transparent: true, frame: false, alwaysOnTop: true, skipTaskbar: true,
    focusable: false, resizable: false, hasShadow: false, webPreferences: { preload } });
  ov.setBounds(d.bounds);                  // okno nakładki dokładnie na cały ekran => środek = środek ekranu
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
  // klawisz profilu tylko USTAWIA celownik (nigdy go nie chowa); do ukrywania służy skrót główny (np. F8)
  if (ov && curBind === b.key) return;   // ten profil już jest pokazany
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
  win = new BrowserWindow({ width: 1000, height: 640, minWidth: 820, minHeight: 540, backgroundColor: '#050506',
    frame: false, icon,
    webPreferences: { preload } });
  win.setMenuBarVisibility(false);
  win.loadFile('index.html');
  win.on('closed', () => app.quit());
  /* zamknięcie (X) i minimalizacja chowają okno do zasobnika; celownik dalej działa w tle */
  win.on('close', e => { if (!quitting) { e.preventDefault(); win.hide(); } });
  win.on('minimize', e => { e.preventDefault(); win.hide(); });
  makeTray();
  win.on('focus', () => { winFocused = true; bindKey(toggleKey); });
  win.on('blur', () => { winFocused = false; bindKey(toggleKey); });

  if (hook) {
    hook.on('mousedown', e => { const a = ads(); if (a && !aiming && e.button === (a.btn || 2)) { aiming = true; aimBtn = e.button; sendAim(); } });
    hook.on('mouseup', e => { if (aiming && e.button === aimBtn) { aiming = false; sendAim(); } });
  }

  ipcMain.on('cx', (_, c) => { cfg = c; curBind = null; aiming = false; push(false); });
  ipcMain.on('win', (_, a) => { if (a === 'min') win.hide(); else if (a === 'max') win.isMaximized() ? win.unmaximize() : win.maximize(); else if (a === 'close') win.close(); });
  ipcMain.on('overlay', (_, on) => setOverlay(on));
  ipcMain.on('ofs', (_, x, y) => {
    const n = v => Math.max(-500, Math.min(500, Math.round(+v || 0)));
    ofs = { x: n(x), y: n(y) };
    if (ov) ov.webContents.send('ofs', ofs);
  });
  ipcMain.on('bind-test', (_, k) => { const b = binds.find(x => x.key === k); if (b) fireBind(b); });
  ipcMain.on('open-link', (_, u) => { if (typeof u === 'string' && /^https:\/\/discord\.gg\//.test(u)) shell.openExternal(u); });   // tylko link Discorda
  ipcMain.on('typing', (_, v) => { typing = !!v; bindKey(toggleKey); });
  ipcMain.handle('hook-ok', () => !!hook);
  ipcMain.handle('app-info', () => ({ ver: app.getVersion(), packaged: app.isPackaged, upd }));
  ipcMain.on('upd-check', () => { if (upd.s !== 'checking' && upd.s !== 'downloading') checkUpd(); });
  ipcMain.on('upd-install', () => { if (autoUpdater && upd.s === 'ready') { quitting = true; globalShortcut.unregisterAll(); autoUpdater.quitAndInstall(true, true); } });
  ipcMain.handle('hotkey', (_, k) => bindKey(k));
  ipcMain.handle('keys', (_, o) => {
    binds = ((o && o.binds) || []).filter(b => b && b.key && b.cfg);
    // sprawdź, które klawisze są wolne (nie zajęte przez inny program)
    globalShortcut.unregisterAll();
    const free = binds.map(b => { let ok = false; try { ok = globalShortcut.register(b.key, () => {}); } catch (e) {} return ok; });
    bindKey(toggleKey);
    return { free };
  });
  /* zmiana rozdzielczości (np. gra przełącza ekran na 1440x1080): dopasuj nakładkę do aktualnego ekranu, żeby środek się zgadzał */
  const refit = () => { if (ov) ov.setBounds(screen.getPrimaryDisplay().bounds); };
  screen.on('display-metrics-changed', refit);
  screen.on('display-added', refit);
  screen.on('display-removed', refit);
  bindKey('F8');
  initUpdater();
});
app.on('before-quit', () => { quitting = true; });
app.on('will-quit', () => { globalShortcut.unregisterAll(); try { hook && hookOn && hook.stop(); } catch (e) {} });
