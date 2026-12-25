/**
 * Chill: the Cold Rooms repair stages. On wide screens the panel stays
 * pinned while you scroll past the section; the dial sweeps from warm to
 * cold and the stages change one at a time (sets --p and .is-on).
 * On small screens or with reduced motion it stays a plain list.
 */
(function () {
  "use strict";
  const TTF = window.TTF;
  TTF.register("chill", () => {
    const box = TTF.$("[data-chill]");
    if (!box) return;
    const pin = TTF.$(".chill__pin", box);
    const stages = TTF.$$(".chill__stage", box);
    const dots = TTF.$$(".chill__dot", box);
    const count = TTF.$(".chill__count b", box);
    const wide = window.matchMedia("(min-width: 901px)");
    const n = stages.length;
    let active = -1;

    const setActive = (i) => {
      if (i === active) return;
      active = i;
      stages.forEach((s, k) => s.classList.toggle("is-on", k === i));
      dots.forEach((d, k) => d.classList.toggle("is-on", k <= i));
      if (count) count.textContent = TTF.pad(i + 1);
    };

    const update = () => {
      if (!box.classList.contains("is-live")) return;
      const top = parseFloat(getComputedStyle(pin).top) || 0;
      const total = box.offsetHeight - pin.offsetHeight;
      const p = TTF.clamp((top - box.getBoundingClientRect().top) / total);
      box.style.setProperty("--p", p.toFixed(4));
      setActive(Math.min(n - 1, Math.floor(p * n * 0.999)));
    };

    const mode = () => {
      const live = wide.matches && !TTF.reducedMotion;
      box.classList.toggle("is-live", live);
      if (live) update();
      else { box.style.setProperty("--p", 1); stages.forEach((s) => s.classList.add("is-on")); dots.forEach((d) => d.classList.add("is-on")); active = -1; }
    };

    wide.addEventListener("change", mode);
    TTF.onScroll(update);
    mode();
  });
})();
