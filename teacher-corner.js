(function () {
  const TARGET_URL = "teacher.html";
  const BTN_TEXT = "تحضير الدروس";
  const BTN_ICON = "👩‍🏫";

  function cleanArabic(str) {
    return (str || "").replace(/[^\u0600-\u06FF\s]/g, "").replace(/\s+/g, " ").trim();
  }

  function isVisible(el) {
    if (!el || !el.isConnected) return false;
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0 && getComputedStyle(el).visibility !== "hidden";
  }

  function findVisibleTargetCard() {
    const candidates = Array.from(document.querySelectorAll("a, button, div, span, li, p, b, strong"));
    const leaf = candidates.find((el) => {
      if (el.id === "najmati-teacher-btn" || el.closest("#najmati-teacher-btn")) return false;
      if (!isVisible(el)) return false;
      const ar = cleanArabic(el.textContent);
      if (ar !== "الأم" && ar !== "التسويق") return false;
      return !Array.from(el.children).some((ch) => {
        const chAr = cleanArabic(ch.textContent);
        return chAr === "الأم" || chAr === "التسويق";
      });
    });

    if (!leaf) return null;

    let card = leaf;
    while (card.parentElement && card.parentElement !== document.body) {
      if (card.parentElement.children.length >= 4) break;
      card = card.parentElement;
    }
    return isVisible(card) ? card : null;
  }

  function ensureTeacherCard() {
    const existing = document.getElementById("najmati-teacher-btn");
    if (existing && isVisible(existing)) return;
    if (existing) existing.remove();

    const refCard = findVisibleTargetCard();
    if (!refCard || !refCard.parentElement) return;

    const teacherCard = refCard.cloneNode(true);
    teacherCard.id = "najmati-teacher-btn";
    teacherCard.style.cursor = "pointer";
    teacherCard.removeAttribute("onclick");
    teacherCard.querySelectorAll("[onclick]").forEach((el) => el.removeAttribute("onclick"));

    const walker = document.createTreeWalker(teacherCard, NodeFilter.SHOW_TEXT, null);
    let node;
    let textUpdated = false;
    while ((node = walker.nextNode())) {
      const trimmed = node.nodeValue.trim();
      if (!trimmed) continue;
      const ar = cleanArabic(trimmed);
      if (ar === "الأم" || ar === "التسويق") {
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

    refCard.insertAdjacentElement("afterend", teacherCard);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", ensureTeacherCard);
  } else {
    ensureTeacherCard();
  }

  const observer = new MutationObserver(ensureTeacherCard);
  observer.observe(document.documentElement, { childList: true, subtree: true });
  setInterval(ensureTeacherCard, 800);
})();
// إغلاق شاشة "ما شاء الله لا قوة إلا بالله" تلقائياً بعد 5 ثوانٍ
(function () {
  let handled = false;
  function closeSplashAfter5s() {
    if (handled) return;
    const splash = Array.from(document.querySelectorAll("div, section, aside")).find((el) => {
      const txt = (el.textContent || "").replace(/\s+/g, " ");
      if (!txt.includes("ما شاء الله")) return false;
      const style = getComputedStyle(el);
      return style.position === "fixed" && el.offsetHeight > 200;
    });

    if (!splash) return;
    handled = true;

    setTimeout(() => {
      const btn = splash.querySelector("button, a, [onclick]");
      if (btn) btn.click();
      splash.style.transition = "opacity 0.4s ease";
      splash.style.opacity = "0";
      setTimeout(() => {
        splash.style.display = "none";
      }, 400);
    }, 5000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", closeSplashAfter5s);
  } else {
    closeSplashAfter5s();
  }
  setTimeout(closeSplashAfter5s, 300);
})();
