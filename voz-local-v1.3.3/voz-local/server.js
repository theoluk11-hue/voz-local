/* Voz Local — server.js
 * Serve os arquivos estáticos e expõe GET /api/preview?url=... que lê os
 * metadados Open Graph da página original (evita o bloqueio de CORS do navegador).
 * Sem dependências: requer apenas Node.js 18+.   Uso: npm start
 */
'use strict';
const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const dns = require('dns');
const net = require('net');
const zlib = require('zlib');
const nodemailer = require('nodemailer');

/* ---------- Carrega .env local (se existir) sem sobrescrever variáveis do sistema ---------- */
(function loadEnv() {
  const envPath = path.join(__dirname, '.env');
  if (!fs.existsSync(envPath)) return;
  for (const rawLine of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq <= 0) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (key && !(key in process.env)) process.env[key] = val;
  }
})();

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const TIMEOUT_MS = 8000;
const MAX_BYTES = 1500000;
const MAX_REDIRECTS = 4;

class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

/* ---------- Proteção contra SSRF (bloqueia endereços internos) ---------- */
function isPrivateIp(ip) {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split('.').map(Number);
    return a === 0 || a === 10 || a === 127 || a >= 224 ||
      (a === 100 && b >= 64 && b <= 127) || (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) ||
      (a === 192 && b === 0);
  }
  const v6 = ip.toLowerCase();
  if (v6 === '::' || v6 === '::1') return true;
  const mapped = v6.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/);
  if (mapped) return isPrivateIp(mapped[1]);
  return /^f[cd]/.test(v6) || /^fe[89ab]/.test(v6);
}
function safeLookup(hostname, options, callback) {
  dns.lookup(hostname, options, (err, address, family) => {
    if (err) return callback(err);
    const list = Array.isArray(address) ? address.map((a) => a.address) : [address];
    if (list.some(isPrivateIp)) return callback(new HttpError(403, 'Endereço não permitido.'));
    callback(null, address, family);
  });
}

/* ---------- Download da página (limite de tempo, tamanho e redirecionamentos) ---------- */
function fetchPage(target, hops = 0) {
  return new Promise((resolve, reject) => {
    let u;
    try { u = new URL(target); } catch (e) { return reject(new HttpError(400, 'URL inválida.')); }
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return reject(new HttpError(400, 'Use um link http:// ou https://.'));
    const bare = u.hostname.replace(/^\[|\]$/g, '');
    if ((net.isIP(bare) && isPrivateIp(bare)) || bare === 'localhost') return reject(new HttpError(403, 'Endereço não permitido.'));

    const lib = u.protocol === 'https:' ? https : http;
    const req = lib.request(u, {
      method: 'GET', lookup: safeLookup, timeout: TIMEOUT_MS,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; VozLocalBot/1.0; leitor de metadados)',
        'Accept': 'text/html,application/xhtml+xml',
        'Accept-Language': 'pt-BR,pt;q=0.9,en;q=0.5',
        'Accept-Encoding': 'gzip, deflate, br'
      }
    }, (res) => {
      const status = res.statusCode || 0;
      if (status >= 300 && status < 400 && res.headers.location) {
        res.resume();
        if (hops >= MAX_REDIRECTS) return reject(new HttpError(422, 'Redirecionamentos demais.'));
        return resolve(fetchPage(new URL(res.headers.location, u).href, hops + 1));
      }
      if (status === 401 || status === 403 || status === 429) { res.resume(); return reject(new HttpError(422, 'O site bloqueou a leitura automática desta página.')); }
      if (status >= 400) { res.resume(); return reject(new HttpError(422, 'O site respondeu com erro ' + status + '.')); }
      const type = String(res.headers['content-type'] || '');
      if (type && !/html|xml/i.test(type)) { res.resume(); return reject(new HttpError(422, 'O link não aponta para uma página HTML.')); }

      let stream = res;
      const enc = String(res.headers['content-encoding'] || '').toLowerCase();
      if (enc === 'gzip') stream = res.pipe(zlib.createGunzip());
      else if (enc === 'br') stream = res.pipe(zlib.createBrotliDecompress());
      else if (enc === 'deflate') stream = res.pipe(zlib.createInflate());

      const chunks = [];
      let total = 0, tail = '', done = false;
      const finish = () => {
        if (done) return;
        done = true;
        res.destroy();
        resolve({ buffer: Buffer.concat(chunks), finalUrl: u.href, contentType: type });
      };
      stream.on('data', (chunk) => {
        if (done) return;
        chunks.push(chunk);
        total += chunk.length;
        const text = tail + chunk.toString('latin1').toLowerCase();
        tail = text.slice(-8);
        if (text.includes('</head') || total > MAX_BYTES) finish();
      });
      stream.on('end', finish);
      stream.on('error', () => { if (!done) { done = true; reject(new HttpError(502, 'Falha ao ler a página.')); } });
    });
    req.on('timeout', () => req.destroy(new HttpError(504, 'O site demorou demais para responder.')));
    req.on('error', (e) => reject(e instanceof HttpError ? e : new HttpError(502, 'Não foi possível acessar o site.')));
    req.end();
  });
}

