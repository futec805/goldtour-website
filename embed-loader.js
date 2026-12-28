(function () {
  if (window.__GOLDTOUR_SPA_MOUNTED__) return;
  window.__GOLDTOUR_SPA_MOUNTED__ = true;

  var CSS_URL = "https://futec805.github.io/goldtour-website/assets/index-BQYlhJ7r.css";
  var JS_URL = "https://futec805.github.io/goldtour-website/assets/index-BMnFM944.js";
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

    document.title = "Золотой тур — Туристическое агентство | Gold Tour Travel Agency";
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
