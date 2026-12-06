import {qrSvg} from './qr.mjs';

const toys = new Set('star bow bell snow gift candy snowman bear cookie heart moon orange mitten skate bird angel house deer sledge nut ball sock rabbit rocket candle striped reflector cone icicle clock corn mushroom sled cosmonaut goldfish'.split(' '));
const cookiePattern = /(?:^|;\s*)tree_guest=([\da-f-]{36})(?:;|$)/i;
const types = {
  '/': 'text/html; charset=utf-8',
  '/style.css': 'text/css; charset=utf-8',
  '/app.js': 'text/javascript; charset=utf-8',
  '/ornaments.js': 'text/javascript; charset=utf-8',
  '/layout.js': 'text/javascript; charset=utf-8',
  '/tree.webp': 'image/webp',
  '/winter-background.webp': 'image/webp',
  '/ded-moroz.webp': 'image/webp'
};

function json(data, status = 200, headers = {}) {
  return Response.json(data, {status, headers: {'cache-control':'no-store', ...headers}});
}

export async function route(request, store, assets, publicOrigin) {
  const url = new URL(request.url);
  const pathname = url.pathname;
  const secure = url.protocol === 'https:' ? '; Secure' : '';
  const guest = request.headers.get('cookie')?.match(cookiePattern)?.[1];
  if (request.method === 'GET') {
    if (pathname === '/api/tree') return json({entries: await store.entries()});
    if (pathname === '/api/me') {
      const id = guest ?? crypto.randomUUID();
      const headers = guest ? {} : {
        'set-cookie': `tree_guest=${id}; Path=/; Max-Age=2678400; HttpOnly; SameSite=Lax${secure}`
      };
      return json({toy: await store.toy(id)}, 200, headers);
    }
    if (pathname === '/qr.svg') {
      try {
        const target = new URL('/play', publicOrigin || url.origin);
        return new Response(qrSvg(target.href), {headers:{'content-type':'image/svg+xml','cache-control':'no-store'}});
      } catch {
        return new Response('QR URL is too long', {status: 422});
      }
    }
    const asset = pathname === '/play' || pathname === '/play/' ? '/' : pathname;
    if (Object.hasOwn(types, asset)) return new Response(assets[asset], {
      headers: {'content-type':types[asset], 'cache-control':'no-cache', 'x-content-type-options':'nosniff'}
    });
  }
  if (pathname === '/api/hang' && request.method === 'POST') {
    if (!guest) return json({error: 'Open the toy picker first'}, 409);
    if (request.headers.get('origin') && request.headers.get('origin') !== url.origin) {
      return json({error: 'Invalid origin'}, 403);
    }
    let body;
    try { body = await request.json(); } catch { return json({error: 'Invalid JSON'}, 400); }
    if (!toys.has(body?.toy)) return json({error: 'Unknown ornament'}, 400);
    return json({toy: await store.hang(guest, body.toy)});
  }
  return new Response('Страница не найдена', {status: 404, headers:{'content-type':'text/plain; charset=utf-8'}});
}
