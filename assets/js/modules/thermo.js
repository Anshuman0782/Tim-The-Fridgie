/**
 * Thermometer: the liquid level follows how far the page has been scrolled
 * (--p from 0 to 1); it sloshes while scrolling and turns red when full.
 */
(function () {
  "use strict";
  const TTF = window.TTF;

  TTF.register("thermo", () => {
    const el = TTF.$("[data-thermo]");
    if (!el) return;
    let idle = 0;
    TTF.onScroll((y) => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? TTF.clamp(y / max) : 0;
      el.style.setProperty("--p", p.toFixed(4));
      el.classList.toggle("is-full", p > 0.985);
      el.classList.add("is-moving");
      clearTimeout(idle);
      idle = setTimeout(() => el.classList.remove("is-moving"), 220);
    });
  });
})();
