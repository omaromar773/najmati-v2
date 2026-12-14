/* pwa-install.js v1 - Install Najmati as App */
(function () {
  if (window.__njPwaV1) return;
  window.__njPwaV1 = true;

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  let deferredPrompt = null;

  function showBtn() {
    const btn = document.getElementById("njInstallBtn");
    if (btn) btn.style.display = "flex";
  }

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    showBtn();
  });

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    const btn = document.getElementById("njInstallBtn");
    if (btn) btn.style.display = "none";
  });

  function attach() {
    const sheet = document.querySelector("#njOptionsBackdrop .nj-options-sheet");
    if (!sheet || document.getElementById("njInstallBtn")) return;

    const btn = document.createElement("button");
    btn.id = "njInstallBtn";
    btn.type = "button";
    btn.style.cssText = `
      width:100%; margin:0 0 12px; padding:13px 14px; border:0; border-radius:16px;
      background:linear-gradient(135deg,#0ea5e9,#2563eb); color:#fff;
      font:900 15px/1.3 Cairo,Tajawal,sans-serif; cursor:pointer;
      display:flex; align-items:center; justify-content:space-between;
      box-shadow:0 6px 16px rgba(37,99,235,.25);
    `;
    btn.innerHTML = `<span>📲 تثبيت تطبيق نجمتي على الهاتف</span><span>⬇️ تثبيت</span>`;

    btn.addEventListener("click", async (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (deferredPrompt) {
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        deferredPrompt = null;
      } else {
        alert("لتثبيت «نجمتي» كتطبيق:\n• على أندرويد (Chrome): اضغط النقاط الثلاث (⋮) بالأعلى ثم اختر «إضافة إلى الشاشة الرئيسية» أو «تثبيت التطبيق».\n• على آيفون (Safari): اضغط زر المشاركة (⬆️) ثم «إضافة إلى الشاشة الرئيسية».");
      }
    });

    const islBtn = document.getElementById("njIslBtn");
    const header = sheet.querySelector(".nj-sheet-header");
    if (islBtn && islBtn.nextSibling) sheet.insertBefore(btn, islBtn.nextSibling);
    else if (header && header.nextSibling) sheet.insertBefore(btn, header.nextSibling);
    else sheet.appendChild(btn);
  }

  function init() {
    attach();
    let n = 0;
    const tm = setInterval(() => {
      n++;
      attach();
      if (document.getElementById("njInstallBtn") || n >= 15) clearInterval(tm);
    }, 500);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
