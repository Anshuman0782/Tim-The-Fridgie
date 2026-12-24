/**
 * Tim The Fridgie — shared helpers.
 * Every module registers itself on window.TTF and main.js boots them in order.
 */
(function () {
  "use strict";

  const TTF = (window.TTF = window.TTF || { modules: [] });

  TTF.$ = (sel, ctx = document) => ctx.querySelector(sel);
  TTF.$$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  TTF.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  TTF.finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  TTF.clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
  TTF.lerp = (a, b, t) => a + (b - a) * t;
  TTF.pad = (n) => String(n).padStart(2, "0");

  /** Register a module: TTF.register("name", initFn) */
  TTF.register = (name, init) => TTF.modules.push({ name, init });

  /** One shared rAF-throttled scroll/resize loop */
  const scrollFns = new Set();
  let ticking = false;
  const run = () => {
    ticking = false;
    const y = window.scrollY;
    scrollFns.forEach((fn) => fn(y));
  };
  const request = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(run);
    }
  };
  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
  TTF.onScroll = (fn) => {
    scrollFns.add(fn);
    fn(window.scrollY);
    return () => scrollFns.delete(fn);
  };

  /** Run a callback once an element enters the viewport */
  TTF.whenVisible = (els, cb, options = { threshold: 0.2 }) => {
    const list = Array.isArray(els) ? els : [els];
    if (!("IntersectionObserver" in window)) {
      list.forEach(cb);
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          cb(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, options);
    list.forEach((el) => el && io.observe(el));
  };

  /** Debounce for resize-heavy work */
  TTF.debounce = (fn, wait = 150) => {
    let t;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...args), wait);
    };
  };

  /** Fire `fn` with 0–1 progress of an element passing through the viewport */
  TTF.progress = (el, fn, { start = 1, end = 0 } = {}) =>
    TTF.onScroll(() => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < -vh || r.top > vh * 2) return;
      const from = vh * start;              // element top at this point → 0
      const to = vh * end - r.height;       // element bottom at this point → 1
      fn(TTF.clamp((from - r.top) / (from - to)));
    });
})();
