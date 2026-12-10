// Forwards johnshawler.com/eras/<slides> to the compiled "Five Eras, Five Sounds" bell ringer in the johnshawler/50s repository,
// published by GitHub Pages at 50s.johnshawler.com/eras/<slides>/. A copy of tools/worker/ (the /50s/ forwarder)
// with its own path and upstream. Each bell ringer is one self-contained page, so it can be served from this
// address unchanged. Any other /eras/ path is passed through untouched.
const UPSTREAM = 'https://50s.johnshawler.com/eras/';

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const match = url.pathname.match(/^\/eras\/(\d+(?:[-_,]\d+)*)\/?$/);
    if (!match) return fetch(request);
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method not allowed', { status: 405, headers: { allow: 'GET, HEAD' } });
    }
    const id = match[1].replace(/,/g, '_');
    const upstream = await fetch(UPSTREAM + id + '/', { cf: { cacheTtl: 60, cacheEverything: true } });
    if (!upstream.ok) {
      return new Response(`There is no bell ringer for slides ${match[1]} yet.`, { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
    }
    return new Response(request.method === 'HEAD' ? null : upstream.body, {
      headers: {
        'content-type': 'text/html; charset=utf-8',
        'cache-control': 'public, max-age=60',
        'x-content-type-options': 'nosniff',
        'x-robots-tag': 'noindex',
      },
    });
  },
};
