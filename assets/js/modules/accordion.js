/**
 * Accordion: <details class="faq__item"> elements open and close with a
 * smooth height animation instead of jumping. Only one stays open.
 * Without JavaScript they still work as plain <details>.
 */
(function () {
  "use strict";
  const TTF = window.TTF;

  TTF.register("accordion", () => {
    const items = TTF.$$(".faq__item");
    const body = (d) => d.querySelector(".faq__a");

    const animate = (d, open) => {
      const el = body(d);
      if (TTF.reducedMotion) { d.open = open; return; }
      if (open) d.open = true;
      const full = el.scrollHeight;
      el.style.overflow = "hidden";
      const anim = el.animate(
        { height: open ? ["0px", `${full}px`] : [`${full}px`, "0px"], opacity: open ? [0, 1] : [1, 0] },
        { duration: open ? 450 : 320, easing: "cubic-bezier(.22,1,.36,1)" }
      );
      // settle the state when the animation ends, or after its duration if
      // the browser is slow to report that; a newer click wins (token check)
      const token = (d._faqToken = {});
      const done = () => {
        if (d._faqToken !== token) return;
        d._faqToken = null;
        el.style.overflow = "";
        if (!open) d.open = false;
      };
      anim.onfinish = done;
      setTimeout(done, (open ? 450 : 320) + 60);
    };

    items.forEach((d) => {
      d.querySelector("summary").addEventListener("click", (e) => {
        e.preventDefault();
        const opening = !d.open;
        if (opening) items.forEach((o) => o !== d && o.open && animate(o, false));
        animate(d, opening);
      });
    });
  });
})();
