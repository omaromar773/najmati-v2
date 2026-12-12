/* games-studio.js - Standalone full Shape Coloring Game + auto-placement under Smart Inventor next to Study of 10 */
(function () {
  if (window.__njGamesStudioLoaded) return;
  window.__njGamesStudioLoaded = true;

  const PALETTE = [
    { shape: "heart", label: "قلب", color: "#fb7185" },
    { shape: "star", label: "نجمة", color: "#facc15" },
    { shape: "circle", label: "دائرة", color: "#4ade80" },
    { shape: "square", label: "مربع", color: "#60a5fa" },
    { shape: "triangle", label: "مثلث", color: "#fb923c" }
  ];

  const BOARD_SHAPES = [
    ["circle", "star", "square", "heart", "triangle", "circle"],
    ["star", "heart", "triangle", "circle", "square", "star"],
    ["square", "triangle", "heart", "star", "circle", "square"],
    ["heart", "circle", "square", "triangle", "star", "heart"]
  ];

  let selectedShape = PALETTE[0].shape;
  const coloredCells = {};

  function getShapeSymbol(shape) {
    const map = {
      heart: "♥",
      star: "★",
      circle: "●",
      square: "■",
      triangle: "▲"
    };
    return map[shape] || "●";
  }

  function getShapeColor(shape) {
    const found = PALETTE.find(function (p) {
      return p.shape === shape;
    });
    return found ? found.color : "#e2e8f0";
  }

  function ensureGameModal() {
    if (document.getElementById("njShapeGameModal")) return;

    const modal = document.createElement("div");
    modal.id = "njShapeGameModal";
    modal.style.cssText = [
      "position:fixed",
      "inset:0",
      "z-index:10060",
      "background:rgba(15,23,42,0.7)",
      "display:none",
      "align-items:center",
      "justify-content:center",
      "padding:14px"
    ].join(";");

    modal.innerHTML = `
      <div style="width:100%;max-width:440px;background:#fff8fb;border:3px solid #f9a8d4;border-radius:24px;padding:16px;box-shadow:0 20px 50px rgba(0,0,0,0.3);direction:rtl;font-family:'Cairo','Tajawal',sans-serif;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
          <strong style="font-size:16px;color:#831843;">🎨 لعبة تلوين الأشكال</strong>
          <button id="njGameCloseBtn" type="button" style="background:#ffe4e6;color:#9f1239;border:none;border-radius:10px;width:32px;height:32px;font-weight:900;cursor:pointer;">✕</button>
        </div>

        <p style="margin:0 0 10px;font-size:12.5px;color:#475569;font-weight:700;">اختر الشكل ولونه من الأعلى، ثم اضغط على الشكل المطابق في اللوحة:</p>

        <div id="njPaletteBar" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-bottom:12px;"></div>

        <div id="njShapeGrid" style="display:grid;grid-template-columns:repeat(6,1fr);gap:8px;background:#ffffff;border:2px dashed #f472b6;border-radius:18px;padding:12px;margin-bottom:12px;"></div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <span id="njGameScore" style="font-size:13px;font-weight:800;color:#be185d;">الملوّن: 0</span>
          <button id="njGameResetBtn" type="button" style="background:#f1f5f9;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;padding:6px 12px;font-size:12.5px;font-weight:800;cursor:pointer;">إعادة التلوين</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    document.getElementById("njGameCloseBtn").addEventListener("click", function () {
      modal.style.display = "none";
    });

    document.getElementById("njGameResetBtn").addEventListener("click", function () {
      Object.keys(coloredCells).forEach(function (k) {
        delete coloredCells[k];
      });
      renderBoard();
    });

    renderPalette();
    renderBoard();
  }

  function renderPalette() {
    const bar = document.getElementById("njPaletteBar");
    if (!bar) return;

    bar.innerHTML = PALETTE.map(function (item) {
      const active = selectedShape === item.shape;
      return `
        <button type="button" data-shape="${item.shape}" style="
          display:flex;align-items:center;gap:5px;padding:6px 10px;border-radius:12px;
          border:${active ? "2.5px solid #0f172a" : "1.5px solid #e2e8f0"};
          background:${item.color};color:#0f172a;font-weight:900;font-size:12.5px;cursor:pointer;
          transform:${active ? "scale(1.05)" : "scale(1)"};
        ">
          <span>${getShapeSymbol(item.shape)}</span>
          <span>${item.label}</span>
        </button>
      `;
    }).join("");

    bar.querySelectorAll("button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectedShape = btn.getAttribute("data-shape");
        renderPalette();
      });
    });
  }

  function renderBoard() {
    const grid = document.getElementById("njShapeGrid");
    const scoreEl = document.getElementById("njGameScore");
    if (!grid) return;

    let html = "";
    let totalCount = 0;
    let doneCount = 0;

    BOARD_SHAPES.forEach(function (row, rIdx) {
      row.forEach(function (shape, cIdx) {
        totalCount++;
        const key = rIdx + "_" + cIdx;
        const isDone = Boolean(coloredCells[key]);
        if (isDone) doneCount++;

        const bg = isDone ? getShapeColor(shape) : "#f8fafc";
        html += `
          <button type="button" data-key="${key}" data-shape="${shape}" style="
            aspect-ratio:1/1;border-radius:14px;border:2px solid #cbd5e1;
            background:${bg};color:#1e293b;font-size:20px;font-weight:900;
            display:flex;align-items:center;justify-content:center;cursor:pointer;
          ">
            ${getShapeSymbol(shape)}
          </button>
        `;
      });
    });

    grid.innerHTML = html;
    if (scoreEl) {
      scoreEl.textContent = "الملوّن: " + doneCount + " / " + totalCount;
    }

    grid.querySelectorAll("button").forEach(function (cell) {
      cell.addEventListener("click", function () {
        const key = cell.getAttribute("data-key");
        const cellShape = cell.getAttribute("data-shape");
        if (cellShape === selectedShape) {
          coloredCells[key] = true;
          renderBoard();
        }
      });
    });
  }

  function normalizeArabic(text) {
    return String(text || "")
      .replace(/[٠-٩]/g, function (d) {
        return String(d.charCodeAt(0) - 1632);
      })
      .replace(/\s+/g, " ")
      .trim();
  }

  function findTargetSlot() {
    const allEls = Array.from(document.querySelectorAll("button, a, div, span"));
    const smartInventor = allEls.find(function (el) {
      const t = normalizeArabic(el.textContent);
      return t.includes("المخترع الذكي") && el.offsetParent !== null && t.length < 45;
    });

    const studyTen = allEls.find(function (el) {
      const t = normalizeArabic(el.textContent);
      return (t.includes("مذاكرة من 10") || t.includes("مذاكرة من ١٠")) && el.offsetParent !== null && t.length < 45;
    });

    return { smartInventor: smartInventor, studyTen: studyTen };
  }

  function placeGameButton() {
    let btn = document.getElementById("njShapeGameChip");
    if (!btn) {
      btn = document.createElement("button");
      btn.id = "njShapeGameChip";
      btn.type = "button";
      btn.innerHTML = "🎨 تلوين الأشكال";
      btn.addEventListener("click", function () {
        ensureGameModal();
        document.getElementById("njShapeGameModal").style.display = "flex";
      });
    }

    const targets = findTargetSlot();

    if (targets.studyTen && targets.studyTen.parentElement) {
      btn.style.cssText = [
        "display:inline-flex",
        "align-items:center",
        "justify-content:center",
        "gap:6px",
        "background:#ec4899",
        "color:#ffffff",
        "border:none",
        "border-radius:12px",
        "padding:10px 14px",
        "font-size:13px",
        "font-weight:900",
        "box-shadow:0 4px 12px rgba(236,72,153,0.25)",
        "cursor:pointer",
        "margin-top:6px"
      ].join(";");
      if (targets.studyTen.nextElementSibling !== btn) {
        targets.studyTen.insertAdjacentElement("afterend", btn);
      }
      return;
    }

    if (targets.smartInventor && targets.smartInventor.parentElement) {
      btn.style.cssText = [
        "display:inline-flex",
        "align-items:center",
        "justify-content:center",
        "gap:6px",
        "background:#ec4899",
        "color:#ffffff",
        "border:none",
        "border-radius:12px",
        "padding:10px 14px",
        "font-size:13px",
        "font-weight:900",
        "box-shadow:0 4px 12px rgba(236,72,153,0.25)",
        "cursor:pointer",
        "margin-top:6px"
      ].join(";");
      if (targets.smartInventor.nextElementSibling !== btn) {
        targets.smartInventor.insertAdjacentElement("afterend", btn);
      }
      return;
    }

    if (!btn.parentElement) {
      btn.style.cssText = [
        "position:fixed",
        "bottom:84px",
        "left:14px",
        "z-index:840",
        "background:#ec4899",
        "color:#ffffff",
        "border:2px solid #ffffff",
        "border-radius:14px",
        "padding:8px 12px",
        "font-size:12.5px",
        "font-weight:900",
        "cursor:pointer"
      ].join(";");
      document.body.appendChild(btn);
    }
  }

  function init() {
    placeGameButton();
    const observer = new MutationObserver(placeGameButton);
    observer.observe(document.body, { childList: true, subtree: true });
    setTimeout(placeGameButton, 600);
    setTimeout(placeGameButton, 1500);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
