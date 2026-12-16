/* Comportements communs : menu mobile, sous-navigation, contacts */
(function () {
  var THEMES = {
    mixite:       { label: "Mixité & inclusion",    color: "var(--c-mixite)",       page: "mixite.html" },
    nourriture:   { label: "Nourriture",            color: "var(--c-nourriture)",   page: "nourriture.html" },
    biodiversite: { label: "Biodiversité",          color: "var(--c-biodiversite)", page: "biodiversite.html" },
    climat:       { label: "Adaptation climatique", color: "var(--c-climat)",       page: "climat.html" },
    dechets:      { label: "Déchets",               color: "var(--c-dechets)",      page: "dechets.html", dark: true },
    mobilite:     { label: "Mobilité",              color: "var(--c-mobilite)",     page: "mobilite.html" },
    charte:       { label: "Charte",                color: "var(--c-charte)",       page: "charte.html", dark: true }
  };

  /* Menu mobile */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
    });
  }

  /* Sous-navigation : surligne la section visible */
  var links = document.querySelectorAll(".subnav a");
  if (links.length && "IntersectionObserver" in window) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          var a = map[e.target.id];
          links.forEach(function (l) { if (l !== a) l.classList.remove("active"); });
          if (a && !a.classList.contains("active")) {
            a.classList.add("active");
            var bar = a.parentNode; /* défilement horizontal du sous-menu seulement, jamais de la page */
            var target = bar.scrollLeft + (a.getBoundingClientRect().left - bar.getBoundingClientRect().left) - (bar.clientWidth - a.offsetWidth) / 2;
            bar.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
          }
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) obs.observe(s); });
  }

  /* Contacts */
  function esc(s) { return String(s || "").replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function card(c, showTheme) {
    var main = THEMES[c.themes[0]] || {};
    var html = '<article class="contact' + (c.todo ? " todo" : "") + '" style="--c:' + main.color + '">';
    if (c.todo) html += '<span class="todo-label">À compléter</span>';
    html += '<span class="kind">' + esc(c.type) + (c.lieu ? " · " + esc(c.lieu) : "") + "</span>";
    html += "<h3>" + esc(c.nom) + "</h3>";
    html += '<span class="tag ' + (c.statut === "Fournisseur" ? "tag--existant" : "tag--proposition") + '">' + esc(c.statut) + "</span>";
    html += "<p>" + esc(c.role) + "</p>";
    if (showTheme) {
      html += '<div style="display:flex;flex-wrap:wrap;gap:6px">';
      c.themes.forEach(function (t) {
        var th = THEMES[t]; if (!th) return;
        html += '<a class="theme-pill' + (th.dark ? " dark" : "") + '" style="--c:' + th.color + ';text-decoration:none" href="' + th.page + '#contacts">' + th.label + "</a>";
      });
      html += "</div>";
    }
    var l = [];
    if (c.site) l.push('<a href="' + esc(c.site) + '" target="_blank" rel="noopener">' + esc(c.site.replace(/^https?:\/\//, "").replace(/\/$/, "")) + "</a>");
    if (c.email) l.push('<a href="mailto:' + esc(c.email) + '">' + esc(c.email) + "</a>");
    if (c.tel) l.push("<span>" + esc(c.tel) + "</span>");
    if (l.length) html += '<div class="links">' + l.join("") + "</div>";
    return html + "</article>";
  }

  var list = window.CONTACTS || [];

  /* Page thème : <div class="contacts" data-theme="mixite"></div> */
  document.querySelectorAll(".contacts[data-theme]").forEach(function (box) {
    var t = box.getAttribute("data-theme");
    var items = list.filter(function (c) { return c.themes.indexOf(t) !== -1; });
    items.sort(function (a, b) { return (a.todo - b.todo) || (a.themes.length - b.themes.length); });
    box.innerHTML = items.map(function (c) { return card(c, false); }).join("") ||
      "<p>Aucun contact pour l'instant.</p>";
  });

  /* Annuaire général */
  var all = document.querySelector(".contacts[data-all]");
  if (all) {
    var current = "tous", q = "";
    var filters = document.querySelector(".filters");
    var search = document.querySelector(".search");
    var count = document.querySelector("[data-count]");
    var btns = '<button type="button" data-f="tous" aria-pressed="true">Tous</button>';
    Object.keys(THEMES).forEach(function (k) { btns += '<button type="button" data-f="' + k + '" aria-pressed="false">' + THEMES[k].label + "</button>"; });
    filters.innerHTML = btns;
    var draw = function () {
      var items = list.filter(function (c) {
        var okT = current === "tous" || c.themes.indexOf(current) !== -1;
        var okQ = !q || (c.nom + " " + c.role + " " + c.type + " " + c.lieu).toLowerCase().indexOf(q) !== -1;
        return okT && okQ;
      });
      all.innerHTML = items.map(function (c) { return card(c, true); }).join("") || "<p>Aucun contact ne correspond.</p>";
      if (count) count.textContent = items.length + " contact" + (items.length > 1 ? "s" : "");
    };
    filters.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      current = b.getAttribute("data-f");
      filters.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      draw();
    });
    if (search) search.addEventListener("input", function () { q = search.value.trim().toLowerCase(); draw(); });
    var hash = location.hash.slice(1);
    if (THEMES[hash]) { current = hash; filters.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x.getAttribute("data-f") === hash); }); }
    draw();
  }
})();
