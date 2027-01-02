
(() => {
  "use strict";

  // Közös menüadatbázis:
  // [hivatkozás, ikon, menüpont neve, csempe alcíme]

  const links = [
    ["index.html", "⌂", "Kezdőlap", "VISSZA A KEZDŐLAPRA"],
    ["turaleiras.html", "⌁", "Túraleírás", "ISMERD MEG"],
    ["teljesitesi-utmutato.html", "➤", "Teljesítési útmutató", "ÍGY TELJESÍTSD"],
    ["alkalmazas.html", "▣", "Alkalmazás letöltése/telepítése<br>Regisztráció", "KÉSZÜLJ FEL"],
    ["rendszerkovetelmeny.html", "⚙", "Rendszerkövetelmény", "TECHNIKAI TUDNIVALÓK"],
    ["oklevel.html", "▤", "Oklevélnyomtatás", "EMLÉK"],
    ["reszidok.html", "◷", "Pro tipp - részidők", "MÉRD AZ IDŐD"],
    ["ranglista.html", "☷", "Ranglista", "KÖVESD"],
    ["eredmenyek-2026.html", "↗", "Eredmények-2026", "EREDMÉNYEK"],
    ["egyeni-kod.html", "⚿", "Egyéni kód kezelése", "EGYÉNI KÓD"],
    ["regisztracio-felfuggesztese.html", "⊘", "Regisztráció felfüggesztése vagy törlése", "REGISZTRÁCIÓ"],
    ["adatkezeles.html", "⌑", "Adatkezelési tájékoztató", "ADATVÉDELEM"],
    ["gyik.html", "?", "GyIK", "SEGÍTSÉG"],
    ["kapcsolat.html", "✉", "Kapcsolat", "KAPCSOLAT"],
    ["dokumentumtar.html", "▤", "Dokumentumtár", "LETÖLTÉSEK"]
  ];

  // A 2027-es eredmények menüpontja
  // 2027. október 1-jén 00:00 órától látható.
  const results2027Visible =
    new Date() >= new Date(2027, 9, 1, 0, 0, 0);

  if (results2027Visible) {
    links.splice(8, 0, [
      "eredmenyek-2027.html",
      "↗",
      "Eredmények-2027",
      "EREDMÉNYEK"
    ]);
  }

  const currentPage =
    location.pathname.split("/").pop() || "index.html";

  // ==========================================
  // BAL OLDALI NAVIGÁCIÓ GENERÁLÁSA
  // ==========================================

  const mount = document.getElementById("site-menu");

  if (mount) {
    const navLinks = links.map(([href, icon, label]) => {
      const active = href === currentPage;

      return `
        <a class="nav-link${active ? " active" : ""}"
           href="${href}"
           ${active ? 'aria-current="page"' : ""}>
          <span class="nav-icon">${icon}</span> ${label}
        </a>
      `;
    }).join("");

    mount.innerHTML = `
      <header class="mobile-header">
        <a class="mobile-brand" href="index.html"
           aria-label="Everest2X – főoldal">
          <img src="images/logo/everest2x-logo-uj.png"
               alt="Everest2X logó">
        </a>

        <button class="menu-toggle" type="button"
                aria-label="Menü megnyitása"
                aria-expanded="false"
                aria-controls="site-nav">
          <span></span><span></span><span></span>
        </button>
      </header>

      <div class="nav-backdrop" hidden></div>

      <aside class="sidebar" id="site-nav"
             aria-label="Fő navigáció">

        <a class="sidebar-brand" href="index.html"
           aria-label="Everest2X – főoldal">
          <img src="images/logo/everest2x-logo-uj.png"
               alt="Everest2X logó">
        </a>

        <div class="nav-heading">FELFEDEZÉS</div>

        <nav class="main-nav">${navLinks}</nav>

        <div class="sidebar-bottom" align="left">
          <span class="sidebar-motto">
            A kihívás rólad szól. Indulj el!
          </span>
        </div>
      </aside>
    `;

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
      toggle.setAttribute(
        "aria-label",
        opening ? "Menü bezárása" : "Menü megnyitása"
      );

      document.body.classList.toggle("menu-open", opening);
    });

    backdrop.addEventListener("click", closeMenu);

    sidebar.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });
  }

  // ==========================================
  // FŐOLDALI CSEMPÉS MENÜ GENERÁLÁSA
  // ==========================================

  const quickMenu = document.getElementById("quick-menu");

  if (quickMenu) {
    quickMenu.innerHTML = links.map(
      ([href, icon, label, subtitle], index) => {

        const number = String(index + 1).padStart(2, "0");

        // A bal oldali menüben a sortörés megmarad,
        // a csempén viszont egysoros lesz a menüpont neve.
        const tileLabel = label.replace(/<br\s*\/?>/gi, " ");

        return `
          <a class="quick-card" href="${href}">
            <span class="quick-icon">${icon}</span>
            <span class="quick-number">
              ${number} / ${subtitle}
            </span>
            <strong>${tileLabel}</strong>
            <span class="quick-arrow">↗</span>
          </a>
        `;
      }
    ).join("");
  }

})();
