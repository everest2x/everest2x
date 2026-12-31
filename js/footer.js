(() => {
  "use strict";

  const footer = document.getElementById("site-footer");

  if (!footer) return;

  const year = new Date().getFullYear();

  const yearText = year > 2026
    ? `2026-${year}`
    : String(year);

  footer.innerHTML = `
      <footer class="site-footer">

      <span>
        EVEREST<span class="brand-x">2X</span>
      </span>

      <span>
        Nem használunk sütiket. A látogatottságot a Cloudflare Web Analytics méri teljesen anonim, személyes adatok gyűjtése nélkül.
      </span>

      © ${yearText} Everest2X · Egy év, egy hegy.

    </footer>
  `;
})();
