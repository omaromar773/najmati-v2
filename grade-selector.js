/* grade-selector.js - 6-grade selector bar for Najmati platform */
(function () {
  if (window.__njGradeSelectorLoaded) return;
  window.__njGradeSelectorLoaded = true;

  const STORAGE_KEY = "nj_selected_grade";

  const GRADES = [
    { grade: 1, label: "الصف الأول", short: "الأول", badge: "م1", accent: "#ec4899", soft: "#fdf2f8", gameMode: "coloring-starter" },
    { grade: 2, label: "الصف الثاني", short: "الثاني", badge: "م2", accent: "#8b5cf6", soft: "#f5f3ff", gameMode: "coloring-match" },
    { grade: 3, label: "الصف الثالث", short: "الثالث", badge: "م3", accent: "#0ea5e9", soft: "#f0f9ff", gameMode: "math-spelling-studio" },
    { grade: 4, label: "الصف الرابع", short: "الرابع", badge: "م4", accent: "#10b981", soft: "#ecfdf5", gameMode: "challenge-lab-4" },
    { grade: 5, label: "الصف الخامس", short: "الخامس", badge: "م5", accent: "#f59e0b", soft: "#fffbeb", gameMode: "challenge-lab-5" },
    { grade: 6, label: "الصف السادس", short: "السادس", badge: "م6", accent: "#ef4444", soft: "#fef2f2", gameMode: "challenge-lab-6" }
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

  function injectGradeStyles() {
    if (document.getElementById("njGradeBarStyles")) return;
    const style = document.createElement("style");
    style.id = "njGradeBarStyles";
    style.textContent = `
      #njGradesBarWrap {
        width: 100%;
        max-width: 960px;
        margin: 12px auto 14px;
        padding: 12px 14px;
        box-sizing: border-box;
        background: #ffffff;
        border: 2px solid #e2e8f0;
        border-radius: 22px;
        box-shadow: 0 8px 24px rgba(15, 23, 42, 0.05);
        direction: rtl;
        font-family: "Cairo", "Tajawal", system-ui, sans-serif;
      }
      .nj-grades-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex-wrap: wrap;
        margin-bottom: 10px;
      }
      .nj-grades-title {
        margin: 0;
        font-size: 14.5px;
        font-weight: 900;
        color: #1e293b;
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .nj-grades-active-pill {
        font-size: 12.5px;
        font-weight: 800;
        padding: 4px 12px;
        border-radius: 999px;
        border: 1.5px solid currentColor;
        background: #fdf2f8;
        color: #be185d;
      }
      .nj-grades-grid {
        display: grid;
        grid-template-columns: repeat(6, minmax(0, 1fr));
        gap: 8px;
      }
      @media (max-width: 720px) {
        .nj-grades-grid {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }
      }
      @media (max-width: 400px) {
        .nj-grades-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
      .nj-grade-card {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        padding: 10px 8px;
        border-radius: 16px;
        border: 2px solid #e2e8f0;
        background: #f8fafc;
        color: #1e293b;
        font-family: inherit;
        cursor: pointer;
        transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease, background-color 0.15s ease;
      }
      .nj-grade-card:hover {
        transform: translateY(-2px);
      }
      .nj-grade-card .nj-g-num {
        font-size: 11.5px;
        font-weight: 800;
        padding: 2px 8px;
        border-radius: 999px;
        background: rgba(15, 23, 42, 0.06);
      }
      .nj-grade-card .nj-g-name {
        font-size: 13.5px;
        font-weight: 900;
        line-height: 1.25;
      }
      .nj-grade-card.is-active {
        transform: translateY(-2px);
        box-shadow: 0 8px 18px rgba(15, 23, 42, 0.1);
      }
    `;
    document.head.appendChild(style);
  }

  function syncCardsUI() {
    const info = window.njGetGradeInfo(currentGrade);
    const pill = document.getElementById("njGradesActivePill");
    if (pill) {
      pill.textContent = `المحدد الآن: ${info.label}`;
      pill.style.color = info.accent;
      pill.style.backgroundColor = info.soft;
      pill.style.borderColor = info.accent;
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

  function findMountTarget() {
    if (document.getElementById("njGradesBarWrap")) {
      return document.getElementById("njGradesBarWrap");
    }

    const wrap = document.createElement("section");
    wrap.id = "njGradesBarWrap";
    wrap.setAttribute("aria-label", "اختيار الصف الدراسي");
    wrap.innerHTML = `
      <div class="nj-grades-header">
        <h2 class="nj-grades-title">🎓 اختر الصف الدراسي</h2>
        <span id="njGradesActivePill" class="nj-grades-active-pill">المحدد الآن: الصف الأول</span>
      </div>
      <div id="njGradesGrid" class="nj-grades-grid"></div>
    `;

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
    return wrap;
  }

  function init() {
    injectGradeStyles();
    findMountTarget();
    syncCardsUI();

    const observer = new MutationObserver(() => {
      if (!document.getElementById("njGradesBarWrap")) {
        findMountTarget();
      } else {
        syncCardsUI();
      }
    });
    if (document.body) {
      observer.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
