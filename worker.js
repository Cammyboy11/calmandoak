/**
 * calmandoak Worker (static assets + click tracking).
 * - GET/HEAD /go/awin/<slug>  -> 302 to the exact AWIN URL in go-map.json (byte-exact, nothing appended), click counted in D1.
 * - POST /go/_beacon          -> counts an Amazon click (hrefs stay DIRECT Amazon URLs; the page sends a sendBeacon ping).
 * - everything else           -> static assets (env.ASSETS), including the existing /go/ page.
 * D1 binding GO_DB = tc-go-clicks (shared click table, site='calmandoak'). Counting never blocks the redirect.
 */
import MAP from './go-map.json';

const BOT_RE = /bot|crawl|spider|slurp|preview|fetch|monitor|curl|wget|python|headless|facebookexternalhit|bingpreview|lighthouse/i;
const HEADERS = { 'Cache-Control': 'no-store, no-cache, must-revalidate', 'X-Robots-Tag': 'noindex, nofollow' };

async function count(env, partner, slug, page, isBot) {
  if (!env.GO_DB) return;
  const day = new Date().toISOString().slice(0, 10);
  await env.GO_DB.prepare(
    "INSERT INTO clicks (site, day, partner, slug, page, n, bots) VALUES ('calmandoak', ?1, ?2, ?3, ?4, ?5, ?6) " +
      'ON CONFLICT(site, day, partner, slug, page) DO UPDATE SET n = n + ?5, bots = bots + ?6'
  ).bind(day, partner, slug, page, isBot ? 0 : 1, isBot ? 1 : 0).run();
}

function pageFrom(request, url) {
  const from = url.searchParams.get('from');
  if (from && from.startsWith('/') && !from.startsWith('//')) return from.split(/[?#]/)[0].slice(0, 160);
  try {
    const r = new URL(request.headers.get('Referer') || '');
    if (r.hostname === 'calmandoak.com' || r.hostname === 'www.calmandoak.com' || r.hostname.endsWith('.workers.dev')) return r.pathname.slice(0, 160);
  } catch (e) {}
  return 'direct';
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method.toUpperCase();
    const ua = request.headers.get('User-Agent') || '';
    const isBot = !ua || BOT_RE.test(ua);

    if (path === '/go/_beacon') {
      if (method !== 'POST') return new Response('Method Not Allowed', { status: 405, headers: { ...HEADERS, Allow: 'POST' } });
      try {
        const b = JSON.parse((await request.text()).slice(0, 600));
        if (b && b.partner === 'amazon' && /^[A-Za-z0-9_-]{1,40}$/.test(b.slug || '') && /^\/[A-Za-z0-9\/_.~%-]{0,159}$/.test(b.page || '')) {
          ctx.waitUntil(count(env, 'amazon', b.slug, b.page, isBot).catch((e) => console.log('go-count-fail', String(e))));
        }
      } catch (e) {}
      return new Response(null, { status: 204, headers: HEADERS });
    }

    const m = path.match(/^\/go\/awin\/([a-z0-9-]{1,120})\/?$/);
    if (m) {
      if (method !== 'GET' && method !== 'HEAD') return new Response('Method Not Allowed', { status: 405, headers: { ...HEADERS, Allow: 'GET, HEAD' } });
      const target = MAP.partners.awin.links[m[1]];
      if (!target) return new Response('Not found', { status: 404, headers: HEADERS });
      if (method === 'GET') ctx.waitUntil(count(env, 'awin', m[1], pageFrom(request, url), isBot).catch((e) => console.log('go-count-fail', String(e))));
      return new Response(null, { status: 302, headers: { ...HEADERS, Location: target } });
    }
    return env.ASSETS.fetch(request);
  },
};
