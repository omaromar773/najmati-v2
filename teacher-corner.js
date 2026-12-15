(function () {
  const TARGET_URL = "teacher.html";
  const BTN_TEXT = "تحضير الدروس";
  const BTN_ICON = "👩‍🏫";

  function cleanArabic(str) {
    return (str || "").replace(/[^\u0600-\u06FF\s]/g, "").replace(/\s+/g, " ").trim();
  }

  function findMomCard() {
    const candidates = Array.from(document.querySelectorAll("a, button, div, span, li, p, b, strong"));
    const leaf = candidates.find((el) => {
      if (el.id === "najmati-teacher-btn" || el.closest("#najmati-teacher-btn")) return false;
      const ar = cleanArabic(el.textContent);
      if (ar !== "الأم" && ar !== "خانة الأم" && ar !== "ركن الأم") return false;
      return !Array.from(el.children).some((ch) => {
        const chAr = cleanArabic(ch.textContent);
        return chAr === "الأم" || chAr === "خانة الأم" || chAr === "ركن الأم";
      });
    });

    if (!leaf) return null;

    let card = leaf;
    while (card.parentElement && card.parentElement !== document.body) {
      if (card.parentElement.children.length >= 4) break;
      card = card.parentElement;
    }
    return card;
  }

  function ensureTeacherCard() {
    if (document.getElementById("najmati-teacher-btn")) return;

    const momCard = findMomCard();
    if (!momCard || !momCard.parentElement) return;

    const teacherCard = momCard.cloneNode(true);
    teacherCard.id = "najmati-teacher-btn";
    teacherCard.style.cursor = "pointer";

    teacherCard.removeAttribute("onclick");
    teacherCard.querySelectorAll("[onclick]").forEach((el) => el.removeAttribute("onclick"));

    const walker = document.createTreeWalker(teacherCard, NodeFilter.SHOW_TEXT, null);
    let node;
    let textUpdated = false;
    while ((node = walker.nextNode())) {
      const val = node.nodeValue;
      const trimmed = val.trim();
      if (!trimmed) continue;

      const ar = cleanArabic(trimmed);
      if (ar === "الأم" || ar === "خانة الأم" || ar === "ركن الأم") {
        const hasEmoji = /[\u{1F300}-\u{1FAFF}]/u.test(trimmed);
        node.nodeValue = hasEmoji ? `${BTN_ICON} ${BTN_TEXT}` : BTN_TEXT;
        textUpdated = true;
      } else if (!ar && trimmed.length <= 6) {
        node.nodeValue = BTN_ICON;
      }
    }

    if (!textUpdated) {
      teacherCard.innerHTML = `${BTN_ICON} <span>${BTN_TEXT}</span>`;
    }

    if (teacherCard.tagName === "A") {
      teacherCard.setAttribute("href", TARGET_URL);
    }

    teacherCard.addEventListener(
      "click",
      function (e) {
        e.preventDefault();
        e.stopImmediatePropagation();
        window.location.href = TARGET_URL;
      },
      true
    );

    momCard.insertAdjacentElement("afterend", teacherCard);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", ensureTeacherCard);
  } else {
    ensureTeacherCard();
  }

  window.addEventListener("load", ensureTeacherCard);
  setInterval(ensureTeacherCard, 700);
})();
