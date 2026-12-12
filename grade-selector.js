/* grade-selector.js - Clean 2-button bottom bar + unified Options & Grades popup */
(function () {
  if (window.__njUnifiedNavLoaded) return;
  window.__njUnifiedNavLoaded = true;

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
  let originalNavItems = [];
  let lessonsOriginalBtn = null;
  window.NJ_ACTIVE_GRADE = currentGrade;

  window.njGetGradeInfo = function (gradeNum) {
    const target = gradeNum || currentGrade;
    return GRADES.find((g) => g.grade === target) || GRADES[0];
  };

  function injectStyles() {
    if (document.getElementById("njUnifiedNavStyles")) return;
    const style = document.createElement("style");
    style.id = "njUnifiedNavStyles";
    style.textContent = `
      .nj-hidden-original-nav {
        display: none !important;
      }

      #njCleanBottomBar {
        position: fixed;
        bottom: 0;
        left: 0;
        right: 0;
        z-index: 9990;
        background: #ffffff;
        border-top: 1.5px solid #e2e8f0;
        box-shadow: 0 -6px 20px rgba(15, 23, 42, 0.08);
        padding: 10px 14px calc(10px + env(safe-area-inset-bottom, 0px));
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 12px;
        direction: rtl;
        font-family: "Cairo", "Tajawal", system-ui, sans-serif;
      }

      .nj-bar-btn {
        flex: 1;
        max-width: 220px;
        height: 46px;
        border-radius: 16px;
        border: 2px solid #e2e8f0;
        background: #f8fafc;
        color: #1e293b;
        font-family: inherit;
        font-size: 15px;
        font-weight: 900;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        cursor: pointer;
        touch-action: manipulation;
        transition: transform 0.14s ease, background-color 0.14s ease;
      }
      .nj-bar-btn:active {
        transform: scale(0.96);
      }
      .nj-bar-btn.is-primary {
        background: linear-gradient(135deg, #4f46e5, #6366f1);
        color: #ffffff;
        border-color: transparent;
        box-shadow: 0 6px 16px rgba(79, 70, 229, 0.25);
      }

      #njOptionsBackdrop {
        position: fixed;
        inset: 0;
        z-index: 9998;
        background: rgba(15, 23, 42, 0.5);
        backdrop-filter: blur(3px);
        display: flex;
        align-items: flex-end;
        justify-content: center;
        padding: 12px;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.2s ease;
        direction: rtl;
        font-family: "Cairo", "Tajawal", system-ui, sans-serif;
      }
      #njOptionsBackdrop.is-open {
        opacity: 1;
        pointer-events: auto;
      }

      .nj-options-sheet {
        width: 100%;
        max-width: 480px;
        max-height: 82vh;
        overflow-y: auto;
        background: #ffffff;
        border-radius: 24px;
        padding: 18px 16px 22px;
        box-shadow: 0 20px 45px rgba(15, 23, 42, 0.28);
        transform: translateY(24px);
        transition: transform 0.22s ease;
      }
      #njOptionsBackdrop.is-open .nj-options-sheet {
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
        font-size: 16.5
