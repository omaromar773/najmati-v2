/* marketing.js - Place icon in bottom nav next to Mom tab and hide legacy floating button */
(function () {
  if (window.__njMarketingLoaded) return;
  window.__njMarketingLoaded = true;

  const ADMIN_PASS = "omar1989";
  const STORAGE_KEY = "najmati_marketers_v1";

  function hideOldFloatingButtons() {
    document.querySelectorAll("button, div, a").forEach(function (el) {
      if (el.id === "njMarketingNavBtn" || el.closest("#njMarketingModal")) return;
      const txt = (el.textContent || "").trim();
      const style = window.getComputedStyle(el);
      if (
        (txt.includes("التسويق") || txt.includes("العمولات")) &&
        style.position === "fixed"
      ) {
        el.style.display = "none";
      }
    });
  }

  function loadMarketers() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch (e) {
      return [];
    }
  }

  function saveMarketers(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  function findBottomBar() {
    return (
      document.querySelector("nav.bottom-nav") ||
      document.querySelector(".bottom-nav") ||
      document.querySelector(".nav-bar") ||
      document.querySelector("footer nav") ||
      document.querySelector("nav")
    );
  }

  function injectNavIcon() {
    hideOldFloatingButtons();
    const bar = findBottomBar();
    if (!bar || document.getElementById("njMarketingNavBtn")) return;

    const btn = document.createElement("button");
    btn.id = "njMarketingNavBtn";
    btn.type = "button";
    btn.className = "nav-btn";
    btn.setAttribute("aria-label", "Marketing and Commissions");
    btn.innerHTML = `<span class="nav-ico">💼</span><span>التسويق</span>`;
    btn.addEventListener("click", openMarketingModal);

    bar.appendChild(btn);
  }

  function ensureModal() {
    if (document.getElementById("njMarketingModal")) return;

    const overlay = document.createElement("div");
    overlay.id = "njMarketingModal";
    overlay.style.cssText = [
      "position:fixed",
      "inset:0",
      "z-index:10050",
      "background:rgba(15,23,42,0.65)",
      "display:none",
      "align-items:center",
      "justify-content:center",
      "padding:16px"
    ].join(";");

    overlay.innerHTML = `
      <div style="width:100%;max-width:440px;background:#ffffff;border-radius:22px;padding:18px;box-shadow:0 20px 50px rgba(0,0,0,0.28);direction:rtl;font-family:'Cairo','Tajawal',sans-serif;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
          <strong style="font-size:16px;color:#1e1b4b;">💼 التسويق والعمولات</strong>
          <button id="njMktCloseBtn" type="button" style="background:#f1f5f9;color:#0f172a;border:none;border-radius:10px;width:32px;height:32px;font-weight:900;cursor:pointer;">✕</button>
        </div>

        <div id="njMktAuthBox">
          <p style="margin:0 0 10px;font-size:13px;color:#475569;font-weight:700;">أدخل كلمة مرور الإدارة لفتح لوحة العمولات:</p>
          <input id="njMktPassInput" type="password" placeholder="كلمة المرور" style="width:100%;box-sizing:border-box;padding:10px 12px;border:1.5px solid #cbd5e1;border-radius:12px;margin-bottom:10px;font-size:14px;" />
          <button id="njMktLoginBtn" type="button" style="width:100%;padding:11px;border:none;border-radius:12px;background:#4f46e5;color:#ffffff;font-weight:800;font-size:14px;cursor:pointer;">دخول</button>
          <div id="njMktAuthErr" style="color:#e11d48;font-size:12.5px;font-weight:700;margin-top:8px;min-height:18px;"></div>
        </div>

        <div id="njMktDashboard" style="display:none;">
          <div style="background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:14px;padding:12px;margin-bottom:12px;">
            <div style="font-size:13px;font-weight:800;color:#1e1b4b;margin-bottom:8px;">إضافة مسوّق جديد</div>
            <input id="njMkName" type="text" placeholder="اسم المسوّق أو الجهة" style="width:100%;box-sizing:border-box;padding:9px 11px;border:1.5px solid #cbd5e1;border-radius:10px;margin-bottom:8px;font-size:13px;" />
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;">
              <input id="njMkSales" type="number" min="0" placeholder="عدد الاشتراكات" style="width:100%;box-sizing:border-box;padding:9px 11px;border:1.5px solid #cbd5e1;border-radius:10px;font-size:13px;" />
              <input id="njMkRate" type="number" min="0" step="0.5" value="2" placeholder="العمولة ($)" style="width:100%;box-sizing:border-box;padding:9px 11px;border:1.5px solid #cbd5e1;border-radius:10px;font-size:13px;" />
            </div>
            <button id="njMkAddBtn" type="button" style="width:100%;padding:10px;border:none;border-radius:12px;background:#059669;color:#ffffff;font-weight:800;font-size:13.5px;cursor:pointer;">حفظ المسوّق</button>
          </div>

          <div id="njMktList" style="display:flex;flex-direction:column;gap:8px;max-height:230px;overflow-y:auto;"></div>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    document.getElementById("njMktCloseBtn").addEventListener("click", function () {
      overlay.style.display = "none";
    });

    document.getElementById("njMktLoginBtn").addEventListener("click", function () {
      const val = document.getElementById("njMktPassInput").value.trim();
      if (val === ADMIN_PASS) {
        sessionStorage.setItem("nj_mkt_auth", "1");
        showDashboard();
      } else {
        document.getElementById("njMktAuthErr").textContent = "كلمة المرور غير صحيحة.";
      }
    });

    document.getElementById("njMkAddBtn").addEventListener("click", function () {
      const name = document.getElementById("njMkName").value.trim();
      const sales = parseInt(document.getElementById("njMkSales").value || "0", 10);
      const rate = parseFloat(document.getElementById("njMkRate").value || "0");
      if (!name) return;

      const list = loadMarketers();
      list.unshift({ id: Date.now(), name: name, sales: isNaN(sales) ? 0 : sales, rate: isNaN(rate) ? 0 : rate });
      saveMarketers(list);

      document.getElementById("njMkName").value = "";
      document.getElementById("njMkSales").value = "";
      renderList();
    });
  }

  function showDashboard() {
    document.getElementById("njMktAuthBox").style.display = "none";
    document.getElementById("njMktDashboard").style.display = "block";
    renderList();
  }

  function renderList() {
    const container = document.getElementById("njMktList");
    const list = loadMarketers();

    if (!list.length) {
      container.innerHTML = `<div style="text-align:center;color:#64748b;font-size:13px;padding:12px;">لا توجد بيانات مسوّقين حتى الآن.</div>`;
      return;
    }

    container.innerHTML = list
      .map(function (item, idx) {
        const total = (item.sales * item.rate).toFixed(1);
        return `
          <div style="border:1.5px solid #e2e8f0;border-radius:14px;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;background:#fff;">
            <div>
              <div style="font-weight:800;font-size:13.5px;color:#0f172a;">${item.name}</div>
              <div style="font-size:12px;color:#475569;font-weight:700;">الاشتراكات: ${item.sales} | العمولة: <strong>${total}$</strong></div>
            </div>
            <div style="display:flex;gap:6px;">
              <button type="button" onclick="window.__njMktPlus(${idx})" style="background:#d1fae5;color:#065f46;border:none;border-radius:9px;padding:6px 10px;font-weight:800;cursor:pointer;">+1</button>
              <button type="button" onclick="window.__njMktRemove(${idx})" style="background:#ffe4e6;color:#be123c;border:none;border-radius:9px;padding:6px 10px;font-weight:800;cursor:pointer;">حذف</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  window.__njMktPlus = function (idx) {
    const list = loadMarketers();
    if (!list[idx]) return;
    list[idx].sales += 1;
    saveMarketers(list);
    renderList();
  };

  window.__njMktRemove = function (idx) {
    const list = loadMarketers();
    list.splice(idx, 1);
    saveMarketers(list);
    renderList();
  };

  function openMarketingModal() {
    ensureModal();
    const overlay = document.getElementById("njMarketingModal");
    overlay.style.display = "flex";

    if (sessionStorage.getItem("nj_mkt_auth") === "1") {
      showDashboard();
    } else {
      document.getElementById("njMktAuthBox").style.display = "block";
      document.getElementById("njMktDashboard").style.display = "none";
      document.getElementById("njMktPassInput").value = "";
      document.getElementById("njMktAuthErr").textContent = "";
    }
  }

  function init() {
    injectNavIcon();
    const observer = new MutationObserver(injectNavIcon);
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
