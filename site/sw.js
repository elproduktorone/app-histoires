// Grand Arbre aux Histoires : marche sans internet.
// La page : réseau d'abord (pour avoir la dernière version), sinon la copie gardée.
// La voix : gardée par la page (voir « hors ligne » dans index.html), servie ici, morceau par morceau.
const PAGE = 'histoires-page-v1';
const POLICES = 'histoires-polices-v1';
const BASE = ['./', 'manifest.webmanifest', 'icone-192.png', 'icone-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(PAGE).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k =>
    (k.startsWith('histoires-page-') && k !== PAGE) || (k.startsWith('histoires-polices-') && k !== POLICES)
  ).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

function avecDelai(p, ms) {
  return new Promise((ok, ko) => { const t = setTimeout(() => ko(new Error('lent')), ms); p.then(r => { clearTimeout(t); ok(r); }, e => { clearTimeout(t); ko(e); }); });
}

async function page(req) {
  const c = await caches.open(PAGE);
  try {
    const r = await avecDelai(fetch(req, { cache: 'no-cache' }), 5000);
    if (r && r.ok) { c.put('./', r.clone()); return r; }
    throw new Error('réponse ' + (r && r.status));
  } catch (e) {
    return (await c.match('./')) || Response.error();
  }
}

async function audio(req) {
  const url = new URL(req.url); url.hash = ''; url.search = '';
  const cle = url.href;
  const r = await caches.match(cle, { ignoreSearch: true });
  if (!r) return fetch(req);
  const range = req.headers.get('range');
  if (!range) return r;
  const buf = await r.arrayBuffer();
  const total = buf.byteLength;
  const m = /bytes=(\d*)-(\d*)/.exec(range);
  let debut = m && m[1] ? +m[1] : 0;
  let fin = m && m[2] ? +m[2] : total - 1;
  if (m && !m[1] && m[2]) { debut = Math.max(0, total - +m[2]); fin = total - 1; }
  fin = Math.min(fin, total - 1);
  if (debut >= total || debut > fin) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + total } });
  return new Response(buf.slice(debut, fin + 1), {
    status: 206,
    headers: {
      'Content-Type': 'audio/mpeg',
      'Content-Range': `bytes ${debut}-${fin}/${total}`,
      'Content-Length': String(fin - debut + 1),
      'Accept-Ranges': 'bytes'
    }
  });
}

async function police(req) {
  const c = await caches.open(POLICES);
  const r = await c.match(req);
  const frais = fetch(req).then(n => { if (n && (n.ok || n.type === 'opaque')) c.put(req, n.clone()); return n; }).catch(() => null);
  return r || (await frais) || Response.error();
}

async function autre(req) {
  const r = await caches.match(req);
  if (r) return r;
  try { return await fetch(req); } catch (e) { return Response.error(); }
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') { e.respondWith(police(req)); return; }
  if (url.origin !== self.location.origin) return;
  if (req.mode === 'navigate' || /\/(index\.html)?$/.test(url.pathname)) { e.respondWith(page(req)); return; }
  if (/\/audio\/[^/]+\.mp3$/.test(url.pathname)) { e.respondWith(audio(req)); return; }
  e.respondWith(autre(req));
});
