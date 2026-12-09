/* Troca de idioma PT | EN
   - Guarda a escolha no navegador, então ela vale para todas as páginas
   - Atualiza <html lang>, o body[data-lang] e o alt das imagens com data-alt-pt / data-alt-en */
(function () {
  "use strict";

  var buttons = document.querySelectorAll("[data-lang-btn]");
  var images = document.querySelectorAll("img[data-alt-pt]");

  function setLanguage(lang) {
    document.body.setAttribute("data-lang", lang);
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";

    images.forEach(function (img) {
      img.alt = img.getAttribute("data-alt-" + lang);
    });

    buttons.forEach(function (btn) {
      var active = btn.getAttribute("data-lang-btn") === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    try { localStorage.setItem("idioma", lang); } catch (e) {}
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLanguage(btn.getAttribute("data-lang-btn"));
    });
  });

  var saved = "pt";
  try { saved = localStorage.getItem("idioma") || "pt"; } catch (e) {}
  setLanguage(saved === "en" ? "en" : "pt");
})();