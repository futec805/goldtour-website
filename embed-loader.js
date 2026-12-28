(function () {
  if (window.__GOLDTOUR_SPA_MOUNTED__) return;
  window.__GOLDTOUR_SPA_MOUNTED__ = true;

  var CSS_URL = "https://futec805.github.io/goldtour-website/assets/index-Z_vsxoTK.css";
  var JS_URL = "https://futec805.github.io/goldtour-website/assets/index-DZ5mMXRf.js";
  var FAVICON_URL = "https://futec805.github.io/goldtour-website/images/logo.png";

  function mount() {
    var links = document.querySelectorAll('link[rel="stylesheet"]');
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute("href") || "";
      if (href.indexOf("/templates/diamondtravel/") !== -1 || href.indexOf("joomla-alert") !== -1) {
        links[i].disabled = true;
        if (links[i].parentNode) links[i].parentNode.removeChild(links[i]);
      }
    }

    var legacyTv = document.querySelectorAll('.tv-search-form, .tv-free-button');
    for (var k = 0; k < legacyTv.length; k++) {
      if (legacyTv[k].parentNode) legacyTv[k].parentNode.removeChild(legacyTv[k]);
    }

    // If the server-rendered #root (with SEO markup) is nested inside Joomla wrappers,
    // lift it to be a direct child of <body> so hiding legacy wrappers never hides the app.
    var existingRoot = document.getElementById("root");
    if (existingRoot && existingRoot.parentNode !== document.body) {
      document.body.insertBefore(existingRoot, document.body.firstChild);
    }

    var children = Array.prototype.slice.call(document.body.children);
    for (var j = 0; j < children.length; j++) {
      var el = children[j];
      var tag = (el.tagName || "").toUpperCase();
      if (tag === "SCRIPT" || tag === "STYLE" || tag === "LINK" || el.id === "root" || tag === "JDIV" || (el.id && el.id.indexOf("jdiv") === 0)) {
        continue;
      }
      el.style.setProperty("display", "none", "important");
      el.setAttribute("aria-hidden", "true");
    }

    document.documentElement.style.setProperty("font-size", "16px", "important");
    document.body.id = "";
    document.body.className = "bg-white text-slate-900";
    document.body.style.setProperty("display", "block", "important");
    document.body.style.margin = "0";
    document.body.style.padding = "0";

    var hideTag = document.getElementById("gt-hide-joomla");
    if (hideTag && hideTag.parentNode) hideTag.parentNode.removeChild(hideTag);

    // Remove generic Joomla placeholder Organization JSON-LD if present
    var ldScripts = document.querySelectorAll('script[type="application/ld+json"]');
    for (var s = 0; s < ldScripts.length; s++) {
      if (ldScripts[s].id !== "gt-seo-schema" && (ldScripts[s].textContent || "").indexOf("Туристическая компания") !== -1) {
        if (ldScripts[s].parentNode) ldScripts[s].parentNode.removeChild(ldScripts[s]);
      }
    }

    function setMeta(attr, key, val) {
      var selector = 'meta[' + attr + '="' + key + '"]';
      var m = document.querySelector(selector);
      if (!m) {
        m = document.createElement("meta");
        m.setAttribute(attr, key);
        document.head.appendChild(m);
      }
      m.setAttribute("content", val);
    }

    document.title = "Турагентство «Золотой тур» Кстово и Нижний Новгород — Поиск и подбор туров онлайн";
    setMeta("name", "description", "Туристическое агентство «Золотой тур» (г. Кстово, ул. Чванова, д. 26). Онлайн-поиск и горящие туры из Нижнего Новгорода и Москвы по 80+ туроператорам: Турция, Египет, ОАЭ, Таиланд, Мальдивы, Хайнань. 0% скрытых комиссий.");
    setMeta("name", "robots", "index, follow, max-image-preview:large, max-snippet:-1");
    setMeta("name", "geo.region", "RU-NIZ");
    setMeta("name", "geo.placename", "Кстово, Нижегородская область");
    setMeta("name", "geo.position", "56.1513;44.1956");
    setMeta("property", "og:type", "website");
    setMeta("property", "og:locale", "ru_RU");
    setMeta("property", "og:site_name", "Туристическое агентство «Золотой тур»");
    setMeta("property", "og:url", "https://goldtour-nn.ru/");
    setMeta("property", "og:title", "Турагентство «Золотой тур» Кстово и Нижний Новгород — Поиск туров онлайн");
    setMeta("property", "og:description", "Поиск и бронирование туров по 80+ туроператорам с прямыми вылетами из Нижнего Новгорода и Москвы. Горящие путёвки до -30%, 0% скрытых комиссий.");
    setMeta("property", "og:image", FAVICON_URL);

    var canon = document.querySelector('link[rel="canonical"]');
    if (!canon) {
      canon = document.createElement("link");
      canon.rel = "canonical";
      document.head.appendChild(canon);
    }
    canon.href = "https://goldtour-nn.ru/";

    var icon = document.querySelector('link[rel="icon"]');
    if (icon) icon.href = FAVICON_URL;

    var css = document.createElement("link");
    css.rel = "stylesheet";
    css.crossOrigin = "anonymous";
    css.href = CSS_URL;
    document.head.appendChild(css);

    var root = document.getElementById("root");
    if (!root) {
      root = document.createElement("div");
      root.id = "root";
      document.body.insertBefore(root, document.body.firstChild);
    }

    var appScript = document.createElement("script");
    appScript.type = "module";
    appScript.crossOrigin = "anonymous";
    appScript.src = JS_URL;
    document.body.appendChild(appScript);

    if (!document.querySelector('script[src*="code.jivo.ru/widget/YZjrnFcJF2"]')) {
      var jivo = document.createElement("script");
      jivo.src = "https://code.jivo.ru/widget/YZjrnFcJF2";
      jivo.async = true;
      document.head.appendChild(jivo);
    }
  }

  function scheduleMount() {
    setTimeout(mount, 0);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", scheduleMount);
  } else {
    scheduleMount();
  }
})();
