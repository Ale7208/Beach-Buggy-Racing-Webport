const CACHE_NAME = "bbr-assets-v3";
const CACHE_PREFIX = "bbr-assets-";

self.addEventListener("install", event => {
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.map(name =>
      name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME
        ? caches.delete(name)
        : Promise.resolve()
    ));
    await self.clients.claim();
  })());
});

function isCacheableAsset(request, url) {
  if (request.method !== "GET" || request.headers.has("range")) return false;
  if (url.origin !== self.location.origin || url.search) return false;
  if (/\/(?:api|save|account|login|logout)(?:\/|$)/i.test(url.pathname)) return false;

  return /\.(?:js|mjs|wasm(?:\.\d+)?|bin|pak|dat|png|jpe?g|webp|dds|ktx2|json|woff2?)$/i.test(url.pathname)
    || /\/(?:game|runtimes|data|assets)\//i.test(url.pathname);
}

async function fetchAndCache(request, cache) {
  const response = await fetch(request);
  if (response.ok && response.status === 200 && response.type === "basic") {
    try {
      await cache.put(request, response.clone());
    } catch (error) {
      // Storage can be full or unavailable; never block the game because of caching.
      console.warn("Could not store game asset:", request.url, error);
    }
  }
  return response;
}

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);

  // Keep the HTML fresh so deployments and bug fixes are picked up immediately.
  if (request.mode === "navigate" && url.origin === self.location.origin) {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put("./", response.clone());
        }
        return response;
      } catch (error) {
        const cache = await caches.open(CACHE_NAME);
        return (await cache.match("./")) || Response.error();
      }
    })());
    return;
  }

  if (!isCacheableAsset(request, url)) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) {
      // Packaged game assets are stable within this cache version. Do not redownload
      // hundreds of megabytes in the background on every visit.
      return cached;
    }
    return fetchAndCache(request, cache);
  })());
});
