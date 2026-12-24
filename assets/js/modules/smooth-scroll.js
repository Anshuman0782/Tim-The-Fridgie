/**
 * Smooth scroll: eases mouse-wheel scrolling so the page glides instead of
 * jumping in steps. It still moves the real page scroll, so sticky cards,
 * the header and every scroll effect keep working. Anchor links and the
 * back-to-top button glide the same way. Trackpads, touch screens, keyboard
 * scrolling and reduced-motion users keep the browser's own scrolling.
 */
(function () {
  "use strict";
  const TTF = window.TTF;

  TTF.register("smooth-scroll", () => {
    if (!TTF.finePointer || TTF.reducedMotion) return;

    const root = document.documentElement;
    const EASE = 0.12; // share of the remaining distance covered each frame
    let target = window.scrollY, current = target, raf = 0;

    const maxY = () => root.scrollHeight - window.innerHeight;
    const step = () => {
      current += (target - current) * EASE;
      if (Math.abs(target - current) < 0.5) current = target;
      window.scrollTo(0, current);
      raf = current === target ? 0 : requestAnimationFrame(step);
    };
    const glideTo = (y) => {
      target = TTF.clamp(y, 0, maxY());
      if (!raf) { current = window.scrollY; raf = requestAnimationFrame(step); }
    };
    TTF.scrollTo = glideTo;

    // inside something that scrolls on its own (open menu etc.)? leave it alone
    const innerScroller = (el, dy) => {
      for (; el && el !== document.body && el !== root; el = el.parentElement) {
        const cs = getComputedStyle(el);
        if (/(auto|scroll)/.test(cs.overflowY) && el.scrollHeight > el.clientHeight) {
          if ((dy > 0 && el.scrollTop + el.clientHeight < el.scrollHeight) || (dy < 0 && el.scrollTop > 0)) return true;
        }
      }
      return false;
    };

    window.addEventListener("wheel", (e) => {
      if (e.ctrlKey || e.defaultPrevented || document.body.classList.contains("is-locked")) return;
      // trackpads send small, pixel-precise deltas and already scroll smoothly
      const lines = e.deltaMode === 1, pages = e.deltaMode === 2;
      if (!lines && !pages && Math.abs(e.deltaY) < 50) return;
      if (innerScroller(e.target, e.deltaY)) return;
      e.preventDefault();
      const dy = lines ? e.deltaY * 40 : pages ? e.deltaY * window.innerHeight : e.deltaY;
      if (!raf) current = target = window.scrollY;
      glideTo(target + dy);
    }, { passive: false });

    // keep in step when something else scrolls the page (keyboard, scrollbar drag)
    window.addEventListener("scroll", () => { if (!raf) current = target = window.scrollY; }, { passive: true });

    // in-page links glide too
    document.addEventListener("click", (e) => {
      const a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a || a.getAttribute("href").length < 2) return;
      const el = document.querySelector(a.getAttribute("href"));
      if (!el) return;
      e.preventDefault();
      glideTo(el.getBoundingClientRect().top + window.scrollY - 110);
    });
  });
})();
