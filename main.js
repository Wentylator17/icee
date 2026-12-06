const { app, BrowserWindow, ipcMain, screen, globalShortcut, shell, Tray, Menu } = require('electron');
const path = require('path');
let win, ov, cfg = null, tray = null, quitting = false;   // quitting: true dopiero przy prawdziwym zamykaniu (menu w zasobniku)

/* Automatyczne aktualizacje (electron-updater + GitHub Releases) */
let autoUpdater = null;
try { autoUpdater = require('electron-updater').autoUpdater; } catch (e) { autoUpdater = null; }
let upd = { s: 'idle' };
const preload = path.join(__dirname, 'preload.js');
const icon = path.join(__dirname, process.platform === 'win32' ? 'icon.ico' : 'icon.png');
app.setAppUserModelId('pl.icee.app');   // spójna ikona i grupowanie na pasku zadań Windows
/* tylko jedna kopia aplikacji: ponowne uruchomienie pokazuje okno z zasobnika */
if (!app.requestSingleInstanceLock()) { app.quit(); }
app.on('second-instance', () => showWin());

/* ===== Chowanie do zasobnika z animacją, powiadomienie i własne menu ikony ===== */
let notif = null, menuW = null, hiding = false, anim = null, base = null;
const FX_DY = 26;   // o ile px okno "zjeżdża" podczas znikania

function animWin(show, done) {
  if (!win || win.isDestroyed()) return;
  clearInterval(anim);
  const b = base || win.getBounds(); base = b;
  const mv = !win.isMaximized() && !win.isFullScreen();
  const D = show ? 280 : 210, t0 = Date.now();
  if (show) { win.setOpacity(0); if (mv) win.setPosition(b.x, b.y + FX_DY); win.show(); win.focus(); }
  anim = setInterval(() => {
    if (!win || win.isDestroyed()) { clearInterval(anim); return; }
    const t = Math.min(1, (Date.now() - t0) / D);
    const v = show ? 1 - Math.pow(1 - t, 3) : 1 - t * t;       // 0..1 widoczność
    win.setOpacity(v);
    if (mv) win.setPosition(b.x, Math.round(b.y + FX_DY * (1 - v)));
    if (t >= 1) {
      clearInterval(anim); anim = null;
      if (!show) win.hide();
      win.setOpacity(1); if (mv) win.setPosition(b.x, b.y);
      base = null; done && done();
    }
  }, 16);
}
function showWin() {
  if (!win || win.isDestroyed()) return;
  closeMenu(); closeNotif();
  if (win.isVisible() && !win.isMinimized() && !hiding) { win.focus(); return; }
  hiding = false;
  if (win.isMinimized()) { win.setOpacity(0); win.restore(); }
  animWin(true);
}
function hideToTray() {
  if (!win || win.isDestroyed() || hiding) return;
  if (!win.isVisible() || win.isMinimized()) { win.hide(); showNotif(); return; }
  hiding = true;
  animWin(false, () => { hiding = false; showNotif(); });
}
function quitApp() { quitting = true; app.quit(); }

function closeNotif() { if (notif && !notif.isDestroyed()) notif.destroy(); notif = null; }
function showNotif() {
  closeNotif();
  const wa = screen.getPrimaryDisplay().workArea, w = 360, h = 116;
  const n = notif = new BrowserWindow({ width: w, height: h, x: wa.x + wa.width - w - 4, y: wa.y + wa.height - h - 4,
    transparent: true, frame: false, alwaysOnTop: true, skipTaskbar: true, focusable: false, resizable: false,
    hasShadow: false, show: false, webPreferences: { preload } });
  n.setAlwaysOnTop(true, 'screen-saver');
  n.loadFile('notif.html');
  n.once('ready-to-show', () => { if (!n.isDestroyed()) n.showInactive(); });
  n.on('closed', () => { if (notif === n) notif = null; });
  setTimeout(() => { if (notif === n) closeNotif(); }, 8000);   // zabezpieczenie
}

