/* games-studio.js - 7 progressive levels with Najmon clapping celebration, rising tones, and next-stage button */
(function () {
  if (window.__njGamesStudioLoaded) return;
  window.__njGamesStudioLoaded = true;

  const RISING_SCALE = [
    523.25, // C5
    587.33, // D5
    659.25, // E5
    783.99, // G5
    880.00, // A5
    987.77, // B5
    1046.50 // C6
  ];

  const ARABIC_ALPHABET_PARTS = [
    {
      partName: "أ - خ",
      cols: 7,
      items: [
        { key: "alif", symbol: "أ", label: "ألف", color: "#fda4af", freq: 440 },
        { key: "baa", symbol: "ب", label: "باء", color: "#fde047", freq: 493.88 },
        { key: "taa", symbol: "ت", label: "تاء", color: "#86efac", freq: 523.25 },
        { key: "thaa", symbol: "ث", label: "ثاء", color: "#93c5fd", freq: 587.33 },
        { key: "jeem", symbol: "ج", label: "جيم", color: "#fdba74", freq: 659.25 },
        { key: "haa", symbol: "ح", label: "حاء", color: "#c4b5fd", freq: 698.46 },
        { key: "khaa", symbol: "خ", label: "خاء", color: "#f9a8d4", freq: 783.99 }
      ],
      board: [
        ["alif", "baa", "taa", "thaa", "jeem", "haa", "khaa"],
        ["taa", "thaa", "jeem", "haa", "khaa", "alif", "baa"],
        ["jeem", "haa", "khaa", "alif", "baa", "taa", "thaa"],
        ["khaa", "alif", "baa", "taa", "thaa", "jeem", "haa"]
      ]
    },
    {
      partName: "د - ص",
      cols: 7,
      items: [
        { key: "dal", symbol: "د", label: "دال", color: "#fda4af", freq: 440 },
        { key: "thal", symbol: "ذ", label: "ذال", color: "#fde047", freq: 493.88 },
        { key: "raa", symbol: "ر", label: "راء", color: "#86efac", freq: 523.25 },
        { key: "zay", symbol: "ز", label: "زاي", color: "#93c5fd", freq: 587.33 },
        { key: "seen", symbol: "س", label: "سين", color: "#fdba74", freq: 659.25 },
        { key: "sheen", symbol: "ش", label: "شين", color: "#c4b5fd", freq: 698.46 },
        { key: "sad", symbol: "ص", label: "صاد", color: "#f9a8d4", freq: 783.99 }
      ],
      board: [
        ["dal", "thal", "raa", "zay", "seen", "sheen", "sad"],
        ["raa", "zay", "seen", "sheen", "sad", "dal", "thal"],
        ["seen", "sheen", "sad", "dal", "thal", "raa", "zay"],
        ["sad", "dal", "thal", "raa", "zay", "seen", "sheen"]
      ]
    },
    {
      partName: "ض - ق",
      cols: 7,
      items: [
        { key: "dad", symbol: "ض", label: "ضاد", color: "#fda4af", freq: 440 },
        { key: "tah", symbol: "ط", label: "طاء", color: "#fde047", freq: 493.88 },
        { key: "zah", symbol: "ظ", label: "ظاء", color: "#86efac", freq: 523.25 },
        { key: "ayn", symbol: "ع", label: "عين", color: "#93c5fd", freq: 587.33 },
        { key: "ghayn", symbol: "غ", label: "غين", color: "#fdba74", freq: 659.25 },
        { key: "faa", symbol: "ف", label: "فاء", color: "#c4b5fd", freq: 698.46 },
        { key: "qaf", symbol: "ق", label: "قاف", color: "#f9a8d4", freq: 783.99 }
      ],
      board: [
        ["dad", "tah", "zah", "ayn", "ghayn", "faa", "qaf"],
        ["zah", "ayn", "ghayn", "faa", "qaf", "dad", "tah"],
        ["ghayn", "faa", "qaf", "dad", "tah", "zah", "ayn"],
        ["qaf", "dad", "tah", "zah", "ayn", "ghayn", "faa"]
      ]
    },
    {
      partName: "ك - ي",
      cols: 7,
      items: [
        { key: "kaf", symbol: "ك", label: "كاف", color: "#fda4af", freq: 440 },
        { key: "lam", symbol: "ل", label: "لام", color: "#fde047", freq: 493.88 },
        { key: "meem", symbol: "م", label: "ميم", color: "#86efac", freq: 523.25 },
        { key: "noon", symbol: "ن", label: "نون", color: "#93c5fd", freq: 587.33 },
        { key: "haa_end", symbol: "هـ", label: "هاء", color: "#fdba74", freq: 659.25 },
        { key: "waw", symbol: "و", label: "واو", color: "#c4b5fd", freq: 698.46 },
        { key: "yaa", symbol: "ي", label: "ياء", color: "#f9a8d4", freq: 783.99 }
      ],
      board: [
        ["kaf", "lam", "meem", "noon", "haa_end", "waw", "yaa"],
        ["meem", "noon", "haa_end", "waw", "yaa", "kaf", "lam"],
        ["haa_end", "waw", "yaa", "kaf", "lam", "meem", "noon"],
        ["yaa", "kaf", "lam", "meem", "noon", "haa_end", "waw"]
      ]
    }
  ];

  const ENGLISH_ALPHABET_PARTS = [
    {
      partName: "A - G",
      cols: 7,
      items: [
        { key: "let_a", symbol: "A", label: "Ay", color: "#fda4af", freq: 440 },
        { key: "let_b", symbol: "B", label: "Bee", color: "#fde047", freq: 493.88 },
        { key: "let_c", symbol: "C", label: "See", color: "#86efac", freq: 523.25 },
        { key: "let_d", symbol: "D", label: "Dee", color: "#93c5fd", freq: 587.33 },
        { key: "let_e", symbol: "E", label: "Ee", color: "#fdba74", freq: 659.25 },
        { key: "let_f", symbol: "F", label: "Ef", color: "#c4b5fd", freq: 698.46 },
        { key: "let_g", symbol: "G", label: "Gee", color: "#f9a8d4", freq: 783.99 }
      ],
      board: [
        ["let_a", "let_b", "let_c", "let_d", "let_e", "let_f", "let_g"],
        ["let_c", "let_d", "let_e", "let_f", "let_g", "let_a", "let_b"],
        ["let_e", "let_f", "let_g", "let_a", "let_b", "let_c", "let_d"],
        ["let_g", "let_a", "let_b", "let_c", "let_d", "let_e", "let_f"]
      ]
    },
    {
      partName: "H - N",
      cols: 7,
      items: [
        { key: "let_h", symbol: "H", label: "Aitch", color: "#fda4af", freq: 440 },
        { key: "let_i", symbol: "I", label: "Eye", color: "#fde047", freq: 493.88 },
        { key: "let_j", symbol: "J", label: "Jay", color: "#86efac", freq: 523.25 },
        { key: "let_k", symbol: "K", label: "Kay", color: "#93c5fd", freq: 587.33 },
        { key: "let_l", symbol: "L", label: "El", color: "#fdba74", freq: 659.25 },
        { key: "let_m", symbol: "M", label: "Em", color: "#c4b5fd", freq: 698.46 },
        { key: "let_n", symbol: "N", label: "En", color: "#f9a8d4", freq: 783.99 }
      ],
      board: [
        ["let_h", "let_i", "let_j", "let_k", "let_l", "let_m", "let_n"],
        ["let_j", "let_k", "let_l", "let_m", "let_n", "let_h", "let_i"],
        ["let_l", "let_m", "let_n", "let_h", "let_i", "let_j", "let_k"],
        ["let_n", "let_h", "let_i", "let_j", "let_k", "let_l", "let_m"]
      ]
    },
    {
      partName: "O - U",
      cols: 7,
      items: [
        { key: "let_o", symbol: "O", label: "Oh", color: "#fda4af", freq: 440 },
        { key: "let_p", symbol: "P", label: "Pee", color: "#fde047", freq: 493.88 },
        { key: "let_q", symbol: "Q", label: "Cue", color: "#86efac", freq: 523.25 },
        { key: "let_r", symbol: "R", label: "Ar", color: "#93c5fd", freq: 587.33 },
        { key: "let_s", symbol: "S", label: "Es", color: "#fdba74", freq: 659.25 },
        { key: "let_t", symbol: "T", label: "Tee", color: "#c4b5fd", freq: 698.46 },
        { key: "let_u", symbol: "U", label: "You", color: "#f9a8d4", freq: 783.99 }
      ],
      board: [
        ["let_o", "let_p", "let_q", "let_r", "let_s", "let_t", "let_u"],
        ["let_q", "let_r", "let_s", "let_t", "let_u", "let_o", "let_p"],
        ["let_s", "let_t", "let_u", "let_o", "let_p", "let_q", "let_r"],
        ["let_u", "let_o", "let_p", "let_q", "let_r", "let_s", "let_t"]
      ]
    },
    {
      partName: "V - Z",
      cols: 5,
      items: [
        { key: "let_v", symbol: "V", label: "Vee", color: "#fda4af", freq: 440 },
        { key: "let_w", symbol: "W", label: "Double-U", color: "#fde047", freq: 493.88 },
        { key: "let_x", symbol: "X", label: "Ex", color: "#86efac", freq: 523.25 },
        { key: "let_y", symbol: "Y", label: "Why", color: "#93c5fd", freq: 587.33 },
        { key: "let_z", symbol: "Z", label: "Zee", color: "#fdba74", freq: 659.25 }
      ],
      board: [
        ["let_v", "let_w", "let_x", "let_y", "let_z"],
        ["let_x", "let_y", "let_z", "let_v", "let_w"],
        ["let_z", "let_v", "let_w", "let_x", "let_y"],
        ["let_w", "let_x", "let_y", "let_z", "let_v"]
      ]
    }
  ];

  const LEVELS = [
    {
      name: "المستوى 1: الأشكال",
      cols: 6,
      items: [
        { key: "heart", symbol: "♥", label: "قلب", color: "#fb7185", freq: 440 },
        { key: "star", symbol: "★", label: "نجمة", color: "#facc15", freq: 493.88 },
        { key: "circle", symbol: "●", label: "دائرة", color: "#4ade80", freq: 523.25 },
        { key: "square", symbol: "■", label: "مربع", color: "#60a5fa", freq: 587.33 },
        { key: "triangle", symbol: "▲", label: "مثلث", color: "#fb923c", freq: 659.25 }
      ],
      board: [
        ["circle", "star", "square", "heart", "triangle", "circle"],
        ["star", "heart", "triangle", "circle", "square", "star"],
        ["square", "triangle", "heart", "star", "circle", "square"],
        ["heart", "circle", "square", "triangle", "star", "heart"]
      ]
    },
    {
      name: "المستوى 2: الحيوانات",
      cols: 6,
      items: [
        { key: "cat", symbol: "🐱", label: "قطة", color: "#fda4af", freq: 440 },
        { key: "lion", symbol: "🦁", label: "أسد", color: "#fde047", freq: 493.88 },
        { key: "fish", symbol: "🐠", label: "سمكة", color: "#7dd3fc", freq: 523.25 },
        { key: "owl", symbol: "🦉", label: "بومة", color: "#c4b5fd", freq: 587.33 },
        { key: "elephant", symbol: "🐘", label: "فيل", color: "#86efac", freq: 659.25 }
      ],
      board: [
        ["cat", "lion", "fish", "owl", "elephant", "cat"],
        ["fish", "owl", "elephant", "cat", "lion", "fish"],
        ["lion", "elephant", "cat", "fish", "owl", "lion"],
        ["owl", "cat", "lion", "elephant", "fish", "owl"],
        ["elephant", "fish", "owl", "lion", "cat", "elephant"]
      ]
    },
    {
      name: "المستوى 3: النباتات",
      cols: 6,
      items: [
        { key: "apple", symbol: "🍎", label: "تفاحة", color: "#fca5a5", freq: 440 },
        { key: "flower", symbol: "🌸", label: "وردة", color: "#f9a8d4", freq: 493.88 },
        { key: "tree", symbol: "🌳", label: "شجرة", color: "#86efac", freq: 523.25 },
        { key: "berry", symbol: "🍓", label: "فراولة", color: "#fdba74", freq: 587.33 },
        { key: "leaf", symbol: "🍃", label: "ورقة", color: "#6ee7b7", freq: 659.25 }
      ],
      board: [
        ["apple", "flower", "tree", "berry", "leaf", "apple"],
        ["tree", "berry", "leaf", "apple", "flower", "tree"],
        ["flower", "leaf", "apple", "tree", "berry", "flower"],
        ["berry", "apple", "flower", "leaf", "tree", "berry"],
        ["leaf", "tree", "berry", "flower", "apple", "leaf"]
      ]
    },
    {
      name: "المستوى 4: أرقام عربية",
      cols: 6,
      items: [
        { key: "ar_1", symbol: "١", label: "واحد", color: "#fbcfe8", freq: 440 },
        { key: "ar_2", symbol: "٢", label: "اثنان", color: "#fef08a", freq: 493.88 },
        { key: "ar_3", symbol: "٣", label: "ثلاثة", color: "#bbf7d0", freq: 523.25 },
        { key: "ar_10", symbol: "١٠", label: "عشرة", color: "#bfdbfe", freq: 587.33 },
        { key: "ar_100", symbol: "١٠٠", label: "مئة", color: "#fed7aa", freq: 659.25 }
      ],
      board: [
        ["ar_1", "ar_2", "ar_3", "ar_10", "ar_100", "ar_1"],
        ["ar_3", "ar_10", "ar_100", "ar_1", "ar_2", "ar_3"],
        ["ar_2", "ar_100", "ar_1", "ar_3", "ar_10", "ar_2"],
        ["ar_10", "ar_1", "ar_2", "ar_100", "ar_3", "ar_10"],
        ["ar_100", "ar_3", "ar_10", "ar_2", "ar_1", "ar_100"],
        ["ar_1", "ar_10", "ar_2", "ar_3", "ar_100", "ar_1"]
      ]
    },
    {
      name: "المستوى 5: أرقام إنجليزية",
      cols: 6,
      items: [
        { key: "en_1", symbol: "1", label: "One", color: "#fda4af", freq: 440 },
        { key: "en_2", symbol: "2", label: "Two", color: "#fde047", freq: 493.88 },
        { key: "en_3", symbol: "3", label: "Three", color: "#86efac", freq: 523.25 },
        { key: "en_10", symbol: "10", label: "Ten", color: "#93c5fd", freq: 587.33 },
        { key: "en_100", symbol: "100", label: "Hundred", color: "#fdba74", freq: 659.25 }
      ],
      board: [
        ["en_100", "en_10", "en_3", "en_2", "en_1", "en_100"],
        ["en_2", "en_1", "en_10", "en_100", "en_3", "en_2"],
        ["en_3", "en_100", "en_2", "en_1", "en_10", "en_3"],
        ["en_10", "en_3", "en_1", "en_2", "en_100", "en_10"],
        ["en_1", "en_2", "en_100", "en_3", "en_10", "en_1"],
        ["en_10", "en_100", "en_1", "en_2", "en_3", "en_10"]
      ]
    },
    {
      name: "المستوى 6: الحروف العربية",
      isMultiPartLevel: true,
      parts: ARABIC_ALPHABET_PARTS
    },
    {
      name: "المستوى 7: English Letters",
      isMultiPartLevel: true,
      parts: ENGLISH_ALPHABET_PARTS
    }
  ];

  let currentLevelIndex = 0;
  let currentPartIndex = 0;
  let selectedKey = LEVELS[0].items[0].key;
  let coloredCells = {};
  let levelCompletedShown = false;
  let audioCtx = null;

  function ensureNajmonStyles() {
    if (document.getElementById("njNajmonClapStyles")) return;
    const style = document.createElement("style");
    style.id = "njNajmonClapStyles";
    style.textContent = `
      @keyframes njClapBounce {
        0%, 100% { transform: translateY(0) scale(1) rotate(0deg); }
        20% { transform: translateY(-7px) scale(1.14) rotate(-8deg); }
        40% { transform: translateY(-2px) scale(1.18) rotate(8deg); }
        60% { transform: translateY(-8px) scale(1.15) rotate(-6deg); }
        80% { transform: translateY(-2px) scale(1.12) rotate(6deg); }
      }
      @keyframes njSparklePulse {
        0%, 100% { opacity: 0.45; transform: scale(0.9); }
        50% { opacity: 1; transform: scale(1.2); }
      }
      .nj-najmon-clapping-avatar {
        animation: njClapBounce 0.55s ease-in-out infinite;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      .nj-najmon-sparkle {
        animation: njSparklePulse 0.7s ease-in-out infinite;
        display: inline-block;
      }
    `;
    document.head.appendChild(style);
  }

  function setNajmonCheerState() {
    const box = document.getElementById("njNajmonCheerBox");
    const avatar = document.getElementById("njNajmonAvatar");
    const text = document.getElementById("njNajmonText");
    const sparkle = document.getElementById("njNajmonSparkle");
    if (!box || !avatar || !text || !sparkle) return;

    box.style.background = "#fdf4ff";
    box.style.borderColor = "#f5d0fe";
    avatar.className = "";
    avatar.textContent = "⭐";
    text.textContent = "نجمون يشجعك: لوّن كل الخانات المطابقة!";
    text.style.color = "#86198f";
    sparkle.className = "";
    sparkle.textContent = "✨";
  }

  function triggerNajmonClap() {
    const box = document.getElementById("njNajmonCheerBox");
    const avatar = document.getElementById("njNajmonAvatar");
    const text = document.getElementById("njNajmonText");
    const sparkle = document.getElementById("njNajmonSparkle");
    if (!box || !avatar || !text || !sparkle) return;

    box.style.background = "#fef9c3";
    box.style.borderColor = "#facc15";
    avatar.className = "nj-najmon-clapping-avatar";
    avatar.textContent = "👏🌟";
    text.textContent = "نجمون يصفّق لك بحماس! رائع جداً!";
    text.style.color = "#854d0e";
    sparkle.className = "nj-najmon-sparkle";
    sparkle.textContent = "🎉👏";
  }

  function getActiveStage() {
    const level = LEVELS[currentLevelIndex] || LEVELS[0];
    if (level.isMultiPartLevel && Array.isArray(level.parts)) {
      const part = level.parts[currentPartIndex] || level.parts[0];
      return {
        levelName: level.name + " (" + part.partName + ")",
        cols: part.cols,
        items: part.items,
        board: part.board,
        isMultiPartLevel: true,
        isLastPartOfLevel: currentPartIndex >= level.parts.length - 1
      };
    }
    return {
      levelName: level.name,
      cols: level.cols,
      items: level.items,
      board: level.board,
      isMultiPartLevel: false,
      isLastPartOfLevel: true
    };
  }

  function getItemByKey(key) {
    const stage = getActiveStage();
    return stage.items.find(function (it) {
      return it.key === key;
    }) || stage.items[0];
  }

  function syncSelectedKeyForStage() {
    const stage = getActiveStage();
    const exists = stage.items.some(function (it) {
      return it.key === selectedKey;
    });
    if (!exists) {
      selectedKey = stage.items[0].key;
    }
  }

  function getAudioContext() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtx) {
        audioCtx = new Ctx();
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }
      return audioCtx;
    } catch (e) {
      return null;
    }
  }

  function playTone(freq, duration, delay, type, volume) {
    const ctx = getAudioContext();
    if (!ctx) return;

    const startTime = ctx.currentTime + (delay || 0);
    const dur = duration || 0.16;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type || "triangle";
    osc.frequency.setValueAtTime(freq, startTime);

    const peakVol = Math.min(Math.max(volume || 0.14, 0.02), 0.28);
    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(peakVol, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, startTime + dur);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + dur + 0.02);
  }

  function playSelectTone(key) {
    const item = getItemByKey(key);
    playTone(item ? item.freq : 523.25, 0.09, 0, "sine", 0.09);
  }

  function playColorTone(doneCount, totalCount) {
    const progressRatio = totalCount > 0 ? doneCount / totalCount : 0;
    const scaleIdx = Math.min(
      RISING_SCALE.length - 1,
      Math.floor(progressRatio * RISING_SCALE.length)
    );
    const boostFactor = 1 + progressRatio * 0.24;
    const freq = RISING_SCALE[scaleIdx] * boostFactor;
    const vol = 0.13 + progressRatio * 0.11;

    playTone(freq, 0.15, 0, "triangle", vol);
    if (progressRatio >= 0.65) {
      playTone(freq * 1.25, 0.13, 0.06, "sine", vol * 0.75);
    }
  }

  function playLevelCompleteFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach(function (n, idx) {
      playTone(n, 0.22, idx * 0.11, "triangle", 0.18);
    });
  }

  function playResetTone() {
    playTone(440, 0.1, 0, "sine", 0.08);
    playTone(349.23, 0.12, 0.08, "sine", 0.08);
  }

  function resetCurrentStage() {
    coloredCells = {};
    levelCompletedShown = false;
    hideCompleteBanner();
    setNajmonCheerState();
    renderLevelBadge();
    renderPalette();
    renderBoard();
  }

  function goToNextStage() {
    coloredCells = {};
    levelCompletedShown = false;
    hideCompleteBanner();
    setNajmonCheerState();

    const currentLevel = LEVELS[currentLevelIndex] || LEVELS[0];
    if (currentLevel.isMultiPartLevel && currentPartIndex < currentLevel.parts.length - 1) {
      currentPartIndex++;
    } else if (currentLevelIndex < LEVELS.length - 1) {
      currentLevelIndex++;
      currentPartIndex = 0;
    } else {
      currentLevelIndex = 0;
      currentPartIndex = 0;
    }

    syncSelectedKeyForStage();
    playTone(783.99, 0.14, 0, "triangle", 0.15);
    playTone(1046.5, 0.2, 0.1, "triangle", 0.17);
    renderLevelBadge();
    renderPalette();
    renderBoard();
  }

  function hideCompleteBanner() {
    const banner = document.getElementById("njLevelUpBanner");
    if (banner) {
      banner.style.display = "none";
    }
  }

  function showCompleteBanner() {
    const banner = document.getElementById("njLevelUpBanner");
    const titleEl = document.getElementById("njLevelUpText");
    const nextBtn = document.getElementById("njNextLevelBtn");
    if (!banner || !titleEl || !nextBtn) return;

    const stage = getActiveStage();
    const isFinalEnd =
      currentLevelIndex >= LEVELS.length - 1 && stage.isLastPartOfLevel;

    if (stage.isMultiPartLevel && !stage.isLastPartOfLevel) {
      titleEl.textContent = "رائع! أتممت مجموعة الحروف هذه 🎉";
      nextBtn.textContent = "المجموعة التالية ←";
    } else if (isFinalEnd) {
      titleEl.textContent = "مذهل! أنهيت كل المراحل والحروف بنجاح 🌟";
      nextBtn.textContent = "العودة للمستوى 1";
    } else {
      titleEl.textContent = "أحسنت! أتممت هذه المرحلة بنجاح 🎉";
      nextBtn.textContent = "المستوى التالي ←";
    }

    banner.style.display = "flex";
  }

  function renderLevelBadge() {
    const badge = document.getElementById("njLevelBadge");
    if (badge) {
      badge.textContent = getActiveStage().levelName;
    }
  }

  function ensureGameModal() {
    ensureNajmonStyles();
    if (document.getElementById("njShapeGameModal")) return;

    const modal = document.createElement("div");
    modal.id = "njShapeGameModal";
    modal.style.cssText = [
      "position:fixed",
      "inset:0",
      "z-index:10060",
      "background:rgba(15,23,42,0.7)",
      "display:none",
      "align-items:center",
      "justify-content:center",
      "padding:14px"
    ].join(";");

    modal.innerHTML = `
      <div style="width:100%;max-width:450px;background:#fff8fb;border:3px solid #f9a8d4;border-radius:24px;padding:16px;box-shadow:0 20px 50px rgba(0,0,0,0.3);direction:rtl;font-family:'Cairo','Tajawal',sans-serif;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <strong style="font-size:15.5px;color:#831843;">🎨 لعبة التلوين المتدرجة</strong>
            <span id="njLevelBadge" style="background:#fce7f3;color:#9d174d;border:1px solid #f472b6;border-radius:999px;padding:2px 9px;font-size:11px;font-weight:900;"></span>
          </div>
          <button id="njGameCloseBtn" type="button" style="background:#ffe4e6;color:#9f1239;border:none;border-radius:10px;width:32px;height:32px;font-weight:900;cursor:pointer;flex-shrink:0;">✕</button>
        </div>

        <div id="njNajmonCheerBox" style="display:flex;align-items:center;justify-content:space-between;gap:8px;background:#fdf4ff;border:1.5px solid #f5d0fe;border-radius:14px;padding:8px 11px;margin-bottom:10px;transition:all 0.25s ease;">
          <div style="display:flex;align-items:center;gap:8px;">
            <span id="njNajmonAvatar" style="font-size:22px;line-height:1;">⭐</span>
            <span id="njNajmonText" style="font-size:12.5px;font-weight:900;color:#86198f;">نجمون يشجعك: لوّن كل الخانات المطابقة!</span>
          </div>
          <span id="njNajmonSparkle" style="font-size:15px;line-height:1;">✨</span>
        </div>

        <p style="margin:0 0 10px;font-size:12.5px;color:#475569;font-weight:700;">اختر العنصر ولونه من الأعلى، ثم اضغط على المطابق له في اللوحة:</p>

        <div id="njPaletteBar" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-bottom:12px;"></div>

        <div id="njShapeGrid" style="display:grid;grid-template-columns:repeat(6,1fr);gap:7px;background:#ffffff;border:2px dashed #f472b6;border-radius:18px;padding:11px;margin-bottom:10px;"></div>

        <div id="njLevelUpBanner" style="display:none;align-items:center;justify-content:space-between;gap:8px;background:#fdf2f8;border:2px solid #ec4899;border-radius:14px;padding:8px 10px;margin-bottom:10px;">
          <span id="njLevelUpText" style="font-size:12px;font-weight:900;color:#831843;"></span>
          <button id="njNextLevelBtn" type="button" style="background:#ec4899;color:#ffffff;border:none;border-radius:10px;padding:6px 11px;font-size:12px;font-weight:900;cursor:pointer;white-space:nowrap;">المستوى التالي ←</button>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <span id="njGameScore" style="font-size:13px;font-weight:800;color:#be185d;">الملوّن: 0</span>
          <button id="njGameResetBtn" type="button" style="background:#f1f5f9;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;padding:6px 12px;font-size:12.5px;font-weight:800;cursor:pointer;">إعادة التلوين</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    document.getElementById("njGameCloseBtn").addEventListener("click", function () {
      modal.style.display = "none";
    });

    document.getElementById("njGameResetBtn").addEventListener("click", function () {
      playResetTone();
      resetCurrentStage();
    });

    document.getElementById("njNextLevelBtn").addEventListener("click", function () {
      goToNextStage();
    });

    syncSelectedKeyForStage();
    setNajmonCheerState();
    renderLevelBadge();
    renderPalette();
    renderBoard();
  }

  function renderPalette() {
    const bar = document.getElementById("njPaletteBar");
    if (!bar) return;

    const stage = getActiveStage();
    bar.innerHTML = stage.items.map(function (item) {
      const active = selectedKey === item.key;
      return `
        <button type="button" data-key="${item.key}" style="
          display:flex;align-items:center;gap:4px;padding:5px 9px;border-radius:12px;
          border:${active ? "2.5px solid #0f172a" : "1.5px solid #e2e8f0"};
          background:${item.color};color:#0f172a;font-weight:900;font-size:12px;cursor:pointer;
          transform:${active ? "scale(1.05)" : "scale(1)"};
        ">
          <span>${item.symbol}</span>
          <span>${item.label}</span>
        </button>
      `;
    }).join("");

    bar.querySelectorAll("button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectedKey = btn.getAttribute("data-key");
        playSelectTone(selectedKey);
        renderPalette();
      });
    });
  }

  function renderBoard() {
    const grid = document.getElementById("njShapeGrid");
    const scoreEl = document.getElementById("njGameScore");
    if (!grid) return;

    const stage = getActiveStage();
    grid.style.gridTemplateColumns = "repeat(" + stage.cols + ", 1fr)";

    let html = "";
    let totalCount = 0;
    let doneCount = 0;

    stage.board.forEach(function (row, rIdx) {
      row.forEach(function (itemKey, cIdx) {
        totalCount++;
        const cellId = currentLevelIndex + "_" + currentPartIndex + "_" + rIdx + "_" + cIdx;
        const isDone = Boolean(coloredCells[cellId]);
        if (isDone) doneCount++;

        const item = getItemByKey(itemKey);
        const bg = isDone ? item.color : "#f8fafc";
        html += `
          <button type="button" data-cell="${cellId}" data-key="${itemKey}" style="
            aspect-ratio:1/1;border-radius:12px;border:2px solid #cbd5e1;
            background:${bg};color:#1e293b;font-size:${stage.cols >= 7 ? "16px" : "19px"};font-weight:900;
            display:flex;align-items:center;justify-content:center;cursor:pointer;
          ">
            ${item.symbol}
          </button>
        `;
      });
    });

    grid.innerHTML = html;
    if (scoreEl) {
      scoreEl.textContent = "الملوّن: " + doneCount + " / " + totalCount;
    }

    if (totalCount > 0 && doneCount === totalCount && !levelCompletedShown) {
      levelCompletedShown = true;
      triggerNajmonClap();
      playLevelCompleteFanfare();
      showCompleteBanner();
    }

    grid.querySelectorAll("button").forEach(function (cell) {
      cell.addEventListener("click", function () {
        const cellId = cell.getAttribute("data-cell");
        const cellKey = cell.getAttribute("data-key");
        if (cellKey === selectedKey) {
          const alreadyColored = Boolean(coloredCells[cellId]);
          coloredCells[cellId] = true;
          const nextDone = alreadyColored ? doneCount : doneCount + 1;
          playColorTone(nextDone, totalCount);
          renderBoard();
        }
      });
    });
  }

  function normalizeArabic(text) {
    return String(text || "")
      .replace(/[٠-٩]/g, function (d) {
        return String(d.charCodeAt(0) - 1632);
      })
      .replace(/\s+/g, " ")
      .trim();
  }

  function findTargetSlot() {
    const allEls = Array.from(document.querySelectorAll("button, a, div, span"));
    const smartInventor = allEls.find(function (el) {
      const t = normalizeArabic(el.textContent);
      return t.includes("المخترع الذكي") && el.offsetParent !== null && t.length < 45;
    });

    const studyTen = allEls.find(function (el) {
      const t = normalizeArabic(el.textContent);
      return (t.includes("مذاكرة من 10") || t.includes("مذاكرة من ١٠")) && el.offsetParent !== null && t.length < 45;
    });

    return { smartInventor: smartInventor, studyTen: studyTen };
  }

  function placeGameButton() {
    let btn = document.getElementById("njShapeGameChip");
    if (!btn) {
      btn = document.createElement("button");
      btn.id = "njShapeGameChip";
      btn.type = "button";
      btn.innerHTML = "🎨 تلوين الأشكال";
      btn.addEventListener("click", function () {
        getAudioContext();
        ensureGameModal();
        document.getElementById("njShapeGameModal").style.display = "flex";
      });
    }

    const targets = findTargetSlot();

    if (targets.studyTen && targets.studyTen.parentElement) {
      btn.style.cssText = [
        "display:inline-flex",
        "align-items:center",
        "justify-content:center",
        "gap:6px",
        "background:#ec4899",
        "color:#ffffff",
        "border:none",
        "border-radius:12px",
        "padding:10px 14px",
        "font-size:13px",
        "font-weight:900",
        "box-shadow:0 4px 12px rgba(236,72,153,0.25)",
        "cursor:pointer",
        "margin-top:6px"
      ].join(";");
      if (targets.studyTen.nextElementSibling !== btn) {
        targets.studyTen.insertAdjacentElement("afterend", btn);
      }
      return;
    }

    if (targets.smartInventor && targets.smartInventor.parentElement) {
      btn.style.cssText = [
        "display:inline-flex",
        "align-items:center",
        "justify-content:center",
        "gap:6px",
        "background:#ec4899",
        "color:#ffffff",
        "border:none",
        "border-radius:12px",
        "padding:10px 14px",
        "font-size:13px",
        "font-weight:900",
        "box-shadow:0 4px 12px rgba(236,72,153,0.25)",
        "cursor:pointer",
        "margin-top:6px"
      ].join(";");
      if (targets.smartInventor.nextElementSibling !== btn) {
        targets.smartInventor.insertAdjacentElement("afterend", btn);
      }
      return;
    }

    if (!btn.parentElement) {
      btn.style.cssText = [
        "position:fixed",
        "bottom:84px",
        "left:14px",
        "z-index:840",
        "background:#ec4899",
        "color:#ffffff",
        "border:2px solid #ffffff",
        "border-radius:14px",
        "padding:8px 12px",
        "font-size:12.5px",
        "font-weight:900",
        "cursor:pointer"
      ].join(";");
      document.body.appendChild(btn);
    }
  }

  function init() {
    placeGameButton();
    const observer = new MutationObserver(placeGameButton);
    observer.observe(document.body, { childList: true, subtree: true });
    setTimeout(placeGameButton, 600);
    setTimeout(placeGameButton, 1500);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
