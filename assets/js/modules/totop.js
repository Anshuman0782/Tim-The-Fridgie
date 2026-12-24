/**
 * Back-to-top button whose ring fills with scroll progress.
 */
(function () {
  "use strict";
  const TTF = window.TTF;

  TTF.register("totop", () => {
    const btn = TTF.$("[data-totop]");
    if (!btn) return;
    TTF.onScroll((y) => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      btn.style.setProperty("--p", max > 0 ? (y / max).toFixed(4) : 0);
      btn.classList.toggle("is-shown", y > 700);
    });
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: TTF.reducedMotion ? "auto" : "smooth" });
    });
  });
})();
