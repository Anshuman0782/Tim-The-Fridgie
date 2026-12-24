/**
 * Magnetic buttons: [data-magnetic] elements lean toward the cursor.
 */
(function () {
  "use strict";
  const TTF = window.TTF;
  const STRENGTH = 0.28;

  TTF.register("magnetic", () => {
    if (!TTF.finePointer || TTF.reducedMotion) return;
    TTF.$$("[data-magnetic]").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) * STRENGTH;
        const y = (e.clientY - (r.top + r.height / 2)) * STRENGTH;
        el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      });
      el.addEventListener("pointerleave", () => {
        el.style.transform = "";
      });
    });
  });
})();
