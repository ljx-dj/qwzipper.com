/* ============ QIANWEI Zipper - Main Script ============ */
(function () {
  "use strict";

  var LANG_KEY = "qianwei_lang";
  var currentLang = localStorage.getItem(LANG_KEY) || "zh";

  function t(key) {
    var dict = I18N[currentLang] || I18N.zh;
    return dict[key] != null ? dict[key] : (I18N.zh[key] != null ? I18N.zh[key] : key);
  }

  function applyLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === "en" ? "en" : "zh";
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      el.placeholder = t(el.getAttribute("data-i18n-placeholder"));
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      el.innerHTML = t(el.getAttribute("data-i18n-html"));
    });
    // update lang menu current state
    document.querySelectorAll(".lang-menu button").forEach(function (btn) {
      btn.classList.toggle("current", btn.getAttribute("data-lang") === lang);
    });
    // update active nav
    updateActiveNav();
    // re-render dynamic blocks
    if (typeof renderProducts === "function") renderProducts();
  }

  function setLang(lang) {
    localStorage.setItem(LANG_KEY, lang);
    applyLang(lang);
  }

  function updateActiveNav() {
    var path = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-links a").forEach(function (a) {
      var href = a.getAttribute("href");
      a.classList.toggle("active", href === path);
    });
  }

  /* ---------- Language dropdown ---------- */
  var langBtn = document.querySelector(".lang-btn");
  var langMenu = document.querySelector(".lang-menu");
  if (langBtn && langMenu) {
    langBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      langMenu.classList.toggle("show");
    });
    document.addEventListener("click", function () { langMenu.classList.remove("show"); });
    langMenu.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-lang]");
      if (btn) { setLang(btn.getAttribute("data-lang")); langMenu.classList.remove("show"); }
    });
  }

  /* ---------- Mobile hamburger ---------- */
  var hamburger = document.querySelector(".hamburger");
  var navLinks = document.querySelector(".nav-links");
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", function () {
      navLinks.classList.toggle("open");
    });
    navLinks.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { navLinks.classList.remove("open"); });
    });
  }

  /* ---------- Contact form (demo submit) ---------- */
  var cForm = document.getElementById("contactForm");
  if (cForm) {
    cForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var btn = cForm.querySelector(".btn-submit");
      var original = btn.textContent;
      btn.textContent = t("contact.success");
      btn.style.background = "linear-gradient(135deg, #2e7d4f, #3a9d63)";
      cForm.reset();
      setTimeout(function () {
        btn.textContent = original;
        btn.style.background = "";
      }, 3000);
    });
  }

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    applyLang(currentLang);
  });
})();
