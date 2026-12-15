(function () {
  const TARGET_URL = "teacher.html";
  const BTN_TEXT = "تحضير الدروس";
  const BTN_ICON = "👩‍🏫";
  const MOM_KEYWORDS = [
    "خانة الأم",
    "ركن الأم",
    "لوحة الأم",
    "بوابة الأم",
    "قسم الأم",
    "متابعة الأم",
    "إشراف الأم",
    "للأمهات",
    "الأمهات",
    "ولي الأمر",
    "الأهل",
    "الأم"
  ];

  function isMomLabel(text) {
    const clean = (text || "").trim();
    if (!clean || clean.length > 45) return false;
    return MOM_KEYWORDS.some((kw) =>
      kw === "الأم" ? clean === "الأم" : clean.includes(kw)
    );
  }

  function attachTeacherButton() {
    if (document.getElementById("najmati-teacher-btn")) return true;

    const candidates = Array.from(
      document.querySelectorAll("a, button, [role='button'], [onclick], .nav-item, .menu-item, .card, li")
    );

    const matched = candidates.find(
      (el) => el.id !== "najmati-teacher-btn" && isMomLabel(el.textContent)
    );

    if (!matched) return false;

    const momBtn =
      matched.closest("a, button, [role='button'], [onclick], .nav-item, .menu-item, .card, li") ||
      matched;

    if (!momBtn.parentElement) return false;

    const teacherBtn = momBtn.cloneNode(true);
    teacherBtn.id = "najmati-teacher-btn";
    teacherBtn.style.cursor = "pointer";

    const walker = document.createTreeWalker(teacherBtn, NodeFilter.SHOW_TEXT, null);
    let replaced = false;
    let node;
    while ((node = walker.nextNode())) {
      const val = node.nodeValue.trim();
      if (isMomLabel(val)) {
        node.nodeValue = node.nodeValue.replace(val, BTN_TEXT);
        replaced = true;
      } else if (/[\u{1F300}-\u{1FAFF}]/u.test(val) && val.length <= 4) {
        node.nodeValue = BTN_ICON;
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
  setTimeout(() => observer.disconnect(), 12000);
})();
