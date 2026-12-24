/**
 * Reveal: adds .is-in as elements scroll into view. Siblings get a stagger.
 */
(function () {
  "use strict";
  const TTF = window.TTF;

  TTF.register("reveal", () => {
    const targets = TTF.$$("[data-reveal], [data-words]:not(.hero__title)");

    const groups = new Map();
    TTF.$$("[data-reveal]").forEach((el) => {
      const key = el.parentElement;
      const i = groups.get(key) || 0;
      if (!el.style.getPropertyValue("--d")) el.style.setProperty("--d", `${Math.min(i, 5) * 0.1}s`);
      groups.set(key, i + 1);
    });

    if (TTF.reducedMotion) { targets.forEach((el) => el.classList.add("is-in")); return; }
    TTF.whenVisible(targets, (el) => el.classList.add("is-in"), { threshold: 0.18, rootMargin: "0px 0px -5% 0px" });
  });
})();
