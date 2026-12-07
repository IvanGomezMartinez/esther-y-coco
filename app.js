(function () {
  var site = window.SITE || {};
  var brand = site.brand || "Esther & Coco";
  var brandLine = site.brandLine || "Repostería de Casa";
  var email = (site.email || "").trim();
  var whatsapp = String(site.whatsapp || "").replace(/\D/g, "");
  var placeholderEmail = !email || /CAMBIAR@/i.test(email);

  document.querySelectorAll("[data-brand]").forEach(function (el) {
    el.textContent = brand;
  });

  document.querySelectorAll("[data-brand-line]").forEach(function (el) {
    el.textContent = brandLine;
  });

  var titleEl = document.querySelector("[data-brand-title]");
  if (titleEl) titleEl.textContent = brand;

  var makerEl = document.querySelector("[data-maker]");
  if (makerEl && site.maker) makerEl.textContent = site.maker;

  document.title = brand + " — " + brandLine + " en Madrid";

  function mailHref() {
    var subject = encodeURIComponent(site.mailSubject || "Encargo de repostería");
    var body = encodeURIComponent(site.mailBody || "");
    return "mailto:" + email + "?subject=" + subject + "&body=" + body;
  }

  function waHref() {
    var text = encodeURIComponent(
      site.whatsappText || "Hola, me gustaría encargar repostería artesanal."
    );
    return "https://wa.me/" + whatsapp + "?text=" + text;
  }

  function wireMail(btn) {
    if (!btn) return;
    if (placeholderEmail) {
      btn.addEventListener("click", function (event) {
        event.preventDefault();
        alert("Falta configurar el correo en config.js");
      });
      return;
    }
    btn.setAttribute("href", mailHref());
  }

  function wireWhatsApp(btn) {
    if (!btn) return;
    if (!whatsapp) {
      btn.classList.add("is-hidden");
      return;
    }
    btn.href = waHref();
    btn.target = "_blank";
    btn.rel = "noopener noreferrer";
    btn.classList.remove("is-hidden");
  }

  wireMail(document.getElementById("btn-email"));
  wireMail(document.getElementById("btn-hero-email"));
  wireWhatsApp(document.getElementById("btn-whatsapp"));
  wireWhatsApp(document.getElementById("btn-hero-whatsapp"));

  var hint = document.getElementById("contact-hint");
  if (hint && whatsapp && !placeholderEmail) {
    hint.textContent =
      "Correo o WhatsApp: Esther te confirma hueco y detalles.";
  }
})();
