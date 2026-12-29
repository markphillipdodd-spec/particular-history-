/*
  Interrelated Concepts sidebar for confession and creed pages.

  HOW IT WORKS
  Each page that loads this file looks itself up in the list below. If it has
  an entry, the page gets a left sidebar (a button strip on phones) styled like
  the "Three Covenants" menu. Pages with no entry are left exactly as they are.

  TO ADD A LINK
  Add a { name, href, desc } line to that page's list. Links are written
  relative to the page's own folder, so from texts/ a covenant page is
  "../covenants/covenant-of-redemption.html".

  TO GIVE ANOTHER PAGE A MENU
  Add a new entry using the key "texts/<page-file-name-without-.html>", then add
  <script src="../concepts.js" defer></script> before </body> on that page.
*/
(function () {
  // ===================== EDIT HERE =====================
  var CONCEPTS = {
    "texts/second-london-confession-1689": [
      {
        name: "The Covenant Framework",
        href: "../covenants/framework.html"
      },
      {
        name: "Covenant of Redemption",
        href: "../covenants/covenant-of-redemption.html"
      },
       {
        name: "Covenant of Works",
        href: "../covenants/adamic.html"
      },
       {
        name: "Covenant of Grace",
        href: "../covenants/new-covenant.html"
      }
    ]
  };
  // =================== END EDIT AREA ===================

  function pageKey() {
    var parts = location.pathname.replace(/\/+$/, "").split("/").filter(Boolean);
    var last = (parts.pop() || "").replace(/\.html$/, "");
    var folder = parts.pop() || "";
    return folder + "/" + last;
  }

  function make(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  function injectStyle() {
    var css = [
      ".wrap.has-concepts{max-width:1000px}",
      ".concept-layout{display:grid;grid-template-columns:220px minmax(0,1fr);gap:2.5rem;align-items:start}",
      ".concept-main{min-width:0}",
      ".concept-side{position:sticky;top:1rem;border:1px solid var(--gold-dim);border-radius:8px;padding:1.1rem 1.1rem .6rem}",
      ".concept-title{font-family:'IBM Plex Mono',monospace;font-size:.66rem;letter-spacing:.1em;text-transform:uppercase;color:var(--gold);margin-bottom:.8rem}",
      ".concept-link{display:block;text-decoration:none;padding:.7rem 0;border-top:1px solid var(--teal-dim)}",
      ".concept-title + .concept-link{border-top:none;padding-top:0}",
      ".concept-link .side-name{display:block;font-family:'Cormorant Garamond',serif;font-weight:600;font-size:1.1rem;color:var(--parchment)}",
      ".concept-link .side-desc{display:block;font-size:.8rem;color:var(--parchment-dim);margin-top:.15rem;line-height:1.45}",
      ".concept-link:hover .side-name,.concept-link:focus-visible .side-name{color:var(--gold)}",
      ".concept-link:focus-visible{outline:none}",
      "@media (max-width:760px){",
      ".concept-layout{grid-template-columns:1fr;gap:1.5rem}",
      ".concept-side{position:static;display:flex;flex-wrap:wrap;gap:.5rem;padding:.8rem}",
      ".concept-title{flex-basis:100%;margin-bottom:.2rem}",
      ".concept-link,.concept-title + .concept-link{flex:1 1 auto;border:1px solid var(--teal-dim);border-radius:6px;padding:.6rem .6rem;text-align:center}",
      ".concept-link .side-name{font-size:.95rem;line-height:1.2}",
      ".concept-link .side-desc{display:none}",
      "}"
    ].join("\n");
    var s = document.createElement("style");
    s.textContent = css;
    document.head.appendChild(s);
  }

  function openHashTarget() {
    if (location.hash.length < 2) return;
    var t = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!t) return;
    var d = t.closest("details");
    while (d) {
      d.open = true;
      d = d.parentElement ? d.parentElement.closest("details") : null;
    }
    t.scrollIntoView();
  }

  var items = CONCEPTS[pageKey()];
  if (!items || !items.length) return;

  var wrap = document.querySelector(".wrap");
  var head = wrap && wrap.querySelector(".page-head");
  if (!head || head.parentNode !== wrap) return;

  var foot = wrap.querySelector(".site-footer, footer");

  injectStyle();

  var side = make("aside", "concept-side");
  side.setAttribute("aria-label", "Interrelated concepts");
  side.appendChild(make("div", "concept-title", "Interrelated Concepts"));

  items.forEach(function (it) {
    var a = make("a", "concept-link");
    a.href = it.href;
    a.appendChild(make("span", "side-name", it.name));
    if (it.desc) a.appendChild(make("span", "side-desc", it.desc));
    side.appendChild(a);
  });

  var main = make("div", "concept-main");
  var node = head.nextSibling;
  while (node && node !== foot) {
    var next = node.nextSibling;
    if (node.tagName !== "SCRIPT") {
      main.appendChild(node);
    }
    node = next;
  }

  var layout = make("div", "concept-layout");
  layout.appendChild(side);
  layout.appendChild(main);

  if (foot) {
    wrap.insertBefore(layout, foot);
  } else {
    wrap.appendChild(layout);
  }
  wrap.classList.add("has-concepts");

  openHashTarget();
  window.addEventListener("hashchange", openHashTarget);
})();
