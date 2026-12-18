/* =====================================================================
   E FA — Studio Interaction Layer (v5)
   Subtle scroll reveals and sticky header polish. Zero dependencies.
   ===================================================================== */
(function () {
  "use strict";

  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function markReveals() {
    if (reduced || !("IntersectionObserver" in window)) return;
    const targets = document.querySelectorAll(
      ".as-sec .as-head, .bento-card, .as-feat-i, .as-tier, .as-step, .gcard, .as-chat, .as-final"
    );
    const pending = [];
    targets.forEach((el) => {
      if (el.dataset.stRev) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.dataset.stRev = "done";
        return;
      }
      el.dataset.stRev = "wait";
      el.classList.add("st-rev");
      pending.push(el);
    });
    if (!pending.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          en.target.classList.add("st-in");
          en.target.dataset.stRev = "done";
          io.unobserve(en.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );
    pending.forEach((el) => io.observe(el));
  }

  function syncNavShadow() {
    const nav = document.getElementById("navbar");
    if (!nav) return;
    nav.classList.toggle("is-scrolled", window.scrollY > 10);
  }

  function boot() {
    syncNavShadow();
    markReveals();
    window.addEventListener("scroll", syncNavShadow, { passive: true });
    window.addEventListener("hashchange", () => setTimeout(markReveals, 80));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
