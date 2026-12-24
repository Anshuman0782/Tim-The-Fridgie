/**
 * Parallax: [data-parallax="0.08"] images drift inside their frames on scroll.
 */
(function () {
  "use strict";
  const TTF = window.TTF;

  TTF.register("parallax", () => {
    const items = TTF.$$("[data-parallax]");
    if (!items.length || TTF.reducedMotion) return;
    TTF.onScroll(() => {
      const vh = window.innerHeight;
      const boxes = items.map((el) => el.parentElement.getBoundingClientRect()); // read all, then write
      items.forEach((el, i) => {
        const box = boxes[i];
        if (box.bottom < 0 || box.top > vh) return;
        const p = (box.top + box.height / 2 - vh / 2) / vh; // -1..1 around centre
        el.style.transform = `translate3d(0, ${(p * parseFloat(el.dataset.parallax) * -100 * 3).toFixed(1)}px, 0)`;
      });
    });
  });
})();
