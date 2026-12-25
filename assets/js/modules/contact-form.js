/**
 * Contact form: checks the fields as you go, then opens the visitor's email
 * app with the message ready to send to timthefridgie@gmail.com.
 * (A static site has no server to send mail itself. To deliver messages
 * directly instead, point the form's action at a form service and remove
 * the submit handler below.)
 */
(function () {
  "use strict";
  const TTF = window.TTF;

  TTF.register("contact-form", () => {
    const form = TTF.$("[data-contact-form]");
    if (!form) return;
    const status = TTF.$(".form__status", form);
    const fields = TTF.$$("input, textarea", form);

    const check = (el) => {
      const field = el.closest(".field");
      let msg = "";
      if (el.required && !el.value.trim()) msg = `Please enter your ${el.dataset.label}.`;
      else if (el.type === "email" && el.value && !el.validity.valid) msg = "Please enter a valid email address.";
      else if (el.type === "tel" && el.value && !/^[\d\s()+-]{8,}$/.test(el.value)) msg = "Please enter a valid phone number.";
      field.classList.toggle("is-invalid", !!msg);
      field.classList.toggle("is-valid", !msg && !!el.value.trim());
      const err = field.querySelector(".field__error");
      err.textContent = msg;
      el.setAttribute("aria-invalid", String(!!msg));
      return !msg;
    };

    fields.forEach((el) => {
      el.addEventListener("blur", () => el.value && check(el));
      el.addEventListener("input", () => {
        el.closest(".field").classList.toggle("has-value", !!el.value);
        if (el.closest(".field").classList.contains("is-invalid")) check(el);
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const ok = fields.map(check).every(Boolean);
      if (!ok) {
        status.textContent = "Please check the highlighted fields.";
        status.className = "form__status is-error";
        form.querySelector(".is-invalid input, .is-invalid textarea").focus();
        return;
      }
      const v = (n) => form.elements[n].value.trim();
      const body = `Name: ${v("fname")}\nPhone: ${v("phone")}\nEmail: ${v("emailaddress")}\n\n${v("message")}`;
      window.location.href = `mailto:timthefridgie@gmail.com?subject=${encodeURIComponent(`Enquiry from ${v("fname")}`)}&body=${encodeURIComponent(body)}`;
      form.classList.add("is-sent");
      status.textContent = "Your email app should now open with your message ready to send.";
      status.className = "form__status is-ok";
    });
  });
})();
