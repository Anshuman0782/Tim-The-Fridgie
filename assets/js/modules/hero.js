/**
 * Hero: rotates three services on its own — headline words, lead copy and the
 * photo deck (top card is tossed to the back) with a blurred glow of the photo
 * behind. The top card drifts toward the mouse.
 */
(function () {
  "use strict";
  const TTF = window.TTF;
  const DELAY = 6500;

  TTF.register("hero", () => {
    const hero = TTF.$("[data-hero]");
    if (!hero) return;
    const slides = TTF.$$(".hero__slide", hero);
    const backs = TTF.$$(".hero__backdrop img", hero);
    const cards = TTF.$$(".deck__card", hero);
    const stage = TTF.$("[data-deck]", hero);

    let current = 0, timer = 0, paused = false;

    const show = (next) => {
      const prev = current;
      current = (next + slides.length) % slides.length;
      slides.forEach((s, i) => {
        s.classList.toggle("is-active", i === current);
        s.setAttribute("aria-hidden", String(i !== current));
        s.querySelectorAll("a").forEach((a) => (a.tabIndex = i === current ? 0 : -1));
      });
      if (prev !== current) {
        const leaving = slides[prev];
        leaving.classList.add("is-leaving");
        setTimeout(() => leaving.classList.remove("is-leaving"), 700);
        backs.forEach((b, i) => b.classList.toggle("is-active", i === current));
        const n = cards.length;
        cards.forEach((c, i) => c.setAttribute("data-pos", String((i - current + n) % n)));
        const tossed = cards[prev];
        tossed.classList.remove("is-tossed"); void tossed.offsetWidth;
        tossed.classList.add("is-tossed");
        setTimeout(() => tossed.classList.remove("is-tossed"), 1150);
      }
      schedule();
    };

    const schedule = () => {
      clearTimeout(timer);
      if (!paused && !TTF.reducedMotion) timer = setTimeout(() => show(current + 1), DELAY);
    };
    const setPaused = (p) => { paused = p; hero.classList.toggle("is-paused", p); p ? clearTimeout(timer) : schedule(); };

    let x0 = null;
    hero.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
      x0 = null;
    });

    // stop the clock while the hero is off-screen or the tab is hidden
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([en]) => setPaused(!en.isIntersecting)).observe(hero);
    }
    document.addEventListener("visibilitychange", () => setPaused(document.hidden));

    slides[0].classList.remove("is-active");
    requestAnimationFrame(() => requestAnimationFrame(() => show(0)));

    // ---- mouse depth ----
    if (!TTF.finePointer || TTF.reducedMotion) return;
    const layers = TTF.$$("[data-depth]", hero);
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const loop = () => {
      x += (tx - x) * 0.08; y += (ty - y) * 0.08;
      layers.forEach((l) => {
        const d = parseFloat(l.dataset.depth);
        l.style.transform = `translate3d(${(x * d).toFixed(2)}px, ${(y * d).toFixed(2)}px, 0)`;
      });
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.05 ? requestAnimationFrame(loop) : 0;
    };
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
      tx = nx * 22; ty = ny * 22;
      // the top card drifts toward the pointer
      stage.style.setProperty("--fx", `${(nx * 24).toFixed(1)}px`);
      stage.style.setProperty("--fy", `${(ny * 18).toFixed(1)}px`);
      if (!raf) raf = requestAnimationFrame(loop);
    });
    hero.addEventListener("pointerleave", () => {
      tx = ty = 0; stage.style.setProperty("--fx", "0px"); stage.style.setProperty("--fy", "0px");
      if (!raf) raf = requestAnimationFrame(loop);
    });
  });
})();
