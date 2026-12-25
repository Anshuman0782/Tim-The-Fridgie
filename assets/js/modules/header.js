/**
 * Header: always pinned, compacts on scroll, sliding hover pill,
 * services dropdown for touch/keyboard, mobile slide-in menu, call dock.
 */
(function () {
  "use strict";
  const TTF = window.TTF;

  TTF.register("header", () => {
    const header = TTF.$("[data-header]");
    const nav = TTF.$("#site-nav");
    const burger = TTF.$(".burger");
    const group = TTF.$(".nav__group");
    const toggle = TTF.$(".nav__toggle");
    const pill = TTF.$(".nav__pill");
    const dock = TTF.$(".dock");
    const hero = TTF.$("[data-hero], [data-page-hero]");
    if (!header) return;

    TTF.$$(".nav__list > li", nav).forEach((li, i) => li.style.setProperty("--i", i));

    // ---- scroll states ----
    // the header always stays pinned; it only compacts once the page scrolls
    TTF.onScroll((y) => {
      header.classList.toggle("is-scrolled", y > 40);
      if (dock && hero) dock.classList.toggle("is-shown", y > hero.offsetHeight * 0.6);
    });

    // ---- sliding pill under the hovered link (desktop) ----
    const links = TTF.$$(".nav__list > li > .nav__link", nav);
    const moveTo = (el) => {
      const n = nav.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      pill.style.setProperty("--x", `${r.left - n.left}px`);
      pill.style.setProperty("--w", `${r.width}px`);
      pill.style.height = `${r.height}px`;
      pill.style.top = `${r.top - n.top}px`;
      nav.classList.add("has-pill");
    };
    links.forEach((a) => {
      a.addEventListener("mouseenter", () => window.innerWidth > 1080 && moveTo(a));
      a.addEventListener("focus", () => window.innerWidth > 1080 && moveTo(a));
    });
    nav.addEventListener("mouseleave", () => nav.classList.remove("has-pill"));

    // ---- mobile menu ----
    const setMenu = (open) => {
      nav.classList.toggle("is-open", open);
      header.classList.toggle("is-menu", open);
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.classList.toggle("is-locked", open);
    };
    burger.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });

    // ---- dropdown ----
    const setGroup = (open) => {
      group.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    };
    toggle.addEventListener("click", () => setGroup(!group.classList.contains("is-open")));
    document.addEventListener("click", (e) => { if (!group.contains(e.target)) setGroup(false); });
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      setGroup(false);
      if (nav.classList.contains("is-open")) { setMenu(false); burger.focus(); }
    });
    window.addEventListener("resize", TTF.debounce(() => { if (window.innerWidth > 1080) setMenu(false); }));
  });
})();
