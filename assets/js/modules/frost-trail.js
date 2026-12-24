/**
 * Frost trail: across the whole page the mouse leaves a trail of glittering
 * ice crystals, and a click bursts a ring of larger ones. Crystals are white
 * and icy blue over dark sections, brand blue and icy blue over light ones.
 * Draws on one fixed canvas that ignores the pointer, and only animates while
 * crystals are alive. Mouse/trackpad only; off for reduced motion.
 */
(function () {
  "use strict";
  const TTF = window.TTF;
  const DARK = ".hero, .services, .cta__box, .footer, .ask, .card--navy, .card--red, .nav.is-open";

  TTF.register("frost-trail", () => {
    if (!TTF.finePointer || TTF.reducedMotion) return;

    const canvas = document.createElement("canvas");
    canvas.className = "frost-trail";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    const sparks = [];
    let w = 0, h = 0, raf = 0, lx = null, ly = null;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", TTF.debounce(resize, 150));

    const spark = (x, y, speed, big, dark) => {
      const a = Math.random() * Math.PI * 2, v = speed * (0.4 + Math.random() * 0.6);
      const alt = Math.random() < 0.55;
      sparks.push({
        x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 0.3,
        r: big ? 5 + Math.random() * 5 : 2.5 + Math.random() * 3.5,
        life: 1, rot: Math.random() * Math.PI, spin: (Math.random() - 0.5) * 0.12,
        c: dark ? (alt ? "143,208,255" : "255,255,255") : (alt ? "30,63,216" : "91,160,255"),
      });
      if (sparks.length > 120) sparks.shift();
      if (!raf) raf = requestAnimationFrame(draw);
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const k = sparks[i];
        k.life -= 0.018; k.vy += 0.035; k.vx *= 0.97; k.vy *= 0.97;
        k.x += k.vx; k.y += k.vy; k.rot += k.spin;
        if (k.life <= 0) { sparks.splice(i, 1); continue; }
        const r = k.r * (0.6 + k.life * 0.4);
        ctx.save();
        ctx.translate(k.x, k.y); ctx.rotate(k.rot);
        ctx.lineCap = "round";
        ctx.beginPath();
        for (let n = 0; n < 6; n++) {
          ctx.rotate(Math.PI / 3);
          ctx.moveTo(0, 0); ctx.lineTo(0, -r);
          ctx.moveTo(0, -r * 0.55); ctx.lineTo(r * 0.3, -r * 0.82);
          ctx.moveTo(0, -r * 0.55); ctx.lineTo(-r * 0.3, -r * 0.82);
        }
        // soft halo (a wide faint stroke) then the crisp crystal: cheaper than shadowBlur
        ctx.strokeStyle = `rgba(${k.c},${k.life * 0.25})`; ctx.lineWidth = 3.5; ctx.stroke();
        ctx.strokeStyle = `rgba(${k.c},${k.life})`; ctx.lineWidth = 1.3; ctx.stroke();
        ctx.restore();
      }
      raf = sparks.length ? requestAnimationFrame(draw) : 0;
    };

    const isDark = (el) => !!(el && el.closest && el.closest(DARK));

    window.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const x = e.clientX, y = e.clientY;
      const dist = lx === null ? 0 : Math.hypot(x - lx, y - ly);
      const count = Math.min(4, 1 + Math.floor(dist / 18)); // faster = more crystals
      const dark = isDark(e.target);
      for (let i = 0; i < count; i++) spark(x + (Math.random() - 0.5) * 8, y + (Math.random() - 0.5) * 8, 1.2, false, dark);
      lx = x; ly = y;
    }, { passive: true });
    document.addEventListener("mouseleave", () => { lx = ly = null; });
    window.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse") return;
      const dark = isDark(e.target);
      for (let i = 0; i < 22; i++) spark(e.clientX, e.clientY, 5, true, dark);
    }, { passive: true });
  });
})();
