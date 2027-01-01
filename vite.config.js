import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

const GH_PAGES_BASE = 'https://futec805.github.io/goldtour-website/'

function goldtourEmbedLoaderPlugin() {
  return {
    name: 'goldtour-embed-loader',
    closeBundle() {
      const distDir = path.resolve('dist')
      const indexPath = path.join(distDir, 'index.html')
      if (!fs.existsSync(indexPath)) return

      const html = fs.readFileSync(indexPath, 'utf8')
      const cssMatch = html.match(/href="([^"]*assets\/index-[^"]+\.css)"/)
      const jsMatch = html.match(/src="([^"]*assets\/index-[^"]+\.js)"/)
      if (!cssMatch || !jsMatch) return

      const toAbs = (u) =>
        u.startsWith('http') ? u : `${GH_PAGES_BASE}${u.replace(/^\/?(goldtour-website\/)?/, '')}`

      const cssUrl = toAbs(cssMatch[1])
      const jsUrl = toAbs(jsMatch[1])
      const faviconUrl = `${GH_PAGES_BASE}images/logo.png`

      const preloadMatches = [...html.matchAll(/<link[^>]+rel="modulepreload"[^>]+href="([^"]+)"/g)]
      const preloadUrls = preloadMatches.map((m) => toAbs(m[1]))
      if (!preloadUrls.includes(jsUrl)) {
        preloadUrls.unshift(jsUrl)
      }

      const loaderJs = `(function () {
  if (window.__GOLDTOUR_SPA_MOUNTED__) return;
  window.__GOLDTOUR_SPA_MOUNTED__ = true;

  var CSS_URL = ${JSON.stringify(cssUrl)};
  var JS_URL = ${JSON.stringify(jsUrl)};
  var PRELOAD_URLS = ${JSON.stringify(preloadUrls)};
  var FAVICON_URL = ${JSON.stringify(faviconUrl)};
  var FONTS_URL = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Montserrat:wght@600;700;800;900&display=swap";

  var cssReady = false;
  var appReady = Boolean(window.__GOLDTOUR_APP_READY__);
  var domMounted = false;
  var revealed = false;

  // 1. Immediate cloak so legacy Joomla markup and SSR fallback text NEVER flash on reload
  var docEl = document.documentElement;
  docEl.classList.add("gt-js", "gt-booting");

  var bootStyle = document.createElement("style");
  bootStyle.id = "gt-boot-style";
  bootStyle.textContent =
    "html.gt-js #root .gt-ssr-seo{display:none!important}" +
    "html.gt-booting,html.gt-booting body{margin:0!important;padding:0!important;background:#0B1120!important}" +
    "html.gt-booting header.trvtmpl-header,html.gt-booting footer,html.gt-booting .trvtmpl-footer,html.gt-booting .trvtmpl-overlay{display:none!important}" +
    "#gt-boot-splash{position:fixed;inset:0;z-index:2147483640;display:flex;flex-direction:column;align-items:center;justify-content:center;background:linear-gradient(135deg,#042f2e 0%,#0f172a 52%,#0b1120 100%);transition:opacity .2s ease-out,visibility .2s ease-out}" +
    "#gt-boot-splash.gt-splash-hide{opacity:0;visibility:hidden;pointer-events:none}" +
    "#gt-boot-ring{width:38px;height:38px;border-radius:9999px;border:3px solid rgba(245,158,11,.22);border-top-color:#f59e0b;animation:gt-spin .75s linear infinite}" +
    "@keyframes gt-spin{to{transform:rotate(360deg)}}";
  (document.head || docEl).appendChild(bootStyle);

  function ensureSplash() {
    if (!document.body || document.getElementById("gt-boot-splash") || revealed) return;
    var splash = document.createElement("div");
    splash.id = "gt-boot-splash";
    splash.setAttribute("aria-hidden", "true");
    var ring = document.createElement("div");
    ring.id = "gt-boot-ring";
    splash.appendChild(ring);
    document.body.appendChild(splash);
  }
  ensureSplash();

  // 2. Start downloading Fonts, Tailwind CSS, and JS module chunks immediately in parallel
  function addHeadLink(rel, href, crossOrigin) {
    var l = document.createElement("link");
    l.rel = rel;
    l.href = href;
    if (crossOrigin !== undefined) l.crossOrigin = crossOrigin;
    (document.head || docEl).appendChild(l);
    return l;
  }

  addHeadLink("preconnect", "https://fonts.googleapis.com");
  addHeadLink("preconnect", "https://fonts.gstatic.com", "anonymous");
  addHeadLink("stylesheet", FONTS_URL);

  for (var p = 0; p < PRELOAD_URLS.length; p++) {
    addHeadLink("modulepreload", PRELOAD_URLS[p], "anonymous");
  }

  var css = document.createElement("link");
  css.rel = "stylesheet";
  css.crossOrigin = "anonymous";
  css.onload = function () {
    cssReady = true;
    tryReveal();
  };
  css.onerror = function () {
    cssReady = true;
    tryReveal();
  };
  css.href = CSS_URL;
  (document.head || docEl).appendChild(css);

  function loadThirdPartyDeferred() {
    setTimeout(function () {
      if (!document.querySelector('script[src*="code.jivo.ru/widget/YZjrnFcJF2"]')) {
        var jivo = document.createElement("script");
        jivo.src = "https://code.jivo.ru/widget/YZjrnFcJF2";
        jivo.async = true;
        (document.head || docEl).appendChild(jivo);
      }
      if (!window.__GOLDTOUR_YM_LOADED__) {
        window.__GOLDTOUR_YM_LOADED__ = true;
        (function (m, e, t, r, i, k, a) {
          m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
          m[i].l = 1 * new Date();
          for (var j = 0; j < document.scripts.length; j++) {
            if (document.scripts[j].src === r) { return; }
          }
          k = e.createElement(t); a = e.getElementsByTagName(t)[0];
          k.async = 1; k.src = r; a.parentNode.insertBefore(k, a);
        })(window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
        window.ym(116689036, "init", {
          clickmap: true,
          trackLinks: true,
          accurateTrackBounce: true,
          webvisor: true
        });
      }
    }, 1200);
  }

  function revealApp() {
    if (revealed) return;
    revealed = true;

    docEl.classList.remove("gt-booting");
    docEl.style.setProperty("font-size", "16px", "important");

    if (document.body) {
      document.body.id = "";
      document.body.className = "bg-white text-slate-900";
      document.body.style.setProperty("display", "block", "important");
      document.body.style.margin = "0";
      document.body.style.padding = "0";
    }

    var earlyCloak = document.getElementById("gt-early-cloak");
    if (earlyCloak && earlyCloak.parentNode) earlyCloak.parentNode.removeChild(earlyCloak);

    var hideTag = document.getElementById("gt-hide-joomla");
    if (hideTag && hideTag.parentNode) hideTag.parentNode.removeChild(hideTag);

    var splash = document.getElementById("gt-boot-splash");
    if (splash) {
      splash.classList.add("gt-splash-hide");
      setTimeout(function () {
        if (splash.parentNode) splash.parentNode.removeChild(splash);
      }, 240);
    }

    loadThirdPartyDeferred();
  }

  function tryReveal() {
    if (cssReady && appReady && domMounted) {
      revealApp();
    }
  }

  window.addEventListener("goldtour:ready", function () {
    appReady = true;
    tryReveal();
  });

  // Safety fallback so splash never stays up even on slow/flaky connections
  setTimeout(function () {
    cssReady = true;
    appReady = true;
    if (domMounted) revealApp();
  }, 2400);

  // 3. Clean legacy Joomla DOM wrappers & mount React entry module
  function mount() {
    ensureSplash();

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

    var existingRoot = document.getElementById("root");
    if (existingRoot) {
      var ssrSeo = existingRoot.querySelector(".gt-ssr-seo");
      if (ssrSeo && ssrSeo.parentNode) ssrSeo.parentNode.removeChild(ssrSeo);
      if (existingRoot.parentNode !== document.body) {
        document.body.insertBefore(existingRoot, document.body.firstChild);
      }
    }

    var children = Array.prototype.slice.call(document.body.children);
    for (var j = 0; j < children.length; j++) {
      var el = children[j];
      var tag = (el.tagName || "").toUpperCase();
      if (
        tag === "SCRIPT" ||
        tag === "STYLE" ||
        tag === "LINK" ||
        el.id === "root" ||
        el.id === "gt-boot-splash" ||
        tag === "JDIV" ||
        (el.id && el.id.indexOf("jdiv") === 0)
      ) {
        continue;
      }
      el.style.setProperty("display", "none", "important");
      el.setAttribute("aria-hidden", "true");
    }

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
    setMeta("name", "yandex-verification", "f16723bde17fbb15");
    setMeta("name", "google-site-verification", "kUaHhxbo1u3TvBoD8pB-KwAr41TbRc1JYS1_3QOaMns");
    setMeta("name", "description", "Туристическое агентство «Золотой тур» (г. Кстово, ул. Чванова, д. 26). Онлайн-поиск и горящие туры из Нижнего Новгорода и Москвы по 80+ туроператорам: Турция, Египет, ОАЭ, Таиланд, Мальдивы, Хайнань. 0% скрытых комиссий.");
    setMeta("name", "robots", "index, follow, max-image-preview:large, max-snippet:-1");
    setMeta("name", "theme-color", "#0B1120");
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

    domMounted = true;
    if (window.__GOLDTOUR_APP_READY__) appReady = true;
    tryReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
`
      fs.writeFileSync(path.join(distDir, 'embed-loader.js'), loaderJs, 'utf8')
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  base: command === 'build' ? GH_PAGES_BASE : '/',
  plugins: [react(), tailwindcss(), goldtourEmbedLoaderPlugin()],
  server: {
    host: true,
    allowedHosts: true,
  },
  preview: {
    host: true,
    allowedHosts: true,
  },
}))
