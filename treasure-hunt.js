(function () {
  // تنظيف أي عناصر قديمة لتجنب التكرار
  ['nth-modal', 'nth-treasure-bar-v3', 'nth-settings-entry', 'nth-pro-styles'].forEach(function (id) {
    var old = document.getElementById(id);
    if (old) old.remove();
  });

  // 1. التنسيقات البصرية والحركات (المشي، التصفيق، الخريطة)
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
      padding: 14px 16px 24px;
      display: flex;
      flex-direction: column;
      align-items: center;
      position: relative;
      z-index: 5;
    }
    /* شريط المفاتيح والكنوز */
    .nth-status-bar {
      width: 100%;
      max-width: 440px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(251, 191, 36, 0.3);
      border-radius: 16px;
      padding: 10px 14px;
      margin-bottom: 12px;
    }
    .nth-keys-row {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 14px;
      font-weight: 800;
      color: #fef3c7;
    }
    .nth-key-slot {
      font-size: 20px;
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
      padding: 6px 12px;
      font-family: inherit;
      font-size: 13px;
      font-weight: 800;
      cursor: pointer;
    }
    /* خريطة المغامرة */
    .nth-map-board {
      position: relative;
      width: 100%;
      max-width: 420px;
      height: 360px;
      background: linear-gradient(180deg, rgba(16, 185, 129, 0.14) 0%, rgba(6, 78, 59, 0.45) 100%);
      border: 2px solid rgba(251, 191, 36, 0.35);
      border-radius: 26px;
      box-shadow: inset 0 0 30px rgba(0, 0, 0, 0.35), 0 12px 30px rgba(0, 0, 0, 0.3);
      overflow: hidden;
      margin-bottom: 14px;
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
      width: 58px;
      height: 58px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 26px;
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
    /* شخصية نجمون على الخريطة (يمشي ويصفق) */
    #nth-walking-star {
      position: absolute;
      width: 64px;
      height: 64px;
      transform: translate(-50%, -82%);
      z-index: 15;
      pointer-events: none;
      filter: drop-shadow(0 6px 10px rgba(0, 0, 0, 0.45));
    }
    #nth-walking-star .star-body {
      width: 100%;
      height: 100%;
      transform-origin: center bottom;
      animation: nthIdleFloat 1.8s ease-in-out infinite;
    }
    #nth-walking-star.is-walking .star-body {
      animation: nthWalkWobble 0.28s ease-in-out infinite;
    }
    #nth-walking-star.is-walking .star-foot-l {
      animation: nthFootLeft 0.28s ease-in-out infinite;
      transform-origin: 42px 76px;
    }
    #nth-walking-star.is-walking .star-foot-r {
      animation: nthFootRight 0.28s ease-in-out infinite;
      transform-origin: 58px 76px;
    }
    #nth-walking-star.is-clapping .star-body,
    .nth-clapping-mascot .star-body {
      animation: nthHappyJump 0.45s ease-in-out infinite;
    }
    #nth-walking-star.is-clapping .star-hand-l,
    .nth-clapping-mascot .star-hand-l {
      animation: nthClapLeft 0.26s ease-in-out infinite alternate;
      transform-origin: 26px 56px;
    }
    #nth-walking-star.is-clapping .star-hand-r,
    .nth-clapping-mascot .star-hand-r {
      animation: nthClapRight 0.26s ease-in-out infinite alternate;
      transform-origin: 74px 56px;
    }
    @keyframes nthIdleFloat {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-5px); }
    }
    @keyframes nthWalkWobble {
      0%, 100% { transform: translateY(0) rotate(-8deg); }
      50% { transform: translateY(-9px) rotate(8deg); }
    }
    @keyframes nthFootLeft {
      0%, 100% { transform: translateY(0) rotate(-18deg); }
      50% { transform: translateY(-6px) rotate(18deg); }
    }
    @keyframes nthFootRight {
      0%, 100% { transform: translateY(-6px) rotate(18deg); }
      50% { transform: translateY(0) rotate(-18deg); }
    }
    @keyframes nthHappyJump {
      0%, 100% { transform: translateY(0) scale(1); }
      50% { transform: translateY(-10px) scale(1.06); }
    }
    @keyframes nthClapLeft {
      0% { transform: rotate(0deg) translateX(0); }
      100% { transform: rotate(-38deg) translateX(13px); }
    }
    @keyframes nthClapRight {
      0% { transform: rotate(0deg) translateX(0); }
      100% { transform: rotate(38deg) translateX(-13px); }
    }
    .nth-footprint {
      position: absolute;
      font-size: 14px;
      pointer-events: none;
      z-index: 3;
      animation: nthFootFade 1.4s forwards;
    }
    @keyframes nthFootFade {
      0% { opacity: 0.95; transform: scale(0.7); }
      50% { opacity: 0.8; transform: scale(1.1); }
      100% { opacity: 0; transform: scale(0.9); }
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
      margin-bottom: 12px;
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
      margin-bottom: 10px;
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
      max-width: 340px;
      width: 100%;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
      animation: nthPopIn 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    @keyframes nthPopIn {
      from { transform: scale(0.6); opacity: 0; }
      to { transform: scale(1); opacity: 1; }
    }
    .nth-clapping-mascot {
      width: 110px;
      height: 110px;
      margin: 0 auto 8px;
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
      color: #475569;
      margin: 0;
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

  // 2. رسم شخصية نجمون التفاعلية (بيدين للتصفيق وقدمين للمشي)
  function getNajmounSVG() {
    return `
      <svg viewBox="0 0 100 100" width="100%" height="100%" overflow="visible">
        <!-- القدمان للمشي -->
        <g class="star-foot-l">
          <ellipse cx="41" cy="86" rx="7" ry="5" fill="#ea580c" stroke="#7c2d12" stroke-width="2"/>
        </g>
        <g class="star-foot-r">
          <ellipse cx="59" cy="86" rx="7" ry="5" fill="#ea580c" stroke="#7c2d12" stroke-width="2"/>
        </g>
        <!-- جسم النجمة -->
        <g class="star-body">
          <path d="M50 8 L62 33 L90 37 L70 56 L75 83 L50 70 L25 83 L30 56 L10 37 L38 33 Z"
                fill="#fbbf24" stroke="#d97706" stroke-width="3.5" stroke-linejoin="round"/>
          <!-- لمعة داخلية -->
          <path d="M50 15 L59 34 L79 37" fill="none" stroke="#fef9c3" stroke-width="2.5" stroke-linecap="round"/>
          <!-- العيون والابتسامة -->
          <circle cx="42" cy="46" r="4" fill="#1e293b"/>
          <circle cx="58" cy="46" r="4" fill="#1e293b"/>
          <circle cx="43.2" cy="44.8" r="1.4" fill="#ffffff"/>
          <circle cx="59.2" cy="44.8" r="1.4" fill="#ffffff"/>
          <circle cx="35" cy="52" r="3.2" fill="#fb7185" opacity="0.65"/>
          <circle cx="65" cy="52" r="3.2" fill="#fb7185" opacity="0.65"/>
          <path d="M43 55 Q50 63 57 55" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
          <!-- اليدان للتصفيق -->
          <g class="star-hand-l">
            <circle cx="24" cy="56" r="6.5" fill="#fde047" stroke="#b45309" stroke-width="2"/>
          </g>
          <g class="star-hand-r">
            <circle cx="76" cy="56" r="6.5" fill="#fde047" stroke="#b45309" stroke-width="2"/>
          </g>
        </g>
      </svg>
    `;
  }

  // 3. المؤثرات الصوتية الذكية
  var audioCtx = null;
  var state = {
    step: 0,
    justAdvancedFrom: null,
    stations: [],
    picked: [],
    muted: false,
    view: 'map' // 'map' | 'puzzle' | 'treasures'
  };

  function playTone(freq, duration, type, delay) {
    if (state.muted) return;
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      var now = audioCtx.currentTime + (delay || 0);
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + duration);
    } catch (e) {}
  }

  function playSuccessSound() {
    playTone(523.25, 0.14, 'triangle', 0);
    playTone(659.25, 0.14, 'triangle', 0.1);
    playTone(783.99, 0.25, 'triangle', 0.2);
  }

  function playWalkSound() {
    playTone(392, 0.08, 'sine', 0.1);
    playTone(440, 0.08, 'sine', 0.35);
    playTone(493.88, 0.08, 'sine', 0.6);
    playTone(523.25, 0.12, 'sine', 0.85);
    playTone(659.25, 0.18, 'triangle', 1.15);
  }

  function playErrorSound() {
    playTone(230, 0.22, 'sawtooth', 0);
  }

  function playChestFanfare() {
    var notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    notes.forEach(function (n, idx) {
      playTone(n, idx === notes.length - 1 ? 0.45 : 0.14, 'triangle', idx * 0.12);
    });
  }

  // 4. نثر القصاصات الملونة داخل نافذة اللعبة
  function launchModalConfetti(count) {
    var canvas = document.getElementById('nth-confetti-canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth || window.innerWidth;
    canvas.height = canvas.offsetHeight || window.innerHeight;

    var colors = ['#fbbf24', '#10b981', '#38bdf8', '#f43f5e', '#a855f7', '#fde047', '#ffffff'];
    var pieces = [];
    for (var i = 0; i < (count || 80); i++) {
      pieces.push({
        x: canvas.width * (0.2 + Math.random() * 0.6),
        y: canvas.height * 0.35,
        vx: (Math.random() - 0.5) * 14,
        vy: -6 - Math.random() * 10,
        size: 6 + Math.random() * 7,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 14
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
        p.vy += 0.36; // جاذبية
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
      if (alive && frames < 140) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(tick);
  }

  // 5. بنك الأسئلة والكنوز (مناسب للصف الأول الأساسي)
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

  // إحداثيات المحطات على الخريطة (نسب مئوية)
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

  // 6. بناء هيكل النافذة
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
          <h4 class="nth-clap-title" id="nth-clap-title">أحسنت يا بطل! 👏</h4>
          <p class="nth-clap-sub" id="nth-clap-sub">نجمون يصفّق لك بحماس!</p>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    document.getElementById('nth-close-btn').onclick = function () {
      modal.style.display = 'none';
    };
    document.getElementById('nth-mute-btn').onclick = function () {
      state.muted = !state.muted;
      this.textContent = state.muted ? '🔇' : '🔊';
    };
  }

  // 7. إظهار نافذة تصفيق نجمون ونثر القصاصات
  function triggerClapCelebration(title, sub, confettiCount, duration, callback) {
    var overlay = document.getElementById('nth-clap-overlay');
    if (!overlay) {
      if (callback) callback();
      return;
    }
    document.getElementById('nth-clap-title').textContent = title;
    document.getElementById('nth-clap-sub').textContent = sub;
    overlay.style.display = 'flex';
    launchModalConfetti(confettiCount || 85);

    setTimeout(function () {
      overlay.style.display = 'none';
      if (callback) callback();
    }, duration || 1500);
  }

  // 8. رسم آثار خطوات المشي أثناء انتقال نجمون
  function spawnFootprints(board, fromNode, toNode) {
    var steps = [0.25, 0.5, 0.75];
    steps.forEach(function (t, i) {
      setTimeout(function () {
        if (!board || !board.isConnected) return;
        var fp = document.createElement('span');
        fp.className = 'nth-footprint';
        fp.textContent = i % 2 === 0 ? '👣' : '✨';
        fp.style.left = (fromNode.x + (toNode.x - fromNode.x) * t) + '%';
        fp.style.top = (fromNode.y + (toNode.y - fromNode.y) * t) + '%';
        board.appendChild(fp);
        setTimeout(function () { fp.remove(); }, 1400);
      }, 280 * (i + 1));
    });
  }

  // 9. عرض الشاشة حسب الحالة (خريطة / سؤال / غرفة الكنوز)
  function renderAll() {
    var body = document.getElementById('nth-body');
    if (!body) return;
    var unlocked = getUnlocked();

    var statusHTML = `
      <div class="nth-status-bar">
        <div class="nth-keys-row">
          <span>المفاتيح:</span>
          ${[0, 1, 2, 3].map(function (i) {
            return `<span class="nth-key-slot ${i < state.step ? 'earned' : ''}">🗝️</span>`;
          }).join('')}
        </div>
        <button class="nth-treasures-pill" id="nth-toggle-treasures">
          ${state.view === 'treasures' ? '🗺️ العودة للخريطة' : '🏆 كنوزي (' + unlocked.length + '/' + TREASURES.length + ')'}
        </button>
      </div>
    `;

    if (state.view === 'treasures') {
      body.innerHTML = statusHTML + `
        <h4 style="margin:6px 0 4px; color:#fde68a; font-size:18px;">غرفة الكنوز والجوائز</h4>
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
          <span class="nth-quiz-badge">المحطة ${state.step + 1} من 4</span>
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

    // عرض الخريطة التفاعلية مع النجمة التي تمشي من مرحلة إلى أخرى
    var pointsStr = MAP_NODES.map(function (n) { return n.x + ',' + n.y; }).join(' ');
    var completedPoints = MAP_NODES.slice(0, state.step + 1).map(function (n) { return n.x + ',' + n.y; }).join(' ');
    var currentTargetNode = MAP_NODES[Math.min(state.step, 4)];
    var startWalkNode = (state.justAdvancedFrom !== null) ? MAP_NODES[state.justAdvancedFrom] : currentTargetNode;

    var guideText = state.step >= 4
      ? '🎉 رائع! وصل نجمون إلى صندوق الكنز الذهبي!'
      : (state.justAdvancedFrom !== null
          ? '🚶‍♂️ انظر! نجمون يمشي إلى المحطة التالية...'
          : 'اضغط على المحطة المضيئة لبدء التحدي!');

    var actionBtnHTML = state.step >= 4
      ? `<button class="nth-primary-btn" id="nth-new-adventure">🔄 مغامرة جديدة وكنز جديد</button>`
      : `<button class="nth-primary-btn" id="nth-start-stage">🚀 ابدأ المحطة ${state.step + 1}</button>`;

    body.innerHTML = statusHTML + `
      <div class="nth-map-board" id="nth-map-board">
        <svg class="nth-map-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
          <polyline points="${pointsStr}" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1.6" stroke-dasharray="2.5 2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <polyline id="nth-gold-path" points="${completedPoints}" fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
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

    // تفعيل فتح المرحلة عند الضغط على الدائرة المضيئة
    body.querySelectorAll('.nth-node.active').forEach(function (el) {
      el.onclick = function () {
        if (state.step < 4) {
          state.view = 'puzzle';
          state.picked = [];
          renderAll();
        }
      };
    });

    var startBtn = document.getElementById('nth-start-stage');
    if (startBtn) {
      startBtn.onclick = function () {
        state.view = 'puzzle';
        state.picked = [];
        renderAll();
      };
    }

    var newAdvBtn = document.getElementById('nth-new-adventure');
    if (newAdvBtn) {
      newAdvBtn.onclick = startNewRun;
    }

    // تنفيذ حركة مشي نجمون من المرحلة السابقة إلى المرحلة الجديدة
    if (state.justAdvancedFrom !== null) {
      var fromNode = MAP_NODES[state.justAdvancedFrom];
      var toNode = MAP_NODES[Math.min(state.step, 4)];
      var starEl = document.getElementById('nth-walking-star');
      var boardEl = document.getElementById('nth-map-board');
      state.justAdvancedFrom = null;

      if (starEl && fromNode && toNode) {
        playWalkSound();
        spawnFootprints(boardEl, fromNode, toNode);
        setTimeout(function () {
          starEl.classList.add('is-walking');
          starEl.style.transition = 'left 1.35s cubic-bezier(0.45, 0.05, 0.55, 0.95), top 1.35s cubic-bezier(0.45, 0.05, 0.55, 0.95)';
          starEl.style.left = toNode.x + '%';
          starEl.style.top = toNode.y + '%';
        }, 80);

        setTimeout(function () {
          starEl.classList.remove('is-walking');
          starEl.classList.add('is-clapping');
          launchModalConfetti(state.step >= 4 ? 140 : 65);
          var gTxt = document.getElementById('nth-guide-text');
          if (gTxt) {
            gTxt.textContent = state.step >= 4
              ? '🏆 وصل نجمون إلى الكنز ويصفّق لك بحماس!'
              : '👏 وصل نجمون إلى المحطة ' + (state.step + 1) + '! اضغط للبدء';
          }
          setTimeout(function () {
            if (starEl) starEl.classList.remove('is-clapping');
          }, 2200);
        }, 1480);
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
  }

  function completeStageAndWalk() {
    var prevStep = state.step;
    state.step += 1;
    state.justAdvancedFrom = prevStep;
    state.view = 'map';

    if (state.step >= 4) {
      var unlocked = getUnlocked();
      var nextT = TREASURES.find(function (t) { return !unlocked.includes(t.id); });
      var rewardName = 'كنز الأبطال الذهبي 👑';
      if (nextT) {
        unlocked.push(nextT.id);
        saveUnlocked(unlocked);
        rewardName = nextT.icon + ' ' + nextT.name;
      }
      playChestFanfare();
      triggerClapCelebration(
        'مبارك يا بطل! فتحت الكنز! 🏆',
        'حصلت على: ' + rewardName,
        150,
        2100,
        renderAll
      );
    } else {
      playSuccessSound();
      triggerClapCelebration(
        'أحسنت يا نجم! 👏',
        'نجمون يصفّق لك وسيمشي الآن للمحطة التالية!',
        85,
        1450,
        renderAll
      );
    }
  }

  function bindPuzzleEvents(st) {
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
                fb.textContent = '🗝️ كلمة صحيحة! حصلت على المفتاح!';
              }
              setTimeout(completeStageAndWalk, 450);
            } else {
              playErrorSound();
              if (fb) {
                fb.style.color = '#dc2626';
                fb.textContent = 'حاول مرة أخرى بترتيب الحروف يا بطل!';
              }
              setTimeout(function () {
                state.picked = [];
                renderAll();
              }, 850);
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
              fb.textContent = '🗝️ رائع! حصلت على المفتاح الذهبي!';
            }
            setTimeout(completeStageAndWalk, 450);
          } else {
            this.classList.add('wrong');
            playErrorSound();
            if (fb) {
              fb.style.color = '#dc2626';
              fb.textContent = 'إجابة قريبة! جرّب خياراً آخر.';
            }
          }
        };
      });
    }
  }

  // 10. إغلاق لوحة الخيارات المتاحة تلقائياً عند فتح البحث عن الكنز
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
  };

  window.closeTreasureHunt = function () {
    var modal = document.getElementById('nth-modal');
    if (modal) modal.style.display = 'none';
  };

  // 11. وضع زر البحث عن الكنز تحت "ركن المسلم الصغير"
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

  mountModal();
  placeTreasureBar();
  setInterval(placeTreasureBar, 600);
  var observer = new MutationObserver(placeTreasureBar);
  observer.observe(document.body, { childList: true, subtree: true });
})();
