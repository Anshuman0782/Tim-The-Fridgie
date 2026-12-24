/**
 * Words: splits [data-words] headings into masked words (keeps nested markup
 * such as the highlighted span and its swipe SVG intact).
 */
(function () {
  "use strict";
  const TTF = window.TTF;

  TTF.register("words", () => {
    if (TTF.reducedMotion) return;
    TTF.$$("[data-words]").forEach((el) => {
      el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
      let i = 0;
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach((node) => {
        if (node.parentNode.closest("svg")) return;
        const frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach((tok) => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) { frag.appendChild(document.createTextNode(" ")); return; }
          const w = document.createElement("span");
          w.className = "w";
          w.setAttribute("aria-hidden", "true");
          const inner = document.createElement("span");
          inner.className = "w__i";
          inner.style.setProperty("--i", i++);
          inner.textContent = tok;
          w.appendChild(inner);
          frag.appendChild(w);
        });
        node.parentNode.replaceChild(frag, node);
      });
    });
  });
})();
