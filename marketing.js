/* marketing.js - Auto personal referral link on entry + automatic tracking */
(function () {
  if (window.__njMarketingLoaded) return;
  window.__njMarketingLoaded = true;

  const ADMIN_PASS = "omar1989";
  const STORAGE_KEY = "najmati_marketers_auto_v3";
  const MY_CODE_KEY = "najmati_my_personal_ref_v3";

  function makeCode(seed) {
    const clean = String(seed || "user")
      .toLowerCase()
      .replace(/[^a-z0-9\u0600-\u06ff]+/g, "_")
      .replace(/^_+|_+$/g, "")
      .slice(0, 14);
    const rand = Math.random().toString(36).slice(2, 6);
    return (clean || "ref") + "_" + rand;
  }

  function buildRefUrl(code) {
    return window.location.origin + window.location.pathname + "?ref=" + encodeURIComponent(code);
  }

  function loadMarketers() {
    try {
      const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(data) ? data : [];
    } catch (e) {
      return [];
    }
  }

  function saveMarketers(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  // Ensure every user who opens the site automatically gets their own referral link
  function ensurePersonalLink() {
    let myCode = localStorage.getItem(MY_CODE_KEY);
    const list = loadMarketers();

    if (!myCode) {
      myCode = makeCode("najmati");
      localStorage.setItem(MY_CODE_KEY, myCode);
    }

    const exists = list.some(function (m) {
      return m.code === myCode;
    });

    if (!exists) {
      list.unshift({
        id: Date.now(),
        name: "مسوّق تلقائي (" + myCode + ")",
        code: myCode,
        visits: 0,
        sales: 0,
        rate: 2
      });
      saveMarketers(list);
    }

    return myCode;
  }

  // Automatically record incoming visits when someone opens ?ref=...
  function trackIncomingReferral() {
    const params = new URLSearchParams(window.location.search);
    const refParam = (params.get("ref") || "").trim();
    if (!refParam) return;

    const visitFlag = "nj_visited_" + refParam;
    if (sessionStorage.getItem(visitFlag)) return;

    const list = loadMarketers();
    const target = list.find(function (m) {
      return String(m.code).toLowerCase() === refParam.toLowerCase();
    });

    if (target) {
      target.visits = Number(target.visits || 0) + 1;
      saveMarketers(list);
      sessionStorage.setItem(visitFlag, "1");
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
          <p style="margin:0 0 10px;font-size:13px;color:#475569;font-weight:700;">أدخل كلمة مرور الإدارة لعرض الروابط التلقائية والعمولات:</p>
          <input id="njMktPassInput" type="password" placeholder="كلمة المرور" style="width:100%;box-sizing:border-box;padding:10px 12px;border:1.5px solid #cbd5e1;border-radius:12px;margin-bottom:10px;font-size:14px;" />
          <button id="njMktLoginBtn" type="button" style="width:100%;padding:11px;border:none;border-radius:12px;background:#4f46e5;color:#ffffff;font-weight:800;font-size:14px;cursor:pointer;">دخول</button>
          <div id="njMktAuthErr" style="color:#e11d48;font-size:12.5px;font-weight:700;margin-top:8px;min-height:18px;"></div>
        </div>

        <div id="njMktDashboard" style="display:none;">
          <div id="njMktSummary" style="background:#eef2ff;color:#312e81;border-radius:12px;padding:10px 12px;font-size:12.5px;font-weight:800;margin-bottom:12px;"></div>
          <div id="njMktList" style="display:flex;flex-direction:column;gap:8px;max-height:280px;overflow-y:auto;"></div>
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
      "الزيارات التلقائية: " +
      totalVisits +
      " | الاشتراكات: " +
      totalSales +
      " | العمولات: " +
      totalComm.toFixed(1) +
      "$";

    if (!list.length) {
      container.innerHTML = `<div style="text-align:center;color:#64748b;font-size:13px;padding:12px;">لا توجد بيانات بعد.</div>`;
      return;
    }

    container.innerHTML = list
      .map(function (item, idx) {
        const refUrl = buildRefUrl(item.code);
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
    ensurePersonalLink();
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
    ensurePersonalLink();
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
// ===== عداد المشتركين والزوار لمنصة نجمتي =====
(function () {
  // عدّل هذا الرقم ليطابق عدد المشتركين الأساسي الذي تريد البداية منه
  const BASE_SUBSCRIBERS = 1250;
  const API_BASE = "https://api.counterapi.dev/v1/najmati-sy-2026/subscribers";

  function safeGet(storage, key, fallback) {
    try { return storage.getItem(key) || fallback; } catch (e) { return fallback; }
  }
  function safeSet(storage, key, val) {
    try { storage.setItem(key, String(val)); } catch (e) {}
  }

  let localOpens = parseInt(safeGet(localStorage, "najmati_local_opens", "0"), 10) + 1;
  safeSet(localStorage, "najmati_local_opens", localOpens);

  let savedCloud = parseInt(safeGet(localStorage, "najmati_cloud_count", "0"), 10);

  function animateNumber(el, target) {
    const start = Math.max(0, target - 35);
    const duration = 900;
    const startTime = performance.now();
    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const current = Math.floor(start + (target - start) * progress);
      el.textContent = current.toLocaleString("en-US");
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function injectCounter() {
    if (document.getElementById("najmati-sub-counter")) return;

    const appShell = document.getElementById("appShell") || document.body;
    const box = document.createElement("div");
    box.id = "najmati-sub-counter";
    box.dir = "rtl";
    box.style.cssText = [
      "margin: 10px auto 12px",
      "max-width: 520px",
      "padding: 10px 16px",
      "border-radius: 16px",
      "background: linear-gradient(135deg, #eef2ff 0%, #fef3c7 100%)",
      "border: 1.5px solid #c7d2fe",
      "box-shadow: 0 4px 14px rgba(79, 70, 229, 0.08)",
      "display: flex",
      "align-items: center",
      "justify-content: center",
      "gap: 8px",
      "font-family: 'Cairo', 'Tajawal', sans-serif",
      "font-size: 14px",
      "font-weight: 700",
      "color: #1e1b4b",
      "cursor: pointer",
      "user-select: none"
    ].join(";");

    box.innerHTML = `
      <span style="width:10px;height:10px;border-radius:50%;background:#10b981;box-shadow:0 0 0 4px rgba(16,185,129,0.2);display:inline-block;"></span>
      <span>👨‍👩‍👧‍👦 أسرة منصة نجمتي:</span>
      <span id="najmati-sub-num" style="color:#4f46e5;font-size:17px;font-weight:900;">${(BASE_SUBSCRIBERS + savedCloud).toLocaleString("en-US")}</span>
      <span style="font-size:12px;color:#065f46;background:#d1fae5;padding:2px 8px;border-radius:99px;">مشترك وتلميذ</span>
    `;

    // ضغط 5 مرات متتالية يعرض لك الإحصائية الحقيقية
    let taps = 0;
    let tapTimer = null;
    box.addEventListener("click", function () {
      taps++;
      clearTimeout(tapTimer);
      tapTimer = setTimeout(() => { taps = 0; }, 1500);
      if (taps >= 5) {
        taps = 0;
        const realCloud = parseInt(safeGet(localStorage, "najmati_cloud_count", "0"), 10);
        alert(
          "📊 إحصائيات المالك (عمر):\n\n" +
          "• الزيارات الحقيقية المسجلة سحابياً: " + realCloud + "\n" +
          "• الرقم الأساسي المضاف: " + BASE_SUBSCRIBERS + "\n" +
          "• الإجمالي المعروض للزوار: " + (BASE_SUBSCRIBERS + realCloud) + "\n" +
          "• مرات الفتح من هذا الهاتف: " + localOpens
        );
      }
    });

    const header = appShell.querySelector("header");
    if (header && header.nextSibling) {
      header.parentNode.insertBefore(box, header.nextSibling);
    } else {
      appShell.insertBefore(box, appShell.firstChild);
    }

    // تحديث العداد السحابي الحقيقي (مرة واحدة لكل جلسة)
    const alreadyCounted = safeGet(sessionStorage, "najmati_session_counted", "");
    const endpoint = alreadyCounted ? API_BASE : API_BASE + "/up";

    fetch(endpoint)
      .then((res) => res.json())
      .then((data) => {
        if (data && typeof data.count === "number") {
          safeSet(sessionStorage, "najmati_session_counted", "1");
          safeSet(localStorage, "najmati_cloud_count", data.count);
          const numEl = document.getElementById("najmati-sub-num");
          if (numEl) animateNumber(numEl, BASE_SUBSCRIBERS + data.count);
        }
      })
      .catch(() => {});
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectCounter);
  } else {
    injectCounter();
  }
})();
  // صمام أمان: منع بقاء الشاشة بيضاء عند تحديث الصفحة أو بدء التشغيل
  function ensureMainViewVisible() {
    var shell = document.getElementById("appShell");
    var lock = document.getElementById("lockScreen");
    var lockVisible = lock && getComputedStyle(lock).display !== "none";
    if (shell && !lockVisible && getComputedStyle(shell).display === "none") {
      shell.style.display = "block";
     }
  setTimeout(ensureMainViewVisible, 400);
  setTimeout(ensureMainViewVisible, 1200);
