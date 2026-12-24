/**
 * Tilt: [data-tilt] cards lean toward the cursor in 3D.
 */
(function () {
  "use strict";
  const TTF = window.TTF;

  TTF.register("tilt", () => {
    if (!TTF.finePointer || TTF.reducedMotion) return;
    TTF.$$("[data-tilt]").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transition = "transform .15s";
        el.style.transform = `perspective(900px) rotateY(${(x * 8).toFixed(2)}deg) rotateX(${(-y * 8).toFixed(2)}deg) translateY(-6px)`;
      });
      el.addEventListener("pointerleave", () => {
        el.style.transition = "transform .7s cubic-bezier(.22,1,.36,1)";
        el.style.transform = "";
      });
    });
  });
})();