/* ---------- Extração dos metadados ---------- */
const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', hellip: '…', ndash: '–', mdash: '—', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”' };
function decodeEntities(s) {
  return s.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e) => {
    if (e[0] === '#') {
      const n = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      try { return String.fromCodePoint(n); } catch (err) { return m; }
    }
    const r = NAMED[e.toLowerCase()];
    return r === undefined ? m : r;
  });
}
const clean = (s, max) => {
  const t = decodeEntities(String(s || '')).replace(/\s+/g, ' ').trim();
  return t ? t.slice(0, max) : null;
};
function parseAttrs(tag) {
  const out = {};
  const re = /([^\s"'<>\/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
  let m;
  while ((m = re.exec(tag.slice(5)))) {
    const v = m[2] !== undefined ? m[2] : m[3] !== undefined ? m[3] : m[4];
    out[m[1].toLowerCase()] = v === undefined ? '' : v;
  }
  return out;
}
function decodeBody(buffer, contentType) {
  let charset = (/charset=([^;\s]+)/i.exec(contentType) || [])[1];
  if (!charset) charset = (/<meta[^>]+charset=["']?([\w-]+)/i.exec(buffer.subarray(0, 4096).toString('latin1')) || [])[1];
  try { return new TextDecoder(charset || 'utf-8').decode(buffer); } catch (e) { return buffer.toString('utf8'); }
}
function absoluteHttp(value, base) {
  if (!value) return null;
  try {
    const u = new URL(value, base);
    return u.protocol === 'http:' || u.protocol === 'https:' ? u.href : null;
  } catch (e) { return null; }
}
function extract(html, finalUrl) {
  const head = html.split(/<\/head>/i)[0].slice(0, 500000);
  const meta = {};
  for (const m of head.matchAll(/<meta\b[^>]*>/gi)) {
    const a = parseAttrs(m[0]);
    const key = String(a.property || a.name || '').toLowerCase();
    if (key && a.content !== undefined && !(key in meta)) meta[key] = a.content;
  }
  const titleTag = (/<title[^>]*>([\s\S]*?)<\/title>/i.exec(head) || [])[1];
  const host = new URL(finalUrl).hostname.replace(/^www\./, '');
  return {
    title: clean(meta['og:title'] || meta['twitter:title'] || titleTag, 200),
    description: clean(meta['og:description'] || meta['twitter:description'] || meta.description, 600),
    image: absoluteHttp(meta['og:image:secure_url'] || meta['og:image'] || meta['twitter:image'], finalUrl),
    siteName: clean(meta['og:site_name'] || meta['application-name'], 80) || host,
    url: finalUrl
  };
}

/* ---------- Limite simples de requisições por IP ---------- */
const hits = new Map();
function limited(ip, maxPerMinute = 30) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 60000);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > maxPerMinute;
}

/* ---------- Servidor HTTP ---------- */
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon' };
const PAGES = new Set(['index.html', 'article.html', 'about.html']);

function sendJson(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(body));
}

async function handlePreview(req, res, url) {
  const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
  if (limited(ip)) return sendJson(res, 429, { error: 'Muitas buscas seguidas. Aguarde um minuto.' });
  const target = url.searchParams.get('url');
  if (!target) return sendJson(res, 400, { error: 'Informe o link da notícia.' });
  try {
    const page = await fetchPage(target);
    const data = extract(decodeBody(page.buffer, page.contentType), page.finalUrl);
    if (!data.title && !data.description && !data.image) throw new HttpError(422, 'A página não possui metadados (Open Graph) para importar.');
    sendJson(res, 200, data);
  } catch (e) {
    sendJson(res, e.status || 500, { error: e.status ? e.message : 'Erro ao processar o link.' });
  }
}

const MAX_CONTACT_BYTES = 32768;
const ALLOWED_SUBJECTS = new Set(['Envie sua pauta', 'Contato geral', 'Anunciar no portal']);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    let done = false;
    req.on('data', (chunk) => {
      if (done) return;
      total += chunk.length;
      if (total > MAX_CONTACT_BYTES) {
        done = true;
        req.resume();
        return reject(new HttpError(413, 'Mensagem muito grande.'));
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (done) return;
      done = true;
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch (e) {
        reject(new HttpError(400, 'Corpo da requisição inválido.'));
      }
    });
    req.on('error', () => {
      if (!done) { done = true; reject(new HttpError(400, 'Falha ao ler a requisição.')); }
    });
  });
}

