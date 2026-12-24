/**
 * Stack: as each service card is covered by the next one, it shrinks back
 * and dims slightly, like cards being dealt onto a pile.
 */
(function () {
  "use strict";
  const TTF = window.TTF;

  TTF.register("stack", () => {
    const cards = TTF.$$(".stack .card");
    if (!cards.length || TTF.reducedMotion) return;
    const wrap = cards[0].parentElement;
    let last = [];
    TTF.onScroll(() => {
      const box = wrap.getBoundingClientRect();
      if (box.bottom < -200 || box.top > window.innerHeight + 200) return;
      // read every position first, then write, so the browser lays out once
      const rects = cards.map((c) => c.getBoundingClientRect());
      cards.forEach((card, i) => {
        if (!rects[i + 1]) return;
        // 0 when the next card is a full card-height below, 1 when it has arrived
        const p = +TTF.clamp(1 - (rects[i + 1].top - rects[i].top) / rects[i].height).toFixed(3);
        if (last[i] === p) return;
        last[i] = p;
        card.style.setProperty("--s", (1 - p * 0.06).toFixed(4));
        card.style.setProperty("--d", (p * 0.18).toFixed(3));
      });
    });
  });
})();
