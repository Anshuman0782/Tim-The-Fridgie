/**
 * Lightbox: links inside [data-lightbox] open their photo full screen.
 * Previous / next with buttons, arrow keys or a swipe; Escape or the
 * backdrop closes it and focus returns to the photo that was opened.
 */
(function () {
  "use strict";
  const TTF = window.TTF;

  TTF.register("lightbox", () => {
    const groups = TTF.$$("[data-lightbox]");
    if (!groups.length) return;

    const box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Photo viewer");
    box.hidden = true;
    box.innerHTML = `
      <button class="lightbox__btn lightbox__close" type="button" aria-label="Close"><svg class="icon"><use href="#i-close"/></svg></button>
      <button class="lightbox__btn lightbox__prev" type="button" aria-label="Previous photo"><svg class="icon"><use href="#i-left"/></svg></button>
      <figure class="lightbox__stage"><img alt=""><figcaption class="lightbox__count"></figcaption></figure>
      <button class="lightbox__btn lightbox__next" type="button" aria-label="Next photo"><svg class="icon"><use href="#i-right"/></svg></button>`;
    document.body.appendChild(box);
    const img = TTF.$("img", box);
    const count = TTF.$(".lightbox__count", box);

    let items = [], index = 0, opener = null;

    const show = (i, dir = 0) => {
      index = (i + items.length) % items.length;
      const a = items[index];
      img.classList.remove("is-in");
      img.style.setProperty("--from", `${dir * 60}px`);
      img.onload = () => requestAnimationFrame(() => img.classList.add("is-in"));
      img.src = a.getAttribute("href");
      img.alt = (a.querySelector("img") || {}).alt || "";
      count.textContent = `${TTF.pad(index + 1)} / ${TTF.pad(items.length)}`;
    };
    const open = (list, i, from) => {
      items = list; opener = from;
      box.hidden = false;
      document.body.classList.add("is-locked");
      requestAnimationFrame(() => box.classList.add("is-open"));
      show(i);
      TTF.$(".lightbox__close", box).focus();
    };
    const close = () => {
      box.classList.remove("is-open");
      document.body.classList.remove("is-locked");
      setTimeout(() => { box.hidden = true; img.removeAttribute("src"); }, 400);
      if (opener) opener.focus();
    };

    groups.forEach((g) => {
      const links = TTF.$$("a[href]", g);
      links.forEach((a, i) => a.addEventListener("click", (e) => { e.preventDefault(); open(links, i, a); }));
    });
    TTF.$(".lightbox__close", box).addEventListener("click", close);
    TTF.$(".lightbox__prev", box).addEventListener("click", () => show(index - 1, -1));
    TTF.$(".lightbox__next", box).addEventListener("click", () => show(index + 1, 1));
    box.addEventListener("click", (e) => { if (e.target === box) close(); });
    document.addEventListener("keydown", (e) => {
      if (box.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(index - 1, -1);
      if (e.key === "ArrowRight") show(index + 1, 1);
      if (e.key === "Tab") { // keep focus inside the viewer
        const f = TTF.$$("button", box);
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    let sx = null;
    box.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", (e) => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
      sx = null;
    });
  });
})();
