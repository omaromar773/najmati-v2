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
        
