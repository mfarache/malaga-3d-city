/**
 * Cloudflare Pages Function — GET /emt-live
 *
 * Proxies the EMT Málaga live bus feed same-origin. The upstream sends no
 * CORS headers (browsers can't fetch it directly) and 503s non-browser
 * user agents, so this adds a real UA and caches the payload at the edge
 * for 30 s (upstream refreshes ~60 s).
 */
const UPSTREAM =
  'https://datosabiertos.malaga.eu/recursos/transporte/EMT/EMTlineasUbicaciones/lineasyubicaciones.geojson';

const UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 ' +
  '(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

export async function onRequestGet() {
  let res;
  try {
    res = await fetch(UPSTREAM, {
      headers: { 'user-agent': UA, accept: 'application/geo+json, application/json' },
      cf: { cacheTtl: 30, cacheEverything: true }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: 'upstream unreachable' }), {
      status: 502,
      headers: { 'content-type': 'application/json' }
    });
  }
  // Buffer rather than streaming res.body — passthrough pulls in a
  // node:stream polyfill that Pages doesn't enable by default.
  const body = await res.arrayBuffer();
  return new Response(body, {
    status: res.status,
    headers: {
      'content-type': res.headers.get('content-type') || 'application/geo+json; charset=utf-8',
      'cache-control': 'public, max-age=30',
      'access-control-allow-origin': '*'
    }
  });
}
