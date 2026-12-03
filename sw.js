/* ================= E FA Service Worker — کش آفلاین + به‌روزرسانی مطمئن ================= */
const BUILD = "v3-20261202-48";
const CACHE = "efa-" + BUILD;

const PRECACHE = [
  "./",
  "index.html",
  "login.html",
  "panel.html",
  "manifest.webmanifest",
  "css/styles.css",
  "css/ascent.css",
  "js/theme-init.js",
  "js/config.js",
  "js/core.js",
  "js/dict-extra.js",
  "js/hikmat-crises.js",
  "js/public.js",
  "js/panel.js",
  "js/shell.js",
  "js/sw-register.js",
  "js/preloader.js",
  "fonts/fraunces-latin-opsz.woff2",
  "fonts/fraunces-latin-opsz-italic.woff2",
  "fonts/vazirmatn-latin.woff2",
  "fonts/vazirmatn-latin-ext.woff2",
  "fonts/vazirmatn-arabic.woff2",
  "fonts/manrope-latin.woff2",
  "fonts/manrope-latin-ext.woff2",
  "fonts/manrope-cyrillic.woff2",
  "fonts/manrope-cyrillic-ext.woff2",
  "fonts/manrope-greek.woff2",
  "fonts/manrope-vietnamese.woff2",
  "icons/logo-theme.webp",
  "icons/logo-white.webp"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.allSettled(PRECACHE.map((u) => c.add(new Request(u, { cache: "reload" })))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function fetchWithTimeoutFallback(req, timeoutMs, fallbackUrl) {
  return new Promise((resolve) => {
    let settled = false;
    const timer = setTimeout(() => {
      caches.match(req).then((r) => {
        if (!settled && r) { settled = true; resolve(r); }
      });
    }, timeoutMs);
    fetch(req)
      .then((res) => {
        clearTimeout(timer);
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        if (!settled) { settled = true; resolve(res); }
      })
      .catch(() => {
        clearTimeout(timer);
        caches.match(req).then((r) => {
          if (!settled) {
            settled = true;
            resolve(r || (fallbackUrl ? caches.match(fallbackUrl) : new Response("", { status: 504 })));
          }
        });
      });
  });
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin || url.pathname.includes("/api/")) return;

  if (req.mode === "navigate") {
    e.respondWith(fetchWithTimeoutFallback(req, 3500, "index.html"));
    return;
  }

  // JS and CSS: network-first with 2.5s timeout so GitHub Pages updates apply immediately
  if (url.pathname.endsWith(".js") || url.pathname.endsWith(".css")) {
    e.respondWith(fetchWithTimeoutFallback(req, 2500, null));
    return;
  }

  // Fonts & images: cache-first + background revalidate
  e.respondWith(
    caches.match(req).then((cached) => {
      const net = fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => cached);
      return cached || net;
    })
  );
});
