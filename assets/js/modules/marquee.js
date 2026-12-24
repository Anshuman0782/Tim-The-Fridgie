/**
 * Marquee: clones each track once (hidden from assistive tech) so the CSS
 * animation can loop seamlessly.
 */
(function () {
  "use strict";
  const TTF = window.TTF;

  TTF.register("marquee", () => {
    TTF.$$("[data-marquee]").forEach((m) => {
      const track = m.querySelector(".marquee__track");
      const clone = track.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      clone.querySelectorAll("a, button").forEach((el) => (el.tabIndex = -1));
      m.appendChild(clone);
      new IntersectionObserver(([en]) => m.classList.toggle("is-offscreen", !en.isIntersecting), { rootMargin: "100px" }).observe(m);
    });
  });
})();
