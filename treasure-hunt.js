(function () {
  // 1. حقن التنسيقات (CSS) تلقائياً دون الحاجة لوضعها في index.html
  const styleEl = document.createElement('style');
  styleEl.textContent = `
    #nth-modal {
      position: fixed;
      inset: 0;
      z-index: 99995;
      background: linear-gradient(180deg, #f0fdf4 0%, #fffbeb 55%, #f8fafc 100%);
      display: none;
      flex-direction: column;
      direction: rtl;
      font-family: 'Cairo', 'Tajawal', system-ui, -apple-system, sans-serif;
      overflow-y: auto;
      color: #1e293b;
    }
    .nth-wrap {
      max-width: 480px;
      width: 100%;
      margin: 0 auto;
      padding: 16px 16px 28px;
      box-sizing: border-box;
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .nth-topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: #ffffff;
      border: 2px solid #fde68a;
      border-radius: 20px;
      padding: 10px 14px;
      box-shadow: 0 6px 18px rgba(245, 158, 11, 0.12);
    }
    .nth-title-group {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .nth-badge-icon {
      width: 40px;
      height: 40px;
      border-radius: 14px;
      background: linear-gradient(135deg, #fef3c7, #fde68a);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 22px;
    }
    .nth-close-btn {
      width: 36px;
      height: 36px;
      border-radius: 12px;
      border: 1.5px solid #fecaca;
      background: #fef2f2;
      color: #dc2626;
      font-size: 16px;
      font-weight: 800;
      cursor: pointer;
    }
    .nth-guide-card {
      background: #ffffff;
      border: 2px solid #e2e8f0;
      border-radius: 20px;
      padding: 12px 14px;
      box-shadow: 0 4px 14px rgba(15, 23, 42, 0.05);
    }
    .nth-guide-row {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 10px;
    }
    .nth-star-avatar {
      width: 42px;
      height: 42px;
      border-radius: 50%;
      background: linear-gradient(135deg, #fef08a, #f59e0b);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 22px;
      flex-shrink: 0;
      box-shadow: 0 4px 10px rgba(245, 158, 11, 0.25);
    }
    .nth-progress-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    .nth-bar-track {
      flex: 1;
      height: 10px;
      background: #f1f5f9;
      border-radius: 999px;
      overflow: hidden;
      border: 1px solid #e2e8f0;
    }
    .nth-bar-fill {
      height: 100%;
      width: 0%;
      background: linear-gradient(90deg, #f59e0b, #10b981);
      border-radius: 999px;
      transition: width 0.45s ease;
    }
    .nth-keys-pill {
      background: #fffbeb;
      border: 1.5px solid #fde68a;
      border-radius: 999px;
      padding: 3px 10px;
      font-size: 15px;
      letter-spacing: 2px;
      white-space: nowrap;
    }
    .nth-map-card {
      background: linear-gradient(180deg, #fffbeb 0%, #fef3c7 100%);
      border: 2.5px solid #f59e0b;
      border-radius: 24px;
      padding: 16px;
      box-shadow: 0 10px 25px rgba(245, 158, 11, 0.15);
    }
    .nth-summit-box {
      background: #ffffff;
      border: 2px dashed #f59e0b;
      border-radius: 18px;
      padding: 14px;
      text-align: center;
      margin-bottom: 16px;
    }
    .nth-trail {
      display: flex;
      flex-direction: column-reverse;
      gap: 12px;
      position: relative;
    }
    .nth-station {
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: #ffffff;
      border: 2px solid #e2e8f0;
      border-radius: 18px;
      padding: 12px 14px;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      cursor: pointer;
    }
    .nth-station.active {
      border-color: #f59e0b;
      background: #ffffff;
      box-shadow: 0 8px 20px rgba(245, 158, 11, 0.24);
      transform: translateY(-1px);
    }
    .nth-station.done {
      border-color: #10b981;
      background: #f0fdf4;
    }
    .nth-station.locked {
      background: rgba(255, 255, 255, 0.72);
      opacity: 0.75;
      cursor: not-allowed;
    }
    .nth-st-icon {
      width: 46px;
      height: 46px;
      border-radius: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      flex-shrink: 0;
    }
    .nth-status-tag {
      padding: 5px 11px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 800;
      white-space: nowrap;
    }
    .nth-quiz-card {
      background: #ffffff;
      border: 2.5px solid #3b82f6;
      border-radius: 24px;
      padding: 20px 16px;
      text-align: center;
      box-shadow: 0 12px 28px rgba(59, 130, 246, 0.14);
      display: none;
    }
    .nth-choice-btn {
      width: 100%;
      padding: 13px 16px;
      margin-top: 10px;
      border-radius: 16px;
      border: 2px solid #e2e8f0;
      background: #f8fafc;
      font-size: 19px;
      font-weight: 800;
      color: #0f172a;
      cursor: pointer;
      font-family: inherit;
      transition: all 0.15s ease;
    }
    .nth-choice-btn:active {
      transform: scale(0.98);
      background: #eff6ff;
      border-color: #3b82f6;
    }
    .nth-slots-row {
      display: flex;
      justify-content: center;
      gap: 10px;
      margin: 16px 0 10px;
    }
    .nth-word-slot {
      width: 54px;
      height: 54px;
      border-radius: 15px;
      border: 2.5px dashed #3b82f6;
      background: #eff6ff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      font-weight: 800;
      color: #1d4ed8;
    }
    .nth-letters-row {
      display: flex;
      justify-content: center;
      gap: 10px;
      flex-wrap: wrap;
      margin-top: 12px;
    }
    .nth-tile-btn {
      width: 56px;
      height: 56px;
      border-radius: 16px;
      border: 2.5px solid #f59e0b;
      background: #fffbeb;
      font-size: 24px;
      font-weight: 800;
      color: #92400e;
      cursor: pointer;
      font-family: inherit;
      box-shadow: 0 4px 0 #f59e0b;
    }
    .nth-tile-btn:disabled {
      opacity: 0.28;
      box-shadow: none;
      cursor: default;
    }
    .nth-vault-card {
      background: #ffffff;
      border: 2px solid #e2e8f0;
      border-radius: 22px;
      padding: 14px;
      box-shadow: 0 4px 14px rgba(15, 23, 42, 0.04);
    }
    .nth-vault-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      margin-top: 10px;
    }
    .nth-vault-slot {
      background: #f8fafc;
      border: 1.5px solid #e2e8f0;
      border-radius: 14px;
      padding: 10px 6px;
      text-align: center;
      font-size: 12px;
    }
    .nth-vault-slot.owned {
      background: linear-gradient(135deg, #fffbeb, #fef3c7);
      border-color: #f59e0b;
    }
  `;
  document.head.appendChild(styleEl);

  // 2. بيانات الكنوز وبنك الأسئلة
  const TREASURE_ITEMS = [
    { id: 'crown', icon: '👑', title: 'تاج نجمون الذهبي' },
    { id: 'scope', icon: '🔭', title: 'منظار المستكشف' },
    { id: 'gem', icon: '💎', title: 'جوهرة الذكاء' },
    { id: 'key', icon: '🗝️', title: 'مفتاح العباقرة' },
    { id: 'lamp', icon: '🪔', title: 'مصباح المعرفة' },
    { id: 'cup', icon: '🏆', title: 'كأس أبطال نجمتي' }
  ];

  const QUESTION_BANK = {
    math: [
      { q: 'كم يساوي ناتج الجمع: ٤ + ٣ ؟', opts: ['٦', '٧', '٨'], ans: '٧' },
      { q: 'كم يساوي ناتج الطرح: ٩ - ٤ ؟', opts: ['٥', '٤', '٦'], ans: '٥' },
      { q: 'ما العدد الناقص في السلسلة: ٢ ، ٤ ، _ ، ٨ ؟', opts: ['٥', '٦', '٧'], ans: '٦' },
      { q: 'مع سارة ٥ تفاحات وأعطتها أمها ٣ تفاحات، كم أصبح معها؟', opts: ['٧', '٨', '٩'], ans: '٨' },
      { q: 'ما العدد السابق مباشرةً للعدد ١٠ ؟', opts: ['٨', '٩', '١١'], ans: '٩' },
      { q: 'كم يساوي: ٦ + ٤ ؟', opts: ['٩', '١٠', '٨'], ans: '١٠' }
    ],
    arabic: [
      { q: 'اختر الحرف المناسب لإكمال الكلمة: أَ _ د 🦁', opts: ['س', 'ص', 'ش'], ans: 'س' },
      { q: 'اختر الحرف المناسب لإكمال الكلمة: قَـ _ ـم ✏️', opts: ['ر', 'ل', 'ن'], ans: 'ل' },
      { q: 'اختر الحرف المناسب لإكمال الكلمة: شَـ _ ـس ☀️', opts: ['م', 'ب', 'ت'], ans: 'م' },
      { q: 'اختر الحرف المناسب لإكمال الكلمة: كِـ _ ـاب 📖', opts: ['ث', 'ت', 'ب'], ans: 'ت' },
      { q: 'ما الحرف الأول في كلمة (تَمْر) 🌴؟', opts: ['تَـ', 'ثَـ', 'بَـ'], ans: 'تَـ' },
      { q: 'اختر الحرف المناسب لإكمال الكلمة: وَ _ دَة 🌹', opts: ['رْ', 'زْ', 'دْ'], ans: 'رْ' }
    ],
    science: [
      { q: 'أيُّ هذه الكائنات يعيش في الماء؟', opts: ['🐟 السَّمكة', '🦅 النَّسر', '🐪 الجَمَل'], ans: '🐟 السَّمكة' },
      { q: 'أيُّ حيوانٍ يُعطينا الحليبَ المفيد؟', opts: ['🐄 البَقرة', '🐓 الدِّيك', '🐝 النَّحلة'], ans: '🐄 البَقرة' },
      { q: 'ماذا نرتدي لنحمي أجسامنا في الشتاء البارد؟', opts: ['🧥 مِعطفاً دافئاً', '🩱 ثوبَ سباحة', '🕶️ نظارةَ شمس'], ans: '🧥 مِعطفاً دافئاً' },
      { q: 'أيٌّ مما يلي يُعدُّ من الفواكه اللذيذة؟', opts: ['🍎 التُّفاحة', '🥕 الجَزرة', '🥔 البَطاطا'], ans: '🍎 التُّفاحة' },
      { q: 'ما الحاسّة التي نستخدمها لسماع صوت العصافير؟', opts: ['👂 السَّمع', '👁️ البَصر', '👃 الشَّم'], ans: '👂 السَّمع' },
      { q: 'أين تشرق الشَّمس كلَّ صباح؟', opts: ['🌅 في السَّماء', '🌊 في البَحر', '🌳 تَحت الأَرض'], ans: '🌅 في السَّماء' }
    ],
    scramble: [
      { hint: 'رتّب الحروف لتكتب اسم الصورة: 🌙', letters: ['مَ', 'ر', 'قَ'], target: ['قَ', 'مَ', 'ر'] },
      { hint: 'رتّب الحروف لتكتب اسم الصورة: 🐟', letters: ['مَ', 'ك', 'سَ'], target: ['سَ', 'مَ', 'ك'] },
      { hint: 'رتّب الحروف لتكتب اسم الصورة: 🌹', letters: ['رْ', 'د', 'وَ'], target: ['وَ', 'رْ', 'د'] },
      { hint: 'رتّب الحروف لتكتب اسم الصورة: 🏠', letters: ['يْ', 'ت', 'بَ'], target: ['بَ', 'يْ', 'ت'] },
      { hint: 'رتّب الحروف لتكتب اسم الصورة: ☀️', letters: ['مْ', 'س', 'شَ'], target: ['شَ', 'مْ', 'س'] },
      { hint: 'رتّب الحروف لتكتب اسم الصورة: ✏️', letters: ['لَ', 'م', 'قَ'], target: ['قَ', 'لَ', 'م'] }
    ]
  };

  let game = { step: 0, stations: [], chosenIndices: [] };

  function randomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function playFeedbackSound(isSuccess) {
    if (typeof playTone === 'function') {
      try { playTone(isSuccess ? 'win' : 'error'); } catch (e) {}
    }
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(isSuccess ? 587.33 : 220, ctx.currentTime);
      if (isSuccess) osc.frequency.setValueAtTime(880, ctx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.14, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.32);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.32);
    } catch (e) {}
  }

  function loadSavedTreasures() {
    try {
      return JSON.parse(localStorage.getItem('najmati_treasures_v1') || '[]');
    } catch (e) {
      return [];
    }
  }

  function storeSavedTreasures(list) {
    try {
      localStorage.setItem('najmati_treasures_v1', JSON.stringify(list));
    } catch (e) {}
  }

  // 3. بناء واجهة النافذة داخل الصفحة
  function mountModalHTML() {
    if (document.getElementById('nth-modal')) return;
    const modalHTML = `
      <div id="nth-modal">
        <div class="nth-wrap">
          <div class="nth-topbar">
            <div class="nth-title-group">
              <div class="nth-badge-icon">🗺️</div>
              <div>
                <div style="font-weight:900;font-size:17px;color:#0f172a;">رحلة البحث عن الكنز</div>
                <div style="font-size:12px;color:#64748b;font-weight:600;">مغامرة الألغاز والمفاتيح الذهبية</div>
              </div>
            </div>
            <button class="nth-close-btn" onclick="closeTreasureHunt()" aria-label="إغلاق">✕</button>
          </div>

          <div class="nth-guide-card">
            <div class="nth-guide-row">
              <div class="nth-star-avatar">🌟</div>
              <div id="nth-guide-msg" style="font-size:14px;font-weight:700;color:#334155;line-height:1.45;">
                أهلاً يا بطل! حلّ ألغاز المحطات الأربع لتجمع المفاتيح وتفتح صندوق الكنز.
              </div>
            </div>
            <div class="nth-progress-row">
              <div class="nth-bar-track">
                <div class="nth-bar-fill" id="nth-progress-bar"></div>
              </div>
              <div class="nth-keys-pill" id="nth-keys-display">🔒 🔒 🔒 🔒</div>
            </div>
          </div>

          <div class="nth-map-card" id="nth-map-section">
            <div class="nth-summit-box" id="nth-chest-header">
              <div style="font-size:44px;margin-bottom:4px;" id="nth-chest-emoji">🧰</div>
              <div style="font-weight:800;font-size:15px;color:#92400e;" id="nth-chest-text">
                صندوق الكنز بانتظار المفاتيح الأربعة!
              </div>
            </div>
            <div class="nth-trail" id="nth-stations-container"></div>
          </div>

          <div class="nth-quiz-card" id="nth-quiz-section"></div>

          <div class="nth-vault-card">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-weight:800;font-size:14px;color:#0f172a;">🏆 خزانة كنوزي</span>
              <span id="nth-vault-counter" style="font-size:12px;font-weight:800;color:#d97706;background:#fffbeb;padding:3px 10px;border-radius:999px;border:1px solid #fde68a;">0 / 6</span>
            </div>
            <div class="nth-vault-grid" id="nth-vault-grid"></div>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
  }

  function initAdventure() {
    game.step = 0;
    game.chosenIndices = [];
    game.stations = [
      { title: 'جسر الأرقام', sub: 'حلّ المسألة الحسابية لتعبر الجسر', icon: '🌉', bg: '#dcfce7', type: 'choice', data: randomItem(QUESTION_BANK.math) },
      { title: 'بوابة الحروف', sub: 'اكتشف الحرف الناقص لتفتح البوابة', icon: '🔐', bg: '#dbeafe', type: 'choice', data: randomItem(QUESTION_BANK.arabic) },
      { title: 'واحة العلوم', sub: 'أجب عن لغز الطبيعة من حولنا', icon: '🌿', bg: '#fef3c7', type: 'choice', data: randomItem(QUESTION_BANK.science) },
      { title: 'الكلمة السحرية', sub: 'رتّب الحروف لتكشف كلمة الكنز', icon: '🧩', bg: '#f3e8ff', type: 'scramble', data: randomItem(QUESTION_BANK.scramble) }
    ];
    refreshView();
  }

  function refreshView() {
    const pct = Math.round((game.step / 4) * 100);
    document.getElementById('nth-progress-bar').style.width = pct + '%';
    document.getElementById('nth-keys-display').textContent = [0, 1, 2, 3].map(i => (i < game.step ? '🔑' : '🔒')).join(' ');

    const guideMsg = document.getElementById('nth-guide-msg');
    const messages = [
      'أهلاً يا بطل! ابدأ من المحطة الأولى واجمع المفاتيح الأربعة لنفتح الكنز.',
      'بداية رائعة! حصلت على أول مفتاح، تابع نحو بوابة الحروف.',
      'أنت ذكي جداً! بقي مفتاحان فقط وتصل إلى صندوق الكنز.',
      'خطوة أخيرة يا بطل! حلّ لغز الكلمة السحرية وافتح الصندوق.',
      'مبارك يا عبقري نجمتي! لقد فتحت صندوق الكنز بنجاح!'
    ];
    guideMsg.textContent = messages[Math.min(game.step, 4)];

    const chestEmoji = document.getElementById('nth-chest-emoji');
    const chestText = document.getElementById('nth-chest-text');
    if (game.step >= 4) {
      chestEmoji.textContent = '✨🎁✨';
      chestText.innerHTML = 'أحسنت! تم فتح صندوق الكنز وإضافة جائزتك للخزانة.<br><button onclick="restartTreasureAdventure()" style="margin-top:10px;padding:9px 20px;border-radius:999px;border:none;background:linear-gradient(135deg,#10b981,#059669);color:#fff;font-size:14px;font-weight:800;font-family:inherit;cursor:pointer;box-shadow:0 4px 12px rgba(16,185,129,0.3);">ابدأ رحلة جديدة 🔄</button>';
    } else {
      chestEmoji.textContent = '🧰';
      chestText.textContent = 'صندوق الكنز بانتظار المفاتيح الأربعة!';
    }

    const container = document.getElementById('nth-stations-container');
    container.innerHTML = game.stations.map((st, idx) => {
      const stateCls = idx < game.step ? 'done' : idx === game.step ? 'active' : 'locked';
      const tagHtml = idx < game.step
        ? '<span class="nth-status-tag" style="background:#dcfce7;color:#15803d;">مكتملة ✅</span>'
        : idx === game.step
        ? '<span class="nth-status-tag" style="background:#fef3c7;color:#b45309;">العب الآن ⭐</span>'
        : '<span class="nth-status-tag" style="background:#f1f5f9;color:#64748b;">مغلقة 🔒</span>';

      return `
        <div class="nth-station ${stateCls}" onclick="enterTreasureStation(${idx})">
          <div style="display:flex;align-items:center;gap:12px;">
            <div class="nth-st-icon" style="background:${st.bg};">${st.icon}</div>
            <div>
              <div style="font-weight:800;font-size:15px;color:#0f172a;">${idx + 1}. ${st.title}</div>
              <div style="font-size:12px;color:#64748b;margin-top:2px;">${st.sub}</div>
            </div>
          </div>
          ${tagHtml}
        </div>
      `;
    }).join('');

    renderVault();
  }

  function renderVault() {
    const owned = loadSavedTreasures();
    document.getElementById('nth-vault-counter').textContent = `${owned.length} / ${TREASURE_ITEMS.length}`;
    document.getElementById('nth-vault-grid').innerHTML = TREASURE_ITEMS.map(item => {
      const hasIt = owned.includes(item.id);
      return `
        <div class="nth-vault-slot ${hasIt ? 'owned' : ''}">
          <div style="font-size:28px;filter:${hasIt ? 'none' : 'grayscale(1) opacity(0.3)'};">${item.icon}</div>
          <div style="margin-top:5px;font-weight:800;color:${hasIt ? '#92400e' : '#94a3b8'};">${hasIt ? item.title : 'كنز مخفي'}</div>
        </div>
      `;
    }).join('');
  }

  window.enterTreasureStation = function (idx) {
    if (idx !== game.step) return;
    const st = game.stations[idx];
    const quizBox = document.getElementById('nth-quiz-section');
    document.getElementById('nth-map-section').style.display = 'none';
    quizBox.style.display = 'block';

    if (st.type === 'choice') {
      quizBox.innerHTML = `
        <div style="width:60px;height:60px;border-radius:18px;background:${st.bg};display:flex;align-items:center;justify-content:center;font-size:32px;margin:0 auto 8px;">${st.icon}</div>
        <h3 style="margin:0 0 8px;color:#1e3a8a;font-size:18px;font-weight:900;">${st.title}</h3>
        <p style="font-size:20px;font-weight:800;color:#0f172a;margin:0 0 14px;line-height:1.5;">${st.data.q}</p>
        <div id="nth-quiz-msg" style="min-height:24px;font-weight:800;font-size:14px;margin-bottom:4px;"></div>
        ${st.data.opts.map(opt => `<button class="nth-choice-btn" onclick="submitChoiceOption('${opt.replace(/'/g, "\\'")}')">${opt}</button>`).join('')}
        <button onclick="returnToTreasureMap()" style="margin-top:16px;background:none;border:none;color:#64748b;font-weight:700;font-size:14px;font-family:inherit;cursor:pointer;">↩ العودة إلى الخريطة</button>
      `;
    } else {
      game.chosenIndices = [];
      renderWordPuzzle(st);
    }
  };

  function renderWordPuzzle(st) {
    const quizBox = document.getElementById('nth-quiz-section');
    const slotsHtml = st.data.target.map((_, i) => {
      const idx = game.chosenIndices[i];
      return `<div class="nth-word-slot">${idx !== undefined ? st.data.letters[idx] : ''}</div>`;
    }).join('');

    const lettersHtml = st.data.letters.map((ch, i) => `
      <button class="nth-tile-btn" ${game.chosenIndices.includes(i) ? 'disabled' : ''} onclick="selectWordTile(${i})">${ch}</button>
    `).join('');

    quizBox.innerHTML = `
      <div style="width:60px;height:60px;border-radius:18px;background:${st.bg};display:flex;align-items:center;justify-content:center;font-size:32px;margin:0 auto 8px;">${st.icon}</div>
      <h3 style="margin:0 0 8px;color:#1e3a8a;font-size:18px;font-weight:900;">${st.title}</h3>
      <p style="font-size:19px;font-weight:800;color:#0f172a;margin:0 0 8px;">${st.data.hint}</p>
      <div class="nth-slots-row">${slotsHtml}</div>
      <div id="nth-quiz-msg" style="min-height:24px;font-weight:800;font-size:14px;"></div>
      <div class="nth-letters-row">${lettersHtml}</div>
      <div style="margin-top:16px;display:flex;justify-content:center;gap:14px;">
        <button onclick="resetWordTiles()" style="padding:8px 16px;border-radius:12px;border:1.5px solid #cbd5e1;background:#f8fafc;color:#334155;font-weight:800;font-family:inherit;cursor:pointer;">إعادة المحاولة ↺</button>
        <button onclick="returnToTreasureMap()" style="padding:8px 16px;border-radius:12px;border:none;background:none;color:#64748b;font-weight:700;font-family:inherit;cursor:pointer;">↩ الخريطة</button>
      </div>
    `;
  }

  window.selectWordTile = function (i) {
    const st = game.stations[game.step];
    if (!st || game.chosenIndices.includes(i)) return;
    game.chosenIndices.push(i);
    renderWordPuzzle(st);

    if (game.chosenIndices.length === st.data.target.length) {
      const built = game.chosenIndices.map(idx => st.data.letters[idx]).join('');
      const expected = st.data.target.join('');
      const msgEl = document.getElementById('nth-quiz-msg');
      if (built === expected) {
        playFeedbackSound(true);
        msgEl.style.color = '#059669';
        msgEl.textContent = 'ممتاز يا بطل! حصلت على المفتاح الأخير 🔑';
        setTimeout(advanceStation, 850);
      } else {
        playFeedbackSound(false);
        msgEl.style.color = '#dc2626';
        msgEl.textContent = 'ترتيب غير صحيح، حاول مرة أخرى يا بطل!';
        setTimeout(() => {
          game.chosenIndices = [];
          renderWordPuzzle(st);
        }, 850);
      }
    }
  };

  window.resetWordTiles = function () {
    game.chosenIndices = [];
    renderWordPuzzle(game.stations[game.step]);
  };

  window.submitChoiceOption = function (answer) {
    const st = game.stations[game.step];
    const msgEl = document.getElementById('nth-quiz-msg');
    if (answer === st.data.ans) {
      playFeedbackSound(true);
      msgEl.style.color = '#059669';
      msgEl.textContent = 'إجابة صحيحة! حصلت على المفتاح الذهبي 🔑';
      setTimeout(advanceStation, 800);
    } else {
      playFeedbackSound(false);
      msgEl.style.color = '#dc2626';
      msgEl.textContent = 'قريبة جداً! فكّر قليلاً واختر إجابة أخرى 💪';
    }
  };

  function advanceStation() {
    game.step += 1;
    returnToTreasureMap();
    if (game.step >= 4) {
      const owned = loadSavedTreasures();
      const reward = TREASURE_ITEMS.find(t => !owned.includes(t.id));
      if (reward) {
        owned.push(reward.id);
        storeSavedTreasures(owned);
      }
      if (typeof launchConfetti === 'function') {
        try { launchConfetti(36); } catch (e) {}
      }
      if (typeof najmounReact === 'function') {
        try { najmounReact('happy', 'مبارك يا بطل! فتحت صندوق الكنز!', false); } catch (e) {}
      }
    }
    refreshView();
  }

  window.returnToTreasureMap = function () {
    document.getElementById('nth-quiz-section').style.display = 'none';
    document.getElementById('nth-map-section').style.display = 'block';
  };

  window.restartTreasureAdventure = function () {
    initAdventure();
  };

  window.openTreasureHunt = function () {
    mountModalHTML();
    document.getElementById('nth-modal').style.display = 'flex';
    if (game.stations.length === 0) initAdventure();
  };

  window.closeTreasureHunt = function () {
    const modal = document.getElementById('nth-modal');
    if (modal) modal.style.display = 'none';
  };

  // 4. إضافة الزر بجانب "المسلم الصغير" في قائمة الخيارات / الإعدادات
  function attachNextToLittleMuslim() {
    if (document.getElementById('nth-settings-entry')) return;

    const allNodes = document.body.querySelectorAll('button, a, div, li');
    let labelEl = null;

    for (let i = 0; i < allNodes.length; i++) {
      const el = allNodes[i];
      if (el.closest('#nth-modal')) continue;
      if (el.textContent && el.textContent.includes('المسلم الصغير')) {
        const hasChildMatch = Array.from(el.children).some(ch => ch.textContent && ch.textContent.includes('المسلم الصغير'));
        if (!hasChildMatch) {
          labelEl = el;
          break;
        }
      }
    }

    if (!labelEl) return;

    let cardEl = labelEl.closest('button, a, [onclick]');
    if (!cardEl) {
      let cur = labelEl;
      while (cur.parentElement && cur.parentElement !== document.body) {
        if (cur.parentElement.children.length > 1 && cur.textContent.trim().length < 90) {
          cardEl = cur;
          break;
        }
        cur = cur.parentElement;
      }
    }
    if (!cardEl) cardEl = labelEl;

    const clone = cardEl.cloneNode(true);
    clone.id = 'nth-settings-entry';
    clone.removeAttribute('onclick');
    if (clone.tagName === 'A') clone.setAttribute('href', 'javascript:void(0)');

    const walker = document.createTreeWalker(clone, NodeFilter.SHOW_TEXT, null);
    let txtNode;
    let emojiReplaced = false;
    while ((txtNode = walker.nextNode())) {
      const val = txtNode.nodeValue.trim();
      if (!val) continue;
      if (val.includes('المسلم الصغير')) {
        txtNode.nodeValue = txtNode.nodeValue.replace('المسلم الصغير', 'البحث عن الكنز');
      } else if (/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(val)) {
        txtNode.nodeValue = '🗺️';
        emojiReplaced = true;
      } else if (val.length > 4 && val.length < 60) {
        txtNode.nodeValue = 'ألغاز ومفاتيح ذهبية';
      }
    }

    if (!emojiReplaced) {
      const mediaIcon = clone.querySelector('svg, img');
      if (mediaIcon) {
        const span = document.createElement('span');
        span.textContent = '🗺️';
        span.style.fontSize = '22px';
        mediaIcon.replaceWith(span);
      }
    }

    clone.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      openTreasureHunt();
    });

    cardEl.insertAdjacentElement('afterend', clone);
  }

  function boot() {
    mountModalHTML();
    attachNextToLittleMuslim();
    const observer = new MutationObserver(attachNextToLittleMuslim);
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
(function () {
  function addTreasureMenuBtn() {
    if (document.getElementById('nth-settings-entry')) return;

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    let targetNode = null;
    let current;

    while ((current = walker.nextNode())) {
      if (current.parentElement && current.parentElement.closest('#nth-modal, script, style')) continue;
      if (current.nodeValue && current.nodeValue.includes('المسلم الصغير')) {
        targetNode = current;
        break;
      }
    }

    if (!targetNode || !targetNode.parentElement) return;

    let cardEl = targetNode.parentElement.closest('button, a, [onclick]');
    if (!cardEl) {
      let el = targetNode.parentElement;
      while (el.parentElement && el.parentElement !== document.body) {
        if (el.parentElement.children.length > 1 && el.textContent.trim().length < 90) {
          cardEl = el;
          break;
        }
        el = el.parentElement;
      }
    }
    if (!cardEl) cardEl = targetNode.parentElement;

    const clone = cardEl.cloneNode(true);
    clone.id = 'nth-settings-entry';
    clone.removeAttribute('onclick');
    if (clone.tagName === 'A') clone.setAttribute('href', 'javascript:void(0)');

    clone.style.background = 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)';
    clone.style.color = '#ffffff';
    clone.style.borderColor = '#d97706';

    const textWalker = document.createTreeWalker(clone, NodeFilter.SHOW_TEXT, null);
    let tNode;
    while ((tNode = textWalker.nextNode())) {
      const txt = tNode.nodeValue.trim();
      if (!txt) continue;
      if (txt.includes('المسلم الصغير')) {
        tNode.nodeValue = tNode.nodeValue
          .replace('🕌', '🗺️')
          .replace('ركن المسلم الصغير', 'البحث عن الكنز')
          .replace('المسلم الصغير', 'البحث عن الكنز');
      } else if (txt === '🕌') {
        tNode.nodeValue = '🗺️';
      }
    }

    clone.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (typeof window.openTreasureHunt === 'function') {
        window.openTreasureHunt();
      }
    });

    cardEl.insertAdjacentElement('afterend', clone);
  }

  addTreasureMenuBtn();
  setInterval(addTreasureMenuBtn, 800);
  const obs = new MutationObserver(addTreasureMenuBtn);
  obs.observe(document.body, { childList: true, subtree: true });
})();
(function () {
  // تعطيل المحاولات السابقة تلقائياً دون الحاجة لحذفها
  if (!document.getElementById('nth-settings-entry')) {
    const marker = document.createElement('span');
    marker.id = 'nth-settings-entry';
    marker.style.display = 'none';
    document.body.appendChild(marker);
  }

  function placeTreasureBar() {
    if (document.getElementById('nth-treasure-bar-v3')) return;

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    let textNode = null;
    let cur;
    while ((cur = walker.nextNode())) {
      if (cur.parentElement && cur.parentElement.closest('#nth-modal, script, style')) continue;
      if (cur.nodeValue && cur.nodeValue.includes('المسلم الصغير')) {
        textNode = cur;
        break;
      }
    }

    if (!textNode || !textNode.parentElement) return;

    // الإمساك بالشريط الأخضر الكامل وليس النص الداخلي فقط
    let barEl = textNode.parentElement;
    while (barEl.parentElement && barEl.parentElement !== document.body) {
      const parent = barEl.parentElement;
      const pText = parent.textContent || '';
      if (pText.includes('اختر لون المنصة') || pText.includes('تثبيت تطبيق نجمتي') || pText.includes('الأقسام والخدمات')) {
        break;
      }
      barEl = parent;
    }

    const clone = barEl.cloneNode(true);
    clone.id = 'nth-treasure-bar-v3';
    clone.removeAttribute('onclick');
    if (clone.tagName === 'A') clone.setAttribute('href', 'javascript:void(0)');

    clone.style.setProperty('background', 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)', 'important');
    clone.style.setProperty('color', '#ffffff', 'important');
    clone.style.setProperty('border-color', '#d97706', 'important');
    clone.style.setProperty('cursor', 'pointer', 'important');

    const tw = document.createTreeWalker(clone, NodeFilter.SHOW_TEXT, null);
    let tn;
    while ((tn = tw.nextNode())) {
      const v = tn.nodeValue;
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
      if (typeof window.openTreasureHunt === 'function') {
        window.openTreasureHunt();
      }
    });

    barEl.insertAdjacentElement('afterend', clone);
  }

  placeTreasureBar();
  setInterval(placeTreasureBar, 600);
  const observer = new MutationObserver(placeTreasureBar);
  observer.observe(document.body, { childList: true, subtree: true });
})();
