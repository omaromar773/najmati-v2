/* islamic-corner.js v3 - Voice + Stars Celebration for Najmati */
(function () {
  if (window.__njIslamicV3) return;
  window.__njIslamicV3 = true;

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
    { i: "🌅", t: "صلاة الفجر", r: "ركعتان (2)", d: "ركعتان عند طلوع الفجر." },
    { i: "☀️", t: "صلاة الظهر", r: "4 ركعات", d: "أربع ركعات في منتصف النهار." },
    { i: "🌤️", t: "صلاة العصر", r: "4 ركعات", d: "أربع ركعات بعد الظهر." },
    { i: "🌇", t: "صلاة المغرب", r: "3 ركعات", d: "ثلاث ركعات عند غروب الشمس." },
    { i: "🌙", t: "صلاة العشاء", r: "4 ركعات", d: "أربع ركعات في المساء والليل." }
  ];

  const PROPHET = [
    { i: "❤️", t: "من هو نبينا؟", d: "سيدنا محمد صلى الله عليه وسلم، خاتم الأنبياء والمرسلين." },
    { i: "👨‍👩‍👦", t: "أمه وأبوه", d: "أبوه عبد الله، وأمه السيدة آمنة بنت وهب." },
    { i: "🕋", t: "أين وُلد؟", d: "وُلد في مكة المكرمة في عام الفيل." },
    { i: "💎", t: "أجمل صفاته", d: "عُرف بين الناس بلقب الصادق الأمين." }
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

  const CHEERS = [
    "أحسنت يا بطل! رائع جداً، ربحت عشر نجوم ذهبية!",
    "ممتاز يا نجم! بارك الله فيك، إليك عشر نجوم لامعة!",
    "عمل رائع يا بطل! أنت مسلم صغير ذكي ومجتهد!"
  ];

  let activeTab = "pillars";
  let wuduDone = new Set();
  let doneTabs = new Set();
  let stars = Number(localStorage.getItem("nj_isl_stars") || 0);
  let qIdx = 0, qScore = 0, qLocked = false;

  function speak(text) {
    if (!("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text.replace(/ﷺ/g, "صلى الله عليه وسلم"));
      u.lang = "ar-SA";
      u.rate = 0.92;
      const voices = window.speechSynthesis.getVoices();
      const ar = voices.find((v) => v.lang && v.lang.startsWith("ar"));
      if (ar) u.voice = ar;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function playChime() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.value = freq;
        g.gain.setValueAtTime(0.14, ctx.currentTime + i * 0.1);
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.1 + 0.35);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.1);
        osc.stop(ctx.currentTime + i * 0.1 + 0.36);
      });
    } catch (e) {}
  }

  function celebrate(msg, addStars) {
    stars += addStars;
    localStorage.setItem("nj_isl_stars", String(stars));
    const sc = document.getElementById("njIslStars");
    if (sc) sc.textContent = `⭐ ${stars}`;
    playChime();
    const cheer = CHEERS[Math.floor(Math.random() * CHEERS.length)];
    speak(cheer);

    const layer = document.createElement("div");
    layer.className = "nj-star-layer";
    const icons = ["⭐", "🌟", "✨", "🏆", "🎉"];
    for (let i = 0; i < 34; i++) {
      const sp = document.createElement("span");
      sp.className = "nj-star-drop";
      sp.textContent = icons[i % icons.length];
      sp.style.left = Math.random() * 96 + "%";
      sp.style.fontSize = 18 + Math.random() * 20 + "px";
      sp.style.animationDelay = (Math.random() * 0.7).toFixed(2) + "s";
      sp.style.animationDuration = (1.6 + Math.random() * 1.1).toFixed(2) + "s";
      layer.appendChild(sp);
    }
    const toast = document.createElement("div");
    toast.className = "nj-star-toast";
    toast.innerHTML = `<div style="font-size:34px">🌟⭐🏆⭐🌟</div><div>${msg}</div><div style="font-size:13px;opacity:.9">+${addStars} نجوم ذهبية!</div>`;
    layer.appendChild(toast);
    document.body.appendChild(layer);
    setTimeout(() => layer.remove(), 2900);
  }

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
        position: fixed !important; inset: 0 !important; z-index: 2147483646 !important;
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
        color: #fff; padding: 12px 14px; display: flex; align-items: center; gap: 8px;
      }
      .nj-isl-head h3 { margin: 0; font-size: 16px; font-weight: 900; flex: 1; }
      .nj-isl-stars {
        background: rgba(255,255,255,.22); padding: 4px 10px; border-radius: 99px;
        font-size: 13px; font-weight: 900; white-space: nowrap;
      }
      .nj-isl-x {
        background: rgba(255,255,255,.22); border: 0; color: #fff; width: 32px; height: 32px;
        border-radius: 50%; font-size: 17px; font-weight: 900; cursor: pointer;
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
        background: #fff; border: 1.5px solid #e2e8f0; border-radius: 16px; padding: 11px 12px;
        margin-bottom: 9px; display: flex; align-items: center; gap: 10px;
      }
      .nj-isl-card.done { border-color: #10b981; background: #ecfdf5; }
      .nj-isl-ico { font-size: 26px; flex: 0 0 auto; }
      .nj-isl-info { flex: 1; min-width: 0; }
      .nj-isl-t { font-size: 14px; font-weight: 900; color: #0f172a; margin-bottom: 2px; }
      .nj-isl-d { font-size: 13px; color: #475569; line-height: 1.45; }
      .nj-isl-spk {
        flex: 0 0 auto; width: 38px; height: 38px; border-radius: 12px; border: 0;
        background: var(--primary-soft, #eef2ff); color: var(--primary-dark, #3730a3);
        font-size: 18px; cursor: pointer; display: grid; place-items: center;
      }
      .nj-isl-spk:active { transform: scale(.92); }
      .nj-isl-badge {
        background: var(--primary-soft, #eef2ff); color: var(--primary-dark, #3730a3);
        padding: 3px 8px; border-radius: 99px; font-size: 11px; font-weight: 900; display: inline-block; margin-top: 3px;
      }
      .nj-isl-note {
        background: var(--primary-soft, #eef2ff); color: var(--primary-dark, #3730a3);
        padding: 10px 12px; border-radius: 14px; font-size: 13px; font-weight: 800; margin-bottom: 10px;
        display: flex; align-items: center; justify-content: space-between; gap: 8px;
      }
      .nj-isl-opt {
        width: 100%; text-align: right; padding: 12px 14px; margin-bottom: 8px; border-radius: 14px;
        border: 1.5px solid #cbd5e1; background: #fff; font: 800 14px/1.3 Cairo, sans-serif; cursor: pointer;
      }
      .nj-isl-opt.ok { background: #dcfce7; border-color: #16a34a; color: #166534; }
      .nj-isl-opt.no { background: #fee2e2; border-color: #dc2626; color: #991b1b; }
      .nj-isl-donebtn {
        width: 100%; padding: 13px; border: 0; border-radius: 16px; margin-top: 6px;
        background: linear-gradient(135deg, #f59e0b, #ea580c); color: #fff;
        font: 900 15px Cairo, sans-serif; cursor: pointer; box-shadow: 0 6px 16px rgba(245,158,11,.35);
      }
      .nj-isl-reset {
        width: 100%; padding: 11px; border: 0; border-radius: 14px; background: var(--primary, #4f46e5);
        color: #fff; font: 900 14px Cairo, sans-serif; cursor: pointer; margin-top: 6px;
      }
      .nj-star-layer {
        position: fixed; inset: 0; z-index: 2147483647; pointer-events: none; overflow: hidden;
        display: flex; align-items: center; justify-content: center;
      }
      .nj-star-drop {
        position: absolute; top: -40px; animation: njStarFall linear forwards;
      }
      @keyframes njStarFall {
        0% { transform: translateY(0) rotate(0deg) scale(1); opacity: 1; }
        100% { transform: translateY(105vh) rotate(360deg) scale(1.25); opacity: 0; }
      }
      .nj-star-toast {
        background: linear-gradient(135deg, #f59e0b, #ea580c); color: #fff; padding: 18px 24px;
        border-radius: 22px; text-align: center; font: 900 18px/1.5 Cairo, sans-serif;
        box-shadow: 0 18px 40px rgba(0,0,0,.35); animation: njPop .35s ease;
      }
      @keyframes njPop { from { transform: scale(.6); opacity: 0; } to { transform: scale(1); opacity: 1; } }
    `;
    document.head.appendChild(s);
  }

  function cardHTML(x, extraBadge) {
    const say = encodeURIComponent(`${x.t}. ${x.d}`);
    return `<div class="nj-isl-card">
      <div class="nj-isl-ico">${x.i}</div>
      <div class="nj-isl-info">
        <div class="nj-isl-t">${x.t}</div>
        <div class="nj-isl-d">${x.d}</div>
        ${extraBadge ? `<span class="nj-isl-badge">${extraBadge}</span>` : ""}
      </div>
      <button type="button" class="nj-isl-spk" data-say="${say}" aria-label="استمع">🔊</button>
    </div>`;
  }

  function bindSpeakers(root) {
    root.querySelectorAll("[data-say]").forEach((b) => {
      b.onclick = (e) => {
        e.stopPropagation();
        speak(decodeURIComponent(b.dataset.say));
      };
    });
  }

  function finishBtnHTML(tabId, label) {
    const done = doneTabs.has(tabId);
    return `<button type="button" class="nj-isl-donebtn" id="njFinishTab">
      ${done ? "🌟 رائع! أتممتها (اضغط لمزيد من النجوم ⭐)" : `🌟 أتممتُ ${label}! (+10 نجوم ⭐)`}
    </button>`;
  }

  function bindFinish(tabId, label) {
    const b = document.getElementById("njFinishTab");
    if (!b) return;
    b.onclick = () => {
      doneTabs.add(tabId);
      celebrate(`أحسنت يا بطل! أتممت ${label}`, 10);
      renderBody();
    };
  }

  function renderBody() {
    const body = document.getElementById("njIslBody");
    if (!body) return;

    if (activeTab === "pillars") {
      body.innerHTML = `<div class="nj-isl-note">🕋 اضغط على 🔊 للاستماع لأركان الإسلام الخمسة:</div>` +
        PILLARS.map((x) => cardHTML(x)).join("") + finishBtnHTML("pillars", "أركان الإسلام");
      bindFinish("pillars", "أركان الإسلام");
    } else if (activeTab === "wudu") {
      const all = wuduDone.size === WUDU.length;
      body.innerHTML = `<div class="nj-isl-note">${all ? "🎉 أحسنت يا بطل! أتممت الوضوء بنجاح ⭐" : "💧 اضغط على كل خطوة بالترتيب أو اضغط 🔊 للاستماع:"}</div>` +
        WUDU.map((x, idx) => {
          const say = encodeURIComponent(`${x.t}. ${x.d}`);
          return `<div class="nj-isl-card ${wuduDone.has(idx) ? "done" : ""}" data-w="${idx}" style="cursor:pointer">
            <div class="nj-isl-ico">${wuduDone.has(idx) ? "✅" : x.i}</div>
            <div class="nj-isl-info"><div class="nj-isl-t">${idx + 1}. ${x.t}</div><div class="nj-isl-d">${x.d}</div></div>
            <button type="button" class="nj-isl-spk" data-say="${say}" aria-label="استمع">🔊</button>
          </div>`;
        }).join("") +
        `<button class="nj-isl-reset" id="njWuduReset">🔄 إعادة خطوات الوضوء</button>`;
      body.querySelectorAll("[data-w]").forEach((el) => {
        el.onclick = () => {
          const idx = Number(el.dataset.w);
          const wasAll = wuduDone.size === WUDU.length;
          wuduDone.has(idx) ? wuduDone.delete(idx) : wuduDone.add(idx);
          if (!wasAll && wuduDone.size === WUDU.length) celebrate("ممتاز يا بطل! أتممت خطوات الوضوء!", 15);
          renderBody();
        };
      });
      const rb = document.getElementById("njWuduReset");
      if (rb) rb.onclick = () => { wuduDone.clear(); renderBody(); };
    } else if (activeTab === "prayers") {
      body.innerHTML = `<div class="nj-isl-note">🕌 الصلوات الخمس المفروضة (اضغط 🔊 للاستماع):</div>` +
        PRAYERS.map((x) => cardHTML(x, x.r)).join("") + finishBtnHTML("prayers", "الصلوات الخمس");
      bindFinish("prayers", "الصلوات الخمس");
    } else if (activeTab === "prophet") {
      body.innerHTML = `<div class="nj-isl-note">❤️ بطاقة التعريف بنبينا الحبيب محمد ﷺ:</div>` +
        PROPHET.map((x) => cardHTML(x)).join("") + finishBtnHTML("prophet", "فقرة نبينا ﷺ");
      bindFinish("prophet", "فقرة نبينا ﷺ");
    } else if (activeTab === "morals") {
      body.innerHTML = `<div class="nj-isl-note">🌟 أخلاق المسلم الصغير التي يحبها الله:</div>` +
        MORALS.map((x) => cardHTML(x)).join("") + finishBtnHTML("morals", "أخلاقي الجميلة");
      bindFinish("morals", "أخلاقي الجميلة");
    } else if (activeTab === "quiz") {
      const adhkarHtml = `<div class="nj-isl-note">🤲 أذكاري اليومية (اضغط 🔊 للاستماع):</div>` +
        ADHKAR.map((x) => cardHTML(x)).join("");
      if (qIdx >= QUIZ.length) {
        body.innerHTML = adhkarHtml + `<div class="nj-isl-card done" style="flex-direction:column;text-align:center">
          <div style="font-size:36px">🏆⭐🌟</div>
          <div class="nj-isl-t">رائع يا بطل! نتيجتك ${qScore} من ${QUIZ.length}</div>
          <button class="nj-isl-donebtn" id="njQuizRe">🔁 العب الاختبار مرة أخرى</button></div>`;
        document.getElementById("njQuizRe").onclick = () => { qIdx = 0; qScore = 0; qLocked = false; renderBody(); };
      } else {
        const cur = QUIZ[qIdx];
        const qSay = encodeURIComponent(cur.q);
        body.innerHTML = adhkarHtml + `<div class="nj-isl-note"><span>⭐ سؤال (${qIdx + 1}/${QUIZ.length}): ${cur.q}</span>
          <button type="button" class="nj-isl-spk" data-say="${qSay}">🔊</button></div>` +
          cur.opts.map((o, i) => `<button class="nj-isl-opt" data-o="${i}">${o}</button>`).join("");
        body.querySelectorAll("[data-o]").forEach((btn) => {
          btn.onclick = () => {
            if (qLocked) return;
            qLocked = true;
            const pick = Number(btn.dataset.o);
            if (pick === cur.a) { btn.classList.add("ok"); qScore++; speak("أحسنت!"); }
            else { btn.classList.add("no"); body.querySelector(`[data-o="${cur.a}"]`).classList.add("ok"); speak("حاول مرة أخرى يا بطل"); }
            setTimeout(() => {
              qIdx++; qLocked = false;
              if (qIdx >= QUIZ.length) celebrate(`بطل الاختبار! نتيجتك ${qScore} من ${QUIZ.length}`, 20);
              renderBody();
            }, 850);
          };
        });
      }
    }
    bindSpeakers(body);
  }

  function closeCorner() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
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
          <span class="nj-isl-stars" id="njIslStars">⭐ ${stars}</span>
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
