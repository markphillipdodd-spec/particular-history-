(function () {
  // ===================== EDIT HERE =====================
  var CONCEPTS = {
    "texts/second-london-confession-1689": [
      {
        name: "Covenant of Redemption",
        href: "../covenants/covenant-of-redemption.html",
        desc: "The eternal agreement between the Father and the Son to redeem a people."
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
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  }

  function injectStyle() {
    var css = [
      ".wrap.has-concepts{max-width:1000px}",
      ".concept-layout{display:grid;grid-template-columns:220px minmax(0,1fr);gap:2.5rem;align-items:start}",
      ".concept-main{min-width:0}",
      ".concept-side{position:sticky;top:1rem;border:1px solid var(--gold-dim);border-radius:8px;padding:1.1rem 1.1rem .6rem}",
      ".concept-title{font-family:'IBM Plex Mono',monospace;font-size:.66rem;letter-spacing:.1em;text-transform:uppercase;color:var(--gold);margin-bottom:.8rem}",
      ".concept-link{display:block;text-decoration:none;padding:.7rem 0;border-top:1px solid var(--teal-dim)}",
      ".concept-title+.concept-link{border-top:none;padding-top:0}",
      ".concept-link .side-name{display:block;font-family:'Cormorant Garamond',serif;font-weight:600;font-size:1.1rem;color:var(--parchment)}",
      ".concept-link .side-desc{display:block;font-size:.8rem;color:var(--parchment-dim);margin-top:.15rem;line-height:1.45}",
      ".concept-link:hover .side-name,.concept-link:focus-visible .side-name{color:var(--gold)}",
      ".concept-link:focus-visible{outline:none}",
      "@media (max-width:760px){",
      ".concept-layout{grid-template-columns:1fr;gap:1.5rem}",
      ".concept-side{position:static;display:flex;flex-wrap:wrap;gap:.5rem;padding:.8rem}",
      ".concept-title{flex-basis:100%;margin-bottom:.2rem}",
      ".concept-link,.concept-title+.concept-link{flex:1 1 auto;border:1px solid var(--teal-dim);border-radius:6px;padding:.6rem;text-align:center}",
      ".concept-link .side-name{font-size:.95rem;line-height:1.2}",
      ".concept-link .side-desc{display:none}",
      "}"
    ].join("\n");

    var style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);
  }

  function openHashTarget() {
    if (location.hash.length < 2) return;
    var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!target) return;
    var details = target.closest("details");
    while (details) {
      details.open = true;
      details = details.parentElement ? details.parentElement.closest("details") : null;
    }
    target.scrollIntoView();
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

  items.forEach(function (item) {
    var link = make("a", "concept-link");
    link.href = item.href;
    link.appendChild(make("span", "side-name", item.name));
    if (item.desc) link.appendChild(make("span", "side-desc", item.desc));
    side.appendChild(link);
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
