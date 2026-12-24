/**
 * Tim The Fridgie — boot.
 * Scripts are deferred, so the DOM is parsed by the time this runs.
 * There is no loading screen: modules start at once and the hero animates in.
 */
(function () {
  "use strict";
  const TTF = window.TTF;

  TTF.modules.forEach(({ name, init }) => {
    try {
      init();
    } catch (err) {
      // One broken module should never take the page down.
      console.error(`[TTF] ${name} failed to start`, err);
    }
  });

  const year = TTF.$("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  // two frames so the initial (hidden) state is painted before the entrance runs
  requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add("is-loaded")));
})();
