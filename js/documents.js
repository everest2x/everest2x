(() => {
  "use strict";

  // Új fájl felvételekor egy új objektumot adj ehhez a listához.
  // A path a GitHub-repón belüli elérési út legyen.
  // Kép: preview: "documents/plakat.webp" (elhagyható, ilyenkor maga a kép az előnézet)
  // PDF: preview: "documents/utmutato-elonezet.webp" (ajánlott elsőoldal-kép)
  // Egyéb fájl: preview nélkül csak fájlikon jelenik meg.
  const documents = [
    // Példa plakátra:
    // { name: "2027-es plakát", path: "documents/everest2x-plakat-2027.webp", type: "Plakát · WEBP", preview: "documents/everest2x-plakat-2027.webp" },
    // Példa PDF-re:
    // { name: "Használati útmutató", path: "documents/hasznalati-utmutato.pdf", type: "PDF dokumentum", preview: "documents/hasznalati-utmutato-elso-oldal.webp" }
    {
    name: "Everest2X – 2027-es A4 méretű plakát",
    path: "documents/2027 Plakát.jpg",
    type: "A4 Plakát BW · png",
    preview: "documents/2027 Plakát.jpg",
    previewType: "image"
    },
    {
    name: "Everest2X – 2027-es miniplakát",
    path: "documents/Everest2x.png",
    type: "Mini plakát · png",
    preview: "documents/Everest2x.png",
    previewType: "image"
  },
  {
    name: "Everest2X – Minta dokumentum",
    path: "documents/everest2x-minta-dokumentum.pdf",
    type: "Dokumentum · PDF",
    preview: "documents/everest2x-minta-dokumentum.pdf",
    previewType: "pdf"
  }
  ];


  const list = document.getElementById("documents-list");
  if (!list) return;

  const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  const extensionOf = path => (path.split("?")[0].split(".").pop() || "").toLowerCase();
  const iconFor = ext => ({
    pdf: "▤", png: "▧", jpg: "▧", jpeg: "▧", webp: "▧", gif: "▧",
    doc: "▤", docx: "▤", xls: "▦", xlsx: "▦", ppt: "▧", pptx: "▧", zip: "▣"
  })[ext] || "▤";

  if (!documents.length) return;

  list.innerHTML = documents.map((doc, index) => {
    const path = escapeHtml(doc.path);
    const name = escapeHtml(doc.name);
    const type = escapeHtml(doc.type || extensionOf(doc.path).toUpperCase() || "Fájl");
    const ext = extensionOf(doc.path);
    const previewPath = doc.preview || ((["png", "jpg", "jpeg", "webp", "gif", "pdf"].includes(ext)) ? doc.path : "");
    const isPdf = ext === "pdf";
    const preview = previewPath
      ? `<div class="document-preview" id="doc-preview-${index}">
           ${isPdf && !doc.preview
             ? `<iframe src="${path}#page=1&toolbar=0&navpanes=0" title="${name} – első oldal előnézet"></iframe>`
             : `<img src="${escapeHtml(previewPath)}" alt="${name} előnézete" loading="lazy">`}
           <p class="document-preview-note">Előnézet – a letöltéshez használd a gombot.</p>
         </div>`
      : "";
    return `<article class="document-card${previewPath ? " has-hover-preview" : ""}">
      <div class="document-main">
        <div class="document-icon" aria-hidden="true">${iconFor(ext)}</div>
        <div>
          <div class="document-name">${name}</div>
          <div class="document-meta">${type}</div>
        </div>
      </div>
      <div class="document-actions">
        <a class="document-download" href="${path}" download>↓ Letöltés</a>
        ${previewPath ? `<button class="document-preview-toggle" type="button" aria-expanded="false" aria-controls="doc-preview-${index}">Előnézet</button>` : ""}
      </div>
      ${preview}
    </article>`;
  }).join("");

  list.querySelectorAll(".document-preview-toggle").forEach(button => {
    button.addEventListener("click", () => {
      const card = button.closest(".document-card");
      const preview = card.querySelector(".document-preview");
      const isOpen = button.getAttribute("aria-expanded") === "true";
      preview.hidden = isOpen;
      button.setAttribute("aria-expanded", String(!isOpen));
      button.textContent = isOpen ? "Előnézet" : "Előnézet bezárása";
    });
  });

  list.querySelectorAll(".document-preview").forEach(preview => { preview.hidden = true; });
})();
