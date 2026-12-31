(() => {
  "use strict";

  const footer = document.getElementById("site-footer");

  if (!footer) return;

  const year = new Date().getFullYear();

  footer.innerHTML = `
    <footer class="site-footer">

      <span>
        EVEREST<span class="brand-x">2X</span>
      </span>

      <span>
        © 2026-${year} Everest2X · Egy év, egy hegy.
      </span>

      <a href="adatkezeles.html">
        Adatkezelési tájékoztató
      </a>

    </footer>
  `;
})();
