/* ================= E FA PRELOADER — SILKY 3-SECOND STUDIO LOADER ================= */
(function () {
  var MIN_DURATION = 3000;
  var MAX_FALLBACK = 5000;
  var startTime = (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();
  var done = false;

  var domOk = document.readyState !== "loading";
  var winOk = document.readyState === "complete";
  var fontsOk = false;

  var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  var slowNet = !!(conn && (conn.saveData || /2g|slow-2g/.test(conn.effectiveType || "")));
  if (slowNet) winOk = true;

  var fillEl = document.getElementById("efa-pre-fill");
  var pctEl = document.getElementById("efa-pre-pct");
  var statusEl = document.getElementById("efa-pre-status");
  var currentPct = 0;
  var lastShownPct = -1;

  function renderSmooth(val) {
    var clamped = Math.max(0, Math.min(100, val));
    if (clamped < currentPct) clamped = currentPct;
    currentPct = clamped;
    if (fillEl) fillEl.style.transform = "scaleX(" + (clamped / 100).toFixed(4) + ")";
    var rounded = Math.round(clamped);
    if (rounded !== lastShownPct) {
      lastShownPct = rounded;
      if (pctEl) pctEl.textContent = rounded + "%";
      if (statusEl) {
        statusEl.textContent =
          rounded >= 100 ? "خوش آمدید" :
          rounded >= 75 ? "همگام‌سازی رابط کاربری" :
          rounded >= 38 ? "آماده‌سازی محیط یادگیری" :
          "بارگذاری منابع و فونت‌ها";
      }
    }
  }
  renderSmooth(0);

  var minWait = new Promise(function (res) { setTimeout(res, MIN_DURATION); });
  var domReady = new Promise(function (res) {
    if (domOk) { res(); return; }
    document.addEventListener("DOMContentLoaded", function () { domOk = true; res(); }, { once: true });
  });
  var winLoaded = winOk
    ? Promise.resolve()
    : new Promise(function (res) {
        window.addEventListener("load", function () { winOk = true; res(); }, { once: true });
      });
  var fontsReady = (function () {
    if (!document.fonts || !document.fonts.ready) { fontsOk = true; return Promise.resolve(); }
    var loads = [];
    try {
      if (typeof document.fonts.load === "function") {
        loads.push(document.fonts.load('400 16px "Vazirmatn"').catch(function () {}));
        loads.push(document.fonts.load('700 16px "Vazirmatn"').catch(function () {}));
      }
    } catch (e) {}
    return Promise.all([document.fonts.ready].concat(loads))
      .then(function () { fontsOk = true; })
      .catch(function () { fontsOk = true; });
  })();

  function tick() {
    if (done) return;
    var now = (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();
    var elapsed = Math.max(0, now - startTime);
    var t = Math.min(1, elapsed / MIN_DURATION);
    // Smooth cubic-like ease-out curve so progress flows effortlessly across the full 3 seconds
    var eased = 1 - Math.pow(1 - t, 2.15);
    var allAssets = domOk && winOk && fontsOk;
    var cap = allAssets ? 99.6 : (domOk && fontsOk ? 90 : 72);
    var target = Math.min(cap, eased * 100);
    renderSmooth(currentPct + (target - currentPct) * 0.14);
    if (!done) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  function reveal() {
    if (done) return;
    done = true;
    renderSmooth(100);
    setTimeout(function () {
      document.documentElement.classList.add("efa-ready");
      var el = document.getElementById("efa-preloader");
      if (!el) return;
      el.classList.add("is-hidden");
      setTimeout(function () {
        if (el && el.parentNode) el.parentNode.removeChild(el);
      }, 560);
    }, 140);
  }

  Promise.all([minWait, domReady, winLoaded, fontsReady]).then(function () {
    requestAnimationFrame(reveal);
  });
  setTimeout(reveal, MAX_FALLBACK);
})();
