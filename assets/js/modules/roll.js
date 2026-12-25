/**
 * Roll: splits [data-roll] text into single characters so CSS can roll each
 * digit up (one after another) when its link is hovered. The full text stays
 * readable to screen readers through aria-label.
 */
(function () {
  "use strict";
  const TTF = window.TTF;
  TTF.register("roll", () => {
    TTF.$$("[data-roll]").forEach((el) => {
      const text = el.textContent.trim();
      el.setAttribute("aria-label", text);
      el.innerHTML = [...text]
        .map((c, i) => `<span class="roll__c" style="--i:${i}" aria-hidden="true">${c}</span>`)
        .join("");
      el.classList.add("roll");
    });
  });
})();
