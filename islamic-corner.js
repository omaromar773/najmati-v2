/* islamic-corner.js v2 - Little Muslim Corner for Najmati */
(function () {
  if (window.__njIslamicV2) return;
  window.__njIslamicV2 = true;

  const PILLARS = [
    { i: "☝️", t: "1. الشهادتان", d: "أشهد أن لا إله إلا الله، وأن محمداً رسول الله." },
    { i: "🕌", t: "2. إقام الصلاة", d: "نصلي لله خمس صلوات كل يوم بمحبة." },
    { i: "🤝", t: "3. إيتاء الزكاة", d: "نساعد الفقراء والمحتاجين من مالنا." },
    { i: "🌙", t: "4. صوم رمضان", d: "نصوم شهر رمضان المبارك طاعة لله." },
    { i: "🕋", t: "5. حج البيت", d: "زيارة الكعبة المشرفة لمن استطاع." }
  ];

  const WUDU = [
    { i: "💭", t: "النية والتسمية", d: "أنوي الوضوء وأقول: بسم الله." },
    { i: "👐", t: "غسل الكفين", d: "أغسل يديّ جيداً 3 مرات." },
    { i: "💧", t: "المضمضة", d: "أدخل الماء لفمي وأحرّكه 3 مرات." },
    { i: "👃", t: "الاستنشاق", d: "أستنشق الماء بأنفي برفق 3 مرات." },
    { i: "😊", t: "غسل الوجه", d: "أغسل وجهي كاملاً 3 مرات." },
    { i: "💪", t: "غسل اليدين للمرفقين", d: "اليمنى ثم اليسرى 3 مرات." },
    { i: "👂", t: "مسح الرأس والأذنين", d: "أمسح رأسي وأذنيّ مرة واحدة." },
    { i: "🦶", t: "غسل الرجلين", d: "اليمنى ثم اليسرى للكعبين 3 مرات." }
  ];

  const PRAYERS = [
    { i: "🌅", t: "الفجر", r: "ركعتان (2)", time: "عند طلوع الفجر" },
    { i: "☀️", t: "الظهر", r: "4 ركعات", time: "منتصف النهار" },
    { i: "🌤️", t: "العصر", r: "4 ركعات", time: "بعد الظهر" },
    { i: "🌇", t: "المغرب", r: "3 ركعات", time: "عند غروب الشمس" },
    { i: "🌙", t: "العشاء", r: "4 ركعات", time: "في المساء والليل" }
  ];

  const PROPHET = [
    { i: "❤️", t: "من هو نبينا؟", d: "سيدنا محمد ﷺ، خاتم الأنبياء والمرسلين." },
    { i: "👨‍👩‍👦", t: "أمه وأبوه", d: "أبوه عبد الله، وأمه السيدة آمنة بنت وهب." },
    { i: "🕋", t: "أين وُلد؟", d: "وُلد ﷺ في مكة المكرمة في عام الفيل." },
    { i: "💎", t: "أجمل صفاته", d: "عُرف بين الناس بلقب «الصادق الأمين»." }
  ];

  const MORALS = [
    { i: "👨‍👩‍👧", t: "برّ الوالدين", d: "أطيع أمي وأبي وأتحدث معهما بلطف." },
    { i: "💎", t: "الصدق دائماً", d: "أقول الحقيقة دائماً لأن الله يحب الصادقين." },
    { i: "🐱", t: "الرفق بالحيوان", d: "لا أؤذي الحيوانات وأقدم لها الماء والطعام." },
    { i: "😊", t: "الابتسامة", d: "تبسمك في وجه أخيك صدقة." },
    { i: "🧹", t: "النظافة", d: "أحافظ على نظافة جسمي وبيتي ومدرستي." }
  ];

  const ADHKAR = [
    { i: "🍽️", t: "قبل الطعام", d: "بسم الله." },
    { i: "😋", t: "بعد الطعام", d: "الحمد لله الذي أطعمنا وسقانا." },
    { i: "🛏️", t: "قبل النوم", d: "باسمك اللهم أموت وأحيا." },
    { i: "🤧", t: "عند العطاس", d: "أقول: الحمد لله." }
  ];

  const QUIZ = [
    { q: "كم عدد أركان الإسلام؟", opts: ["3 أركان", "5 أركان", "7 أركان"], a: 1 },
    { q: "كم عدد ركعات صلاة الفجر؟", opts: ["ركعتان", "3 ركعات", "4 ركعات"], a: 0 },
    { q: "ماذا نقول قبل أن نأكل؟", opts: ["الحمد لله", "بسم الله", "سبحان الله"], a: 1 },
    { q: "أين وُلد نبينا محمد ﷺ؟", opts: ["مكة المكرمة", "دمشق", "القاهرة"], a: 0 },
    { q: "ما اللقب الذي عُرف به نبينا ﷺ؟", opts: ["الشجاع", "الصادق الأمين", "الكريم"], a: 1 }
  ];

  let activeTab = "pillars";
  let wuduDone = new Set();
  let qIdx = 0, qScore = 0, qLocked = false;

  function injectCSS() {
    if (document.getElementById("njIslCss")) return;
    const s = document.createElement("style");
    s.id = "njIslCss";
    s.textContent = `
      #njIslBtn {
        width: 100%; margin: 0 0 12px; padding: 13px 14px; border: 0; border-radius: 16px;
        background: linear-gradient(135deg, var(--primary, #4f46e5), var(--primary-dark, #3730a3));
        color: #fff; font: 900 15px/1.3 Cairo, Tajawal, sans-serif; cursor: pointer;
        display: flex; align-items: center; justify-content: space-between;
        box-shadow: 0 6px 16px rgba(15,23,42,.15);
      }
      #njIslModal {
        position: fixed !important; inset: 0 !important; z-index: 2147483647 !important;
        background: rgba(15,23,42,.68); display: none;
        align-items: center; justify-content: center; padding: 10px;
      }
      .nj-isl-box {
        width: 100%; max-width: 520px; max-height: 90vh; background: var(--bg, #f8fafc);
        border-radius: 22px; overflow: hidden; display: flex; flex-direction: column;
        box-shadow: 0 20px 50px rgba(0,0,0,.35); font-family: Cairo, Tajawal, sans-serif;
      }
      .nj-isl-head {
        background: linear-gradient(135deg, var(--primary, #4f46e5), var(--primary-dark, #3730a3));
        color: #fff; padding: 14px 16px; display: flex; align-items: center; justify-content: space-between;
      }
      .nj-isl-head h3 { margin: 0; font-size: 17px; font-weight: 900; }
      .nj-isl-x {
        background: rgba(255,255,255,.22); border: 0; color: #fff; width: 34px; height: 34px;
        border-radius: 50%; font-size: 18px; font-weight: 900; cursor: pointer;
      }
      .nj-isl-tabs {
        display: flex; gap: 6px; padding: 10px; overflow-x: auto; background: #fff;
        border-bottom: 1px solid #e2e8f0;
      }
      .nj-isl-tab {
        flex: 0 0 auto; padding: 8px 12px; border-radius: 12px; border: 1.5px solid #e2e8f0;
        background: #f8fafc; color: #334155; font: 800 13px/1 Cairo, sans-serif; cursor: pointer;
      }
      .nj-isl-tab.on {
        background: var(--primary, #4f46e5); color: #fff; border-color: var(--primary, #4f46e5);
      }
      .nj-isl-body { padding: 12px; overflow-y: auto; flex: 1; text-align: right; }
      .nj-isl-card {
        background: #fff; border: 1.5px solid #e2e8f0; border-radius: 16px; padding: 12px 14px;
        margin-bottom: 9px; display: flex; align-items: center; gap: 12px;
      }
      .nj-isl-card.done { border-color: #10b981; background: #ecfdf5; }
      .nj-isl-ico { font-size: 28px; flex: 0 0 auto; }
      .nj-isl-t { font-size: 15px; font-weight: 900; color: #0f172a; margin-bottom: 2px; }
      .nj-isl-d { font-size: 13px; color: #475569; line-height: 1.5; }
      .nj-isl-badge {
        margin-right: auto; background: var(--primary-soft, #eef2ff); color: var(--primary-dark, #3730a3);
        padding: 4px 9px; border-radius: 99px; font-size: 12px; font-weight: 900; white-space: nowrap;
      }
      .nj-isl-note {
        background: var(--primary-soft, #eef2ff); color: var(--primary-dark, #3730a3);
        padding: 10px 12px; border-radius: 14px; font-size: 13px; font-weight: 800; margin-bottom: 10px;
      }
      .nj-isl-opt {
        width: 100%; text-align: right; padding: 12px 14px; margin-bottom: 8px; border-radius: 14px;
        border: 1.5px solid #cbd5e1; background: #fff; font: 800 14px/1.3 Cairo, sans-serif; cursor: pointer;
      }
      .nj-isl-opt.ok { background: #dcfce7; border-color: #16a34a; color: #166534; }
      .nj-isl-opt.no { background: #fee2e2; border-color: #dc2626; color: #991b1b; }
      .nj-isl-reset {
        width: 100%; padding: 11px; border: 0; border-radius: 14px; background: var(--primary, #4f46e5);
        color: #fff; font: 900 14px Cairo, sans-serif; cursor: pointer; margin-top: 6px;
      }
    `;
    document.head.appendChild(s);
  }

  function renderBody() {
    const body = document.getElementById("njIslBody");
    if (!body) return;

    if (activeTab === "pillars") {
      body.innerHTML = `<div class="nj-isl-note">🕋 بُني الإسلام على خمسة أركان عظيمة:</div>` +
        PILLARS.map((x) => `<div class="nj-isl-card"><div class="nj-isl-ico">${x.i}</div><div><div class="nj-isl-t">${x.t}</div><div class="nj-isl-d">${x.d}</div></div></div>`).join("");
    } else if (activeTab === "wudu") {
      const all = wuduDone.size === WUDU.length;
      body.innerHTML = `<div class="nj-isl-note">${all ? "🎉 أحسنت يا بطل! أتممت الوضوء بنجاح ⭐" : "💧 اضغط على كل خطوة بالترتيب لتتعلّم الوضوء:"}</div>` +
        WUDU.map((x, idx) => `
          <div class="nj-isl-card ${wuduDone.has(idx) ? "done" : ""}" data-w="${idx}" style="cursor:pointer">
            <div class="nj-isl-ico">${wuduDone.has(idx) ? "✅" : x.i}</div>
            <div><div class="nj-isl-t">${idx + 1}. ${x.t}</div><div class="nj-isl-d">${x.d}</div></div>
          </div>`).join("") +
        `<button class="nj-isl-reset" id="njWuduReset">🔄 إعادة خطوات الوضوء</button>`;
      body.querySelectorAll("[data-w]").forEach((el) => {
        el.onclick = () => {
          const idx = Number(el.dataset.w);
          wuduDone.has(idx) ? wuduDone.delete(idx) : wuduDone.add(idx);
          renderBody();
        };
      });
      const rb = document.getElementById("njWuduReset");
      if (rb) rb.onclick = () => { wuduDone.clear(); renderBody(); };
    } else if (activeTab === "prayers") {
      body.innerHTML = `<div class="nj-isl-note">🕌 الصلوات الخمس المفروضة في اليوم والليلة:</div>` +
        PRAYERS.map((x) => `<div class="nj-isl-card"><div class="nj-isl-ico">${x.i}</div><div><div class="nj-isl-t">صلاة ${x.t}</div><div class="nj-isl-d">${x.time}</div></div><div class="nj-isl-badge">${x.r}</div></div>`).join("");
    } else if (activeTab === "prophet") {
      body.innerHTML = `<div class="nj-isl-note">❤️ بطاقة التعريف بنبينا الحبيب محمد ﷺ:</div>` +
        PROPHET.map((x) => `<div class="nj-isl-card"><div class="nj-isl-ico">${x.i}</div><div><div class="nj-isl-t">${x.t}</div><div class="nj-isl-d">${x.d}</div></div></div>`).join("");
    } else if (activeTab === "morals") {
      body.innerHTML = `<div class="nj-isl-note">🌟 أخلاق المسلم الصغير التي يحبها الله:</div>` +
        MORALS.map((x) => `<div class="nj-isl-card"><div class="nj-isl-ico">${x.i}</div><div><div class="nj-isl-t">${x.t}</div><div class="nj-isl-d">${x.d}</div></div></div>`).join("");
    } else if (activeTab === "quiz") {
      const adhkarHtml = `<div class="nj-isl-note">🤲 أذكاري اليومية القصيرة:</div>` +
        ADHKAR.map((x) => `<div class="nj-isl-card"><div class="nj-isl-ico">${x.i}</div><div><div class="nj-isl-t">${x.t}</div><div class="nj-isl-d">${x.d}</div></div></div>`).join("");
      if (qIdx >= QUIZ.length) {
        body.innerHTML = adhkarHtml + `<div class="nj-isl-card done" style="flex-direction:column;text-align:center">
          <div style="font-size:36px">🏆⭐</div>
          <div class="nj-isl-t">رائع يا بطل! نتيجتك ${qScore} من ${QUIZ.length}</div>
          <button class="nj-isl-reset" id="njQuizRe">🔁 العب الاختبار مرة أخرى</button></div>`;
        document.getElementById("njQuizRe").onclick = () => { qIdx = 0; qScore = 0; qLocked = false; renderBody(); };
      } else {
        const cur = QUIZ[qIdx];
        body.innerHTML = adhkarHtml + `<div class="nj-isl-note">⭐ اختبار سريع (${qIdx + 1}/${QUIZ.length}): ${cur.q}</div>` +
          cur.opts.map((o, i) => `<button class="nj-isl-opt" data-o="${i}">${o}</button>`).join("");
        body.querySelectorAll("[data-o]").forEach((btn) => {
          btn.onclick = () => {
            if (qLocked) return;
            qLocked = true;
            const pick = Number(btn.dataset.o);
            if (pick === cur.a) { btn.classList.add("ok"); qScore++; }
            else { btn.classList.add("no"); body.querySelector(`[data-o="${cur.a}"]`).classList.add("ok"); }
            setTimeout(() => { qIdx++; qLocked = false; renderBody(); }, 800);
          };
        });
      }
    }
  }

  function closeCorner() {
    const m = document.getElementById("njIslModal");
    if (m) m.style.setProperty("display", "none", "important");
  }

  function ensureModal() {
    if (document.getElementById("njIslModal")) return;
    const tabs = [
      ["pillars", "🕋 الأركان"], ["wudu", "💧 الوضوء"], ["prayers", "🕌 الصلاة"],
      ["prophet", "❤️ نبينا ﷺ"], ["morals", "🌟 أخلاقي"], ["quiz", "🤲 أذكار واختبار"]
    ];
    const m = document.createElement("div");
    m.id = "njIslModal";
    m.innerHTML = `
      <div class="nj-isl-box">
        <div class="nj-isl-head">
          <h3>🕌 ركن المسلم الصغير</h3>
          <button class="nj-isl-x" id="njIslClose">✕</button>
        </div>
        <div class="nj-isl-tabs">
          ${tabs.map(([id, lbl]) => `<button class="nj-isl-tab ${id === activeTab ? "on" : ""}" data-t="${id}">${lbl}</button>`).join("")}
        </div>
        <div class="nj-isl-body" id="njIslBody"></div>
      </div>`;
    document.body.appendChild(m);
    m.addEventListener("click", (e) => { if (e.target === m) closeCorner(); });
    document.getElementById("njIslClose").addEventListener("click", closeCorner);
    m.querySelectorAll(".nj-isl-tab").forEach((b) => {
      b.addEventListener("click", () => {
        activeTab = b.dataset.t;
        m.querySelectorAll(".nj-isl-tab").forEach((x) => x.classList.toggle("on", x.dataset.t === activeTab));
        renderBody();
      });
    });
  }

  function openCorner() {
    ensureModal();
    const closeSheetBtn = document.querySelector("#njOptionsBackdrop .nj-sheet-header button");
    if (closeSheetBtn) closeSheetBtn.click();
    const m = document.getElementById("njIslModal");
    if (m) m.style.setProperty("display", "flex", "important");
    renderBody();
  }

  function attach() {
    const sheet = document.querySelector("#njOptionsBackdrop .nj-options-sheet");
    if (!sheet || document.getElementById("njIslBtn")) return;
    const btn = document.createElement("button");
    btn.id = "njIslBtn";
    btn.type = "button";
    btn.innerHTML = `<span>🕌 ركن المسلم الصغير</span><span>👈 افتح</span>`;
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      openCorner();
    });
    const themeBox = document.getElementById("njThemeBox");
    const header = sheet.querySelector(".nj-sheet-header");
    if (themeBox && themeBox.nextSibling) sheet.insertBefore(btn, themeBox.nextSibling);
    else if (header && header.nextSibling) sheet.insertBefore(btn, header.nextSibling);
    else sheet.appendChild(btn);
  }

  function init() {
    injectCSS();
    attach();
    let n = 0;
    const tm = setInterval(() => {
      n++;
      attach();
      if (document.getElementById("njIslBtn") || n >= 15) clearInterval(tm);
    }, 500);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