function makeMenu() {
  menuW = new BrowserWindow({ width: 240, height: 176, transparent: true, frame: false, alwaysOnTop: true,
    skipTaskbar: true, resizable: false, hasShadow: false, show: false, webPreferences: { preload } });
  menuW.setAlwaysOnTop(true, 'screen-saver');
  menuW.loadFile('menu.html');
  menuW.on('blur', () => closeMenu());
}
function closeMenu() { if (menuW && !menuW.isDestroyed() && menuW.isVisible()) menuW.hide(); }
function popMenu() {
  if (!menuW || menuW.isDestroyed()) makeMenu();
  const p = screen.getCursorScreenPoint(), wa = screen.getDisplayNearestPoint(p).workArea, [w, h] = menuW.getSize();
  const x = Math.max(wa.x, Math.min(p.x - Math.round(w / 2), wa.x + wa.width - w));
  const y = p.y > wa.y + wa.height / 2 ? wa.y + wa.height - h + 6 : wa.y - 6;
  menuW.setPosition(x, y);
  const go = () => { if (menuW.isDestroyed()) return; menuW.webContents.send('menu-show'); menuW.show(); menuW.focus(); };
  if (menuW.webContents.isLoading()) menuW.webContents.once('did-finish-load', go); else go();
}
function makeTray() {
  tray = new Tray(icon);
  tray.setToolTip('ICEE');
  tray.on('click', showWin);
  tray.on('double-click', showWin);
  tray.on('right-click', popMenu);   // własne, animowane menu zamiast systemowego
}

/* Skróty profili (Keybinds): wciśnięcie klawisza podmienia celownik */
let toggleKey = 'F8', binds = [], curBind = null;
let typing = false, winFocused = true;   // gdy okno ICEE jest aktywne i trwa pisanie / ustawianie klawisza, skróty profili są wyłączone

/* Animacja celowania (ADS) z edytora: przytrzymanie przycisku myszy zmienia wygląd celownika */
let aiming = false, aimBtn = 0, hookOn = false, hook = null, hookFail = false, hookKeys = null;
try { const m = require('uiohook-napi'); hook = m.uIOhook; hookKeys = m.UiohookKey || null; } catch (e) { hook = null; }   // opcjonalny moduł: npm install

/* Skróty profili przez nasłuch klawiatury (uiohook): NIE blokują klawisza w innych programach,
   więc "1" dalej wybiera broń w grze i da się normalnie pisać. Zapasowo: globalShortcut. */
const NAMES = { Up: ['ArrowUp', 0xE048], Down: ['ArrowDown', 0xE050], Left: ['ArrowLeft', 0xE04B], Right: ['ArrowRight', 0xE04D],
  Space: ['Space', 0x39], Insert: ['Insert', 0x0E52], Delete: ['Delete', 0x0E53], Home: ['Home', 0x0E47], End: ['End', 0x0E4F],
  PageUp: ['PageUp', 0x0E49], PageDown: ['PageDown', 0x0E51], '`': ['Backquote', 0x29], '-': ['Minus', 0x0C], '=': ['Equal', 0x0D],
  '[': ['BracketLeft', 0x1A], ']': ['BracketRight', 0x1B], ';': ['Semicolon', 0x27], "'": ['Quote', 0x28], ',': ['Comma', 0x33],
  '.': ['Period', 0x34], '/': ['Slash', 0x35], '\\': ['Backslash', 0x2B] };
const LET = { Q: 0x10, W: 0x11, E: 0x12, R: 0x13, T: 0x14, Y: 0x15, U: 0x16, I: 0x17, O: 0x18, P: 0x19, A: 0x1E, S: 0x1F, D: 0x20, F: 0x21,
  G: 0x22, H: 0x23, J: 0x24, K: 0x25, L: 0x26, Z: 0x2C, X: 0x2D, C: 0x2E, V: 0x2F, B: 0x30, N: 0x31, M: 0x32 };