function getMailConfig() {
  const host = String(process.env.MAIL_HOST || '').trim();
  const port = Number.parseInt(process.env.MAIL_PORT || '587', 10);
  const secureRaw = String(process.env.MAIL_SECURE || '').trim().toLowerCase();
  const secure = secureRaw === 'true' || secureRaw === '1' || port === 465;
  const user = String(process.env.MAIL_USER || '').trim();
  const pass = String(process.env.MAIL_PASS || '');
  const to = String(process.env.MAIL_TO || '').trim();
  if (!host || !Number.isFinite(port) || port <= 0 || !user || !pass || !to) return null;
  return { host, port, secure, user, pass, to };
}

async function handleContact(req, res) {
  const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
  if (limited(ip + ':contact', 10)) {
    return sendJson(res, 429, { error: 'Muitas mensagens enviadas em sequência. Aguarde um minuto.' });
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch (e) {
    return sendJson(res, e.status || 400, { error: e.message || 'Dados inválidos.' });
  }

  const name = String(body && body.name || '').replace(/[\r\n]+/g, ' ').trim();
  const email = String(body && body.email || '').trim();
  const subject = String(body && body.subject || '').replace(/[\r\n]+/g, ' ').trim();
  const message = String(body && body.message || '').trim();

  if (name.length < 3 || name.length > 120) {
    return sendJson(res, 400, { error: 'Informe seu nome completo (entre 3 e 120 caracteres).' });
  }
  if (!email || email.length > 160 || /[\r\n]/.test(email) || !EMAIL_RE.test(email)) {
    return sendJson(res, 400, { error: 'Informe um e-mail válido.' });
  }
  if (!ALLOWED_SUBJECTS.has(subject)) {
    return sendJson(res, 400, { error: 'Selecione um assunto válido.' });
  }
  if (message.length < 10 || message.length > 5000) {
    return sendJson(res, 400, { error: 'A mensagem precisa ter entre 10 e 5000 caracteres.' });
  }

  const mail = getMailConfig();
  if (!mail) {
    return sendJson(res, 503, { error: 'Envio de e-mail não configurado no servidor.' });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: mail.host,
      port: mail.port,
      secure: mail.secure,
      auth: { user: mail.user, pass: mail.pass },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000
    });

    await transporter.sendMail({
      from: `"Voz Local" <${mail.user}>`,
      to: mail.to,
      replyTo: `${name} <${email}>`,
      subject: `[Voz Local] ${subject} — ${name}`,
      text: [
        'Nova mensagem recebida pelo formulário do portal Voz Local:',
        '',
        `Nome: ${name}`,
        `E-mail: ${email}`,
        `Assunto: ${subject}`,
        '',
        'Mensagem:',
        message
      ].join('\n'),
      html: `<p><strong>Nova mensagem recebida pelo formulário do portal Voz Local:</strong></p>
        <p><strong>Nome:</strong> ${escapeHtml(name)}<br>
        <strong>E-mail:</strong> ${escapeHtml(email)}<br>
        <strong>Assunto:</strong> ${escapeHtml(subject)}</p>
        <p><strong>Mensagem:</strong><br>${escapeHtml(message).replace(/\r?\n/g, '<br>')}</p>`
    });

    return sendJson(res, 200, { ok: true, message: 'Mensagem enviada com sucesso! Obrigado pelo contato.' });
  } catch (err) {
    console.error('Erro ao enviar e-mail de contato:', err && err.message ? err.message : err);
    return sendJson(res, 502, { error: 'Não foi possível enviar a mensagem no momento. Tente novamente mais tarde.' });
  }
}

function serveStatic(req, res, url) {
  let rel = decodeURIComponent(url.pathname).replace(/^\/+/, '') || 'index.html';
  rel = path.posix.normalize(rel);
  const allowed = PAGES.has(rel) || /^(css|js|img)\/[\w./-]+$/.test(rel);
  const file = path.join(ROOT, rel);
  if (!allowed || rel.includes('..') || !file.startsWith(ROOT)) { res.writeHead(404); return res.end('Não encontrado'); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Não encontrado'); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' });
    res.end(data);
  });
}

http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/api/preview' && req.method === 'GET') return handlePreview(req, res, url);
  if (url.pathname === '/api/contact' && req.method === 'POST') return handleContact(req, res);
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); }
  serveStatic(req, res, url);
}).listen(PORT, () => console.log('Voz Local em http://localhost:' + PORT));
