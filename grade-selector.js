/* grade-selector.js - Compact collapsible 6-grade bar for Najmati platform */
(function () {
  if (window.__njGradeSelectorLoaded) return;
  window.__njGradeSelectorLoaded = true;

  const STORAGE_KEY = "nj_selected_grade";

  const GRADES = [
    { grade: 1, label: "الصف الأول", badge: "1م", accent: "#ec4899", soft: "#fdf2f8", gameMode: "coloring-starter" },
    { grade: 2, label: "الصف الثاني", badge: "2م", accent: "#8b5cf6", soft: "#f5f3ff", gameMode: "coloring-match" },
    { grade: 3, label: "الصف الثالث", badge: "3م", accent: "#0ea5e9", soft: "#f0f9ff", gameMode: "math-spelling-studio" },
    { grade: 4, label: "الصف الرابع", badge: "4م", accent: "#10b981", soft: "#ecfdf5", gameMode: "challenge-lab-4" },
    { grade: 5, label: "الصف الخامس", badge: "5م", accent: "#f59e0b", soft: "#fffbeb", gameMode: "challenge-lab-5" },
    { grade: 6, label: "الصف السادس", badge: "6م", accent: "#ef4444", soft: "#fef2f2", gameMode: "challenge-lab-6" }
  ];

  function readSavedGrade() {
    try {
      const raw = parseInt(localStorage.getItem(STORAGE_KEY) || "1", 10);
      if (raw >= 1 && raw <= 6) return raw;
    } catch (_) {}
    return 1;
  }

  let currentGrade = readSavedGrade();
  let isCollapsed = true;
  window.NJ_ACTIVE_GRADE = currentGrade;

  window.njGetGradeInfo = function (gradeNum) {
    const target = gradeNum || currentGrade;
    return GRADES.find((g) => g.grade === target) || GRADES[0];
  };

  function injectGradeStyles() {
    if (document.getElementById("njGradeBarStyles")) return;
    const style = document.createElement("style");
    style.id = "njGradeBarStyles";
    style.textContent = `
      #njGradesBarWrap {
        width: 100%;
        max-width: 960px;
        margin: 8px auto 10px;
        padding: 8px 12px;
        box-sizing: border-box;
        background: #ffffff;
        border: 1.5px solid #e2e8f0;
        border-radius: 16px;
        box-shadow: 0 4px 14px rgba(15, 23, 42, 0.04);
        direction: rtl;
        font-family: "Cairo", "Tajawal", system-ui, sans-serif;
        position: relative;
        z-index: 2;
      }
      .nj-compact-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        min-height: 34px;
      }
      .nj-compact-status {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 13px;
        font-weight: 900;
        padding: 4px 10px;
        border-radius: 999px;
        border: 1.5px solid currentColor;
      }
      .nj-toggle-grid-btn {
        border: 1.5px solid #cbd5e1;
        background: #f8fafc;
        color: #1e293b;
        border-radius: 999px;
        padding: 5px 12px;
        font-family: inherit;
        font-size: 12px;
        font-weight: 800;
        cursor: pointer;
      }
      .nj-grades-expanded {
        margin-top: 10px;
        padding-top: 10px;
        border-top: 1px dashed #e2e8f0;
      }
      .nj-grades-expanded[hidden] {
        display: none;
      }
      .nj-grades-grid {
        display: grid;
        grid-template-columns: repeat(6, minmax(0, 1fr));
        gap: 6px;
      }
      @media (max-width: 720px) {
        .nj-grades-grid {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }
      }
      .nj-grade-card {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 3px;
        padding: 8px 6px;
        border-radius: 14px;
        border: 1.5px solid #e2e8f0;
        background: #f8fafc;
        color: #1e293b;
        font-family: inherit;
        cursor: pointer;
        transition: transform 0.12s ease, border-color 0.12s ease, background-color 0.12s ease;
      }
      .nj-grade-card .nj-g-num {
        font-size: 11px;
        font-weight: 800;
        padding: 1px 7px;
        border-radius: 999px;
        background: rgba(15, 23, 42, 0.06);
      }
      .nj-grade-card .nj-g-name {
        font-size: 12.5px;
        font-weight: 900;
        line-height: 1.2;
      }
      .nj-grade-card.is-active {
        box-shadow: 0 4px 12px rgba(15, 23, 42, 0.08);
      }
    `;
    document.head.appendChild(style);
  }

  function syncCardsUI() {
    const info = window.njGetGradeInfo(currentGrade);
    const statusEl = document.getElementById("njCompactStatus");
    const expandedEl = document.getElementById("njGradesExpanded");
    const toggleBtn = document.getElementById("njToggleGridBtn");

    if (statusEl) {
      statusEl.textContent = `🎓 ${info.label}`;
      statusEl.style.color = info.accent;
      statusEl.style.backgroundColor = info.soft;
      statusEl.style.borderColor = info.accent;
    }

    if (expandedEl) {
      expandedEl.hidden = isCollapsed;
    }

    if (toggleBtn) {
      toggleBtn.textContent = isCollapsed ? "تغيير الصف" : "إغلاق";
    }

    document.querySelectorAll(".nj-grade-card").forEach((card) => {
      const gNum = parseInt(card.dataset.grade || "1", 10);
      const gInfo = window.njGetGradeInfo(gNum);
      const active = gNum === currentGrade;
      card.classList.toggle("is-active", active);
      card.setAttribute("aria-pressed", active ? "true" : "false");
      card.style.borderColor = active ? gInfo.accent : "#e2e8f0";
      card.style.backgroundColor = active ? gInfo.soft : "#f8fafc";
      card.style.color = active ? gInfo.accent : "#1e293b";
    });
  }

  function selectGrade(gradeNum) {
    if (gradeNum < 1 || gradeNum > 6) return;
    currentGrade = gradeNum;
    isCollapsed = true;
    window.NJ_ACTIVE_GRADE = currentGrade;
    try {
      localStorage.setItem(STORAGE_KEY, String(currentGrade));
    } catch (_) {}
    syncCardsUI();

    window.dispatchEvent(
      new CustomEvent("nj:grade-change", {
        detail: window.njGetGradeInfo(currentGrade)
      })
    );
  }

  function mountGradesBar() {
    if (document.getElementById("njGradesBarWrap")) {
      syncCardsUI();
      return;
    }

    const wrap = document.createElement("section");
    wrap.id = "njGradesBarWrap";
    wrap.setAttribute("aria-label", "اختيار الصف الدراسي");
    wrap.innerHTML = `
      <div class="nj-compact-bar">
        <span id="njCompactStatus" class="nj-compact-status">🎓 الصف الأول</span>
        <button type="button" id="njToggleGridBtn" class="nj-toggle-grid-btn">تغيير الصف</button>
      </div>
      <div id="njGradesExpanded" class="nj-grades-expanded" hidden>
        <div id="njGradesGrid" class="nj-grades-grid"></div>
      </div>
    `;

    wrap.querySelector("#njToggleGridBtn").addEventListener("click", () => {
      isCollapsed = !isCollapsed;
      syncCardsUI();
    });

    const grid = wrap.querySelector("#njGradesGrid");
    GRADES.forEach((g) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nj-grade-card";
      btn.dataset.grade = String(g.grade);
      btn.innerHTML = `<span class="nj-g-num">${g.badge}</span><span class="nj-g-name">${g.label}</span>`;
      btn.addEventListener("click", () => selectGrade(g.grade));
      grid.appendChild(btn);
    });

    const lockScreen = document.getElementById("lockScreen");
    const candidates = Array.from(document.querySelectorAll("main, .container, .app-shell, body > div"));
    const host = candidates.find((el) => {
      if (!el || el === lockScreen) return false;
      if (lockScreen && lockScreen.contains(el)) return false;
      const rect = el.getBoundingClientRect ? el.getBoundingClientRect() : { height: 0 };
      return rect.height > 80 || el.tagName === "MAIN";
    });

    if (host) {
      host.insertBefore(wrap, host.firstChild);
    } else if (document.body) {
      document.body.insertBefore(wrap, document.body.firstChild);
    }

    syncCardsUI();
  }

  function init() {
    injectGradeStyles();
    mountGradesBar();

    const observer = new MutationObserver(() => {
      if (!document.getElementById("njGradesBarWrap")) {
        mountGradesBar();
      }
    });
    if (document.body) {
      observer.observe(document.body, { childList: true, subtree: false });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
