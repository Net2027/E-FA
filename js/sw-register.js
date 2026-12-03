/* ================= E FA Active Version Check & Core Files Auto-Updater ================= */
(function () {
  const VER_KEY = "efa_app_version";
  let checking = false;
  let reloading = false;
  let swReg = null;

  function safeReload() {
    if (reloading || !navigator.onLine) return;
    reloading = true;
    location.reload();
  }

  async function refreshCoreDirectly(files) {
    const list = Array.isArray(files) && files.length ? files : ["index.html", "login.html", "panel.html", "css/styles.css", "css/ascent.css", "js/core.js", "js/panel.js", "js/public.js", "js/shell.js"];
    if ("caches" in window) {
      try {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      } catch (_) {}
    }
    await Promise.allSettled(list.map((u) => fetch(u, { cache: "reload" })));
  }

  async function checkSiteVersion() {
    if (checking || reloading || !navigator.onLine) return;
    checking = true;
    try {
      const res = await fetch("version.json?_t=" + Date.now(), { cache: "no-store" });
      if (!res || !res.ok) return;
      const data = await res.json();
      const latest = data && typeof data.version === "string" ? data.version.trim() : "";
      if (!latest) return;

      const current = localStorage.getItem(VER_KEY);
      if (!current) {
        localStorage.setItem(VER_KEY, latest);
        return;
      }

      if (current !== latest) {
        // New version detected — update Service Worker and refresh all core files cleanly
        if (swReg) {
          try { await swReg.update(); } catch (_) {}
        }
        const ctrl = ("serviceWorker" in navigator) ? navigator.serviceWorker.controller : null;
        if (ctrl) {
          await new Promise((resolve) => {
            let done = false;
            const finish = () => { if (!done) { done = true; resolve(); } };
            const onMsg = (e) => {
              if (e.data && e.data.type === "EFA_CORE_REFRESHED") {
                navigator.serviceWorker.removeEventListener("message", onMsg);
                finish();
              }
            };
            navigator.serviceWorker.addEventListener("message", onMsg);
            ctrl.postMessage({ type: "REFRESH_CORE_FILES", version: latest, files: data.coreFiles || [] });
            setTimeout(() => {
              navigator.serviceWorker.removeEventListener("message", onMsg);
              finish();
            }, 4500);
          });
        } else {
          await refreshCoreDirectly(data.coreFiles);
        }
        localStorage.setItem(VER_KEY, latest);
        safeReload();
      }
    } catch (_) {
      // Offline or transient network error — keep using cached files seamlessly
    } finally {
      checking = false;
    }
  }

  window.addEventListener("load", () => {
    if ("serviceWorker" in navigator) {
      const hadController = !!navigator.serviceWorker.controller;
      navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (hadController) safeReload();
      });

      navigator.serviceWorker.register("sw.js", { updateViaCache: "none" })
        .then((reg) => {
          swReg = reg;
          const activateWaiting = (w) => {
            if (w && navigator.onLine) w.postMessage({ type: "SKIP_WAITING" });
          };
          if (reg.waiting) activateWaiting(reg.waiting);
          reg.addEventListener("updatefound", () => {
            const nw = reg.installing;
            if (!nw) return;
            nw.addEventListener("statechange", () => {
              if (nw.state === "installed" && navigator.serviceWorker.controller) {
                activateWaiting(nw);
              }
            });
          });
          checkSiteVersion();
        })
        .catch(() => {
          checkSiteVersion();
        });
    } else {
      checkSiteVersion();
    }

    window.addEventListener("online", () => {
      if (swReg) swReg.update().catch(() => {});
      checkSiteVersion();
    });
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") {
        if (swReg && navigator.onLine) swReg.update().catch(() => {});
        checkSiteVersion();
      }
    });
    setInterval(() => {
      if (navigator.onLine) {
        if (swReg) swReg.update().catch(() => {});
        checkSiteVersion();
      }
    }, 10 * 60 * 1000);
  });
})();
