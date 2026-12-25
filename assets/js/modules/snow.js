/**
 * Snow: drifting snowflakes on every canvas[data-snow].
 * In the hero the snow is denser and mixes soft dots with six-armed crystals.
 * Runs only while the canvas is on screen. (The mouse trail is frost-trail.js.)
 */
(function () {
  "use strict";
  const TTF = window.TTF;

  const start = (canvas) => {
    const ctx = canvas.getContext("2d");
    const host = canvas.parentElement;
    const isHero = host.matches("[data-hero]");
    const light = !!canvas.closest(".cta, .hero, .page-hero, .closing, .side-contact, .reach, .chill__pin");
    const color = light ? "255,255,255" : "53,87,255";
    let w = 0, h = 0, dpr = 1, flakes = [], running = false, raf = 0;

    const make = (y) => {
      const crystal = isHero && Math.random() < 0.22;
      return {
        x: Math.random() * w, y: y ?? Math.random() * h,
        r: crystal ? 4 + Math.random() * 6 : 0.8 + Math.random() * 2.4,
        s: crystal ? 0.35 + Math.random() * 0.5 : 0.25 + Math.random() * 0.75,
        a: crystal ? 0.35 + Math.random() * 0.4 : 0.2 + Math.random() * 0.55,
        p: Math.random() * Math.PI * 2, rot: Math.random() * Math.PI, spin: (Math.random() - 0.5) * 0.02,
        crystal,
      };
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const density = isHero ? 6500 : light ? 16000 : 22000;
      flakes = Array.from({ length: Math.round((w * h) / density) }, () => make());
    };

    const drawCrystal = (f) => {
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.rot);
      ctx.strokeStyle = `rgba(${color},${f.a})`;
      ctx.lineWidth = 1.2; ctx.lineCap = "round";
      ctx.beginPath();
      for (let k = 0; k < 6; k++) {
        ctx.rotate(Math.PI / 3);
        ctx.moveTo(0, 0); ctx.lineTo(0, -f.r);
        ctx.moveTo(0, -f.r * 0.55); ctx.lineTo(f.r * 0.28, -f.r * 0.8);
        ctx.moveTo(0, -f.r * 0.55); ctx.lineTo(-f.r * 0.28, -f.r * 0.8);
      }
      ctx.stroke();
      ctx.restore();
    };

    const frame = (t) => {
      ctx.clearRect(0, 0, w, h);
      flakes.forEach((f) => {
        f.y += f.s;
        f.x += Math.sin(t / 1600 + f.p) * 0.35;
        f.rot += f.spin;
        if (f.y > h + 12) Object.assign(f, make(-12));
        if (f.x > w + 12) f.x = -12; else if (f.x < -12) f.x = w + 12;
        if (f.crystal) { drawCrystal(f); return; }
        ctx.beginPath();
        ctx.fillStyle = `rgba(${color},${f.a})`;
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      });
      if (running) raf = requestAnimationFrame(frame);
    };

    resize();
    window.addEventListener("resize", TTF.debounce(resize, 200));
    new IntersectionObserver(([en]) => {
      running = en.isIntersecting;
      if (running && !raf) raf = requestAnimationFrame(frame);
      if (!running) { cancelAnimationFrame(raf); raf = 0; }
    }).observe(canvas);

  };

  TTF.register("snow", () => {
    if (TTF.reducedMotion || !("IntersectionObserver" in window)) return;
    TTF.$$("canvas[data-snow]").forEach(start);
  });
})();
