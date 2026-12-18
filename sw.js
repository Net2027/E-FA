/* ================= E FA Service Worker — کش آفلاین + بررسی نسخه و به‌روزرسانی فایل‌های پایه ================= */
const BUILD = "v5-20261218-88";
const CACHE = "efa-" + BUILD;

const CORE_FILES = [
  "./",
  "index.html",
  "login.html",
  "panel.html",
  "manifest.webmanifest",
  "css/styles.css",
  "css/ascent.css",
  "css/efa-studio.css",
  "js/theme-init.js",
  "js/config.js",
  "js/core.js",
  "js/dict-extra.js",
  "js/public.js",
  "js/panel.js",
  "js/shell.js",
  "js/sw-register.js",
  "js/preloader.js",
  "js/efa-studio.js"
];

const PRECACHE = CORE_FILES.concat([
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
  "icons/logo-white.webp",
  "icons/logo-black.webp",
  "icons/efaland-logo.webp"
]);

async function refreshCoreFiles(files) {
  const list = Array.isArray(files) && files.length ? files : CORE_FILES;
  const cache = await caches.open(CACHE);
  await Promise.allSettled(
    list.map(async (u) => {
      const res = await fetch(new Request(u, { cache: "reload" }));
      if (res && res.ok) await cache.put(u, res.clone());
    })
  );
  const keys = await caches.keys();
  await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
}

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
      .then(() => self.clients.matchAll({ type: "window", includeUncontrolled: true }))
      .then((clients) => clients.forEach((cl) => cl.postMessage({ type: "EFA_SW_UPDATED", build: BUILD })))
  );
});

self.addEventListener("message", (e) => {
  const d = e.data || {};
  if (d.type === "SKIP_WAITING") {
    self.skipWaiting();
  } else if (d.type === "REFRESH_CORE_FILES") {
    e.waitUntil(
      refreshCoreFiles(d.files).then(() => {
        if (e.source && e.source.postMessage) {
          e.source.postMessage({ type: "EFA_CORE_REFRESHED", version: d.version || BUILD });
        }
      })
    );
  }
});

function networkFirstFresh(req, timeoutMs, fallbackUrl) {
  return new Promise((resolve) => {
    let settled = false;
    const timer = setTimeout(() => {
      caches.match(req).then((r) => {
        if (!settled && r) { settled = true; resolve(r); }
      });
    }, timeoutMs);
    fetch(new Request(req, { cache: "no-cache" }))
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

  // Never cache version.json — always check live version from server
  if (url.pathname.endsWith("/version.json") || url.pathname === "/version.json") return;

  if (req.mode === "navigate" || url.pathname.endsWith(".html")) {
    e.respondWith(networkFirstFresh(req, 3500, "index.html"));
    return;
  }

  if (url.pathname.endsWith(".js") || url.pathname.endsWith(".css") || url.pathname.endsWith(".webmanifest")) {
    e.respondWith(networkFirstFresh(req, 2500, null));
    return;
  }

  e.respondWith(
    caches.match(req).then((cached) => {
      const net = fetch(new Request(req, { cache: "no-cache" })).then((res) => {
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
