/**
 * Process: the line beside a .process list fills as it scrolls past the
 * middle of the screen, and each step lights up when the line reaches it.
 */
(function () {
  "use strict";
  const TTF = window.TTF;

  TTF.register("process", () => {
    TTF.$$(".process").forEach((list) => {
      const items = TTF.$$(".process__item", list);
      if (TTF.reducedMotion) { list.style.setProperty("--p", 1); items.forEach((i) => i.classList.add("is-on")); return; }
      TTF.onScroll(() => {
        const r = list.getBoundingClientRect();
        const mid = window.innerHeight * 0.6;
        if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
        const p = TTF.clamp((mid - r.top) / r.height);
        list.style.setProperty("--p", p.toFixed(3));
        const tops = items.map((i) => i.getBoundingClientRect().top + 20); // read, then write
        items.forEach((item, k) => item.classList.toggle("is-on", tops[k] < mid));
      });
    });
  });
})();
