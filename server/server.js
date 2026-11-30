const http = require('http'), fs = require('fs'), path = require('path');
const PORT = process.env.PORT || 3000;
const PASS = process.env.ADMIN_PASS || 'icee123'; // ustaw własne hasło w zmiennej ADMIN_PASS
const DB = path.join(process.env.DATA_DIR || __dirname, 'news.json');
const gr = ['linear-gradient(135deg,#0b2540,#9ad8ff)', 'linear-gradient(135deg,#2a1647,#c4a6ff)'];
let news = [];
try { news = JSON.parse(fs.readFileSync(DB, 'utf8')); } catch (e) {
  news = [{ id: 1, t: 'Witaj w ICEE', d: 'Pierwsza nowość.', i: gr[0] }];
}
const save = () => { try { fs.writeFileSync(DB, JSON.stringify(news)); } catch (e) {} };
const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type, x-admin', 'Access-Control-Allow-Methods': 'GET,POST,DELETE,OPTIONS' };
const send = (res, code, body) => { res.writeHead(code, { 'Content-Type': 'application/json', ...cors }); res.end(JSON.stringify(body)); };

http.createServer((req, res) => {
  if (req.method === 'OPTIONS') { res.writeHead(204, cors); return res.end(); }
  const url = req.url.split('?')[0];
  if (req.method === 'GET' && url === '/api/news') return send(res, 200, news);
  const admin = req.headers['x-admin'] === PASS;
  if (url === '/api/login' && req.method === 'POST') return send(res, admin ? 200 : 401, { ok: admin });
  if (!admin) return send(res, 401, { error: 'unauthorized' });
  if (req.method === 'POST' && url === '/api/news') {
    let b = ''; req.on('data', c => { b += c; if (b.length > 8e6) req.destroy(); });
    req.on('end', () => { try { const n = JSON.parse(b); news.unshift({ id: Date.now(), t: String(n.t || ''), d: String(n.d || ''), i: String(n.i || gr[0]) }); save(); send(res, 200, news); } catch (e) { send(res, 400, { error: 'bad' }); } });
    return;
  }
  if (req.method === 'DELETE' && url.startsWith('/api/news/')) { const id = +url.split('/').pop(); news = news.filter(n => n.id !== id); save(); return send(res, 200, news); }
  send(res, 404, { error: 'not found' });
}).listen(PORT, () => console.log('ICEE serwer nowości działa na porcie ' + PORT));
