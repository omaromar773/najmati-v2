/* grade-selector.js v7 - Bulletproof 2-button bottom bar + Options & Grades popup */
(function () {
  if (window.__njUnifiedNavV7) return;
  window.__njUnifiedNavV7 = true;

  const STORAGE_KEY = "nj_selected_grade";
  const NAV_KEYWORDS = ["الدروس", "المخترع", "نجمون", "العبقري", "المراجعة", "الأم", "التسويق"];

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
  let capturedItems = [];
  let lessonsOriginalBtn = null;
  window.NJ_ACTIVE_GRADE = currentGrade;

  window.njGetGradeInfo = function (gradeNum) {
    const target = gradeNum || currentGrade;
    return GRADES.find((g) => g.grade === target) || GRADES[0];
  };

  function injectStyles() {
    if (document.getElementById("njUnifiedNavStylesV7")) return;
    const style = document.createElement("style");
    style.id = "njUnifiedNavStylesV7";
    style.textContent = `
      .nj-hidden-original-nav {
        display: none !important;
        visibility: hidden !important;
        pointer-events: none !important;
      }

      #njCleanBottomBar {
        position: fixed !important;
        bottom: 0 !important;
        left: 0 !important;
        right: 0 !important;
        z-index: 2147483000 !important;
        background: #ffffff !important;
        border-top: 2px solid #e2e8f0 !important;
        box-shadow: 0 -8px 24px rgba(15, 23, 42, 0.12) !important;
        padding: 10px 14px calc(10px + env(safe-area-inset-bottom, 0px)) !important;
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        gap: 12px !important;
        direction: rtl !important;
        font-family: "Cairo", "Tajawal", system-ui, sans-serif !important;
      }

      .nj-bar-btn {
        flex: 1;
        max-width: 220px;
        height: 48px;
        border-radius: 16px;
        border: 2px solid #e2e8f0;
        background: #f8fafc;
        color: #0f172a;
        font-family: inherit;
        font-size: 15px;
        font-weight: 900;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        cursor: pointer;
        touch-action: manipulation;
      }
      .nj-bar-btn.is-primary {
        background: linear-gradient(135deg, #4f46e5, #6366f1);
        color: #ffffff;
        border-color: transparent;
        box-shadow: 0 6px 16px rgba(79, 70, 229, 0.28);
      }

      #njOptionsBackdrop {
        position: fixed !important;
        inset: 0 !important;
        z-index: 2147483600 !important;
        background: rgba(15, 23, 42, 0.55) !important;
        backdrop-filter: blur(3px);
        display: none;
        align-items: flex-end;
        justify-content: center;
        padding: 12px;
        direction: rtl;
        font-family: "Cairo", "Tajawal", system-ui, sans-serif;
      }
      #njOptionsBackdrop.is-open {
        display: flex !important;
      }

      .nj-options-sheet {
        width: 100%;
        max-width: 480px;
        max-height: 82vh;
        overflow-y: auto;
        background: #ffffff;
        border-radius: 24px;
        padding: 18px 16px 22px;
        box-shadow: 0 20px 45px rgba(15, 23, 42, 0.3);
      }

      .nj-sheet-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 14px;
      }
      .nj-sheet-title {
        margin: 0;
        font-size: 17px;
        font-weight: 900;
        color: #0f172a;
      }
      .nj-sheet-close {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        border: none;
        background: #f1f5f9;
        color: #475569;
        font-size: 22px;
        font-weight: 800;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .nj-section-label {
        font-size: 13px;
        font-weight: 900;
        color: #64748b;
        margin: 14px 0 8px;
      }

      .nj-menu-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
      }
      .nj-menu-card {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        padding: 13px 10px;
        border-radius: 16px;
        border: 1.5px solid #e2e8f0;
        background: #f8fafc;
        color: #1e293b;
        font-family: inherit;
        font-size: 14px;
        font-weight: 900;
        cursor: pointer;
        touch-action: manipulation;
      }

      .nj-grades-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 8px;
      }
      .nj-grade-card {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 2px;
        padding: 10px 6px;
        border-radius: 14px;
        border: 2px solid #e2e8f0;
        background: #f8fafc;
        color: #1e293b;
        font-family: inherit;
        cursor: pointer;
        touch-action: manipulation;
      }
      .nj-grade-card .nj-g-name {
        font-size: 13px;
        font-weight: 900;
      }
      .nj-grade-card .nj-g-badge {
        font-size: 11px;
        font-weight: 800;
        opacity: 0.75;
      }
    `;
    document.head.appendChild(style);
  }

  function captureOriginalNav() {
    const clickables = Array.from(document.querySelectorAll("button, a, [onclick], [role='button']"));
    const matched = [];

    clickables.forEach((el) => {
      if (el.closest("#njCleanBottomBar") || el.closest("#njOptionsBackdrop")) return;
      const txt = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (!txt || txt.length > 28) return;
      const kw = NAV_KEYWORDS.find((k) => txt.includes(k));
      if (!kw) return;

      const rect = el.getBoundingClientRect();
      if (rect.height === 0 || rect.top < window.innerHeight * 0.55) return;

      if (!matched.some((m) => m.kw === kw)) {
        matched.push({ kw, label: txt, el });
      }
    });

    if (matched.length >= 3) {
      capturedItems = matched;
      const lessonsMatch = matched.find((m) => m.kw === "الدروس");
      lessonsOriginalBtn = lessonsMatch ? lessonsMatch.el : matched[0].el;

      let parent = matched[0].el.parentElement;
      while (parent && parent !== document.body) {
        const containsAll = matched.every((m) => parent.contains(m.el));
        if (containsAll) {
          parent.classList.add("nj-hidden-original-nav");
          break;
        }
        parent = parent.parentElement;
      }
    }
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

  function syncGradesUI() {
    const info = window.njGetGradeInfo(currentGrade);
    document.querySelectorAll(".nj-grade-card").forEach((card) => {
      const gNum = parseInt(card.dataset.grade || "1", 10);
      const gInfo = window.njGetGradeInfo(gNum);
      const active = gNum === currentGrade;
      card.style.borderColor = active ? gInfo.accent : "#e2e8f0";
      card.style.backgroundColor = active ? gInfo.soft : "#f8fafc";
      card.style.color = active ? gInfo.accent : "#1e293b";
    });
    syncJourneyText(info);
  }

  function renderMenuItems() {
    const grid = document.getElementById("njMenuGrid");
    if (!grid) return;
    grid.innerHTML = "";

    const others = capturedItems.filter((item) => item.kw !== "الدروس");
    if (others.length === 0) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;color:#64748b;font-size:13px;padding:8px;">جارٍ تحميل الأقسام...</div>`;
      return;
    }

    others.forEach((item) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "nj-menu-card";
      card.textContent = item.label;
      card.addEventListener("click", () => {
        closeSheet();
        item.el.click();
      });
      grid.appendChild(card);
    });
  }

  function openSheet() {
    if (capturedItems.length === 0) captureOriginalNav();
    renderMenuItems();
    syncGradesUI();
    const backdrop = document.getElementById("njOptionsBackdrop");
    if (backdrop) backdrop.classList.add("is-open");
  }

  function closeSheet() {
    const backdrop = document.getElementById("njOptionsBackdrop");
    if (backdrop) backdrop.classList.remove("is-open");
  }

  function selectGrade(gradeNum) {
    if (gradeNum < 1 || gradeNum > 6) return;
    currentGrade = gradeNum;
    window.NJ_ACTIVE_GRADE = currentGrade;
    try {
      localStorage.setItem(STORAGE_KEY, String(currentGrade));
    } catch (_) {}

    syncGradesUI();
    closeSheet();

    window.dispatchEvent(
      new CustomEvent("nj:grade-change", {
        detail: window.njGetGradeInfo(currentGrade)
      })
    );
  }

  function mountUI() {
    captureOriginalNav();

    if (!document.getElementById("njCleanBottomBar")) {
      const bar = document.createElement("div");
      bar.id = "njCleanBottomBar";
      bar.innerHTML = `
        <button type="button" id="njBarLessonsBtn" class="nj-bar-btn is-primary">🏠 الدروس</button>
        <button type="button" id="njBarOptionsBtn" class="nj-bar-btn">☰ الخيارات المتاحة</button>
      `;

      bar.querySelector("#njBarLessonsBtn").addEventListener("click", () => {
        closeSheet();
        if (lessonsOriginalBtn) lessonsOriginalBtn.click();
      });

      bar.querySelector("#njBarOptionsBtn").addEventListener("click", openSheet);
      document.body.appendChild(bar);
    }

    if (!document.getElementById("njOptionsBackdrop")) {
      const backdrop = document.createElement("div");
      backdrop.id = "njOptionsBackdrop";
      backdrop.innerHTML = `
        <div class="nj-options-sheet" role="dialog" aria-modal="true" aria-label="الخيارات المتاحة">
          <div class="nj-sheet-header">
            <h3 class="nj-sheet-title">☰ الخيارات المتاحة</h3>
            <button type="button" class="nj-sheet-close" id="njSheetCloseBtn" aria-label="إغلاق">×</button>
          </div>
          <div class="nj-section-label">الأقسام والخدمات</div>
          <div class="nj-menu-grid" id="njMenuGrid"></div>
          <div class="nj-section-label">🎓 اختر الصف الدراسي</div>
          <div class="nj-grades-grid" id="njGradesGrid"></div>
        </div>
      `;

      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeSheet();
      });
      backdrop.querySelector("#njSheetCloseBtn").addEventListener("click", closeSheet);

      const gradesGrid = backdrop.querySelector("#njGradesGrid");
      GRADES.forEach((g) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "nj-grade-card";
        btn.dataset.grade = String(g.grade);
        btn.innerHTML = `<span class="nj-g-name">${g.label}</span><span class="nj-g-badge">${g.badge}</span>`;
        btn.addEventListener("click", () => selectGrade(g.grade));
        gradesGrid.appendChild(btn);
      });

      document.body.appendChild(backdrop);
    }

    renderMenuItems();
    syncGradesUI();
  }

  function init() {
    injectStyles();
    mountUI();
    let tries = 0;
    const timer = setInterval(() => {
      tries++;
      if (capturedItems.length < 3) {
        captureOriginalNav();
        renderMenuItems();
      }
      if (capturedItems.length >= 3 || tries >= 10) {
        clearInterval(timer);
      }
    }, 500);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
