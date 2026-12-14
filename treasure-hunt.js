(function () {
  // تنظيف أي عناصر سابقة لمنع التكرار
  ['nth-modal', 'nth-treasure-bar-v3', 'nth-settings-entry', 'nth-pro-styles'].forEach(function (id) {
    var old = document.getElementById(id);
    if (old) old.remove();
  });

  // 1. التنسيقات البصرية والحركات (الالتفاف الدائري، القفز، التصفيق، الخريطة)
  var styleEl = document.createElement('style');
  styleEl.id = 'nth-pro-styles';
  styleEl.textContent = `
    #nth-modal {
      position: fixed;
      inset: 0;
      z-index: 2147483647;
      background: radial-gradient(circle at top, #064e3b 0%, #022c22 55%, #0f172a 100%);
      display: none;
      flex-direction: column;
      direction: rtl;
      font-family: 'Cairo', 'Tajawal', system-ui, -apple-system, sans-serif;
      color: #ffffff;
      overflow: hidden;
      animation: nthFadeIn 0.28s ease-out;
    }
    @keyframes nthFadeIn {
      from { opacity: 0; transform: scale(0.97); }
      to { opacity: 1; transform: scale(1); }
    }
    #nth-confetti-canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 50;
    }
    .nth-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 16px;
      background: rgba(15, 23, 42, 0.55);
      border-bottom: 1px solid rgba(251, 191, 36, 0.25);
      backdrop-filter: blur(8px);
      z-index: 10;
    }
    .nth-title-wrap {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .nth-title {
      font-size: 18px;
      font-weight: 900;
      color: #fde68a;
      margin: 0;
    }
    .nth-header-actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .nth-icon-btn {
      background: rgba(255, 255, 255, 0.12);
      border: 1px solid rgba(255, 255, 255, 0.2);
      color: #fff;
      width: 38px;
      height: 38px;
      border-radius: 12px;
      font-size: 17px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .nth-close-btn {
      background: #ef4444;
      border: none;
      color: #fff;
      padding: 0 14px;
      height: 38px;
      border-radius: 12px;
      font-family: inherit;
      font-weight: 800;
      font-size: 14px;
      cursor: pointer;
    }
    .nth-body {
      flex: 1;
      overflow-y: auto;
      padding: 12px 16px 24px;
      display: flex;
      flex-direction: column;
      align-items: center;
      position: relative;
      z-index: 5;
    }
    /* شريط اسم البطل والمفاتيح والكنوز */
    .nth-status-bar {
      width: 100%;
      max-width: 440px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 6px;
      background: rgba(255, 255, 255, 0.09);
      border: 1px solid rgba(251, 191, 36, 0.3);
      border-radius: 16px;
      padding: 8px 12px;
      margin-bottom: 10px;
    }
    .nth-hero-pill {
      background: rgba(16, 185, 129, 0.25);
      border: 1px solid #34d399;
      color: #ecfdf5;
      border-radius: 999px;
      padding: 4px 10px;
      font-family: inherit;
      font-size: 12px;
      font-weight: 800;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
    .nth-keys-row {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 13px;
      font-weight: 800;
      color: #fef3c7;
    }
    .nth-key-slot {
      font-size: 18px;
      filter: grayscale(1) opacity(0.35);
      transition: all 0.35s ease;
    }
    .nth-key-slot.earned {
      filter: none;
      transform: scale(1.15);
    }
    .nth-treasures-pill {
      background: linear-gradient(135deg, #f59e0b, #d97706);
      color: #fff;
      border: none;
      border-radius: 999px;
      padding: 5px 11px;
      font-family: inherit;
      font-size: 12px;
      font-weight: 800;
      cursor: pointer;
    }
    /* خريطة المغامرة */
    .nth-map-board {
      position: relative;
      width: 100%;
      max-width: 420px;
      height: 355px;
      background: linear-gradient(180deg, rgba(16, 185, 129, 0.16) 0%, rgba(6, 78, 59, 0.48) 100%);
      border: 2px solid rgba(251, 191, 36, 0.38);
      border-radius: 26px;
      box-shadow: inset 0 0 30px rgba(0, 0, 0, 0.35), 0 12px 30px rgba(0, 0, 0, 0.3);
      overflow: hidden;
      margin-bottom: 12px;
    }
    .nth-map-svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
    }
    .nth-node {
      position: absolute;
      transform: translate(-50%, -50%);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      cursor: pointer;
      z-index: 4;
      transition: transform 0.25s ease;
    }
    .nth-node-circle {
      width: 56px;
      height: 56px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 25px;
      background: #1e293b;
      border: 3px solid #64748b;
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.35);
      transition: all 0.3s ease;
    }
    .nth-node.done .nth-node-circle {
      background: linear-gradient(135deg, #10b981, #059669);
      border-color: #a7f3d0;
    }
    .nth-node.active .nth-node-circle {
      background: linear-gradient(135deg, #f59e0b, #d97706);
      border-color: #fef08a;
      box-shadow: 0 0 0 6px rgba(251, 191, 36, 0.28), 0 8px 20px rgba(245, 158, 11, 0.5);
      animation: nthNodePulse 1.6s infinite;
    }
    .nth-node.locked {
      opacity: 0.72;
      cursor: default;
    }
    .nth-node-label {
      background: rgba(15, 23, 42, 0.85);
      color: #f8fafc;
      font-size: 11px;
      font-weight: 800;
      padding: 2px 9px;
      border-radius: 999px;
      white-space: nowrap;
      border: 1px solid rgba(255, 255, 255, 0.15);
    }
    @keyframes nthNodePulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.08); }
    }
    /* شخصية نجمون على الخريطة (يلتف دائرياً، يقفز، يمرح، ويصفق) */
    #nth-walking-star {
      position: absolute;
      width: 68px;
      height: 68px;
      transform: translate(-50%, -82%);
      z-index: 15;
      pointer-events: none;
      filter: drop-shadow(0 8px 12px rgba(0, 0, 0, 0.45));
      will-change: left, top, transform;
    }
    #nth-walking-star .star-body {
      width: 100%;
      height: 100%;
      transform-origin: center center;
      animation: nthIdleFloat 1.8s ease-in-out infinite;
    }
    #nth-walking-star.is-acrobatic .star-body {
      animation: nthJoySpinPlay 0.75s linear infinite;
    }
    #nth-walking-star.is-acrobatic .star-hand-l {
      animation: nthWaveLeft 0.22s ease-in-out infinite alternate;
      transform-origin: 26px 56px;
    }
    #nth-walking-star.is-acrobatic .star-hand-r {
      animation: nthWaveRight 0.22s ease-in-out infinite alternate;
      transform-origin: 74px 56px;
    }
    #nth-walking-star.is-acrobatic .star-foot-l {
      animation: nthKickLeft 0.22s ease-in-out infinite alternate;
      transform-origin: 42px 76px;
    }
    #nth-walking-star.is-acrobatic .star-foot-r {
      animation: nthKickRight 0.22s ease-in-out infinite alternate;
      transform-origin: 58px 76px;
    }
    #nth-walking-star.is-clapping .star-body,
    .nth-clapping-mascot .star-body {
      animation: nthHappyJump 0.42s ease-in-out infinite;
    }
    #nth-walking-star.is-clapping .star-hand-l,
    .nth-clapping-mascot .star-hand-l {
      animation: nthClapLeft 0.22s ease-in-out infinite alternate;
      transform-origin: 26px 56px;
    }
    #nth-walking-star.is-clapping .star-hand-r,
    .nth-clapping-mascot .star-hand-r {
      animation: nthClapRight 0.22s ease-in-out infinite alternate;
      transform-origin: 74px 56px;
    }
    @keyframes nthIdleFloat {
      0%, 100% { transform: translateY(0) rotate(-3deg); }
      50% { transform: translateY(-6px) rotate(3deg); }
    }
    @keyframes nthJoySpinPlay {
      0% { transform: rotate(0deg) scale(1.05); }
      50% { transform: rotate(180deg) scale(1.24); }
      100% { transform: rotate(360deg) scale(1.05); }
    }
    @keyframes nthWaveLeft {
      0% { transform: rotate(-15deg); }
      100% { transform: rotate(-65deg) translateY(-6px); }
    }
    @keyframes nthWaveRight {
      0% { transform: rotate(15deg); }
      100% { transform: rotate(65deg) translateY(-6px); }
    }
    @keyframes nthKickLeft {
      0% { transform: rotate(-20deg); }
      100% { transform: rotate(25deg) translateY(-4px); }
    }
    @keyframes nthKickRight {
      0% { transform: rotate(20deg); }
      100% { transform: rotate(-25deg) translateY(-4px); }
    }
    @keyframes nthHappyJump {
      0%, 100% { transform: translateY(0) scale(1); }
      50% { transform: translateY(-12px) scale(1.08); }
    }
    @keyframes nthClapLeft {
      0% { transform: rotate(0deg) translateX(0); }
      100% { transform: rotate(-42deg) translateX(14px); }
    }
    @keyframes nthClapRight {
      0% { transform: rotate(0deg) translateX(0); }
      100% { transform: rotate(42deg) translateX(-14px); }
    }
    .nth-trail-spark {
      position: absolute;
      font-size: 16px;
      pointer-events: none;
      z-index: 6;
      transform: translate(-50%, -50%);
      animation: nthSparkBurst 1.1s ease-out forwards;
    }
    @keyframes nthSparkBurst {
      0% { opacity: 1; transform: translate(-50%, -50%) scale(0.5) rotate(0deg); }
      50% { opacity: 1; transform: translate(-50%, -95%) scale(1.25) rotate(180deg); }
      100% { opacity: 0; transform: translate(-50%, -130%) scale(0.8) rotate(360deg); }
    }
    /* شريط التوجيه والزر الرئيسي */
    .nth-guide-box {
      width: 100%;
      max-width: 420px;
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.18);
      border-radius: 18px;
      padding: 12px 14px;
      text-align: center;
      margin-bottom: 10px;
    }
    .nth-guide-text {
      font-size: 15px;
      font-weight: 800;
      color: #fef3c7;
      margin: 0 0 10px;
    }
    .nth-primary-btn {
      width: 100%;
      background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
      color: #fff;
      border: 2px solid #fef08a;
      border-radius: 16px;
      padding: 13px 18px;
      font-family: inherit;
      font-size: 17px;
      font-weight: 900;
      cursor: pointer;
      box-shadow: 0 8px 20px rgba(217, 119, 6, 0.45);
    }
    /* بطاقة السؤال */
    .nth-quiz-card {
      width: 100%;
      max-width: 440px;
      background: #ffffff;
      color: #0f172a;
      border-radius: 26px;
      padding: 20px 18px;
      box-shadow: 0 16px 36px rgba(0, 0, 0, 0.35);
      text-align: center;
    }
    .nth-quiz-badge {
      display: inline-block;
      background: #fef3c7;
      color: #b45309;
      font-size: 13px;
      font-weight: 800;
      padding: 5px 14px;
      border-radius: 999px;
      margin-bottom: 8px;
    }
    .nth-quiz-emoji {
      font-size: 52px;
      line-height: 1.2;
      margin: 6px 0;
    }
    .nth-quiz-prompt {
      font-size: 20px;
      font-weight: 900;
      color: #1e293b;
      margin: 8px 0 16px;
      line-height: 1.5;
    }
    .nth-options-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-top: 12px;
    }
    .nth-opt-btn {
      background: #f8fafc;
      border: 2px solid #cbd5e1;
      border-radius: 16px;
      padding: 14px 10px;
      font-family: inherit;
      font-size: 18px;
      font-weight: 800;
      color: #0f172a;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    .nth-opt-btn:active {
      transform: scale(0.96);
    }
    .nth-opt-btn.correct {
      background: #10b981;
      border-color: #059669;
      color: #fff;
    }
    .nth-opt-btn.wrong {
      background: #fee2e2;
      border-color: #ef4444;
      color: #b91c1c;
    }
    /* تركيب الكلمات */
    .nth-word-slots {
      display: flex;
      justify-content: center;
      gap: 8px;
      margin: 12px 0 16px;
      min-height: 54px;
    }
    .nth-slot-box {
      width: 50px;
      height: 52px;
      border-radius: 14px;
      border: 2px dashed #f59e0b;
      background: #fffbeb;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      font-weight: 900;
      color: #b45309;
    }
    .nth-letters-pool {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 12px;
    }
    .nth-letter-tile {
      width: 54px;
      height: 54px;
      border-radius: 16px;
      background: linear-gradient(135deg, #f59e0b, #d97706);
      color: #fff;
      border: none;
      font-family: inherit;
      font-size: 24px;
      font-weight: 900;
      cursor: pointer;
      box-shadow: 0 5px 12px rgba(217, 119, 6, 0.35);
    }
    .nth-letter-tile:disabled {
      opacity: 0.3;
      cursor: default;
    }
    .nth-feedback {
      margin-top: 12px;
      font-size: 16px;
      font-weight: 800;
      min-height: 24px;
    }
    /* نافذة تصفيق نجمون والاحتفال */
    #nth-clap-overlay {
      position: absolute;
      inset: 0;
      background: rgba(2, 44, 34, 0.86);
      backdrop-filter: blur(5px);
      display: none;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      z-index: 40;
      padding: 20px;
      text-align: center;
    }
    .nth-clap-card {
      background: linear-gradient(180deg, #ffffff 0%, #fef3c7 100%);
      color: #0f172a;
      border: 4px solid #f59e0b;
      border-radius: 28px;
      padding: 22px 20px;
      max-width: 350px;
      width: 100%;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
      animation: nthPopIn 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    @keyframes nthPopIn {
      from { transform: scale(0.6); opacity: 0; }
      to { transform: scale(1); opacity: 1; }
    }
    .nth-clapping-mascot {
      width: 115px;
      height: 115px;
      margin: 0 auto 6px;
    }
    .nth-clap-hands-badge {
      font-size: 26px;
      letter-spacing: 4px;
      margin-bottom: 4px;
      animation: nthHappyJump 0.4s infinite;
    }
    .nth-clap-title {
      font-size: 22px;
      font-weight: 900;
      color: #059669;
      margin: 4px 0;
    }
    .nth-clap-sub {
      font-size: 15px;
      font-weight: 700;
      color: #334155;
      margin: 0;
      line-height: 1.5;
    }
    /* غرفة الكنوز */
    .nth-treasures-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
      width: 100%;
      max-width: 420px;
      margin-top: 10px;
    }
    .nth-treasure-item {
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(251, 191, 36, 0.3);
      border-radius: 18px;
      padding: 14px 10px;
      text-align: center;
    }
    .nth-treasure-item.locked {
      opacity: 0.45;
      filter: grayscale(1);
    }
  `;
  document.head.appendChild(styleEl);

  // 2. التقاط اسم الطفل تلقائياً من المنصة أو السماح بتعديله
  function detectChildName() {
    var savedManual = '';
    try {
      savedManual = localStorage.getItem('najmati_th_child_name') || '';
    } catch (e) {}
    if (savedManual && savedManual.trim()) return savedManual.trim();

    // البحث في بيانات المنصة المخزنة في localStorage
    try {
      var candidateKeys = ['najmati_child_name', 'childName', 'studentName', 'userName', 'kidName', 'najmati_user', 'najmati_profile'];
      for (var i = 0; i < candidateKeys.length; i++) {
        var raw = localStorage.getItem(candidateKeys[i]);
        if (!raw) continue;
        if (raw.trim().startsWith('{')) {
          var obj = JSON.parse(raw);
          var n = obj.name || obj.childName || obj.studentName || obj.firstName;
          if (n && typeof n === 'string' && n.trim().length >= 2 && n.trim().length <= 25) {
            return n.trim();
          }
        } else if (raw.trim().length >= 2 && raw.trim().length <= 25) {
          return raw.trim();
        }
      }
      // مسح شامل لأي مفتاح يحتوي على كلمة name في localStorage
      for (var k = 0; k < localStorage.length; k++) {
        var key = localStorage.key(k);
        if (!key || key === 'najmati_treasures_v2') continue;
        if (/name|child|student|kid|user/i.test(key)) {
          var val = localStorage.getItem(key);
          if (val && !val.startsWith('{') && !val.startsWith('[') && val.trim().length >= 2 && val.trim().length <= 22) {
            if (!/true|false|null|undefined|http|najmati/i.test(val)) {
              return val.trim();
            }
          }
        }
      }
    } catch (e) {}

    // البحث في نص الترحيب الظاهر في الصفحة الرئيسية
    try {
      var bodyText = document.body ? document.body.innerText : '';
      var match = bodyText.match(/(?:أهلاً يا|أهلا يا|مرحباً يا|مرحبا يا|البطل)\s+([\u0600-\u06FF]{2,18})/);
      if (match && match[1] && !['نجمتي', 'صغيري', 'بطل', 'بكم'].includes(match[1])) {
        return match[1].trim();
      }
    } catch (e) {}

    return '';
  }

  function getHeroName() {
    var n = detectChildName();
    return n || 'بطل نجمتي';
  }

  function promptEditHeroName() {
    var current = detectChildName();
    var entered = window.prompt('اكتب اسم البطل الصغير ليشجعه نجمون بصوته:', current || '');
    if (entered !== null) {
      var clean = entered.trim();
      try {
        if (clean) {
          localStorage.setItem('najmati_th_child_name', clean);
        } else {
          localStorage.removeItem('najmati_th_child_name');
        }
      } catch (e) {}
      renderAll();
      if (clean) {
        speakPraise('أهلاً بك يا ' + clean + '! هيا نبحث معاً عن الكنز!');
      }
    }
  }

  // 3. رسم شخصية نجمون التفاعلية
  function getNajmounSVG() {
    return `
      <svg viewBox="0 0 100 100" width="100%" height="100%" overflow="visible">
        <g class="star-foot-l">
          <ellipse cx="41" cy="86" rx="7.5" ry="5.5" fill="#ea580c" stroke="#7c2d12" stroke-width="2"/>
        </g>
        <g class="star-foot-r">
          <ellipse cx="59" cy="86" rx="7.5" ry="5.5" fill="#ea580c" stroke="#7c2d12" stroke-width="2"/>
        </g>
        <g class="star-body">
          <path d="M50 8 L62 33 L90 37 L70 56 L75 83 L50 70 L25 83 L30 56 L10 37 L38 33 Z"
                fill="#fbbf24" stroke="#d97706" stroke-width="3.5" stroke-linejoin="round"/>
          <path d="M50 15 L59 34 L79 37" fill="none" stroke="#fef9c3" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="42" cy="46" r="4" fill="#1e293b"/>
          <circle cx="58" cy="46" r="4" fill="#1e293b"/>
          <circle cx="43.2" cy="44.8" r="1.4" fill="#ffffff"/>
          <circle cx="59.2" cy="44.8" r="1.4" fill="#ffffff"/>
          <circle cx="35" cy="52" r="3.4" fill="#fb7185" opacity="0.7"/>
          <circle cx="65" cy="52" r="3.4" fill="#fb7185" opacity="0.7"/>
          <path d="M42 54 Q50 64 58 54" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
          <g class="star-hand-l">
            <circle cx="24" cy="56" r="7" fill="#fde047" stroke="#b45309" stroke-width="2"/>
          </g>
          <g class="star-hand-r">
            <circle cx="76" cy="56" r="7" fill="#fde047" stroke="#b45309" stroke-width="2"/>
          </g>
        </g>
      </svg>
    `;
  }

  // 4. نظام الصوت: التصفيق الحقيقي + التحفيز الصوتي بالعربية + الألحان
  var audioCtx = null;
  var state = {
    step: 0,
    justAdvancedFrom: null,
    stations: [],
    picked: [],
    muted: false,
    view: 'map'
  };

  function getAudioContext() {
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') {
      try { audioCtx.resume(); } catch (e) {}
    }
    return audioCtx;
  }

  function playTone(freq, duration, type, delay) {
    if (state.muted) return;
    try {
      var ctx = getAudioContext();
      if (!ctx) return;
      var now = ctx.currentTime + (delay || 0);
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    } catch (e) {}
  }

  // توليد صوت تصفيق حقيقي ومتتابع
  function playApplauseSound(durationSec) {
    if (state.muted) return;
    try {
      var ctx = getAudioContext();
      if (!ctx) return;
      var totalTime = durationSec || 1.7;
      var bufferSize = Math.floor(ctx.sampleRate * 0.08);
      var noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      var data = noiseBuffer.getChannelData(0);
      for (var i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
      }

      var clapCount = Math.floor(totalTime * 11);
      for (var c = 0; c < clapCount; c++) {
        var offset = (c / clapCount) * totalTime + (Math.random() * 0.04);
        var startTime = ctx.currentTime + offset;

        var src = ctx.createBufferSource();
        src.buffer = noiseBuffer;

        var filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(950 + Math.random() * 650, startTime);
        filter.Q.setValueAtTime(1.1, startTime);

        var gain = ctx.createGain();
        var peak = 0.22 + Math.random() * 0.14;
        gain.gain.setValueAtTime(0.001, startTime);
        gain.gain.linearRampToValueAtTime(peak, startTime + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.075);

        src.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        src.start(startTime);
        src.stop(startTime + 0.08);
      }
    } catch (e) {}
  }

  // نطق التحفيز الصوتي بالعربية باسم الطفل
  function speakPraise(text) {
    if (state.muted) return;
    try {
      if (!('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      var utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'ar-SA';
      utter.rate = 1.02;
      utter.pitch = 1.25;
      utter.volume = 1.0;

      var voices = window.speechSynthesis.getVoices() || [];
      var arVoice = voices.find(function (v) { return v.lang && v.lang.toLowerCase().startsWith('ar'); });
      if (arVoice) utter.voice = arVoice;

      window.speechSynthesis.speak(utter);
    } catch (e) {}
  }

  function playSuccessSound() {
    playApplauseSound(1.65);
    playTone(523.25, 0.14, 'triangle', 0);
    playTone(659.25, 0.14, 'triangle', 0.1);
    playTone(783.99, 0.25, 'triangle', 0.2);
  }

  function playAcrobaticClimbSound() {
    var notes = [392, 440, 493.88, 523.25, 587.33, 659.25, 783.99, 880, 1046.5];
    notes.forEach(function (freq, idx) {
      playTone(freq, 0.14, 'sine', idx * 0.2);
    });
  }

  function playErrorSound() {
    playTone(230, 0.22, 'sawtooth', 0);
  }

  function playChestFanfare() {
    playApplauseSound(2.3);
    var notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    notes.forEach(function (n, idx) {
      playTone(n, idx === notes.length - 1 ? 0.45 : 0.14, 'triangle', idx * 0.12);
    });
  }

  // 5. نثر القصاصات الملونة داخل نافذة اللعبة
  function launchModalConfetti(count) {
    var canvas = document.getElementById('nth-confetti-canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth || window.innerWidth;
    canvas.height = canvas.offsetHeight || window.innerHeight;

    var colors = ['#fbbf24', '#10b981', '#38bdf8', '#f43f5e', '#a855f7', '#fde047', '#ffffff'];
    var pieces = [];
    for (var i = 0; i < (count || 90); i++) {
      pieces.push({
        x: canvas.width * (0.15 + Math.random() * 0.7),
        y: canvas.height * 0.35,
        vx: (Math.random() - 0.5) * 15,
        vy: -6 - Math.random() * 11,
        size: 6 + Math.random() * 7,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 15
      });
    }

    var frames = 0;
    function tick() {
      frames++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      var alive = false;
      for (var i = 0; i < pieces.length; i++) {
        var p = pieces[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.36;
        p.vx *= 0.985;
        p.rot += p.vRot;
        if (p.y < canvas.height + 20) alive = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      }
      if (alive && frames < 150) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(tick);
  }

  // 6. بنك الأسئلة والكنوز
  var QUESTION_BANK = {
    letters: [
      { type: 'word', emoji: '🌙', prompt: 'رتّب الحروف لتكوين اسم الصورة:', target: ['قَـ', 'مَـ', 'ر'], pool: ['مَـ', 'ر', 'قَـ', 'بَـ'] },
      { type: 'word', emoji: '☀️', prompt: 'ركّب كلمة (شَمْس) من الحروف:', target: ['شَـ', 'مْـ', 'س'], pool: ['س', 'شَـ', 'لَـ', 'مْـ'] },
      { type: 'word', emoji: '🏠', prompt: 'رتّب الحروف لتكوين كلمة (بَيْت):', target: ['بَـ', 'يْـ', 'ت'], pool: ['ت', 'بَـ', 'نَـ', 'يْـ'] },
      { type: 'word', emoji: '⭐', prompt: 'ركّب كلمة (نَجْم) صديق نجمون:', target: ['نَـ', 'جْـ', 'م'], pool: ['م', 'نَـ', 'جْـ', 'قَـ'] },
      { type: 'word', emoji: '📖', prompt: 'رتّب مقاطع كلمة (كِتَاب):', target: ['كِـ', 'تَـ', 'ا', 'ب'], pool: ['تَـ', 'ب', 'كِـ', 'ا'] }
    ],
    math: [
      { type: 'choice', emoji: '🍎🍎🍎 + 🍎🍎', prompt: 'كم تفاحة لدينا في المجموع؟', options: ['4', '5', '6', '3'], ans: '5' },
      { type: 'choice', emoji: '🎈🎈🎈🎈🎈 − 🎈🎈', prompt: 'طار بالونان من 5 بالونات، كم بقي؟', options: ['2', '4', '3', '1'], ans: '3' },
      { type: 'choice', emoji: '🔢 7 ، 8 ، ؟', prompt: 'ما العدد التالي بعد العدد 8؟', options: ['6', '9', '10', '7'], ans: '9' },
      { type: 'choice', emoji: '🍓🍓🍓🍓 + 🍓🍓🍓🍓', prompt: 'ما ناتج جمع 4 + 4 يا بطل؟', options: ['7', '9', '8', '6'], ans: '8' },
      { type: 'choice', emoji: '🌟 10 − 3', prompt: 'كم يساوي 10 ناقص 3؟', options: ['7', '6', '8', '5'], ans: '7' }
    ],
    science: [
      { type: 'choice', emoji: '👁️', prompt: 'بأي حاسة نرى الألوان الجميلة؟', options: ['السمع', 'البصر', 'الشم', 'التذوق'], ans: 'البصر' },
      { type: 'choice', emoji: '⛄', prompt: 'في أي فصل يتساقط الثلج والمطر بكثرة؟', options: ['الصيف', 'الشتاء', 'الربيع', 'الخريف'], ans: 'الشتاء' },
      { type: 'choice', emoji: '🌱', prompt: 'ماذا يحتاج النبات ليكبر وينمو؟', options: ['الماء والشمس', 'الحلوى', 'الألعاب', 'الظلام'], ans: 'الماء والشمس' },
      { type: 'choice', emoji: '🐝', prompt: 'ما الحشرة النشيطة التي تصنع العسل؟', options: ['الفراشة', 'النحلة', 'النملة', 'الذبابة'], ans: 'النحلة' }
    ],
    logic: [
      { type: 'choice', emoji: '🔴 🟡 🔴 🟡 ؟', prompt: 'أكمل النمط: ما اللون التالي؟', options: ['أزرق 🔵', 'أحمر 🔴', 'أخضر 🟢', 'أصفر 🟡'], ans: 'أحمر 🔴' },
      { type: 'choice', emoji: '🚗 🚌 🚲 🍎', prompt: 'اكتشف الشيء المختلف عن البقية:', options: ['السيارة 🚗', 'الحافلة 🚌', 'التفاحة 🍎', 'الدراجة 🚲'], ans: 'التفاحة 🍎' },
      { type: 'choice', emoji: '2 ، 4 ، 6 ، ؟', prompt: 'نقفز اثنينات: ما العدد التالي؟', options: ['7', '8', '9', '10'], ans: '8' },
      { type: 'choice', emoji: '🌙', prompt: 'متى يظهر القمر والنجوم في السماء؟', options: ['في الصباح', 'في الليل', 'عند الظهر', 'في العصر'], ans: 'في الليل' }
    ]
  };

  var TREASURES = [
    { id: 'crown', icon: '👑', name: 'تاج المعرفة الذهبي' },
    { id: 'lamp', icon: '🪔', name: 'مصباح الذكاء العجيب' },
    { id: 'medal', icon: '🏅', name: 'وسام بطل نجمتي' },
    { id: 'scope', icon: '🔭', name: 'منظار المستكشف الصغير' },
    { id: 'book', icon: '📕', name: 'كتاب الأسرار المضيء' },
    { id: 'gem', icon: '💎', name: 'جوهرة نجمتي النادرة' }
  ];

  var MAP_NODES = [
    { x: 76, y: 83, icon: '🔤', label: '1. الحروف' },
    { x: 25, y: 65, icon: '🔢', label: '2. الحساب' },
    { x: 75, y: 47, icon: '🌿', label: '3. العلوم' },
    { x: 26, y: 29, icon: '🧩', label: '4. الذكاء' },
    { x: 52, y: 12, icon: '🎁', label: 'صندوق الكنز' }
  ];

  function getUnlocked() {
    try {
      return JSON.parse(localStorage.getItem('najmati_treasures_v2') || '[]');
    } catch (e) {
      return [];
    }
  }

  function saveUnlocked(arr) {
    try {
      localStorage.setItem('najmati_treasures_v2', JSON.stringify(arr));
    } catch (e) {}
  }

  function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function startNewRun() {
    state.step = 0;
    state.justAdvancedFrom = null;
    state.picked = [];
    state.view = 'map';
    state.stations = [
      pickRandom(QUESTION_BANK.letters),
      pickRandom(QUESTION_BANK.math),
      pickRandom(QUESTION_BANK.science),
      pickRandom(QUESTION_BANK.logic)
    ];
    renderAll();
  }

  // 7. بناء هيكل النافذة
  function mountModal() {
    if (document.getElementById('nth-modal')) return;
    var modal = document.createElement('div');
    modal.id = 'nth-modal';
    modal.innerHTML = `
      <canvas id="nth-confetti-canvas"></canvas>
      <div class="nth-header">
        <div class="nth-title-wrap">
          <span style="font-size:24px;">🗺️</span>
          <h3 class="nth-title">مغامرة البحث عن الكنز</h3>
        </div>
        <div class="nth-header-actions">
          <button class="nth-icon-btn" id="nth-mute-btn" title="الصوت">🔊</button>
          <button class="nth-close-btn" id="nth-close-btn">إغلاق ✕</button>
        </div>
      </div>
      <div class="nth-body" id="nth-body"></div>
      <div id="nth-clap-overlay">
        <div class="nth-clap-card">
          <div class="nth-clapping-mascot">${getNajmounSVG()}</div>
          <div class="nth-clap-hands-badge">👏👏👏</div>
          <h4 class="nth-clap-title" id="nth-clap-title">أحسنت يا بطل!</h4>
          <p class="nth-clap-sub" id="nth-clap-sub">نجمون يصفّق لك بحماس!</p>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    document.getElementById('nth-close-btn').onclick = function () {
      try { window.speechSynthesis.cancel(); } catch (e) {}
      modal.style.display = 'none';
    };
    document.getElementById('nth-mute-btn').onclick = function () {
      state.muted = !state.muted;
      this.textContent = state.muted ? '🔇' : '🔊';
      if (state.muted) {
        try { window.speechSynthesis.cancel(); } catch (e) {}
      }
    };
  }

  // 8. إظهار نافذة تصفيق نجمون ونثر القصاصات والتحفيز الصوتي باسم الطفل
  function triggerClapCelebration(title, sub, speechText, confettiCount, duration, callback) {
    var overlay = document.getElementById('nth-clap-overlay');
    if (!overlay) {
      if (callback) callback();
      return;
    }
    document.getElementById('nth-clap-title').textContent = title;
    document.getElementById('nth-clap-sub').textContent = sub;
    overlay.style.display = 'flex';
    launchModalConfetti(confettiCount || 95);
    if (speechText) speakPraise(speechText);

    setTimeout(function () {
      overlay.style.display = 'none';
      if (callback) callback();
    }, duration || 1800);
  }

  // 9. حركة التسلق البهلوانية المرحة (الالتفاف الدائري 360° + القفز + نثر الشرارات والقلوب)
  function animateJoyfulClimb(starEl, boardEl, fromNode, toNode, onDone) {
    var duration = 2000;
    var startTime = null;
    var sparkSymbols = ['✨', '⭐', '🎵', '💛', '🌟', '🎉'];
    var lastSparkAt = 0;

    starEl.classList.add('is-acrobatic');
    playAcrobaticClimbSound();

    function stepFrame(timestamp) {
      if (!startTime) startTime = timestamp;
      var elapsed = timestamp - startTime;
      var progress = Math.min(elapsed / duration, 1);

      // منحنى انسيابي للحركة مع قفزة قوسية مرحة في الهواء
      var ease = progress < 0.5
        ? 2 * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 2) / 2;

      var curX = fromNode.x + (toNode.x - fromNode.x) * ease;
      var jumpArc = Math.sin(progress * Math.PI) * 14; // ارتفاع القفزة البهلوانية
      var curY = fromNode.y + (toNode.y - fromNode.y) * ease - jumpArc;

      starEl.style.left = curX + '%';
      starEl.style.top = curY + '%';

      // نثر نجوم وقلوب وألحان خلف نجمون وهو يلتف ويمرح
      if (boardEl && boardEl.isConnected && elapsed - lastSparkAt > 170) {
        lastSparkAt = elapsed;
        var sp = document.createElement('span');
        sp.className = 'nth-trail-spark';
        sp.textContent = sparkSymbols[Math.floor(Math.random() * sparkSymbols.length)];
        sp.style.left = curX + '%';
        sp.style.top = curY + '%';
        boardEl.appendChild(sp);
        setTimeout(function () { sp.remove(); }, 1100);
      }

      if (progress < 1) {
        requestAnimationFrame(stepFrame);
      } else {
        starEl.style.left = toNode.x + '%';
        starEl.style.top = toNode.y + '%';
        starEl.classList.remove('is-acrobatic');
        if (onDone) onDone();
      }
    }

    requestAnimationFrame(stepFrame);
  }

  // 10. عرض الشاشة حسب الحالة
  function renderAll() {
    var body = document.getElementById('nth-body');
    if (!body) return;
    var unlocked = getUnlocked();
    var heroName = getHeroName();

    var statusHTML = `
      <div class="nth-status-bar">
        <button class="nth-hero-pill" id="nth-edit-hero" title="تغيير اسم البطل">
          👦 ${heroName} ✏️
        </button>
        <div class="nth-keys-row">
          ${[0, 1, 2, 3].map(function (i) {
            return `<span class="nth-key-slot ${i < state.step ? 'earned' : ''}">🗝️</span>`;
          }).join('')}
        </div>
        <button class="nth-treasures-pill" id="nth-toggle-treasures">
          ${state.view === 'treasures' ? '🗺️ الخريطة' : '🏆 كنوزي (' + unlocked.length + '/' + TREASURES.length + ')'}
        </button>
      </div>
    `;

    if (state.view === 'treasures') {
      body.innerHTML = statusHTML + `
        <h4 style="margin:6px 0 4px; color:#fde68a; font-size:18px;">غرفة كنوز البطل ${heroName}</h4>
        <p style="margin:0 0 10px; font-size:13px; color:#cbd5e1;">أكمل كل مغامرة لتفتح كنزاً جديداً!</p>
        <div class="nth-treasures-grid">
          ${TREASURES.map(function (t) {
            var isOpen = unlocked.includes(t.id);
            return `
              <div class="nth-treasure-item ${isOpen ? '' : 'locked'}">
                <div style="font-size:38px; margin-bottom:6px;">${isOpen ? t.icon : '🔒'}</div>
                <div style="font-size:14px; font-weight:800; color:#fef3c7;">${isOpen ? t.name : 'كنز مخفي'}</div>
              </div>
            `;
          }).join('')}
        </div>
      `;
      bindCommonEvents();
      return;
    }

    if (state.view === 'puzzle' && state.step < 4) {
      var st = state.stations[state.step];
      var puzzleInner = '';

      if (st.type === 'word') {
        var usedIndices = state.picked;
        puzzleInner = `
          <div class="nth-word-slots">
            ${st.target.map(function (_, idx) {
              var chosenIdx = usedIndices[idx];
              var char = chosenIdx !== undefined ? st.pool[chosenIdx] : '';
              return `<div class="nth-slot-box">${char}</div>`;
            }).join('')}
          </div>
          <div class="nth-letters-pool">
            ${st.pool.map(function (ch, idx) {
              var disabled = usedIndices.includes(idx) ? 'disabled' : '';
              return `<button class="nth-letter-tile" data-lidx="${idx}" ${disabled}>${ch}</button>`;
            }).join('')}
          </div>
          <button id="nth-clear-word" style="background:#e2e8f0; border:none; border-radius:12px; padding:7px 14px; font-family:inherit; font-weight:800; color:#334155; cursor:pointer;">مسح الحروف ↺</button>
        `;
      } else {
        puzzleInner = `
          <div class="nth-options-grid">
            ${st.options.map(function (opt) {
              return `<button class="nth-opt-btn" data-opt="${opt}">${opt}</button>`;
            }).join('')}
          </div>
        `;
      }

      body.innerHTML = statusHTML + `
        <div class="nth-quiz-card">
          <span class="nth-quiz-badge">تحدي ${heroName} • المحطة ${state.step + 1} من 4</span>
          <div class="nth-quiz-emoji">${st.emoji}</div>
          <div class="nth-quiz-prompt">${st.prompt}</div>
          ${puzzleInner}
          <div class="nth-feedback" id="nth-feedback"></div>
          <button id="nth-back-map" style="margin-top:14px; background:none; border:none; color:#64748b; font-family:inherit; font-weight:800; font-size:14px; cursor:pointer;">← الرجوع إلى الخريطة</button>
        </div>
      `;
      bindCommonEvents();
      bindPuzzleEvents(st);
      return;
    }

    // عرض الخريطة التفاعلية مع النجمة التي تلتف وتقفز وتلعب أثناء التسلق
    var pointsStr = MAP_NODES.map(function (n) { return n.x + ',' + n.y; }).join(' ');
    var completedPoints = MAP_NODES.slice(0, state.step + 1).map(function (n) { return n.x + ',' + n.y; }).join(' ');
    var currentTargetNode = MAP_NODES[Math.min(state.step, 4)];
    var startWalkNode = (state.justAdvancedFrom !== null) ? MAP_NODES[state.justAdvancedFrom] : currentTargetNode;

    var guideText = state.step >= 4
      ? '🎉 رائع يا ' + heroName + '! وصل نجمون إلى صندوق الكنز!'
      : (state.justAdvancedFrom !== null
          ? '🤸‍♂️ انظر يا ' + heroName + '! نجمون يلتف ويقفز فرحاً وهو يتسلق!'
          : 'هيا يا ' + heroName + '! اضغط على المحطة المضيئة للبدء');

    var actionBtnHTML = state.step >= 4
      ? `<button class="nth-primary-btn" id="nth-new-adventure">🔄 مغامرة جديدة وكنز جديد</button>`
      : `<button class="nth-primary-btn" id="nth-start-stage">🚀 ابدأ المحطة ${state.step + 1} يا ${heroName}</button>`;

    body.innerHTML = statusHTML + `
      <div class="nth-map-board" id="nth-map-board">
        <svg class="nth-map-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
          <polyline points="${pointsStr}" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1.6" stroke-dasharray="2.5 2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <polyline id="nth-gold-path" points="${completedPoints}" fill="none" stroke="#fbbf24" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>

        ${MAP_NODES.map(function (node, idx) {
          var isChest = idx === 4;
          var cls = 'nth-node ';
          if (idx < state.step || (isChest && state.step >= 4)) cls += 'done';
          else if (idx === state.step) cls += 'active';
          else cls += 'locked';

          var displayIcon = (idx < state.step) ? '✅' : (isChest && state.step >= 4 ? '🎊' : node.icon);
          return `
            <div class="${cls}" data-stage="${idx}" style="left:${node.x}%; top:${node.y}%;">
              <div class="nth-node-circle">${displayIcon}</div>
              <span class="nth-node-label">${node.label}</span>
            </div>
          `;
        }).join('')}

        <div id="nth-walking-star" style="left:${startWalkNode.x}%; top:${startWalkNode.y}%;">
          ${getNajmounSVG()}
        </div>
      </div>

      <div class="nth-guide-box">
        <p class="nth-guide-text" id="nth-guide-text">${guideText}</p>
        ${actionBtnHTML}
      </div>
    `;

    bindCommonEvents();

    function openCurrentStagePuzzle() {
      if (state.step < 4) {
        state.view = 'puzzle';
        state.picked = [];
        renderAll();
        speakPraise('هيا يا ' + getHeroName() + '، أرنا ذكاءك!');
      }
    }

    body.querySelectorAll('.nth-node.active').forEach(function (el) {
      el.onclick = openCurrentStagePuzzle;
    });

    var startBtn = document.getElementById('nth-start-stage');
    if (startBtn) {
      startBtn.onclick = openCurrentStagePuzzle;
    }

    var newAdvBtn = document.getElementById('nth-new-adventure');
    if (newAdvBtn) {
      newAdvBtn.onclick = function () {
        startNewRun();
        speakPraise('مغامرة جديدة يا ' + getHeroName() + '! هيا ننطلق!');
      };
    }

    // تنفيذ حركة التسلق البهلوانية المرحة
    if (state.justAdvancedFrom !== null) {
      var fromNode = MAP_NODES[state.justAdvancedFrom];
      var toNode = MAP_NODES[Math.min(state.step, 4)];
      var starEl = document.getElementById('nth-walking-star');
      var boardEl = document.getElementById('nth-map-board');
      state.justAdvancedFrom = null;

      if (starEl && fromNode && toNode) {
        animateJoyfulClimb(starEl, boardEl, fromNode, toNode, function () {
          starEl.classList.add('is-clapping');
          playApplauseSound(1.3);
          launchModalConfetti(state.step >= 4 ? 150 : 75);
          var gTxt = document.getElementById('nth-guide-text');
          if (gTxt) {
            gTxt.textContent = state.step >= 4
              ? '🏆 وصل نجمون إلى الكنز ويصفّق لك بحماس يا ' + heroName + '!'
              : '👏 وصل نجمون إلى المحطة ' + (state.step + 1) + '! اضغط للبدء يا ' + heroName;
          }
          setTimeout(function () {
            if (starEl) starEl.classList.remove('is-clapping');
          }, 2300);
        });
      }
    }
  }

  function bindCommonEvents() {
    var toggleBtn = document.getElementById('nth-toggle-treasures');
    if (toggleBtn) {
      toggleBtn.onclick = function () {
        state.view = state.view === 'treasures' ? 'map' : 'treasures';
        renderAll();
      };
    }
    var editHeroBtn = document.getElementById('nth-edit-hero');
    if (editHeroBtn) {
      editHeroBtn.onclick = promptEditHeroName;
    }
  }

  function completeStageAndWalk() {
    var prevStep = state.step;
    var heroName = getHeroName();
    state.step += 1;
    state.justAdvancedFrom = prevStep;
    state.view = 'map';

    if (state.step >= 4) {
      var unlocked = getUnlocked();
      var nextT = TREASURES.find(function (t) { return !unlocked.includes(t.id); });
      var rewardName = 'كنز الأبطال الذهبي 👑';
      var rewardVoiceName = 'كنز الأبطال الذهبي';
      if (nextT) {
        unlocked.push(nextT.id);
        saveUnlocked(unlocked);
        rewardName = nextT.icon + ' ' + nextT.name;
        rewardVoiceName = nextT.name;
      }
      playChestFanfare();
      triggerClapCelebration(
        'مبارك يا ' + heroName + '! فتحت الكنز! 🏆',
        'نجمون يصفّق لك بحرارة! حصلت على: ' + rewardName,
        'مبارك يا بطل يا ' + heroName + '! لقد فتحت صندوق الكنز وحصلت على ' + rewardVoiceName + '!',
        160,
        2400,
        renderAll
      );
    } else {
      playSuccessSound();
      triggerClapCelebration(
        'أحسنت يا ' + heroName + '! 👏',
        'نجمون يصفّق لك بحماس وسيتسلق الآن وهو يقفز ويمرح!',
        'أحسنت يا ' + heroName + '! إجابة رائعة! هيا نتسلق للمرحلة التالية!',
        95,
        1850,
        renderAll
      );
    }
  }

  function bindPuzzleEvents(st) {
    var heroName = getHeroName();
    var backBtn = document.getElementById('nth-back-map');
    if (backBtn) {
      backBtn.onclick = function () {
        state.view = 'map';
        renderAll();
      };
    }

    var fb = document.getElementById('nth-feedback');

    if (st.type === 'word') {
      document.querySelectorAll('.nth-letter-tile').forEach(function (btn) {
        btn.onclick = function () {
          var idx = parseInt(this.getAttribute('data-lidx'), 10);
          if (state.picked.includes(idx) || state.picked.length >= st.target.length) return;
          state.picked.push(idx);
          playTone(520 + state.picked.length * 60, 0.08, 'sine', 0);

          if (state.picked.length === st.target.length) {
            var formed = state.picked.map(function (i) { return st.pool[i]; }).join('');
            var goal = st.target.join('');
            if (formed === goal) {
              if (fb) {
                fb.style.color = '#059669';
                fb.textContent = '🗝️ كلمة صحيحة يا ' + heroName + '! حصلت على المفتاح!';
              }
              setTimeout(completeStageAndWalk, 450);
            } else {
              playErrorSound();
              speakPraise('حاول مرة أخرى يا ' + heroName + '، أنت تستطيع!');
              if (fb) {
                fb.style.color = '#dc2626';
                fb.textContent = 'حاول مرة أخرى بترتيب الحروف يا ' + heroName + '!';
              }
              setTimeout(function () {
                state.picked = [];
                renderAll();
              }, 900);
            }
          } else {
            renderAll();
          }
        };
      });

      var clearBtn = document.getElementById('nth-clear-word');
      if (clearBtn) {
        clearBtn.onclick = function () {
          state.picked = [];
          renderAll();
        };
      }
    } else {
      document.querySelectorAll('.nth-opt-btn').forEach(function (btn) {
        btn.onclick = function () {
          var val = this.getAttribute('data-opt');
          if (val === st.ans) {
            this.classList.add('correct');
            if (fb) {
              fb.style.color = '#059669';
              fb.textContent = '🗝️ رائع يا ' + heroName + '! حصلت على المفتاح الذهبي!';
            }
            setTimeout(completeStageAndWalk, 450);
          } else {
            this.classList.add('wrong');
            playErrorSound();
            speakPraise('إجابة قريبة يا ' + heroName + '، جرب خياراً آخر!');
            if (fb) {
              fb.style.color = '#dc2626';
              fb.textContent = 'إجابة قريبة يا ' + heroName + '! جرّب خياراً آخر.';
            }
          }
        };
      });
    }
  }

  // 11. إغلاق لوحة الخيارات المتاحة تلقائياً عند فتح البحث عن الكنز
  function closeOptionsPanelAutomatically() {
    var buttons = document.querySelectorAll('button, [role="button"], span, div');
    for (var i = 0; i < buttons.length; i++) {
      var el = buttons[i];
      if (el.closest('#nth-modal')) continue;
      var txt = (el.textContent || '').trim();
      if (txt === '×' || txt === '✕' || txt === '✖' || txt.toLowerCase() === 'x') {
        var container = el.closest('div, section, aside');
        while (container && container !== document.body) {
          if (container.textContent && container.textContent.includes('الخيارات المتاحة')) {
            el.click();
            return;
          }
          container = container.parentElement;
        }
      }
    }
  }

  window.openTreasureHunt = function () {
    closeOptionsPanelAutomatically();
    mountModal();
    var modal = document.getElementById('nth-modal');
    modal.style.display = 'flex';
    if (state.stations.length === 0) {
      startNewRun();
    } else {
      renderAll();
    }
    speakPraise('أهلاً بك يا ' + getHeroName() + ' في مغامرة البحث عن الكنز!');
  };

  window.closeTreasureHunt = function () {
    try { window.speechSynthesis.cancel(); } catch (e) {}
    var modal = document.getElementById('nth-modal');
    if (modal) modal.style.display = 'none';
  };

  // 12. وضع زر البحث عن الكنز تحت "ركن المسلم الصغير"
  function placeTreasureBar() {
    if (document.getElementById('nth-treasure-bar-v3')) return;

    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var textNode = null;
    var cur;
    while ((cur = walker.nextNode())) {
      if (cur.parentElement && cur.parentElement.closest('#nth-modal, script, style')) continue;
      if (cur.nodeValue && cur.nodeValue.includes('المسلم الصغير')) {
        textNode = cur;
        break;
      }
    }

    if (!textNode || !textNode.parentElement) return;

    var barEl = textNode.parentElement;
    while (barEl.parentElement && barEl.parentElement !== document.body) {
      var parent = barEl.parentElement;
      var pText = parent.textContent || '';
      if (pText.includes('اختر لون المنصة') || pText.includes('تثبيت تطبيق نجمتي') || pText.includes('الأقسام والخدمات')) {
        break;
      }
      barEl = parent;
    }

    var clone = barEl.cloneNode(true);
    clone.id = 'nth-treasure-bar-v3';
    clone.removeAttribute('onclick');
    if (clone.tagName === 'A') clone.setAttribute('href', 'javascript:void(0)');

    clone.style.setProperty('background', 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)', 'important');
    clone.style.setProperty('color', '#ffffff', 'important');
    clone.style.setProperty('border-color', '#d97706', 'important');
    clone.style.setProperty('cursor', 'pointer', 'important');

    var tw = document.createTreeWalker(clone, NodeFilter.SHOW_TEXT, null);
    var tn;
    while ((tn = tw.nextNode())) {
      var v = tn.nodeValue;
      if (!v || !v.trim()) continue;
      if (v.includes('المسلم الصغير') || v.includes('🕌')) {
        tn.nodeValue = v
          .replace('🕌', '🗺️')
          .replace('ركن المسلم الصغير', 'البحث عن الكنز')
          .replace('المسلم الصغير', 'البحث عن الكنز');
      }
    }

    clone.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      window.openTreasureHunt();
    });

    barEl.insertAdjacentElement('afterend', clone);
  }

  // تهيئة أصوات المتصفح مبكراً
  try {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
    }
  } catch (e) {}

  mountModal();
  placeTreasureBar();
  setInterval(placeTreasureBar, 600);
  var observer = new MutationObserver(placeTreasureBar);
  observer.observe(document.body, { childList: true, subtree: true });
})();
