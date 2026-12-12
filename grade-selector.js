/* grade-selector.js - App-style floating button + popup drawer for Najmati */
(function () {
  if (window.__njGradeSelectorLoaded) return;
  window.__njGradeSelectorLoaded = true;

  const STORAGE_KEY = "nj_selected_grade";

  const GRADES = [
    { grade: 1, label: "الصف الأول", short: "الأول", badge: "1م", accent: "#ec4899", soft: "#fdf2f8", gameMode: "coloring-starter" },
    { grade: 2, label: "الصف الثاني", short: "الثاني", badge: "2م", accent: "#8b5cf6", soft: "#f5f3ff", gameMode: "coloring-match" },
    { grade: 3, label: "الصف الثالث", short: "الثالث", badge: "3م", accent: "#0ea5e9", soft: "#f0f9ff", gameMode: "math-spelling-studio" },
    { grade: 4, label: "الصف الرابع", short: "الرابع", badge: "4م", accent: "#10b981", soft: "#ecfdf5", gameMode: "challenge-lab-4" },
    { grade: 5, label: "الصف الخامس", short: "الخامس", badge: "5م", accent: "#f59e0b", soft: "#fffbeb", gameMode: "challenge-lab-5" },
    { grade: 6, label: "الصف السادس", short: "السادس", badge: "6م", accent: "#ef4444", soft: "#fef2f2", gameMode: "challenge-lab-6" }
  ];

  function readSavedGrade() {
    try {
      const raw = parseInt(localStorage.getItem(STORAGE_KEY) || "1", 10);
      if (raw >= 1 && raw <= 6) return raw;
    } catch (_) {}
    return 1;
  }

  let currentGrade = readSavedGrade();
  window.NJ_ACTIVE_GRADE = currentGrade;

  window.njGetGradeInfo = function (gradeNum) {
    const target = gradeNum || currentGrade;
    return GRADES.find((g) => g.grade === target) || GRADES[0];
  };

  function injectStyles() {
    if (document.getElementById("njGradePopupStyles")) return;
    const style = document.createElement("style");
    style.id = "njGradePopupStyles";
    style.textContent = `
      #njFloatingGradeBtn {
        position: fixed;
        bottom: 78px;
        left: 14px;
        z-index: 9990;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 9px 14px;
        border-radius: 999px;
        border: 2px solid #ec4899;
        background: #ffffff;
        color: #ec4899;
        font-family: "Cairo", "Tajawal", system-ui, sans-serif;
        font-size: 13px;
        font-weight: 900;
        box-shadow: 0 8px 22px rgba(15, 23, 42, 0.16);
        cursor: pointer;
        direction: rtl;
        touch-action: manipulation;
        transition: transform 0.15s ease, box-shadow 0.15s ease;
      }
      #njFloatingGradeBtn:active {
        transform: scale(0.95);
      }

      #njGradeBackdrop {
        position: fixed;
        inset: 0;
        z-index: 9998;
        background: rgba(15, 23, 42, 0.48);
        backdrop-filter: blur(3px);
        display: flex;
        align-items: flex-end;
        justify-content: center;
        padding: 14px;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.2s ease;
        direction: rtl;
        font-family: "Cairo", "Tajawal", system-ui, sans-serif;
      }
      #njGradeBackdrop.is-open {
        opacity: 1;
        pointer-events: auto;
      }

      .nj-grade-sheet {
        width: 100%;
        max-width: 440px;
        background: #ffffff;
        border-radius: 24px;
        padding: 18px 16px 20px;
        box-shadow: 0 20px 45px rgba(15, 23, 42, 0.25);
        transform: translateY(24px);
        transition: transform 0.22s ease;
      }
      #njGradeBackdrop.is-open .nj-grade-sheet {
        transform: translateY(0);
      }

      .nj-sheet-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 14px;
      }
      .nj-sheet-title {
        margin: 0;
        font-size: 16px;
        font-weight: 900;
        color: #0f172a;
      }
      .nj-sheet-close {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        border: none;
        background: #f1f5f9;
        color: #475569;
        font-size: 18px;
        font-weight: 800;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .nj-sheet-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
      }
      .nj-sheet-card {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 12px 14px;
        border-radius: 16px;
        border: 2px solid #e2e8f0;
        background: #f8fafc;
        color: #1e293b;
        font-family: inherit;
        cursor: pointer;
        touch-action: manipulation;
        transition: transform 0.12s ease, border-color 0.12s ease, background-color 0.12s ease;
      }
      .nj-sheet-card:active {
        transform: scale(0.97);
      }
      .nj-sheet-card .nj-g-name {
        font-size: 14px;
        font-weight: 900;
      }
      .nj-sheet-card .nj-g-badge {
        font-size: 11.5px;
        font-weight: 800;
        padding: 2px 8px;
        border-radius: 999px;
        background: rgba(15, 23, 42, 0.06);
      }
    `;
    document.head.appendChild(style);
  }

  function syncJourneyText(info) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const val = node.nodeValue || "";
      if (val.includes("رحلة الصف") && val.includes("المنهاج السوري")) {
        node.nodeValue = `رحلة ${info.label} — المنهاج السوري`;
      }
    }
  }

  function syncUI() {
    const info = window.njGetGradeInfo(currentGrade);
    const fab = document.getElementById("njFloatingGradeBtn");
    if (fab) {
      fab.innerHTML = `<span>🎓</span><span>${info.label}</span><span style="font-size:11px;opacity:0.75">▾</span>`;
      fab.style.borderColor = info.accent;
      fab.style.color = info.accent;
    }

    document.querySelectorAll(".nj-sheet-card").forEach((card) => {
      const gNum = parseInt(card.dataset.grade || "1", 10);
      const gInfo = window.njGetGradeInfo(gNum);
      const active = gNum === currentGrade;
      card.style.borderColor = active ? gInfo.accent : "#e2e8f0";
      card.style.backgroundColor = active ? gInfo.soft : "#f8fafc";
      card.style.color = active ? gInfo.accent : "#1e293b";
    });

    syncJourneyText(info);
  }

  function openSheet() {
    const backdrop = document.getElementById("njGradeBackdrop");
    if (backdrop) backdrop.classList.add("is-open");
  }

  function closeSheet() {
    const backdrop = document.getElementById("njGradeBackdrop");
    if (backdrop) backdrop.classList.remove("is-open");
  }

  function selectGrade(gradeNum) {
    if (gradeNum < 1 || gradeNum > 6) return;
    currentGrade = gradeNum;
    window.NJ_ACTIVE_GRADE = currentGrade;
    try {
      localStorage.setItem(STORAGE_KEY, String(currentGrade));
    } catch (_) {}

    syncUI();
    closeSheet();

    window.dispatchEvent(
      new CustomEvent("nj:grade-change", {
        detail: window.njGetGradeInfo(currentGrade)
      })
    );
  }

  function mountUI() {
    if (!document.getElementById("njFloatingGradeBtn")) {
      const fab = document.createElement("button");
      fab.id = "njFloatingGradeBtn";
      fab.type = "button";
      fab.setAttribute("aria-label", "تغيير الصف الدراسي");
      fab.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        openSheet();
      });
      document.body.appendChild(fab);
    }

    if (!document.getElementById("njGradeBackdrop")) {
      const backdrop = document.createElement("div");
      backdrop.id = "njGradeBackdrop";
      backdrop.innerHTML = `
        <div class="nj-grade-sheet" role="dialog" aria-modal="true" aria-label="اختر الصف الدراسي">
          <div class="nj-sheet-header">
            <h3 class="nj-sheet-title">🎓 اختر الصف الدراسي</h3>
            <button type="button" class="nj-sheet-close" id="njSheetCloseBtn" aria-label="إغلاق">×</button>
          </div>
          <div class="nj-sheet-grid" id="njSheetGrid"></div>
        </div>
      `;

      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeSheet();
      });

      backdrop.querySelector("#njSheetCloseBtn").addEventListener("click", closeSheet);

      const grid = backdrop.querySelector("#njSheetGrid");
      GRADES.forEach((g) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "nj-sheet-card";
        btn.dataset.grade = String(g.grade);
        btn.innerHTML = `<span class="nj-g-name">${g.label}</span><span class="nj-g-badge">${g.badge}</span>`;
        btn.addEventListener("click", () => selectGrade(g.grade));
        grid.appendChild(btn);
      });

      document.body.appendChild(backdrop);
    }

    syncUI();
  }

  function init() {
    injectStyles();
    mountUI();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
