/* mental-math.js v3 - 12-Level Mental Math Academy + Najmoon Cheer, Clapping & Child Name */
(function () {
  if (window.__njMentalMathV3) return;
  window.__njMentalMathV3 = true;

  const STARS_KEY = "nj_mental_math_stars_v2";

  const STAGES = [
    {
      name: "🌱 المرحلة 1: التأسيس الذهني", color: "#10b981", soft: "#ecfdf5",
      levels: [
        { id: 1, title: "الجمع السريع (ضمن 10)", icon: "➕" },
        { id: 2, title: "الطرح السريع (ضمن 10)", icon: "➖" },
        { id: 3, title: "أصدقاء العشرة", icon: "🤝" }
      ]
    },
    {
      name: "🚀 المرحلة 2: القوة والمرونة", color: "#0ea5e9", soft: "#f0f9ff",
      levels: [
        { id: 4, title: "المضاعفات الذكية", icon: "👯" },
        { id: 5, title: "الجمع عبر العشرة (ضمن 20)", icon: "🌉" },
        { id: 6, title: "الطرح الذهني (ضمن 20)", icon: "🎯" }
      ]
    },
    {
      name: "⚡ المرحلة 3: الأرقام الكبيرة", color: "#f59e0b", soft: "#fffbeb",
      levels: [
        { id: 7, title: "جمع وطرح العشرات", icon: "🔟" },
        { id: 8, title: "لعبة +10 و -10 السريعة", icon: "⬆️" },
        { id: 9, title: "رقمان ذهنياً (ضمن 99)", icon: "🧠" }
      ]
    },
    {
      name: "🏆 المرحلة 4: نادي العباقرة", color: "#8b5cf6", soft: "#f5f3ff",
      levels: [
        { id: 10, title: "العدد المفقود", icon: "🔍" },
        { id: 11, title: "سلسلة من 3 أرقام", icon: "⛓️" },
        { id: 12, title: "تحدي الـ 60 ثانية", icon: "⏱️" }
      ]
    }
  ];

  let state = { level: 1, qIndex: 0, total: 10, score: 0, streak: 0, answer: 0, locked: false, timeLeft: 60 };
  let timerId = null;
  let audioCtx = null;

  function getChildName() {
    try {
      const txt = document.body ? document.body.innerText || "" : "";
      const m = txt.match(/أهلاً\s+يا\s+([^\n!؟]+)/);
      if (m && m[1]) {
        const clean = m[1].replace(/[!؟.,]/g, "").trim();
        if (clean) return clean.split(/\s+/)[0];
      }
    } catch (_) {}
    return "بطل";
  }

  function playClapAndChime() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;

      // Cheerful chime notes
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now + i * 0.08);
        gain.gain.setValueAtTime(0.16, now + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.25);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.26);
      });

      // Short rhythmic claps
      [0.05, 0.19, 0.33, 0.47].forEach((offset) => {
        const bufSize = audioCtx.sampleRate * 0.06;
        const buf = audioCtx.createBuffer(1, bufSize, audioCtx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.25));
        const noise = audioCtx.createBufferSource();
        noise.buffer = buf;
        const filter = audioCtx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.value = 1200;
        const gain = audioCtx.createGain();
        gain.gain.setValueAtTime(0.28, now + offset);
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(audioCtx.destination);
        noise.start(now + offset);
      });
    } catch (_) {}
  }

  function speakArabic(text) {
    try {
      if (!("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "ar-SA";
      u.rate = 1.0;
      u.pitch = 1.15;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  function spawnConfetti(container) {
    if (!container) return;
    const icons = ["👏", "⭐", "🎉", "✨", "🌟"];
    for (let i = 0; i < 8; i++) {
      const sp = document.createElement("span");
      sp.className = "nj-mm-spark";
      sp.textContent = icons[i % icons.length];
      sp.style.left = `${12 + Math.random() * 76}%`;
      sp.style.animationDelay = `${Math.random() * 0.18}s`;
      container.appendChild(sp);
      setTimeout(() => sp.remove(), 950);
    }
  }

  function loadStars() {
    try { return JSON.parse(localStorage.getItem(STARS_KEY) || "{}"); } catch (_) { return {}; }
  }

  function saveStars(levelId, stars) {
    const data = loadStars();
    if (!data[levelId] || stars > data[levelId]) {
      data[levelId] = stars;
      try { localStorage.setItem(STARS_KEY, JSON.stringify(data)); } catch (_) {}
    }
  }

  function stopTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
  }

  function injectStyles() {
    if (document.getElementById("njMentalMathStylesV3")) return;
    const style = document.createElement("style");
    style.id = "njMentalMathStylesV3";
    style.textContent = `
      #njMentalMathLaunchBtn {
        width: 100%; margin: 4px 0 12px; padding: 13px 16px; border-radius: 16px;
        border: 2px solid #8b5cf6; background: linear-gradient(135deg, #f5f3ff, #ede9fe);
        color: #5b21b6; font-family: "Cairo","Tajawal",system-ui,sans-serif;
        font-size: 14.5px; font-weight: 900; display: flex; align-items: center;
        justify-content: space-between; cursor: pointer; touch-action: manipulation;
      }
      #njMentalModal {
        position: fixed !important; inset: 0 !important; z-index: 2147483650 !important;
        background: rgba(15, 23, 42, 0.68); backdrop-filter: blur(4px);
        display: none; align-items: center; justify-content: center; padding: 12px;
        direction: rtl; font-family: "Cairo","Tajawal",system-ui,sans-serif;
      }
      #njMentalModal.is-open { display: flex !important; }
      .nj-mm-box {
        position: relative; overflow-x: hidden;
        width: 100%; max-width: 460px; max-height: 88vh; overflow-y: auto;
        background: #ffffff; border-radius: 26px; padding: 18px 16px 22px;
        box-shadow: 0 24px 50px rgba(15, 23, 42, 0.35); text-align: center;
      }
      .nj-mm-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
      .nj-mm-title { margin: 0; font-size: 17px; font-weight: 900; color: #0f172a; }
      .nj-mm-close {
        width: 34px; height: 34px; border-radius: 50%; border: none;
        background: #f1f5f9; color: #475569; font-size: 21px; font-weight: 800; cursor: pointer;
      }
      .nj-mm-summary {
        background: #eef2ff; color: #3730a3; padding: 8px 12px; border-radius: 14px;
        font-size: 13px; font-weight: 900; margin-bottom: 12px;
      }
      .nj-mm-stage-title { text-align: right; font-size: 13.5px; font-weight: 900; margin: 12px 2px 6px; }
      .nj-mm-level-btn {
        width: 100%; padding: 11px 13px; margin-bottom: 8px; border-radius: 15px;
        border: 1.5px solid #e2e8f0; background: #f8fafc; color: #1e293b;
        font-family: inherit; font-size: 13.5px; font-weight: 900;
        display: flex; align-items: center; justify-content: space-between;
        cursor: pointer; touch-action: manipulation;
      }
      .nj-mm-stats {
        display: flex; justify-content: space-between; background: #f8fafc;
        padding: 9px 14px; border-radius: 14px; font-size: 13.5px; font-weight: 900;
        color: #334155; margin-bottom: 10px;
      }
      .nj-najmoon-bar {
        display: flex; align-items: center; gap: 10px; background: #fffbeb;
        border: 1.5px solid #fde68a; border-radius: 18px; padding: 8px 12px;
        margin-bottom: 12px; text-align: right;
      }
      .nj-najmoon-avatar {
        font-size: 34px; line-height: 1; transition: transform 0.2s ease; flex-shrink: 0;
      }
      .nj-najmoon-avatar.is-happy { animation: njBounce 0.55s ease infinite; }
      .nj-najmoon-speech { font-size: 13.5px; font-weight: 900; color: #92400e; }
      .nj-mm-question {
        font-size: 38px; font-weight: 900; color: #4f46e5; background: #eef2ff;
        border: 2px dashed #c7d2fe; border-radius: 20px; padding: 18px 10px;
        margin-bottom: 14px; direction: ltr;
      }
      .nj-mm-choices { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 10px; }
      .nj-mm-choice {
        padding: 15px 6px; border-radius: 18px; border: 2px solid #cbd5e1;
        background: #ffffff; color: #0f172a; font-family: inherit; font-size: 24px;
        font-weight: 900; cursor: pointer; touch-action: manipulation;
      }
      .nj-mm-choice.is-correct { background: #dcfce7; border-color: #16a34a; color: #15803d; }
      .nj-mm-choice.is-wrong { background: #fee2e2; border-color: #dc2626; color: #b91c1c; }
      .nj-mm-action {
        width: 100%; padding: 12px; margin-top: 9px; border-radius: 15px; border: none;
        background: linear-gradient(135deg, #4f46e5, #6366f1); color: #ffffff;
        font-family: inherit; font-size: 14.5px; font-weight: 900; cursor: pointer;
      }
      .nj-mm-spark {
        position: absolute; top: 45%; font-size: 24px; pointer-events: none;
        animation: njFloatUp 0.9s ease-out forwards; z-index: 20;
      }
      @keyframes njBounce {
        0%, 100% { transform: translateY(0) scale(1); }
        50% { transform: translateY(-7px) scale(1.18); }
      }
      @keyframes njFloatUp {
        0% { transform: translateY(0) scale(0.7); opacity: 1; }
        100% { transform: translateY(-110px) scale(1.3); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }

  function rand(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function generateQuestion(lv) {
    let text = "", ans = 0, step = 1, maxVal = 25;
    if (lv === 12) lv = rand(1, 10);

    if (lv === 1) {
      const a = rand(1, 7), b = rand(1, 10 - a);
      ans = a + b; text = `${a} + ${b} = ?`;
    } else if (lv === 2) {
      const a = rand(2, 10), b = rand(1, a - 1);
      ans = a - b; text = `${a} - ${b} = ?`;
    } else if (lv === 3) {
      const a = rand(1, 9);
      ans = 10 - a; text = `${a} + ? = 10`;
    } else if (lv === 4) {
      const a = rand(1, 10);
      ans = a + a; text = `${a} + ${a} = ?`;
    } else if (lv === 5) {
      const a = rand(6, 9), b = rand(11 - a, 9);
      ans = a + b; text = `${a} + ${b} = ?`;
    } else if (lv === 6) {
      const a = rand(11, 19), b = rand(2, Math.min(9, a - 2));
      ans = a - b; text = `${a} - ${b} = ?`;
    } else if (lv === 7) {
      step = 10; maxVal = 90;
      if (Math.random() < 0.5) {
        const a = rand(1, 5) * 10, b = rand(1, 9 - a / 10) * 10;
        ans = a + b; text = `${a} + ${b} = ?`;
      } else {
        const a = rand(3, 9) * 10, b = rand(1, a / 10 - 1) * 10;
        ans = a - b; text = `${a} - ${b} = ?`;
      }
    } else if (lv === 8) {
      maxVal = 99;
      if (Math.random() < 0.5) {
        const a = rand(11, 85); ans = a + 10; text = `${a} + 10 = ?`;
      } else {
        const a = rand(21, 95); ans = a - 10; text = `${a} - 10 = ?`;
      }
    } else if (lv === 9) {
      maxVal = 99;
      if (Math.random() < 0.5) {
        const a1 = rand(1, 4), a0 = rand(1, 5), b1 = rand(1, 4), b0 = rand(1, 9 - a0);
        const a = a1 * 10 + a0, b = b1 * 10 + b0;
        ans = a + b; text = `${a} + ${b} = ?`;
      } else {
        const a1 = rand(3, 8), a0 = rand(3, 9), b1 = rand(1, a1 - 1), b0 = rand(1, a0 - 1);
        const a = a1 * 10 + a0, b = b1 * 10 + b0;
        ans = a - b; text = `${a} - ${b} = ?`;
      }
    } else if (lv === 10) {
      const a = rand(2, 11), b = rand(2, 9);
      ans = a; text = `? + ${b} = ${a + b}`;
    } else {
      const a = rand(2, 9), b = rand(2, 8), c = rand(1, Math.min(7, a + b - 1));
      ans = a + b - c; text = `${a} + ${b} - ${c} = ?`;
    }

    const choices = new Set([ans]);
    while (choices.size < 3) {
      const d = rand(-3, 3) * step;
      const w = ans + (d === 0 ? 2 * step : d);
      if (w >= 0 && w <= maxVal) choices.add(w);
    }
    return { text, ans, choices: Array.from(choices).sort(() => Math.random() - 0.5) };
  }

  function renderMenu() {
    stopTimer();
    const body = document.getElementById("njMmBody");
    if (!body) return;
    const starsMap = loadStars();
    const totalStars = Object.values(starsMap).reduce((s, v) => s + v, 0);
    const child = getChildName();

    let html = `<div class="nj-mm-summary">⭐ أهلاً يا ${child}! نجومك في الأكاديمية: ${totalStars} / 36</div>`;
    STAGES.forEach((st) => {
      html += `<div class="nj-mm-stage-title" style="color:${st.color}">${st.name}</div>`;
      st.levels.forEach((lv) => {
        const earned = starsMap[lv.id] || 0;
        const starIcons = "⭐".repeat(earned) + "☆".repeat(3 - earned);
        html += `
          <button type="button" class="nj-mm-level-btn" data-lv="${lv.id}" style="border-color:${st.color};background:${st.soft};">
            <span>${lv.icon} ${lv.id}. ${lv.title}</span>
            <span style="font-size:12px;">${starIcons}</span>
          </button>`;
      });
    });

    body.innerHTML = html;
    body.querySelectorAll(".nj-mm-level-btn").forEach((btn) => {
      btn.addEventListener("click", () => startLevel(parseInt(btn.dataset.lv, 10)));
    });
  }

  function startLevel(levelId) {
    stopTimer();
    const isBlitz = levelId === 12;
    state = { level: levelId, qIndex: 0, total: isBlitz ? 999 : 10, score: 0, streak: 0, answer: 0, locked: false, timeLeft: 60 };
    if (isBlitz) {
      timerId = setInterval(() => {
        state.timeLeft--;
        const tEl = document.getElementById("njMmTimer");
        if (tEl) tEl.textContent = `⏱️ ${state.timeLeft} ث`;
        if (state.timeLeft <= 0) { stopTimer(); renderResult(); }
      }, 1000);
    }
    nextQuestion();
  }

  function nextQuestion() {
    if (state.level !== 12 && state.qIndex >= state.total) { renderResult(); return; }
    state.locked = false;
    const q = generateQuestion(state.level);
    state.answer = q.ans;
    const child = getChildName();
    const counterText = state.level === 12 ? `<span id="njMmTimer">⏱️ ${state.timeLeft} ث</span>` : `<span>السؤال: ${state.qIndex + 1} / ${state.total}</span>`;

    const body = document.getElementById("njMmBody");
    body.innerHTML = `
      <div class="nj-mm-stats">
        ${counterText}
        <span>⭐ ${state.score}</span>
        <span>🔥 ${state.streak}</span>
      </div>
      <div class="nj-najmoon-bar" id="njNajmoonBar">
        <div class="nj-najmoon-avatar" id="njNajmoonAvatar">🌟</div>
        <div class="nj-najmoon-speech" id="njNajmoonSpeech">يلا يا ${child}، فكّر بسرعة واختر الإجابة الصحيحة!</div>
      </div>
      <div class="nj-mm-question">${q.text}</div>
      <div class="nj-mm-choices">
        ${q.choices.map((c) => `<button type="button" class="nj-mm-choice" data-val="${c}">${c}</button>`).join("")}
      </div>
      <button type="button" id="njMmBackBtn" class="nj-mm-action" style="background:#f1f5f9;color:#475569;margin-top:8px;">العودة للمستويات</button>
    `;

    body.querySelectorAll(".nj-mm-choice").forEach((btn) => {
      btn.addEventListener("click", () => handleChoice(btn, parseInt(btn.dataset.val, 10)));
    });
    document.getElementById("njMmBackBtn").addEventListener("click", renderMenu);
  }

  function handleChoice(btn, val) {
    if (state.locked) return;
    state.locked = true;
    const child = getChildName();
    const avatar = document.getElementById("njNajmoonAvatar");
    const speech = document.getElementById("njNajmoonSpeech");
    const box = document.querySelector("#njMentalModal .nj-mm-box");

    if (val === state.answer) {
      state.score++;
      state.streak++;
      btn.classList.add("is-correct");
      const cheers = [
        `رائع يا بطل! أحسنت يا ${child}! 👏`,
        `أحسنت يا جميل! إجابة ذكية يا ${child}! 🌟`,
        `ممتاز يا عبقري! نجمون يصفق لك يا ${child}! 👏`,
        `برافو يا ${child}! سريع وذكي جداً! 🎉`
      ];
      const msg = cheers[rand(0, cheers.length - 1)];
      if (avatar) { avatar.textContent = "👏🌟"; avatar.classList.add("is-happy"); }
      if (speech) { speech.style.color = "#15803d"; speech.textContent = msg; }
      playClapAndChime();
      spawnConfetti(box);
      speakArabic(msg.replace(/[👏🌟🎉]/g, ""));
    } else {
      state.streak = 0;
      btn.classList.add("is-wrong");
      document.querySelectorAll(".nj-mm-choice").forEach((b) => {
        if (parseInt(b.dataset.val, 10) === state.answer) b.classList.add("is-correct");
      });
      const gentle = `لا بأس يا ${child}، الإجابة الصحيحة هي ${state.answer}. أنت بطل وستنجح في السؤال التالي!`;
      if (avatar) avatar.textContent = "🤗⭐";
      if (speech) { speech.style.color = "#dc2626"; speech.textContent = gentle; }
      speakArabic(`الإجابة هي ${state.answer}، حاول مرة أخرى يا ${child}`);
    }

    state.qIndex++;
    setTimeout(nextQuestion, state.level === 12 ? 700 : 1400);
  }

  function renderResult() {
    stopTimer();
    const child = getChildName();
    const isBlitz = state.level === 12;
    const earned = isBlitz
      ? (state.score >= 12 ? 3 : state.score >= 7 ? 2 : state.score >= 3 ? 1 : 0)
      : (state.score >= 9 ? 3 : state.score >= 6 ? 2 : state.score >= 3 ? 1 : 0);
    saveStars(state.level, earned);

    const box = document.querySelector("#njMentalModal .nj-mm-box");
    const body = document.getElementById("njMmBody");
    const msg = earned === 3 ? `عبقري الحساب الذهني يا ${child}! 🏆` : earned === 2 ? `أداء ممتاز يا جميل يا ${child}! 🌟` : `بداية رائعة يا بطل يا ${child}! 💪`;
    const scoreLine = isBlitz ? `أجبت ${state.score} إجابة صحيحة في 60 ثانية!` : `نتيجتك: ${state.score} من ${state.total}`;

    body.innerHTML = `
      <div style="font-size:48px;margin:6px 0;">👏🌟🎉</div>
      <h4 style="margin:0 0 6px;font-size:19px;color:#0f172a;">${msg}</h4>
      <p style="margin:0 0 14px;font-size:15.5px;font-weight:900;color:#4f46e5;">${scoreLine}</p>
      <button type="button" id="njMmRetryBtn" class="nj-mm-action">العب المستوى مرة أخرى 🔄</button>
      <button type="button" id="njMmLevelsBtn" class="nj-mm-action" style="background:#f1f5f9;color:#1e293b;">خريطة الـ 12 مستوى 🗺️</button>
    `;
    playClapAndChime();
    spawnConfetti(box);
    speakArabic(`أحسنت يا ${child}! ${msg.replace(/[🏆🌟💪]/g, "")}`);

    document.getElementById("njMmRetryBtn").addEventListener("click", () => startLevel(state.level));
    document.getElementById("njMmLevelsBtn").addEventListener("click", renderMenu);
  }

  function openModal() {
    const opts = document.getElementById("njOptionsBackdrop");
    if (opts) opts.classList.remove("is-open");
    const modal = document.getElementById("njMentalModal");
    if (modal) { renderMenu(); modal.classList.add("is-open"); }
  }

  function closeModal() {
    stopTimer();
    try { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); } catch (_) {}
    const modal = document.getElementById("njMentalModal");
    if (modal) modal.classList.remove("is-open");
  }

  function mountModal() {
    if (document.getElementById("njMentalModal")) return;
    const modal = document.createElement("div");
    modal.id = "njMentalModal";
    modal.innerHTML = `
      <div class="nj-mm-box" role="dialog" aria-modal="true" aria-label="أكاديمية الحساب الذهني">
        <div class="nj-mm-top">
          <h3 class="nj-mm-title">🧠 أكاديمية الحساب الذهني</h3>
          <button type="button" class="nj-mm-close" id="njMmCloseBtn" aria-label="إغلاق">×</button>
        </div>
        <div id="njMmBody"></div>
      </div>
    `;
    modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
    modal.querySelector("#njMmCloseBtn").addEventListener("click", closeModal);
    document.body.appendChild(modal);
  }

  function attachToOptionsMenu() {
    const sheet = document.querySelector("#njOptionsBackdrop .nj-options-sheet");
    if (!sheet || document.getElementById("njMentalMathLaunchBtn")) return;
    const header = sheet.querySelector(".nj-sheet-header");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "njMentalMathLaunchBtn";
    btn.innerHTML = `<span>🧠 أكاديمية الحساب الذهني (12 مستوى)</span><span style="font-size:12px;">ابدأ ◀</span>`;
    btn.addEventListener("click", openModal);
    if (header && header.nextSibling) sheet.insertBefore(btn, header.nextSibling);
    else sheet.appendChild(btn);
  }

  function init() {
    injectStyles();
    mountModal();
    attachToOptionsMenu();
    let tries = 0;
    const timer = setInterval(() => {
      tries++;
      attachToOptionsMenu();
      if (document.getElementById("njMentalMathLaunchBtn") || tries >= 12) clearInterval(timer);
    }, 500);
  }

  window.njOpenMentalMath = openModal;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
