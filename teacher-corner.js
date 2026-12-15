(function () {
  const TARGET_URL = "teacher.html";
  const BTN_TEXT = "تحضير الدروس";
  const BTN_SUBTEXT = "تحضير دروس الصف الأول بضغطة زر";
  const BTN_ICON = "👩‍🏫";
  const MOM_KEYWORDS = ["الأم", "الأمهات", "الأهل", "الوالدين", "ولي الأمر"];

  function isMomLabel(text) {
    const clean = (text || "").replace(/\s+/g, " ").trim();
    if (!clean || clean.length > 35) return false;
    return MOM_KEYWORDS.some((kw) => clean.includes(kw));
  }

  function attachTeacherButton() {
    if (document.getElementById("najmati-teacher-btn")) return true;

    const allEls = Array.from(
      document.querySelectorAll("a, button, [role='button'], [onclick], div, span, li, h1, h2, h3, h4")
    );

    // اختيار العنصر الداخلي الأدق الذي يحمل عبارة الأم دون آبائه
    const innermost = allEls.find((el) => {
      if (el.id === "najmati-teacher-btn" || el.closest("#najmati-teacher-btn")) return false;
      if (!isMomLabel(el.textContent)) return false;
      const hasMatchingChild = Array.from(el.children).some((ch) => isMomLabel(ch.textContent));
      return !hasMatchingChild;
    });

    if (!innermost) return false;

    const momBtn =
      innermost.closest("a, button, [role='button'], [onclick], .card, .nav-item, .menu-item, li") ||
      innermost;

    if (!momBtn.parentElement) return false;

    const teacherBtn = momBtn.cloneNode(true);
    teacherBtn.id = "najmati-teacher-btn";
    teacherBtn.style.cursor = "pointer";

    const walker = document.createTreeWalker(teacherBtn, NodeFilter.SHOW_TEXT, null);
    let replaced = false;
    let node;
    while ((node = walker.nextNode())) {
      const raw = node.nodeValue;
      const clean = raw.replace(/\s+/g, " ").trim();
      if (!clean) continue;

      if (isMomLabel(clean)) {
        const hasEmoji = /[\u{1F300}-\u{1FAFF}]/u.test(clean);
        node.nodeValue = hasEmoji ? `${BTN_ICON} ${BTN_TEXT}` : BTN_TEXT;
        replaced = true;
      } else if (/[\u{1F300}-\u{1FAFF}]/u.test(clean) && clean.length <= 4) {
        node.nodeValue = BTN_ICON;
      } else if (replaced && clean.length > 10 && clean.length < 70) {
        node.nodeValue = BTN_SUBTEXT;
      }
    }

    if (!replaced) {
      teacherBtn.innerHTML = `${BTN_ICON} <span>${BTN_TEXT}</span>`;
    }

    if (teacherBtn.tagName === "A") {
      teacherBtn.setAttribute("href", TARGET_URL);
      teacherBtn.removeAttribute("onclick");
    } else {
      teacherBtn.removeAttribute("onclick");
      teacherBtn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        window.location.href = TARGET_URL;
      });
    }

    momBtn.insertAdjacentElement("afterend", teacherBtn);
    return true;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", attachTeacherButton);
  } else {
    attachTeacherButton();
  }

  const observer = new MutationObserver(() => {
    if (attachTeacherButton()) observer.disconnect();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
  setTimeout(() => observer.disconnect(), 15000);
})();
