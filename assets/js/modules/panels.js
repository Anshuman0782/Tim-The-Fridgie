/**
 * Panels: a row of photo panels where one is open at a time. Hover or focus
 * a panel (or tap it on touch screens) to open it.
 */
(function () {
  "use strict";
  const TTF = window.TTF;

  TTF.register("panels", () => {
    TTF.$$("[data-panels]").forEach((row) => {
      const panels = TTF.$$(".panel", row);
      const open = (p) => panels.forEach((x) => {
        const on = x === p;
        x.classList.toggle("is-open", on);
        x.querySelector(".panel__head").setAttribute("aria-expanded", String(on));
      });
      panels.forEach((p) => {
        const head = p.querySelector(".panel__head");
        if (TTF.finePointer) p.addEventListener("mouseenter", () => open(p));
        head.addEventListener("click", () => open(p));
        head.addEventListener("focus", () => open(p));
      });
      open(panels[0]);
    });
  });
})();
