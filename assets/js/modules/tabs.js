/**
 * Tabs: [data-tabs] holds buttons [role=tab] and panels [role=tabpanel].
 * Click, or use the arrow keys, to switch. Accessible tab pattern.
 * data-autoplay="7000" moves on by itself (restarting after a click, and
 * waiting while the block is off screen or the tab is hidden); the active
 * tab gets --dur so CSS can draw its progress. Fires "tabchange" (detail:
 * the new index) on the [data-tabs] box.
 */
(function () {
  "use strict";
  const TTF = window.TTF;

  TTF.register("tabs", () => {
    TTF.$$("[data-tabs]").forEach((box) => {
      const tabs = TTF.$$('[role="tab"]', box);
      const panels = TTF.$$('[role="tabpanel"]', box);
      const delay = parseInt(box.dataset.autoplay, 10) || 0;
      let current = 0, timer = 0, visible = false;

      const select = (i, focus) => {
        current = i;
        tabs.forEach((t, k) => {
          const on = k === i;
          t.setAttribute("aria-selected", String(on));
          t.tabIndex = on ? 0 : -1;
          t.classList.remove("is-timing");
          panels[k].hidden = !on;
          panels[k].classList.toggle("is-active", on);
        });
        box.style.setProperty("--tab", i);
        box.dispatchEvent(new CustomEvent("tabchange", { detail: i }));
        if (focus) tabs[i].focus();
        schedule();
      };
      const schedule = () => {
        if (!delay || TTF.reducedMotion) return;
        clearTimeout(timer);
        if (!visible || document.hidden) return;
        const t = tabs[current];
        void t.offsetWidth; // restart the CSS progress
        t.classList.add("is-timing");
        timer = setTimeout(() => select((current + 1) % tabs.length), delay);
      };

      tabs.forEach((t, i) => {
        t.addEventListener("click", () => select(i));
        t.addEventListener("keydown", (e) => {
          const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
          if (step) { e.preventDefault(); select((i + step + tabs.length) % tabs.length, true); }
        });
      });
      if (delay) {
        box.style.setProperty("--dur", `${delay}ms`);
        new IntersectionObserver(([en]) => {
          visible = en.isIntersecting;
          if (visible) schedule(); else { clearTimeout(timer); tabs[current].classList.remove("is-timing"); }
        }, { threshold: 0.25 }).observe(box);
        document.addEventListener("visibilitychange", () => (document.hidden ? clearTimeout(timer) : schedule()));
      }
      select(0);
    });
  });
})();
