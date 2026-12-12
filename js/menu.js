
(() => {
  "use strict";

  const links = [
    ["index.html", "⌂", "Kezdőlap"],
    ["turaleiras.html", "⌁", "Túraleírás"],
    ["alkalmazas.html", "▣", "Alkalmazás letöltése/telepítése<br>Regisztráció"],
    ["oklevel.html", "▤", "Oklevélnyomtatás"],
    ["reszidok.html", "◷", "Pro tipp - részidők"],
    ["rendszerkovetelmeny.html", "⚙", "Rendszerkövetelmény"],
    ["ranglista.html", "☷", "Ranglista"],
    ["eredmenyek-2026.html", "↗", "Eredmények-2026"],
    ["adatkezeles.html", "⌑", "Adatkezelési tájékoztató"],
    ["gyik.html", "?", "GyIK"],
    ["kapcsolat.html", "✉", "Kapcsolat"],
    ["dokumentumtar.html", "▤", "Dokumentumtár"]
  ];

  // A 2027-es eredmények menüpontja csak 2028. február 1-jétől látható.
  //const results2027Visible = new Date() >= new Date(2028, 1, 1, 0, 0, 0);
  const results2027Visible = new Date() >= new Date(2027, 9, 1, 0, 0, 0); // október 1. 00:00:00
  
  if (results2027Visible) {
    links.splice(8, 0, ["eredmenyek-2027.html", "↗", "Eredmények-2027"]);
  }

  const currentPage = location.pathname.split("/").pop() || "index.html";

  const navLinks = links.map(([href, icon, label]) => {
    const active = href === currentPage;
    return `<a class="nav-link${active ? " active" : ""}" href="${href}"${active ? ' aria-current="page"' : ""}><span class="nav-icon">${icon}</span> ${label}</a>`;
  }).join("");

  const mount = document.getElementById("site-menu");
  if (!mount) return;

  mount.innerHTML = `
    <header class="mobile-header">
      <a class="mobile-brand" href="index.html" aria-label="Everest2X – főoldal">
        <img src="images/logo/everest2x_logo.png" alt="Everest2X logó">
        <span>EVEREST<span class="brand-x">2X</span></span>
      </a>
      <button class="menu-toggle" type="button" aria-label="Menü megnyitása" aria-expanded="false" aria-controls="site-nav">
        <span></span><span></span><span></span>
      </button>
    </header>
    <div class="nav-backdrop" hidden></div>
    <aside class="sidebar" id="site-nav" aria-label="Fő navigáció">
      <a class="sidebar-brand" href="index.html">
        <img src="images/logo/everest2x_logo.png" alt="Everest2X">
        <span class="brand-name">EVEREST<span class="brand-x">2X</span></span>
        <span class="brand-tagline">Egy év, egy hegy.</span>
      </a>
      <div class="nav-heading">FELFEDEZÉS</div>
      <nav class="main-nav">${navLinks}</nav>
      <div class="sidebar-bottom"><span class="sidebar-motto">A csúcs nem vár. Indulj el!</span></div>
    </aside>`;

  const toggle = mount.querySelector(".menu-toggle");
  const sidebar = mount.querySelector(".sidebar");
  const backdrop = mount.querySelector(".nav-backdrop");

  const closeMenu = () => {
    sidebar.classList.remove("is-open");
    backdrop.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Menü megnyitása");
    document.body.classList.remove("menu-open");
  };

  toggle.addEventListener("click", () => {
    const opening = !sidebar.classList.contains("is-open");
    sidebar.classList.toggle("is-open", opening);
    backdrop.hidden = !opening;
    toggle.setAttribute("aria-expanded", String(opening));
    toggle.setAttribute("aria-label", opening ? "Menü bezárása" : "Menü megnyitása");
    document.body.classList.toggle("menu-open", opening);
  });

  backdrop.addEventListener("click", closeMenu);
  sidebar.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });
})();
