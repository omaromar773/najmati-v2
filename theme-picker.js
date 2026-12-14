(function () {
  // تنظيف أي عناصر سابقة لمنع التكرار
  ['nth-modal', 'nth-treasure-bar-v3', 'nth-settings-entry', 'nth-pro-styles'].forEach(function (id) {
    var old = document.getElementById(id);
    if (old) old.remove();
  });

  // 1. تعريف العوالم الخمسة المتجددة (الخلفية + العناصر المتحركة + الأيقونات)
  var WORLDS = [
    {
      id: 'butterflies',
      name: 'عالم الفراشات',
      icon: '🦋',
      bg: 'radial-gradient(circle at top, #065f46 0%, #064e3b 52%, #022c22 100%)',
      boardBg: 'linear-gradient(180deg, rgba(52, 211, 153, 0.2) 0%, rgba(6, 78, 59, 0.52) 100%)',
      accent: '#10b981',
      ambient: ['🦋', '🌸', '🦋', '🌺', '🌼', '✨'],
      nodeIcons: ['🦋', '🌸', '🐝', '🌻', '🎁'],
      signatureQId: 'W_BUTTERFLY'
    },
    {
      id: 'liras',
      name: 'عالم الليرات الذهبية',
      icon: '🪙',
      bg: 'radial-gradient(circle at top, #92400e 0%, #451a03 55%, #1c1917 100%)',
      boardBg: 'linear-gradient(180deg, rgba(251, 191, 36, 0.22) 0%, rgba(120, 53, 15, 0.55) 100%)',
      accent: '#f59e0b',
      ambient: ['🪙', '💰', '✨', '🪙', '👑', '💛'],
      nodeIcons: ['🪙', '💰', '🗝️', '👑', '💎'],
      signatureQId: 'W_LIRAS'
    },
    {
      id: 'forest_bear',
      name: 'عالم الغابة والدب',
      icon: '🐻',
      bg: 'radial-gradient(circle at top, #166534 0%, #3f2e1d 58%, #1c1917 100%)',
      boardBg: 'linear-gradient(180deg, rgba(132, 204, 22, 0.18) 0%, rgba(63, 46, 29, 0.58) 100%)',
      accent: '#84cc16',
      ambient: ['🐻', '👧', '🍓', '🌲', '🍯', '🍄'],
      nodeIcons: ['👧', '🐻', '🍯', '🍓', '🧺'],
      signatureQId: 'W_BEAR'
    },
    {
      id: 'space',
      name: 'عالم الفضاء',
      icon: '🚀',
      bg: 'radial-gradient(circle at top, #312e81 0%, #1e1b4b 55%, #090d16 100%)',
      boardBg: 'linear-gradient(180deg, rgba(129, 140, 248, 0.2) 0%, rgba(30, 27, 75, 0.6) 100%)',
      accent: '#818cf8',
      ambient: ['🚀', '🪐', '🌟', '🛸', '☄️', '👨‍🚀'],
      nodeIcons: ['🚀', '🌙', '🪐', '🛸', '🏆'],
      signatureQId: 'W_SPACE'
    },
    {
      id: 'tech',
      name: 'عالم التكنولوجيا',
      icon: '🤖',
      bg: 'radial-gradient(circle at top, #0e7490 0%, #164e63 52%, #0f172a 100%)',
      boardBg: 'linear-gradient(180deg, rgba(34, 211, 238, 0.2) 0%, rgba(15, 23, 42, 0.62) 100%)',
      accent: '#06b6d4',
      ambient: ['🤖', '⚡', '💻', '🔋', '🛰️', '✨'],
      nodeIcons: ['🤖', '💻', '⚡', '🛰️', '🏅'],
      signatureQId: 'W_TECH'
    }
  ];

  // 2. التنسيقات البصرية والحركات
  var styleEl = document.createElement('style');
  styleEl.id = 'nth-pro-styles';
  styleEl.textContent = `
    #nth-modal {
      position: fixed;
      inset: 0;
      z-index: 2147483647;
      background: radial-gradient(circle at top, #065f46 0%, #064e3b 52%, #022c22 100%);
      display: none;
      flex-direction: column;
      direction: rtl;
      font-family: 'Cairo', 'Tajawal', system-ui, -apple-system, sans-serif;
      color: #ffffff;
      overflow: hidden;
      transition: background 0.6s ease;
    }
    #nth-world-ambient {
      position: absolute;
      inset: 0;
      overflow: hidden;
      pointer-events: none;
      z-index: 1;
    }
    .nth-ambient-item {
      position: absolute;
      bottom: -45px;
      opacity: 0.34;
      animation: nthFloatWorld linear infinite;
      user-select: none;
    }
    @keyframes nthFloatWorld {
      0% {
        transform: translateY(0) translateX(0) rotate(0deg) scale(0.9);
        opacity: 0;
      }
      15% {
        opacity: 0.38;
      }
      50% {
        transform: translateY(-52vh) translateX(18px) rotate(180deg) scale(1.08);
      }
      85% {
        opacity: 0.34;
      }
      100% {
        transform: translateY(-112vh) translateX(-16px) rotate(360deg) scale(0.95);
        opacity: 0;
      }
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
      padding: 11px 14px;
      background: rgba(15, 23, 42, 0.52);
      border-bottom: 1px solid rgba(251, 191, 36, 0.28);
      backdrop-filter: blur(8px);
      z-index: 10;
    }
    .nth-title-wrap {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .nth-title {
      font-size: 17px;
      font-weight: 900;
      color: #fde68a;
      margin: 0;
    }
    .nth-header-actions {
      display: flex;
      align-items: center;
      gap: 7px;
    }
    .nth-icon-btn {
      background: rgba(255, 255, 255, 0.14);
      border: 1px solid rgba(255, 255, 255, 0.22);
      color: #fff;
      width: 36px;
      height: 36px;
      border-radius: 11px;
      font-size: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .nth-close-btn {
      background: #ef4444;
      border: none;
      color: #fff;
      padding: 0 13px;
      height: 36px;
      border-radius: 11px;
      font-family: inherit;
      font-weight: 800;
      font-size: 13px;
      cursor: pointer;
    }
    .nth-body {
      flex: 1;
      overflow-y: auto;
      padding: 10px 14px 22px;
      display: flex;
      flex-direction: column;
      align-items: center;
      position: relative;
      z-index: 5;
    }
    /* شريط البطل والعالم والمفاتيح */
    .nth-status-bar {
      width: 100%;
      max-width: 440px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 6px;
      background: rgba(15, 23, 42, 0.45);
      border: 1px solid rgba(251, 191, 36, 0.35);
      border-radius: 16px;
      padding: 8px 10px;
      margin-bottom: 10px;
      backdrop-filter: blur(6px);
    }
    .nth-hero-pill {
      background: rgba(16, 185, 129, 0.28);
      border: 1px solid #34d399;
      color: #ecfdf5;
      border-radius: 999px;
      padding: 4px 10px;
      font-family: inherit;
      font-size: 12px;
      font-weight: 800;
      cursor: pointer;
    }
    .nth-world-pill {
      background: rgba(251, 191, 36, 0.24);
      border: 1px solid #fbbf24;
      color: #fef3c7;
      border-radius: 999px;
      padding: 4px 10px;
      font-family: inherit;
      font-size: 12px;
      font-weight: 800;
      cursor: pointer;
    }
    .nth-keys-row {
      display: flex;
      align-items: center;
      gap: 3px;
    }
    .nth-key-slot {
      font-size: 17px;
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
      padding: 4px 10px;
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
      height: 345px;
      border: 2px solid rgba(251, 191, 36, 0.42);
      border-radius: 26px;
      box-shadow: inset 0 0 30px rgba(0, 0, 0, 0.35), 0 12px 30px rgba(0, 0, 0, 0.35);
      overflow: hidden;
      margin-bottom: 10px;
      transition: background 0.5s ease;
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
      width: 55px;
      height: 55px;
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
      opacity: 0.75;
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
    /* شخصية نجمون على الخريطة */
    #nth-walking-star {
      position: absolute;
      width: 66px;
      height: 66px;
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
      animation: nthJoySpinPlay 0.72s linear infinite;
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
      50% { transform: rotate(180deg) scale(1.25); }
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
    .nth-guide-box {
      width: 100%;
      max-width: 420px;
      background: rgba(15, 23, 42, 0.45);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 18px;
      padding: 11px 14px;
      text-align: center;
      backdrop-filter: blur(6px);
    }
    .nth-guide-text {
      font-size: 14px;
      font-weight: 800;
      color: #fef3c7;
      margin: 0 0 9px;
    }
    .nth-primary-btn {
      width: 100%;
      background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
      color: #fff;
      border: 2px solid #fef08a;
      border-radius: 16px;
      padding: 12px 16px;
      font-family: inherit;
      font-size: 16px;
      font-weight: 900;
      cursor: pointer;
      box-shadow: 0 8px 20px rgba(217, 119, 6, 0.45);
    }
    /* بطاقة السؤال */
    .nth-quiz-card {
      width: 100%;
      max-width: 440px;
      background: rgba(255, 255, 255, 0.96);
      color: #0f172a;
      border-radius: 26px;
      padding: 18px 16px;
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
      font-size: 50px;
      line-height: 1.2;
      margin: 6px 0;
    }
    .nth-
.nth-quiz-prompt {
      font-size: 19px;
      font-weight: 900;
      color: #1e293b;
      margin: 8px 0 14px;
      line-height: 1.5;
    }
    .nth-options-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-top: 10px;
    }
    .nth-opt-btn {
      background: #f8fafc;
      border: 2px solid #cbd5e1;
      border-radius: 16px;
      padding: 13px 10px;
      font-family: inherit;
      font-size: 17px;
      font-weight: 800;
      color: #0f172a;
      cursor: pointer;
      transition: all 0.2s ease;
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
    .nth-word-slots {
      display: flex;
      justify-content: center;
      gap: 8px;
      margin: 10px 0 14px;
      min-height: 52px;
    }
    .nth-slot-box {
      width: 48px;
      height: 50px;
      border-radius: 14px;
      border: 2px dashed #f59e0b;
      background: #fffbeb;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 23px;
      font-weight: 900;
      color: #b45309;
    }
    .nth-letters-pool {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 9px;
      margin-bottom: 10px;
    }
    .nth-letter-tile {
      width: 52px;
      height: 52px;
      border-radius: 15px;
      background: linear-gradient(135deg, #f59e0b, #d97706);
      color: #fff;
      border: none;
      font-family: inherit;
      font-size: 23px;
      font-weight: 900;
      cursor: pointer;
      box-shadow: 0 5px 12px rgba(217, 119, 6, 0.35);
    }
    .nth-letter-tile:disabled {
      opacity: 0.3;
      cursor: default;
    }
    .nth-feedback {
      margin-top: 10px;
      font-size: 15px;
      font-weight: 800;
      min-height: 22px;
    }
    /* نافذة تصفيق نجمون والاحتفال */
    #nth-clap-overlay {
      position: absolute;
      inset: 0;
      background: rgba(2, 44, 34, 0.85);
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
      padding: 20px 18px;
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
      width: 110px;
      height: 110px;
      margin: 0 auto 4px;
    }
    .nth-clap-hands-badge {
      font-size: 24px;
      letter-spacing: 4px;
      margin-bottom: 4px;
      animation: nthHappyJump 0.4s infinite;
    }
    .nth-clap-title {
      font-size: 21px;
      font-weight: 900;
      color: #059669;
      margin: 4px 0;
    }
    .nth-clap-sub {
      font-size: 14px;
      font-weight: 700;
      color: #334155;
      margin: 0;
      line-height: 1.5;
    }
    .nth-treasures-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
      width: 100%;
      max-width: 420px;
      margin-top: 10px;
    }
    .nth-treasure-item {
      background: rgba(15, 23, 42, 0.5);
      border: 1px solid rgba(251, 191, 36, 0.35);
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

  // 3. التقاط اسم الطفل تلقائياً من المنصة أو السماح بتعديله
  function detectChildName() {
    try {
      var savedManual = localStorage.getItem('najmati_th_child_name') || '';
      if (savedManual.trim()) return savedManual.trim();

      var candidateKeys = ['najmati_child_name', 'childName', 'studentName', 'userName', 'kidName', 'najmati_user', 'najmati_profile'];
      for (var i = 0; i < candidateKeys.length; i++) {
        var raw = localStorage.getItem(candidateKeys[i]);
        if (!raw) continue;
        if (raw.trim().startsWith('{')) {
          var obj = JSON.parse(raw);
          var n = obj.name || obj.childName || obj.studentName || obj.firstName;
          if (n && typeof n === 'string' && n.trim().length >= 2 && n.trim().length <= 25) return n.trim();
        } else if (raw.trim().length >= 2 && raw.trim().length <= 25) {
          return raw.trim();
        }
      }
      for (var k = 0; k < localStorage.length; k++) {
        var key = localStorage.key(k);
        if (!key || key.startsWith('najmati_th_') || key === 'najmati_treasures_v2') continue;
        if (/name|child|student|kid|user/i.test(key)) {
          var val = localStorage.getItem(key);
          if (val && !val.startsWith('{') && !val.startsWith('[') && val.trim().length >= 2 && val.trim().length <= 22) {
            if (!/true|false|null|undefined|http|najmati/i.test(val)) return val.trim();
          }
        }
      }
      var bodyText = document.body ? document.body.innerText : '';
      var match = bodyText.match(/(?:أهلاً يا|أهلا يا|مرحباً يا|مرحبا يا|البطل)\s+([\u0600-\u06FF]{2,18})/);
      if (match && match[1] && !['نجمتي', 'صغيري', 'بطل', 'بكم'].includes(match[1])) {
        return match[1].trim();
      }
    } catch (e) {}
    return '';
  }

  function getHeroName() {
    return detectChildName() || 'بطل نجمتي';
  }

  function promptEditHeroName() {
    var current = detectChildName();
    
    var entered = window.prompt('اكتب اسم البطل الصغير ليشجعه نجمون بصوته:', current || '');
    if (entered !== null) {
      var clean = entered.trim();
      try {
        if (clean) localStorage.setItem('najmati_th_child_name', clean);
        else localStorage.removeItem('najmati_th_child_name');
      } catch (e) {}
      renderAll();
      if (clean) speakPraise('أهلاً بك يا ' + clean + '! هيا نكتشف العوالم والكنوز!');
    }
  }

  // 4. شخصية نجمون SVG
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

  // 5. الصوت والتصفيق والتحفيز الصوتي بالعربية
  var audioCtx = null;
  var state = {
    step: 0,
    justAdvancedFrom: null,
    stations: [],
    picked: [],
    muted: false,
    view: 'map',
    worldIdx: 0,
    roundNum: 1
  };

  try {
    state.worldIdx = parseInt(localStorage.getItem('najmati_th_world_idx') || '0', 10) || 0;
    state.roundNum = parseInt(localStorage.getItem('najmati_th_round_num') || '1', 10) || 1;
  } catch (e) {}

  function getCurrentWorld() {
    return WORLDS[state.worldIdx % WORLDS.length];
  }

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

  function playApplauseSound(durationSec) {
    if (state.muted) return;
    try {
      var ctx = getAudioContext();
      if (!ctx) return;
      var totalTime = durationSec || 1.6;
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
    [392, 440, 493.88, 523.25, 587.33, 659.25, 783.99, 880, 1046.5].forEach(function (freq, idx) {
      playTone(freq, 0.14, 'sine', idx * 0.2);
    });
  }

  function playErrorSound() {
    playTone(230, 0.22, 'sawtooth', 0);
  }

  function playChestFanfare() {
    playApplauseSound(2.3);
    [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5].forEach(function (n, idx, arr) {
      playTone(n, idx === arr.length - 1 ? 0.45 : 0.14, 'triangle', idx * 0.12);
    });
  }

  // 6. نثر القصاصات الملونة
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
      if (alive && frames < 150) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(tick);
  }

  // 7. بنك الأسئلة الضخم مع نظام منع التكرار
  var QUESTION_BANK = {
    letters: [
      { id: 'L01', type: 'word', emoji: '🌙', prompt: 'رتّب الحروف لتكوين اسم الصورة:', target: ['قَـ', 'مَـ', 'ر'], pool: ['مَـ', 'ر', 'قَـ', 'بَـ'] },
      { id: 'L02', type: 'word', emoji: '☀️', prompt: 'ركّب كلمة (شَمْس) من الحروف:', target: ['شَـ', 'مْـ', 'س'], pool: ['س', 'شَـ', 'لَـ', 'مْـ'] },
      { id: 'L03', type: 'word', emoji: '🏠', prompt: 'رتّب الحروف لتكوين كلمة (بَيْت):', target: ['بَـ', 'يْـ', 'ت'], pool: ['ت', 'بَـ', 'نَـ', 'يْـ'] },
      { id: 'L04', type: 'word', emoji: '⭐', prompt: 'ركّب كلمة (نَجْم) صديق نجمون:', target: ['نَـ', 'جْـ', 'م'], pool: ['م', 'نَـ', 'جْـ', 'قَـ'] },
      { id: 'L05', type: 'word', emoji: '📖', prompt: 'رتّب مقاطع كلمة (كِتَاب):', target: ['كِـ', 'تَـ', 'ا', 'ب'], pool: ['تَـ', 'ب', 'كِـ', 'ا'] },
      { id: 'L06', type: 'word', emoji: '🍯', prompt: 'ركّب كلمة (عَسَل) اللذيذ:', target: ['عَـ', 'سَـ', 'ل'], pool: ['سَـ', 'ل', 'عَـ', 'مَـ'] },
      { id: 'L07', type: 'word', emoji: '🐟', prompt: 'رتّب الحروف لتكوين كلمة (سَمَك):', target: ['سَـ', 'مَـ', 'ك'], pool: ['ك', 'سَـ', 'رَ', 'مَـ'] },
      { id: 'L08', type: 'word', emoji: '🌹', prompt: 'ركّب كلمة (وَرْدَة) الجميلة:', target: ['وَ', 'رْ', 'دَ', 'ة'], pool: ['دَ', 'وَ', 'ة', 'رْ'] },
      { id: 'L09', type: 'word', emoji: '✏️', prompt: 'رتّب حروف كلمة (قَلَم):', target: ['قَـ', 'لَـ', 'م'], pool: ['م', 'قَـ', 'بَـ', 'لَـ'] },
      { id: 'L10', type: 'word', emoji: '⛰️', prompt: 'ركّب كلمة (جَبَل) العالي:', target: ['جَـ', 'بَـ', 'ل'], pool: ['بَـ', 'ل', 'جَـ', 'سَـ'] },
      { id: 'L11', type: 'word', emoji: '🌊', prompt: 'رتّب حروف كلمة (بَحْر):', target: ['بَـ', 'حْـ', 'ر'], pool: ['ر', 'بَـ', 'نَـ', 'حْـ'] },
      { id: 'L12', type: 'word', emoji: '🐦', prompt: 'ركّب كلمة (طَيْر) المغرّد:', target: ['طَـ', 'يْـ', 'ر'], pool: ['يْـ', 'طَـ', 'ر', 'فَـ'] }
    ],
    math: [
      { id: 'M01', type: 'choice', emoji: '🍎🍎🍎 + 🍎🍎', prompt: 'كم تفاحة لدينا في المجموع؟', options: ['4', '5', '6', '3'], ans: '5' },
      { id: 'M02', type: 'choice', emoji: '🎈🎈🎈🎈🎈 − 🎈🎈', prompt: 'طار بالونان من 5 بالونات، كم بقي؟', options: ['2', '4', '3', '1'], ans: '3' },
      { id: 'M03', type: 'choice', emoji: '🔢 7 ، 8 ، ؟', prompt: 'ما العدد التالي بعد العدد 8؟', options: ['6', '9', '10', '7'], ans: '9' },
      { id: 'M04', type: 'choice', emoji: '🍓🍓🍓🍓 + 🍓🍓🍓🍓', prompt: 'ما ناتج جمع 4 + 4 يا بطل؟', options: ['7', '9', '8', '6'], ans: '8' },
      { id: 'M05', type: 'choice', emoji: '🌟 10 − 3', prompt: 'كم يساوي 10 ناقص 3؟', options: ['7', '6', '8', '5'], ans: '7' },
      { id: 'M06', type: 'choice', emoji: '🪙🪙🪙 + 🪙🪙🪙', prompt: 'كم ليرة ذهبية في الصندوق؟', options: ['5', '6', '7', '4'], ans: '6' },
      { id: 'M07', type: 'choice', emoji: '🚀 9 − 4', prompt: 'كم يساوي 9 ناقص 4؟', options: ['4', '6', '5', '3'], ans: '5' },
      { id: 'M08', type: 'choice', emoji: '🔢 10 ، 20 ، 30 ، ؟', prompt: 'نعدّ بالعشرات: ما العدد التالي؟', options: ['35', '40', '50', '31'], ans: '40' },
      { id: 'M09', type: 'choice', emoji: '🍪🍪🍪🍪🍪🍪 − 🍪', prompt: 'أكل الدب قطعة واحدة من 6 قطع، كم بقي؟', options: ['4', '5', '6', '3'], ans: '5' },
      { id: 'M10', type: 'choice', emoji: '🔢 9 ، 4 ، 7', prompt: 'ما العدد الأصغر بين هذه الأعداد؟', options: ['9', '4', '7', '8'], ans: '4' },
      { id: 'M11', type: 'choice', emoji: '🔢 6 ، 10 ، 8', prompt: 'ما العدد الأكبر بين هذه الأعداد؟', options: ['6', '10', '8', '9'], ans: '10' },
      { id: 'M12', type: 'choice', emoji: '🦋🦋 + 🦋🦋🦋🦋', prompt: 'كم فراشة تطير في الحديقة معاً؟', options: ['5', '7', '6', '8'], ans: '6' }
    ],
        science: [
      { id: 'S01', type: 'choice', emoji: '👁️', prompt: 'بأي حاسة نرى الألوان الجميلة؟', options: ['السمع', 'البصر', 'الشم', 'التذوق'], ans: 'البصر' },
      { id: 'S02', type: 'choice', emoji: '⛄', prompt: 'في أي فصل يتساقط الثلج والمطر بكثرة؟', options: ['الصيف', 'الشتاء', 'الربيع', 'الخريف'], ans: 'الشتاء' },
      { id: 'S03', type: 'choice', emoji: '🌱', prompt: 'ماذا يحتاج النبات ليكبر وينمو؟', options: ['الماء والشمس', 'الحلوى', 'الألعاب', 'الظلام'], ans: 'الماء والشمس' },
      { id: 'S04', type: 'choice', emoji: '🐝', prompt: 'ما الحشرة النشيطة التي تصنع العسل؟', options: ['الفراشة', 'النحلة', 'النملة', 'الذبابة'], ans: 'النحلة' },
      { id: 'S05', type: 'choice', emoji: '🐠', prompt: 'أين تعيش الأسماك وتسبح؟', options: ['في الماء', 'فوق الشجر', 'في الصحراء', 'في السحاب'], ans: 'في الماء' },
      { id: 'S06', type: 'choice', emoji: '🕊️', prompt: 'كم جناحاً يملك العصفور ليطير؟', options: ['جناح واحد', 'جناحان', 'أربعة أجنحة', 'ثلاثة أجنحة'], ans: 'جناحان' },
      { id: 'S07', type: 'choice', emoji: '☀️', prompt: 'ما الذي يمدّ الأرض بالضوء والدفء نهاراً؟', options: ['القمر', 'الشمس', 'النجوم', 'الغيم'], ans: 'الشمس' },
      { id: 'S08', type: 'choice', emoji: '🐄', prompt: 'ما الحيوان الأليف الذي يعطينا الحليب؟', options: ['الأسد', 'البقرة', 'الثعلب', 'النسر'], ans: 'البقرة' },
      { id: 'S09', type: 'choice', emoji: '🧼', prompt: 'ماذا نستخدم مع الماء لتنظيف أيدينا؟', options: ['الصابون', 'التراب', 'الورق', 'الحبر'], ans: 'الصابون' },
      { id: 'S10', type: 'choice', emoji: '🌸', prompt: 'في أي فصل تتفتح الأزهار وتكثر الفراشات؟', options: ['الشتاء', 'الربيع', 'الخريف', 'الصيف'], ans: 'الربيع' }
    ],
    logic: [
      { id: 'G01', type: 'choice', emoji: '🔴 🟡 🔴 🟡 ؟', prompt: 'أكمل النمط: ما اللون التالي؟', options: ['أزرق 🔵', 'أحمر 🔴', 'أخضر 🟢', 'أصفر 🟡'], ans: 'أحمر 🔴' },
      { id: 'G02', type: 'choice', emoji: '🚗 🚌 🚲 🍎', prompt: 'اكتشف الشيء المختلف عن البقية:', options: ['السيارة 🚗', 'الحافلة 🚌', 'التفاحة 🍎', 'الدراجة 🚲'], ans: 'التفاحة 🍎' },
      { id: 'G03', type: 'choice', emoji: '2 ، 4 ، 6 ، ؟', prompt: 'نقفز اثنينات: ما العدد التالي؟', options: ['7', '8', '9', '10'], ans: '8' },
      { id: 'G04', type: 'choice', emoji: '🌙', prompt: 'متى يظهر القمر والنجوم في السماء؟', options: ['في الصباح', 'في الليل', 'عند الظهر', 'في العصر'], ans: 'في الليل' },
      { id: 'G05', type: 'choice', emoji: '🐘 🐁', prompt: 'ما عكس كلمة (كبير)؟', options: ['طويل', 'صغير', 'سريع', 'جميل'], ans: 'صغير' },
      { id: 'G06', type: 'choice', emoji: '🐆 🐢', prompt: 'ما عكس كلمة (سريع)؟', options: ['بطيء', 'قوي', 'عالٍ', 'قريب'], ans: 'بطيء' },
      { id: 'G07', type: 'choice', emoji: '⚽ 🌕', prompt: 'ما شكل الكرة وعجلة السيارة؟', options: ['مربع 🟥', 'مثلث 🔺', 'دائرة ⭕', 'نجمة ⭐'], ans: 'دائرة ⭕' },
      { id: 'G08', type: 'choice', emoji: '🚗', prompt: 'كم عجلة تلامس الأرض في السيارة؟', options: ['عجلتان', '3 عجلات', '4 عجلات', '5 عجلات'], ans: '4 عجلات' },
      { id: 'G09', type: 'choice', emoji: '📚', prompt: 'أين نذهب لنتعلم القراءة والكتابة مع المعلمة؟', options: ['المدرسة', 'المسبح', 'المطار', 'المخبز'], ans: 'المدرسة' }
    ],
    worldsSpecial: {
      W_BUTTERFLY: { id: 'W_BUTTERFLY', type: 'choice', emoji: '🦋🌸', prompt: 'أهلاً بك في عالم الفراشات! على ماذا تقف الفراشة لتمتص الرحيق؟', options: ['على الأزهار 🌸', 'على الثلج ⛄', 'على الصخور 🪨', 'في البحر 🌊'], ans: 'على الأزهار 🌸' },
      W_LIRAS: { id: 'W_LIRAS', type: 'choice', emoji: '🪙🪙🪙🪙🪙 + 🪙🪙🪙🪙🪙', prompt: 'في عالم الليرات الذهبية: كم يساوي 5 ليرات + 5 ليرات؟', options: ['8 ليرات', '10 ليرات', '7 ليرات', '9 ليرات'], ans: '10 ليرات' },
      W_BEAR: { id: 'W_BEAR', type: 'choice', emoji: '🐻👧🍯', prompt: 'في عالم الغابة مع الدب والطفلة: ما الطعام المفضل للدب؟', options: ['العسل اللذيذ 🍯', 'الحجارة 🪨', 'الورق 📄', 'الرمل 🏜️'], ans: 'العسل اللذيذ 🍯' },
      W_SPACE: { id: 'W_SPACE', type: 'choice', emoji: '🚀🪐', prompt: 'أهلاً بك في عالم الفضاء! بماذا يسافر رائد الفضاء إلى القمر؟', options: ['بالصاروخ 🚀', 'بالدراجة 🚲', 'بالقارب 🚣', 'بالقطار 🚂'], ans: 'بالصاروخ 🚀' },
      W_TECH: { id: 'W_TECH', type: 'choice', emoji: '🤖💻', prompt: 'مرحباً بك في عالم التكنولوجيا! أي جهاز نستخدمه للتعلم والبرمجة؟', options: ['الحاسوب 💻', 'الملعقة 🥄', 'الوسادة 🛏️', 'المظلة ☂️'], ans: 'الحاسوب 💻' }
    }
  };

  var TREASURES = [
    { id: 'crown', icon: '👑', name: 'تاج المعرفة الذهبي' },
    { id: 'lamp', icon: '🪔', name: 'مصباح الذكاء العجيب' },
    { id: 'medal', icon: '🏅', name: 'وسام بطل نجمتي' },
    { id: 'scope', icon: '🔭', name: 'منظار المستكشف الصغير' },
    { id: 'book', icon: '📕', name: 'كتاب الأسرار المضيء' },
    { id: 'gem', icon: '💎', name: 'جوهرة نجمتي النادرة' }
  ];

  var MAP_NODES_POS = [
    { x: 76, y: 83, label: '1. الحروف' },
    { x: 25, y: 65, label: '2. الحساب' },
    { x: 75, y: 47, label: '3. العلوم' },
    { x: 26, y: 29, label: '4. التحدي' },
    { x: 52, y: 12, label: 'صندوق الكنز' }
  ];

  function getSeenQuestionIds() {
    try {
      return JSON.parse(localStorage.getItem('najmati_th_seen_q_v6') || '[]');
    } catch (e) {
      return [];
    }
  }

  function markQuestionsAsSeen(questions) {
    try {
      var seen = getSeenQuestionIds();
      questions.forEach(function (q) {
        if (q && q.id && !seen.includes(q.id)) seen.push(q.id);
      });
      if (seen.length > 40) seen = seen.slice(-8);
      localStorage.setItem('najmati_th_seen_q_v6', JSON.stringify(seen));
    } catch (e) {}
  }

  function pickUnseenFrom(pool, excludeIds) {
    var seen = getSeenQuestionIds();
    var fresh = pool.filter(function (q) {
      return !seen.includes(q.id) && !excludeIds.includes(q.id);
    });
    if (fresh.length === 0) {
      fresh = pool.filter(function (q) { return !excludeIds.includes(q.id); });
    }
    if (fresh.length === 0) fresh = pool;
    var chosen = fresh[Math.floor(Math.random() * fresh.length)];
    excludeIds.push(chosen.id);
    return chosen;
  }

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
  // 8. تحديث الخلفية والعناصر العائمة حسب العالم الحالي
  function applyWorldTheme() {
    var world = getCurrentWorld();
    var modal = document.getElementById('nth-modal');
    if (modal) modal.style.background = world.bg;
    var ambientBox = document.getElementById('nth-world-ambient');
    if (ambientBox && ambientBox.getAttribute('data-world') !== world.id) {
      ambientBox.setAttribute('data-world', world.id);
      var html = '';
      for (var i = 0; i < 18; i++) {
        var sym = world.ambient[i % world.ambient.length];
        var left = (i * 5.7 + Math.random() * 4) % 96;
        var dur = 9 + (i % 6) * 2.1;
        var delay = -(i * 1.3);
        var size = 18 + (i % 4) * 6;
        html += `<span class="nth-ambient-item" style="left:${left}%; font-size:${size}px; animation-duration:${dur}s; animation-delay:${delay}s;">${sym}</span>`;
      }
      ambientBox.innerHTML = html;
    }
  }

  function startNewRun() {
    var world = getCurrentWorld();
    var usedThisRound = [];
    var q1 = pickUnseenFrom(QUESTION_BANK.letters, usedThisRound);
    var q2 = pickUnseenFrom(QUESTION_BANK.math, usedThisRound);
    var q3 = pickUnseenFrom(QUESTION_BANK.science, usedThisRound);
    var specialQ = QUESTION_BANK.worldsSpecial[world.signatureQId];
    var seen = getSeenQuestionIds();
    var q4 = (specialQ && !seen.includes(specialQ.id))
      ? specialQ
      : pickUnseenFrom(QUESTION_BANK.logic, usedThisRound);

    state.step = 0;
    state.justAdvancedFrom = null;
    state.picked = [];
    state.view = 'map';
    state.stations = [q1, q2, q3, q4];
    markQuestionsAsSeen(state.stations);
    applyWorldTheme();
    renderAll();
  }

  function advanceToNextWorld() {
    state.worldIdx = (state.worldIdx + 1) % WORLDS.length;
    state.roundNum += 1;
    try {
      localStorage.setItem('najmati_th_world_idx', String(state.worldIdx));
      localStorage.setItem('najmati_th_round_num', String(state.roundNum));
    } catch (e) {}
    startNewRun();
    var nextW = getCurrentWorld();
    speakPraise('مرحباً بك يا ' + getHeroName() + ' في ' + nextW.name + '! أسئلة جديدة ومغامرة جديدة!');
  }

  // 9. بناء هيكل النافذة
  function mountModal() {
    if (document.getElementById('nth-modal')) return;
    var modal = document.createElement('div');
    modal.id = 'nth-modal';
    modal.innerHTML = `
      <div id="nth-world-ambient"></div>
      <canvas id="nth-confetti-canvas"></canvas>
      <div class="nth-header">
        <div class="nth-title-wrap">
          <span style="font-size:22px;">🗺️</span>
          <h3 class="nth-title">البحث عن الكنز</h3>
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

  function animateJoyfulClimb(starEl, boardEl, fromNode, toNode, onDone) {
    var duration = 1950;
    var startTime = null;
    var world = getCurrentWorld();
    var sparkSymbols = ['✨', '⭐', '🎵', world.icon, '🌟', '🎉'];
    var lastSparkAt = 0;

    starEl.classList.add('is-acrobatic');
    playAcrobaticClimbSound();

    function stepFrame(timestamp) {
      if (!startTime) startTime = timestamp;
      var elapsed = timestamp - startTime;
      var progress = Math.min(elapsed / duration, 1);
      var ease = progress < 0.5
        ? 2 * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 2) / 2;

      var curX = fromNode.x + (toNode.x - fromNode.x) * ease;
      var jumpArc = Math.sin(progress * Math.PI) * 14;
      var curY = fromNode.y + (toNode.y - fromNode.y) * ease - jumpArc;

      starEl.style.left = curX + '%';
      starEl.style.top = curY + '%';

      if (boardEl && boardEl.isConnected && elapsed - lastSparkAt > 165) {
        lastSparkAt = elapsed;
        var sp = document.createElement('span');
        sp.className = 'nth-trail-spark';
        sp.textContent = sparkSymbols[Math.floor(Math.random() * sparkSymbols.length)];
        sp.style.left = curX + '%';
        sp.style.top = curY + '%';
        boardEl.appendChild(sp);
        setTimeout(function () { sp.remove(); }, 1100);
      }

      if (progress < 1) requestAnimationFrame(stepFrame);
      else {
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
    applyWorldTheme();
    var body = document.getElementById('nth-body');
    if (!body) return;
    var unlocked = getUnlocked();
    var heroName = getHeroName();
    var world = getCurrentWorld();
    var nextWorld = WORLDS[(state.worldIdx + 1) % WORLDS.length];

    var statusHTML = `
      <div class="nth-status-bar">
        <button class="nth-hero-pill" id="nth-edit-hero" title="تغيير اسم البطل">
          👦 ${heroName} ✏️
        </button>
        <button class="nth-world-pill" id="nth-switch-world" title="اضغط لتغيير العالم">
          ${world.icon} جولة ${state.roundNum}: ${world.name} ↻
        </button>
        <div class="nth-keys-row">
          ${[0, 1, 2, 3].map(function (i) {
            return `<span class="nth-key-slot ${i < state.step ? 'earned' : ''}">🗝️</span>`;
          }).join('')}
        </div>
        <button class="nth-treasures-pill" id="nth-toggle-treasures">
          ${state.view === 'treasures' ? '🗺️ الخريطة' : '🏆 (' + unlocked.length + '/' + TREASURES.length + ')'}
        </button>
      </div>
    `;

    if (state.view === 'treasures') {
      body.innerHTML = statusHTML + `
        <h4 style="margin:6px 0 4px; color:#fde68a; font-size:18px;">غرفة كنوز البطل ${heroName}</h4>
        <p style="margin:0 0 10px; font-size:13px; color:#e2e8f0;">أكمل كل عالم لتفتح كنزاً جديداً وتنتقل للعالم التالي!</p>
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
          <span class="nth-quiz-badge">${world.icon} ${world.name} • المحطة ${state.step + 1} من 4</span>
          <div class="nth-quiz-emoji">${st.emoji}</div>
          <div class="nth-quiz-prompt">${st.prompt}</div>
          ${puzzleInner}
          <div class="nth-feedback" id="nth-feedback"></div>
          <button id="nth-back-map" style="margin-top:12px; background:none; border:none; color:#64748b; font-family:inherit; font-weight:800; font-size:14px; cursor:pointer;">← الرجوع إلى الخريطة</button>
        </div>
      `;
      bindCommonEvents();
      bindPuzzleEvents(st);
      return;
    }

    var pointsStr = MAP_NODES_POS.map(function (n) { return n.x + ',' + n.y; }).join(' ');
    var completedPoints = MAP_NODES_POS.slice(0, state.step + 1).map(function (n) { return n.x + ',' + n.y; }).join(' ');
    var currentTargetNode = MAP_NODES_POS[Math.min(state.step, 4)];
    var startWalkNode = (state.justAdvancedFrom !== null) ? MAP_NODES_POS[state.justAdvancedFrom] : currentTargetNode;

    var guideText = state.step >= 4
      ? '🎉 أتممت ' + world.name + ' يا ' + heroName + '! جاهز للعالم الجديد؟'
      : (state.justAdvancedFrom !== null
          ? '🤸‍♂️ انظر يا ' + heroName + '! نجمون يلتف ويقفز فرحاً في ' + world.name + '!'
          : world.icon + ' أنت الآن في ' + world.name + '! اضغط على المحطة المضيئة');

    var actionBtnHTML = state.step >= 4
      ? `<button class="nth-primary-btn" id="nth-next-world-btn">${nextWorld.icon} ادخل العالم الجديد: ${nextWorld.name}</button>`
      : `<button class="nth-primary-btn" id="nth-start-stage">🚀 ابدأ المحطة ${state.step + 1} يا ${heroName}</button>`;

    body.innerHTML = statusHTML + `
      <div class="nth-map-board" id="nth-map-board" style="background:${world.boardBg};">
        <svg class="nth-map-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
          <polyline points="${pointsStr}" fill="none" stroke="rgba(255,255,255,0.32)" stroke-width="1.6" stroke-dasharray="2.5 2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <polyline id="nth-gold-path" points="${completedPoints}" fill="none" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>

        ${MAP_NODES_POS.map(function (node, idx) {
          var isChest = idx === 4;
          var cls = 'nth-node ';
          if (idx < state.step || (isChest && state.step >= 4)) cls += 'done';
          else if (idx === state.step) cls += 'active';
          else cls += 'locked';

          var worldIcon = world.nodeIcons[idx] || '⭐';
          var displayIcon = (idx < state.step) ? '✅' : (isChest && state.step >= 4 ? '🎊' : worldIcon);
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
    if (startBtn) startBtn.onclick = openCurrentStagePuzzle;

    var nextWorldBtn = document.getElementById('nth-next-world-btn');
    if (nextWorldBtn) nextWorldBtn.onclick = advanceToNextWorld;

    if (state.justAdvancedFrom !== null) {
      var fromNode = MAP_NODES_POS[state.justAdvancedFrom];
      var toNode = MAP_NODES_POS[Math.min(state.step, 4)];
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
              ? '🏆 أتممت ' + world.name + ' يا ' + heroName + '! اضغط لدخول ' + nextWorld.name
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
    if (editHeroBtn) editHeroBtn.onclick = promptEditHeroName;

    var switchWorldBtn = document.getElementById('nth-switch-world');
    if (switchWorldBtn) switchWorldBtn.onclick = advanceToNextWorld;
  }

  function completeStageAndWalk() {
    var prevStep = state.step;
    var heroName = getHeroName();
    var world = getCurrentWorld();
    var nextWorld = WORLDS[(state.worldIdx + 1) % WORLDS.length];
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
        'مبارك يا ' + heroName + '! أتممت ' + world.name + '! 🏆',
        'حصلت على ' + rewardName + ' وانفتح لك ' + nextWorld.name + ' ' + nextWorld.icon,
        'مبارك يا بطل يا ' + heroName + '! أنهيت ' + world.name + ' وحصلت على ' + rewardVoiceName + '! والآن ينتظرك ' + nextWorld.name + '!',
        160,
        2500,
        renderAll
      );
    } else {
      playSuccessSound();
      triggerClapCelebration(
        'أحسنت يا ' + heroName + '! 👏',
        'نجمون يصفّق لك بحماس وسيتسلق وهو يقفز ويمرح!',
        'أحسنت يا ' + heroName + '! إجابة رائعة! هيا نتسلق للمرحلة التالية!',
        95,
        1800,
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

  // 11. إغلاق لوحة الخيارات المتاحة تلقائياً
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
      applyWorldTheme();
      renderAll();
    }
    var w = getCurrentWorld();
    speakPraise('أهلاً بك يا ' + getHeroName() + ' في ' + w.name + '!');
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

  try {
    if ('speechSynthesis' in window) window.speechSynthesis.getVoices();
  } catch (e) {}

  mountModal();
  placeTreasureBar();
  setInterval(placeTreasureBar, 600);
  var observer = new MutationObserver(placeTreasureBar);
  observer.observe(document.body, { childList: true, subtree: true });
})();


    