const NUMPAD = { 0: 0x52, 1: 0x4F, 2: 0x50, 3: 0x51, 4: 0x4B, 5: 0x4C, 6: 0x4D, 7: 0x47, 8: 0x48, 9: 0x49 };
const FN = { 11: 0x57, 12: 0x58, 13: 0x5B, 14: 0x5C, 15: 0x5D, 16: 0x63, 17: 0x64, 18: 0x65, 19: 0x66, 20: 0x67, 21: 0x68, 22: 0x69, 23: 0x6A, 24: 0x76 };
function scOf(k) {
  const K = hookKeys || {};
  if (NAMES[k]) return K[NAMES[k][0]] ?? NAMES[k][1];
  if (/^[A-Z]$/.test(k)) return K[k] ?? LET[k];
  if (/^\d$/.test(k)) return K[k] ?? (k === '0' ? 0x0B : 0x01 + +k);
  let m = /^F(\d+)$/.exec(k); if (m) { const n = +m[1]; return K[k] ?? (n <= 10 ? 0x3A + n : FN[n]); }
  m = /^num(\d)$/.exec(k); if (m) return K['Numpad' + m[1]] ?? NUMPAD[m[1]];
  return undefined;
}
function parseBind(b) {
  const p = b.key.split('+'), k = p.pop();
  return { ...b, sc: scOf(k), m: { ctrl: p.includes('Ctrl'), alt: p.includes('Alt'), shift: p.includes('Shift'), meta: p.includes('Super') } };
}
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
  const aimWant = !!ov && !!ads();
  const want = (!hookFail && binds.length > 0) || aimWant;
  if (want && !hookOn) { try { hook.start(); hookOn = true; } catch (e) { hookFail = true; bindKey(toggleKey); } }
  else if (!want && hookOn) { try { hook.stop(); } catch (e) {} hookOn = false; }
  if (aiming && !aimWant) { aiming = false; sendAim(); }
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
  if (hook && !hookFail) return;   // skróty obsługuje nasłuch klawiatury (hook), nie globalShortcut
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
  win.on('close', e => { if (!quitting) { e.preventDefault(); hideToTray(); } });
  win.on('minimize', () => { if (!quitting && !hiding) { win.hide(); showNotif(); } });
  makeTray(); makeMenu();
  win.on('focus', () => { winFocused = true; bindKey(toggleKey); });
  win.on('blur', () => { winFocused = false; bindKey(toggleKey); });

  if (hook) {
    hook.on('keydown', e => {
      if (!binds.length || hookFail || (typing && winFocused)) return;
      /* wymagane modyfikatory muszą być wciśnięte, ale dodatkowo trzymane Shift/Ctrl/Alt nie przeszkadzają;
         przy kilku pasujących wygrywa najbardziej szczegółowy (np. Shift+1 przed samym 1) */
      const n = m => (m.ctrl ? 1 : 0) + (m.alt ? 1 : 0) + (m.shift ? 1 : 0) + (m.meta ? 1 : 0);
      let b = null;
      for (const x of binds) {
        if (x.sc !== e.keycode || x.key === toggleKey) continue;
        if ((x.m.ctrl && !e.ctrlKey) || (x.m.alt && !e.altKey) || (x.m.shift && !e.shiftKey) || (x.m.meta && !e.metaKey)) continue;
        if (!b || n(x.m) > n(b.m)) b = x;
      }
      if (b) fireBind(b);
    });
    hook.on('mousedown', e => { const a = ads(); if (ov && a && !aiming && e.button === (a.btn || 2)) { aiming = true; aimBtn = e.button; sendAim(); } });
    hook.on('mouseup', e => { if (aiming && e.button === aimBtn) { aiming = false; sendAim(); } });
  }

  ipcMain.on('cx', (_, c) => { cfg = c; curBind = null; aiming = false; push(false); });
  ipcMain.on('win', (_, a) => { if (a === 'min') hideToTray(); else if (a === 'max') win.isMaximized() ? win.unmaximize() : win.maximize(); else if (a === 'close') win.close(); });
  ipcMain.on('overlay', (_, on) => setOverlay(on));
  ipcMain.on('notif-click', () => { closeNotif(); showWin(); });
  ipcMain.on('notif-done', () => closeNotif());
  ipcMain.on('menu-act', (_, a) => { closeMenu(); if (a === 'open') showWin(); else if (a === 'quit') quitApp(); });
  ipcMain.on('bind-test', (_, k) => { const b = binds.find(x => x.key === k); if (b) fireBind(b); });
  ipcMain.on('open-link', (_, u) => { if (typeof u === 'string' && /^https:\/\/discord\.gg\//.test(u)) shell.openExternal(u); });   // tylko link Discorda
  ipcMain.on('typing', (_, v) => { typing = !!v; bindKey(toggleKey); });
  ipcMain.handle('hook-ok', () => !!hook);
  ipcMain.handle('app-info', () => ({ ver: app.getVersion(), packaged: app.isPackaged, upd }));
  ipcMain.on('upd-check', () => { if (upd.s !== 'checking' && upd.s !== 'downloading') checkUpd(); });
  ipcMain.on('upd-install', () => { if (autoUpdater && upd.s === 'ready') { quitting = true; globalShortcut.unregisterAll(); autoUpdater.quitAndInstall(true, true); } });
  ipcMain.handle('hotkey', (_, k) => bindKey(k));
  ipcMain.handle('keys', (_, o) => {
    binds = ((o && o.binds) || []).filter(b => b && b.key && b.cfg).map(parseBind);
    syncAim();
    if (hook && !hookFail) { bindKey(toggleKey); return { free: binds.map(() => true) }; }   // hook nie zajmuje klawiszy
    // zapasowo (bez hooka): sprawdź, które klawisze są wolne (nie zajęte przez inny program)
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
