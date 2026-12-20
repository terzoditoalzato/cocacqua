/* COCACQUA i18n: IT/EN switch, persisted in localStorage. */
(function () {
  var KEY = "cocacqua-lang";
  function detect() {
    try {
      var saved = localStorage.getItem(KEY);
      if (saved === "it" || saved === "en") return saved;
    } catch (e) { /* localStorage unavailable (e.g. some file:// contexts) */ }
    var nav = (navigator.language || "it").toLowerCase();
    return nav.indexOf("en") === 0 ? "en" : "it";
  }
  function apply(lang) {
    var dict = (window.I18N || {})[lang] || {};
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (dict[k] != null) el.textContent = dict[k];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-aria");
      if (dict[k] != null) el.setAttribute("aria-label", dict[k]);
    });
    document.querySelectorAll("[data-i18n-content]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-content");
      if (dict[k] != null) el.setAttribute("content", dict[k]);
    });
    if (dict["meta.title"]) document.title = dict["meta.title"];
    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.dataset.lang === lang ? "true" : "false");
    });
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }
  document.addEventListener("DOMContentLoaded", function () {
    apply(detect());
    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      btn.addEventListener("click", function () { apply(btn.dataset.lang); });
    });
  });
  window.CocacquaI18n = { apply: apply, detect: detect };
})();
