/**
 * Burbs: the Areas We Serve suburb index. One suburb is open at a time; the
 * photo beside the list, its counter and its name tag follow the open row.
 * Arrow keys move between suburbs.
 */
(function () {
  "use strict";
  const TTF = window.TTF;
  TTF.register("burbs", () => {
    const box = TTF.$("[data-burbs]");
    if (!box) return;
    const rows = TTF.$$(".burb", box);
    const btns = rows.map((r) => TTF.$(".burb__btn", r));
    const shots = TTF.$$(".burbs__shot", box);
    const count = TTF.$(".burbs__count b", box);
    const tag = TTF.$(".burbs__tag span", box);
    let current = Math.max(0, rows.findIndex((r) => r.classList.contains("is-open")));

    const open = (i) => {
      if (i === current) return;
      current = i;
      rows.forEach((r, k) => {
        r.classList.toggle("is-open", k === i);
        btns[k].setAttribute("aria-expanded", String(k === i));
      });
      shots.forEach((s, k) => s.classList.toggle("is-on", k === i));
      if (count) count.textContent = TTF.pad(i + 1);
      if (tag) {
        tag.classList.remove("is-swap");
        void tag.offsetWidth; // restart the little slide-in
        tag.textContent = TTF.$(".burb__name", rows[i]).textContent;
        tag.classList.add("is-swap");
      }
    };

    btns.forEach((b, i) => {
      b.addEventListener("click", () => open(i));
      b.addEventListener("keydown", (e) => {
        const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (e.key === "Home" || e.key === "End" || step) {
          e.preventDefault();
          const n = btns.length;
          const to = e.key === "Home" ? 0 : e.key === "End" ? n - 1 : (i + step + n) % n;
          btns[to].focus();
          open(to);
        }
      });
    });
  });
})();
