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
        const a = rand(21,
