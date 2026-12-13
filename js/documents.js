
(() => {
  "use strict";

  // Új fájl felvételekor egy új objektumot adj ehhez a listához.
  const documents = [
    {
      name: "Everest2X – 2027-es A4 méretű plakát",
      path: "documents/Everest 2X 2027 plakát.png",
      type: "Kép · PNG",
      preview: "documents/Everest 2X 2027 plakát.webp",
      previewType: "image"
    },
    {
      name: "Everest2X – 2027-es A5 méretű miniplakát",
      path: "documents/Everest2x.jpg",
      type: "Kép · JPG",
      preview: "documents/Everest2x.webp",
      previewType: "image"
    },
    {
      name: "Everest2X weboldal QR-kódja",
      path: "QR/everest2x-hu-QR-384.png",
      type: "QR-kód 384x384 px · PNG",
      preview: "QR/everest2x-hu-QR-384.png",
      previewType: "image"
    }
  ];

  const list = document.getElementById("documents-list");
  if (!list) return;

  const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);

  const extensionOf = path =>
    (path.split("?")[0].split(".").pop() || "").toLowerCase();

  const iconFor = ext => ({
    pdf: "▤",
    png: "▧",
    jpg: "▧",
    jpeg: "▧",
    webp: "▧",
    gif: "▧",
    doc: "▤",
    docx: "▤",
    xls: "▦",
    xlsx: "▦",
    ppt: "▧",
    pptx: "▧",
    zip: "▣"
  })[ext] || "▤";

  if (!documents.length) return;

  // Előnézeti ablak stílusai
  const modalStyles = document.createElement("style");

  modalStyles.textContent = `
    .doc-modal-overlay {
      position: fixed;
      inset: 0;
      z-index: 99999;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
      background: rgba(0,0,0,.82);
      backdrop-filter: blur(4px);
    }

    .doc-modal-overlay.open {
      display: flex;
    }

    .doc-modal {
      position: relative;
      display: flex;
      flex-direction: column;
      width: min(1100px, 96vw);
      height: min(90vh, 950px);
      background: #fff;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 20px 70px rgba(0,0,0,.4);
    }

    .doc-modal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 18px;
      background: #202326;
      color: #fff;
      flex-shrink: 0;
    }

    .doc-modal-title {
      min-width: 0;
      font-weight: 700;
      overflow-wrap: anywhere;
    }

    .doc-modal-close {
      flex-shrink: 0;
      width: 38px;
      height: 38px;
      border: 0;
      border-radius: 7px;
      background: #e87522;
      color: #fff;
      font-size: 25px;
      line-height: 1;
      cursor: pointer;
    }

    .doc-modal-close:hover {
      background: #c65e16;
    }

    .doc-modal-body {
      flex: 1;
      min-height: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 12px;
      background: #292d30;
      overflow: auto;
    }

    .doc-modal-body img {
      display: block;
      max-width: 100%;
      max-height: 100%;
      width: auto;
      height: auto;
      object-fit: contain;
      margin: auto;
    }

    .doc-modal-body iframe {
      display: block;
      width: 100%;
      height: 100%;
      min-height: 300px;
      border: 0;
      background: #fff;
    }

    .document-preview-toggle {
      border: 0;
      background: transparent;
      color: #a94e12;
      font: inherit;
      font-weight: 700;
      cursor: pointer;
      padding: .5rem .2rem;
    }

    .document-preview-toggle:hover {
      text-decoration: underline;
    }

    @media(max-width:600px) {
      .doc-modal-overlay {
        padding: 8px;
      }

      .doc-modal {
        width: 100%;
        height: 92vh;
        border-radius: 9px;
      }

      .doc-modal-header {
        padding: 10px 12px;
      }

      .doc-modal-body {
        padding: 6px;
      }
    }
  `;

  document.head.appendChild(modalStyles);

  // Előnézeti ablak létrehozása
  const modal = document.createElement("div");

  modal.className = "doc-modal-overlay";

  modal.innerHTML = `
    <div class="doc-modal" role="dialog"
         aria-modal="true"
         aria-labelledby="doc-modal-title">

      <div class="doc-modal-header">
        <div class="doc-modal-title" id="doc-modal-title">
          Dokumentum előnézete
        </div>

        <button class="doc-modal-close"
                type="button"
                aria-label="Előnézet bezárása">×</button>
      </div>

      <div class="doc-modal-body"></div>
    </div>
  `;

  document.body.appendChild(modal);

  const modalBody = modal.querySelector(".doc-modal-body");
  const modalTitle = modal.querySelector(".doc-modal-title");
  const closeButton = modal.querySelector(".doc-modal-close");

  let previousFocus = null;

  function closeModal() {
    modal.classList.remove("open");
    modalBody.innerHTML = "";
    document.body.style.overflow = "";

    if (previousFocus) {
      previousFocus.focus();
    }
  }

  function openModal(doc, button) {
    previousFocus = button;

    modalTitle.textContent = doc.name;
    modalBody.innerHTML = "";

    const previewPath = doc.preview || doc.path;
    const previewExt = extensionOf(previewPath);

    if (doc.previewType === "image" ||
        ["png", "jpg", "jpeg", "webp", "gif"].includes(previewExt)) {

      const img = document.createElement("img");
      img.src = previewPath;
      img.alt = doc.name + " előnézete";
      modalBody.appendChild(img);

    } else if (previewExt === "pdf") {

      const iframe = document.createElement("iframe");
      iframe.src = previewPath + "#toolbar=1&navpanes=0";
      iframe.title = doc.name + " előnézete";
      modalBody.appendChild(iframe);

    } else {
      modalBody.textContent =
        "Ehhez a fájlhoz nem érhető el előnézet.";
    }

    modal.classList.add("open");
    document.body.style.overflow = "hidden";

    closeButton.focus();
  }

  closeButton.addEventListener("click", closeModal);

  modal.addEventListener("click", event => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });

  // Dokumentumkártyák létrehozása
  list.innerHTML = documents.map((doc, index) => {
    const path = escapeHtml(doc.path);
    const name = escapeHtml(doc.name);
    const type = escapeHtml(
      doc.type || extensionOf(doc.path).toUpperCase() || "Fájl"
    );

    const ext = extensionOf(doc.path);
    const previewPath = doc.preview ||
      (["png", "jpg", "jpeg", "webp", "gif", "pdf"].includes(ext)
        ? doc.path
        : "");

    return `
      <article class="document-card">

        <div class="document-main">

          <div class="document-icon" aria-hidden="true">
            ${iconFor(ext)}
          </div>

          <div>
            <div class="document-name">${name}</div>
            <div class="document-meta">${type}</div>
          </div>

        </div>

        <div class="document-actions">

          <a class="document-download"
             href="${path}"
             download>
            ↓ Letöltés
          </a>

          ${previewPath ? `
            <button
              class="document-preview-toggle"
              type="button"
              data-document-index="${index}">
              Előnézet
            </button>
          ` : ""}

        </div>

      </article>
    `;
  }).join("");

  // Előnézeti gombok eseményei
  list.querySelectorAll(".document-preview-toggle").forEach(button => {

    button.addEventListener("click", () => {

      const index = Number(button.dataset.documentIndex);
      const doc = documents[index];

      if (doc) {
        openModal(doc, button);
      }

    });

  });

})();
