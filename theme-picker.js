/* theme-picker.js v1 - Easy Color Themes for Najmati */
(function () {
  if (window.__njThemeV1) return;
  window.__njThemeV1 = true;

  const KEY = "nj_theme_v1";
  const THEMES = [
    { id: "blue",   name: "أزرق ملكي",   p: "#4f46e5", d: "#3730a3", s: "#eef2ff", bg: "#f8fafc" },
    { id: "pink",   name: "وردي أميري",  p: "#ec4899", d: "#be185d", s: "#fdf2f8", bg: "#fff1f2" },
    { id: "purple", name: "بنفسجي ساحر", p: "#9333ea", d: "#6b21a8", s: "#faf5ff", bg: "#f5f3ff" },
    { id: "sky",    name: "سماوي هادئ",  p: "#0ea5e9", d: "#0369a1", s: "#f0f9ff", bg: "#f0f9ff" },
    { id: "green",  name: "أخضر عبقري",  p: "#10b981", d: "#047857", s: "#ecfdf5", bg: "#f0fdf4" },
    { id: "orange", name: "برتقالي مشرق",p: "#f59e0b", d: "#b45309", s: "#fffbeb", bg: "#fffbeb" }
  ];

  function applyTheme(id) {
    const t = THEMES.find((x) => x.id === id) || THEMES[0];
    const r = document.documentElement.style;
    r.setProperty("--primary", t.p);
    r.setProperty("--primary-dark", t.d);
    r.setProperty("--primary-soft", t.s);
    r.setProperty("--bg", t.bg);
    if (document.body) document.body.style.backgroundColor = t.bg;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t.p);
    try { localStorage.setItem(KEY, t.id); } catch (_) {}

    document.querySelectorAll(".nj-th-dot").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.id === t.id);
    });
  }

  function injectCSS() {
    if (document.getElementById("njThemeCss")) return;
    const s = document.createElement("style");
    s.id = "njThemeCss";
    s.textContent = `
      #njThemeBox {
        margin: 0 0 12px; padding: 11px 12px; border-radius: 16px;
        background: #f8fafc; border: 1.5px solid #e2e8f0; text-align: right;
      }
      .nj-th-title {
        font-size: 13px; font-weight: 900; color: #334155; margin-bottom: 9px;
      }
      .nj-th-row {
        display: flex; align-items: center; justify-content: space-between; gap: 6px;
      }
      .nj-th-dot {
        width: 38px; height: 38px; border-radius: 50%; border: 3px solid #ffffff;
        box-shadow: 0 2px 6px rgba(15,23,42,.18); cursor: pointer;
        transition: transform .15s ease, box-shadow .15s ease;
      }
      .nj-th-dot.is-active {
        transform: scale(1.16);
        box-shadow: 0 0 0 3px #0f172a;
      }
    `;
    document.head.appendChild(s);
  }

  function attach() {
    const sheet = document.querySelector("#njOptionsBackdrop .nj-options-sheet");
    if (!sheet || document.getElementById("njThemeBox")) return;

    const saved = localStorage.getItem(KEY) || "blue";
    const box = document.createElement("div");
    box.id = "njThemeBox";
    box.innerHTML = `
      <div class="nj-th-title">🎨 اختر لون المنصة والخلفية:</div>
      <div class="nj-th-row">
        ${THEMES.map((t) => `
          <button type="button" class="nj-th-dot ${t.id === saved ? "is-active" : ""}"
            data-id="${t.id}" title="${t.name}" aria-label="${t.name}"
            style="background:linear-gradient(135deg,${t.p},${t.d});"></button>
        `).join("")}
      </div>
    `;
    box.querySelectorAll(".nj-th-dot").forEach((btn) => {
      btn.addEventListener("click", () => applyTheme(btn.dataset.id));
    });

    const writeBtn = document.getElementById("njWritingLaunchBtn");
    const header = sheet.querySelector(".nj-sheet-header");
    if (writeBtn && writeBtn.nextSibling) sheet.insertBefore(box, writeBtn.nextSibling);
    else if (header && header.nextSibling) sheet.insertBefore(box, header.nextSibling);
    else sheet.appendChild(box);
  }

  function init() {
    injectCSS();
    applyTheme(localStorage.getItem(KEY) || "blue");
    attach();
    let n = 0;
    const tm = setInterval(() => {
      n++;
      attach();
      if (document.getElementById("njThemeBox") || n >= 15) clearInterval(tm);
    }, 500);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
