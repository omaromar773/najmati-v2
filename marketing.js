/* marketing.js - Auto referral links + automatic visit/referral tracking */
(function () {
  if (window.__njMarketingLoaded) return;
  window.__njMarketingLoaded = true;

  const ADMIN_PASS = "omar1989";
  const STORAGE_KEY = "najmati_marketers_auto_v2";
  const ACTIVE_REF_KEY = "najmati_active_ref_v2";

  function slugifyRef(name, id) {
    const clean = String(name || "partner")
      .toLowerCase()
      .replace(/[^a-z0-9\u0600-\u06ff]+/g, "_")
      .replace(/^_+|_+$/g, "")
      .slice(0, 18);
    const suffix = String(id || Date.now()).slice(-4);
    return (clean || "ref") + "_" + suffix;
  }

  function buildReferralUrl(code) {
    const base = window.location.origin + window.location.pathname;
    return base + "?ref=" + encodeURIComponent(code);
  }

  function loadMarketers() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(raw)
        ? raw.map(function (m) {
            const code = m.code || slugifyRef(m.name, m.id);
            return {
              id: m.id || Date.now(),
              name: m.name || "مسوّق",
              code: code,
              visits: Number(m.visits || 0),
              sales: Number(m.sales || 0),
              rate: Number(m.rate != null ? m.rate : 2)
            };
          })
        : [];
    } catch (e) {
      return [];
    }
  }

  function saveMarketers(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  function trackIncomingReferral() {
    const params = new URLSearchParams(window.location.search);
    const refParam = (params.get("ref") || "").trim();
    if (!refParam) return;

    localStorage.setItem(ACTIVE_REF_KEY, refParam);

    const sessionVisitKey = "nj_ref_visited_" + refParam;
    if (sessionStorage.getItem(sessionVisitKey)) return;

    const list = loadMarketers();
    const match = list.find(function (m) {
      return m.code.toLowerCase() === refParam.toLowerCase();
    });

    if (match) {
      match.visits = Number(match.visits || 0) + 1;
      saveMarketers(list);
      sessionStorage.setItem(sessionVisitKey, "1");
    }
  }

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
      "padding:14px"
    ].join(";");

    overlay.innerHTML = `
      <div style="width:100%;max-width:460px;background:#ffffff;border-radius:22px;padding:18px;box-shadow:0 20px 50px rgba(0,0,0,0.28);direction:rtl;font-family:'Cairo','Tajawal',sans-serif;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
          <strong style="font-size:16px;color:#1e1b4b;">💼 التسويق والعمولات التلقائية</strong>
          <button id="njMktCloseBtn" type="button" style="background:#f1f5f9;color:#0f172a;border:none;border-radius:10px;width:32px;height:32px;font-weight:900;cursor:pointer;">✕</button>
        </div>

        <div id="njMktAuthBox">
          <p style="margin:0 0 10px;font-size:13px;color:#475569;font-weight:700;">أدخل كلمة مرور الإدارة لفتح لوحة الإحالات والعمولات:</p>
          <input id="njMktPassInput" type="password" placeholder="كلمة المرور" style="width:100%;box-sizing:border-box;padding:10px 12px;border:1.5px solid #cbd5e1;border-radius:12px;margin-bottom:10px;font-size:14px;" />
          <button id="njMktLoginBtn" type="button" style="width:100%;padding:11px;border:none;border-radius:12px;background:#4f46e5;color:#ffffff;font-weight:800;font-size:14px;cursor:pointer;">دخول</button>
          <div id="njMktAuthErr" style="color:#e11d48;font-size:12.5px;font-weight:700;margin-top:8px;min-height:18px;"></div>
        </div>

        <div id="njMktDashboard" style="display:none;">
          <div style="background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:14px;padding:12px;margin-bottom:12px;">
            <div style="font-size:13px;font-weight:800;color:#1e1b4b;margin-bottom:8px;">إضافة مسوّق وتوليد رابط خاص به تلقائياً</div>
            <input id="njMkName" type="text" placeholder="اسم المسوّق أو المدرسة" style="width:100%;box-sizing:border-box;padding:9px 11px;border:1.5px solid #cbd5e1;border-radius:10px;margin-bottom:8px;font-size:13px;" />
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;">
              <input id="njMkSales" type="number" min="0" placeholder="اشتراكات مبدئية (0)" style="width:100%;box-sizing:border-box;padding:9px 11px;border:1.5px solid #cbd5e1;border-radius:10px;font-size:13px;" />
              <input id="njMkRate" type="number" min="0" step="0.5" value="2" placeholder="العمولة ($)" style="width:100%;box-sizing:border-box;padding:9px 11px;border:1.5px solid #cbd5e1;border-radius:10px;font-size:13px;" />
            </div>
            <button id="njMkAddBtn" type="button" style="width:100%;padding:10px;border:none;border-radius:12px;background:#059669;color:#ffffff;font-weight:800;font-size:13.5px;cursor:pointer;">إنشاء حساب ورابط إحالة</button>
          </div>

          <div id="njMktSummary" style="background:#eef2ff;color:#312e81;border-radius:12px;padding:9px 12px;font-size:12.5px;font-weight:800;margin-bottom:10px;"></div>
          <div id="njMktList" style="display:flex;flex-direction:column;gap:8px;max-height:240px;overflow-y:auto;"></div>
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

      const id = Date.now();
      const code = slugifyRef(name, id);
      const list = loadMarketers();
      list.unshift({
        id: id,
        name: name,
        code: code,
        visits: 0,
        sales: isNaN(sales) ? 0 : sales,
        rate: isNaN(rate) ? 0 : rate
      });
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
    const summaryEl = document.getElementById("njMktSummary");
    const container = document.getElementById("njMktList");
    const list = loadMarketers();

    const totalVisits = list.reduce(function (sum, item) {
      return sum + Number(item.visits || 0);
    }, 0);
    const totalSales = list.reduce(function (sum, item) {
      return sum + Number(item.sales || 0);
    }, 0);
    const totalComm = list.reduce(function (sum, item) {
      return sum + Number(item.sales || 0) * Number(item.rate || 0);
    }, 0);

    summaryEl.textContent =
      "إجمالي الزيارات التلقائية: " +
      totalVisits +
      " | الاشتراكات: " +
      totalSales +
      " | إجمالي العمولات: " +
      totalComm.toFixed(1) +
      "$";

    if (!list.length) {
      container.innerHTML = `<div style="text-align:center;color:#64748b;font-size:13px;padding:12px;">لا يوجد مسوّقون بعد. أضف مسوّقاً لتوليد رابطه تلقائياً.</div>`;
      return;
    }

    container.innerHTML = list
      .map(function (item, idx) {
        const refUrl = buildReferralUrl(item.code);
        const total = (Number(item.sales || 0) * Number(item.rate || 0)).toFixed(1);
        return `
          <div style="border:1.5px solid #e2e8f0;border-radius:14px;padding:10px 12px;background:#fff;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
              <div>
                <div style="font-weight:800;font-size:13.5px;color:#0f172a;">${item.name}</div>
                <div style="font-size:12px;color:#475569;font-weight:700;">
                  دخول تلقائي: <strong>${item.visits}</strong> | اشتراكات: <strong>${item.sales}</strong> | العمولة: <strong>${total}$</strong>
                </div>
              </div>
              <div style="display:flex;gap:6px;">
                <button type="button" onclick="window.__njMktPlus(${idx})" style="background:#d1fae5;color:#065f46;border:none;border-radius:9px;padding:6px 10px;font-weight:800;cursor:pointer;">+1</button>
                <button type="button" onclick="window.__njMktRemove(${idx})" style="background:#ffe4e6;color:#be123c;border:none;border-radius:9px;padding:6px 10px;font-weight:800;cursor:pointer;">حذف</button>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:6px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:6px 8px;">
              <input type="text" readonly value="${refUrl}" style="flex:1;min-width:0;border:none;background:transparent;font-size:11px;color:#334155;" />
              <button type="button" onclick="window.__njMktCopy('${refUrl.replace(/'/g, "\\'")}', this)" style="background:#4f46e5;color:#fff;border:none;border-radius:8px;padding:5px 9px;font-size:11.5px;font-weight:800;cursor:pointer;white-space:nowrap;">نسخ الرابط</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  window.__njMktCopy = function (url, btnEl) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).catch(function () {});
    }
    const oldText = btnEl.textContent;
    btnEl.textContent = "تم النسخ ✓";
    setTimeout(function () {
      btnEl.textContent = oldText;
    }, 1500);
  };

  window.__njMktPlus = function (idx) {
    const list = loadMarketers();
    if (!list[idx]) return;
    list[idx].sales = Number(list[idx].sales || 0) + 1;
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
    trackIncomingReferral();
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
