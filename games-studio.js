/* games-studio.js - 7 progressive levels with Najmon clapping celebration,
   applause & victory sound, student-name text & Arabic voice encouragement */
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
      partName: "د - ض",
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
        { key: "circle", symbol: "●", label: "دائرة", color: "#60a5fa", freq: 523.25 },
        { key: "square", symbol: "■", label: "مربع", color: "#4ade80", freq: 587.33 },
        { key: "triangle", symbol: "▲", label: "مثلث", color: "#fb923c", freq: 659.25 }
      ],
      board: [
        ["circle", "star", "square", "heart", "triangle", "circle"],
        ["star", "heart", "triangle", "circle", "square", "star"],
        ["square", "triangle", "heart", "star", "circle", "square"],
        ["heart", "circle", "square", "triangle", "star", "heart"],
        ["triangle", "square", "circle", "heart", "star", "triangle"],
        ["star", "triangle", "heart", "square", "circle", "star"]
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
        { key: "leaf", symbol: "🍃", label: "ورقة", color: "#bef264", freq: 659.25 }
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
        ["ar_1", "ar_100", "ar_10", "ar_3", "ar_2", "ar_1"],
        ["ar_3", "ar_2", "ar_1", "ar_100", "ar_10", "ar_3"],
        ["ar_2", "ar_10", "ar_3", "ar_1", "ar_100", "ar_2"],
        ["ar_10", "ar_3", "ar_100", "ar_2", "ar_1", "ar_10"],
        ["ar_100", "ar_1", "ar_2", "ar_10", "ar_3", "ar_100"],
        ["ar_1", "ar_100", "ar_3", "ar_2", "ar_10", "ar_1"]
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
  let selectedKey = null;
  let paintedCount = 0;
  let totalCells = 0;
  let audioCtx = null;

  function ensureAudio() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration = 0.16, delay = 0, type = "triangle", gainPeak = 0.14) {
    try {
      const ctx = ensureAudio();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (_) {}
  }

  function playClapBurst(delay = 0, strength = 0.16) {
    try {
      const ctx = ensureAudio();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const length = Math.floor(ctx.sampleRate * 0.055);
      const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        const env = Math.pow(1 - i / length, 2.4);
        data[i] = (Math.random() * 2 - 1) * env;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1650, now);
      filter.Q.setValueAtTime(1.4, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(strength, now + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.052);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(now);
      noise.stop(now + 0.055);
    } catch (_) {}
  }

  function playCelebrationAudio() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, idx) => {
      playTone(f, 0.22, idx * 0.11, "triangle", 0.15);
    });
    const clapOffsets = [0.08, 0.22, 0.36, 0.50, 0.64];
    clapOffsets.forEach((t, idx) => {
      playClapBurst(t, idx === clapOffsets.length - 1 ? 0.22 : 0.16);
    });
  }

  function getStudentName() {
    try {
      const storedKeys = [
        "nj_student_name",
        "najmati_student_name",
        "studentName",
        "childName",
        "userName"
      ];
      for (const k of storedKeys) {
        const val = (localStorage.getItem(k) || "").trim();
        if (val && val.length <= 40) return val;
      }
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i) || "";
        if (/name|student|child|user|profile/i.test(key)) {
          const raw = localStorage.getItem(key) || "";
          if (raw.trim().startsWith("{")) {
            const parsed = JSON.parse(raw);
            const candidate = (parsed.name || parsed.studentName || parsed.childName || "").trim();
            if (candidate && candidate.length <= 40) return candidate;
          } else if (raw.trim() && raw.trim().length <= 40 && !raw.includes("{")) {
            return raw.trim();
          }
        }
      }
    } catch (_) {}

    const headerText = document.body ? document.body.innerText : "";
    const match = headerText.match(/أهلاً\s+يا\s+([^\n!؟]+)[!؟]?/u);
    if (match && match[1]) {
      return match[1].trim();
    }
    return "يا بطل";
  }

  function speakArabicCheer(text) {
    try {
      if (!("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "ar-SA";
      utter.rate = 0.98;
      utter.pitch = 1.15;
      const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      const arVoice = voices.find((v) => /ar/i.test(v.lang || ""));
      if (arVoice) utter.voice = arVoice;
      window.speechSynthesis.speak(utter);
    } catch (_) {}
  }

  function getActiveStageConfig() {
    const lvl = LEVELS[currentLevelIndex] || LEVELS[0];
    if (lvl.isMultiPartLevel && Array.isArray(lvl.parts)) {
      const part = lvl.parts[currentPartIndex] || lvl.parts[0];
      return {
        levelName: lvl.name,
        title: `${lvl.name} (${part.partName})`,
        cols: part.cols || 7,
        items: part.items,
        board: part.board,
        isMultiPart: true,
        partsCount: lvl.parts.length,
        partName: part.partName
      };
    }
    return {
      levelName: lvl.name,
      title: lvl.name,
      cols: lvl.cols || 6,
      items: lvl.items,
      board: lvl.board,
      isMultiPart: false,
      partsCount: 1,
      partName: ""
    };
  }

  function injectStyles() {
    if (document.getElementById("njGamesStudioStyles")) return;
    const style = document.createElement("style");
    style.id = "njGamesStudioStyles";
    style.textContent = `
      #njShapeGameChip {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 10px 16px;
        border-radius: 999px;
        border: 2px solid #f472b6;
        background: linear-gradient(135deg, #fff1f2 0%, #fef9c3 100%);
        color: #831843;
        font-family: inherit;
        font-size: 14px;
        font-weight: 800;
        cursor: pointer;
        box-shadow: 0 6px 18px rgba(244, 114, 182, 0.22);
        transition: transform 0.15s ease, box-shadow 0.15s ease;
        z-index: 1200;
      }
      #njShapeGameChip:hover {
        transform: translateY(-2px) scale(1.02);
      }
      #njShapeGameChip.nj-floating-chip {
        position: fixed;
        bottom: 84px;
        left: 14px;
      }
      #njShapeGameBackdrop {
        position: fixed;
        inset: 0;
        background: rgba(15, 23, 42, 0.62);
        backdrop-filter: blur(4px);
        display: none;
        align-items: center;
        justify-content: center;
        padding: 14px;
        z-index: 10000;
        overflow-y: auto;
      }
      #njShapeGameBackdrop.open {
        display: flex;
      }
      #njShapeGameModal {
        width: 100%;
        max-width: 520px;
        max-height: 92vh;
        overflow-y: auto;
        background: #fff;
        border-radius: 26px;
        border: 3px solid #f9a8d4;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.28);
        padding: 18px 16px 20px;
        direction: rtl;
        font-family: "Cairo", "Tajawal", system-ui, sans-serif;
        position: relative;
      }
      .nj-game-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 10px;
      }
      .nj-game-title-wrap {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .nj-game-title {
        margin: 0;
        font-size: 19px;
        font-weight: 900;
        color: #1e293b;
      }
      .nj-level-badge {
        display: inline-block;
        width: fit-content;
        background: #fdf2f8;
        color: #be185d;
        border: 1.5px solid #f9a8d4;
        border-radius: 999px;
        padding: 3px 12px;
        font-size: 12.5px;
        font-weight: 800;
      }
      .nj-close-btn {
        width: 38px;
        height: 38px;
        border-radius: 14px;
        border: 1.5px solid #fecdd3;
        background: #fff1f2;
        color: #be123c;
        font-size: 18px;
        font-weight: 900;
        cursor: pointer;
        flex-shrink: 0;
      }
      .nj-najmon-box {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        background: #fefce8;
        border: 2px solid #fde047;
        border-radius: 18px;
        padding: 10px 12px;
        margin-bottom: 10px;
        transition: all 0.25s ease;
      }
      .nj-najmon-box.celebrating {
        background: linear-gradient(135deg, #fef9c3 0%, #fce7f3 55%, #dcfce7 100%);
        border-color: #f472b6;
        box-shadow: 0 10px 24px rgba(244, 114, 182, 0.25);
      }
      .nj-najmon-main {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .nj-najmon-star {
        font-size: 30px;
        line-height: 1;
        display: inline-block;
      }
      .nj-najmon-clap-icon {
        font-size: 28px;
        line-height: 1;
        display: inline-block;
        opacity: 0.35;
        transform: scale(0.9);
        transition: all 0.25s ease;
      }
      .nj-najmon-box.celebrating .nj-najmon-clap-icon {
        opacity: 1;
        animation: njClapHands 0.45s ease-in-out infinite alternate;
      }
      .nj-najmon-box.celebrating .nj-najmon-star {
        animation: njStarJump 0.55s ease-in-out infinite;
      }
      @keyframes njClapHands {
        0% { transform: scale(1) rotate(-14deg); }
        100% { transform: scale(1.25) rotate(14deg); }
      }
      @keyframes njStarJump {
        0%, 100% { transform: translateY(0) scale(1); }
        50% { transform: translateY(-6px) scale(1.12); }
      }
      .nj-najmon-text {
        font-size: 13.5px;
        font-weight: 800;
        color: #1e293b;
        line-height: 1.45;
      }
      .nj-najmon-sub {
        display: block;
        font-size: 12px;
        font-weight: 700;
        color: #9d174d;
        margin-top: 2px;
      }
      .nj-game-hint {
        margin: 0 0 10px;
        font-size: 13.5px;
        font-weight: 700;
        color: #475569;
      }
      .nj-palette {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        justify-content: center;
        margin-bottom: 12px;
      }
      .nj-swatch-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 8px 13px;
        border-radius: 16px;
        border: 2px solid transparent;
        font-family: inherit;
        font-size: 14px;
        font-weight: 800;
        color: #0f172a;
        cursor: pointer;
        transition: transform 0.14s ease, box-shadow 0.14s ease;
      }
      .nj-swatch-btn:hover {
        transform: translateY(-1px);
      }
      .nj-swatch-btn.selected {
        border-color: #0f172a;
        box-shadow: 0 0 0 3px rgba(15, 23, 42, 0.16);
        transform: scale(1.04);
      }
      .nj-board-frame {
        border: 2px dashed #f472b6;
        border-radius: 22px;
        padding: 12px;
        background: #fffdfd;
        margin-bottom: 12px;
      }
      .nj-board-grid {
        display: grid;
        gap: 8px;
      }
      .nj-cell {
        aspect-ratio: 1 / 1;
        border-radius: 14px;
        border: 1.5px solid #cbd5e1;
        background: #ffffff;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 20px;
        font-weight: 900;
        color: #1e293b;
        cursor: pointer;
        user-select: none;
        transition: transform 0.12s ease, background-color 0.18s ease, border-color 0.18s ease;
      }
      .nj-cell:active {
        transform: scale(0.93);
      }
      .nj-cell.painted {
        border-color: rgba(15, 23, 42, 0.22);
        color: #0f172a;
      }
      .nj-complete-banner {
        display: none;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        background: #fdf2f8;
        border: 2px solid #f472b6;
        border-radius: 18px;
        padding: 12px 14px;
        margin-bottom: 12px;
        flex-wrap: wrap;
      }
      .nj-complete-banner.show {
        display: flex;
      }
      .nj-complete-msg {
        font-size: 14px;
        font-weight: 900;
        color: #9d174d;
      }
      .nj-next-btn {
        background: #ec4899;
        color: #fff;
        border: none;
        border-radius: 14px;
        padding: 9px 16px;
        font-family: inherit;
        font-size: 14px;
        font-weight: 900;
        cursor: pointer;
        box-shadow: 0 6px 16px rgba(236, 72, 153, 0.3);
      }
      .nj-footer-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
      }
      .nj-reset-btn {
        border: 1.5px solid #cbd5e1;
        background: #f8fafc;
        color: #1e293b;
        border-radius: 14px;
        padding: 9px 15px;
        font-family: inherit;
        font-size: 13.5px;
        font-weight: 800;
        cursor: pointer;
      }
      .nj-progress-text {
        font-size: 14px;
        font-weight: 900;
        color: #334155;
      }
    `;
    document.head.appendChild(style);
  }

  function buildModalIfNeeded() {
    if (document.getElementById("njShapeGameBackdrop")) return;
    const backdrop = document.createElement("div");
    backdrop.id = "njShapeGameBackdrop";
    backdrop.innerHTML = `
      <div id="njShapeGameModal" role="dialog" aria-modal="true" aria-labelledby="njGameModalTitle">
        <div class="nj-game-top">
          <div class="nj-game-title-wrap">
            <h3 id="njGameModalTitle" class="nj-game-title">🎨 لعبة التلوين المتدرجة</h3>
            <span id="njLevelBadge" class="nj-level-badge">المستوى 1: الأشكال</span>
          </div>
          <button type="button" id="njCloseGameBtn" class="nj-close-btn" aria-label="إغلاق">✕</button>
        </div>

        <div id="njNajmonBox" class="nj-najmon-box">
          <div class="nj-najmon-main">
            <span id="njNajmonStar" class="nj-najmon-star">⭐</span>
            <div class="nj-najmon-text">
              <span id="njNajmonLabel">نجمون يشجعك</span>
              <span id="njNajmonCheerSub" class="nj-najmon-sub">لوّن كل الخانات ليصفّق لك نجمون!</span>
            </div>
          </div>
          <span id="njNajmonClapIcon" class="nj-najmon-clap-icon" aria-hidden="true">👏</span>
        </div>

        <p class="nj-game-hint">اختر العنصر ولونه من الأعلى، ثم اضغط على المطابق له في اللوحة:</p>
        <div id="njPalette" class="nj-palette"></div>

        <div class="nj-board-frame">
          <div id="njBoardGrid" class="nj-board-grid"></div>
        </div>

        <div id="njCompleteBanner" class="nj-complete-banner">
          <span id="njCompleteMsg" class="nj-complete-msg">أحسنت! أتممت هذه المرحلة بنجاح 🎉</span>
          <button type="button" id="njNextStageBtn" class="nj-next-btn">المستوى التالي ←</button>
        </div>

        <div class="nj-footer-bar">
          <button type="button" id="njResetGameBtn" class="nj-reset-btn">إعادة التلوين</button>
          <span id="njProgressText" class="nj-progress-text">الملوّن: 0 / 0</span>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    document.getElementById("njCloseGameBtn").addEventListener("click", closeGameModal);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeGameModal();
    });
    document.getElementById("njResetGameBtn").addEventListener("click", () => {
      ensureAudio();
      renderStage();
    });
    document.getElementById("njNextStageBtn").addEventListener("click", () => {
      ensureAudio();
      goToNextStage();
    });
  }

  function resetNajmonState() {
    const box = document.getElementById("njNajmonBox");
    const label = document.getElementById("njNajmonLabel");
    const sub = document.getElementById("njNajmonCheerSub");
    const banner = document.getElementById("njCompleteBanner");
    if (box) box.classList.remove("celebrating");
    if (label) label.textContent = "نجمون يشجعك";
    if (sub) sub.textContent = "لوّن كل الخانات ليصفّق لك نجمون!";
    if (banner) banner.classList.remove("show");
  }

  function triggerStageCelebration(stage) {
    const studentName = getStudentName();
    const box = document.getElementById("njNajmonBox");
    const label = document.getElementById("njNajmonLabel");
    const sub = document.getElementById("njNajmonCheerSub");
    const banner = document.getElementById("njCompleteBanner");
    const completeMsg = document.getElementById("njCompleteMsg");
    const nextBtn = document.getElementById("njNextStageBtn");

    const isLastOverall =
      currentLevelIndex === LEVELS.length - 1 &&
      (!stage.isMultiPart || currentPartIndex === stage.partsCount - 1);

    if (box) box.classList.add("celebrating");
    if (label) label.textContent = `أحسنت يا ${studentName}! نجمون يصفّق لك بحماس!`;
    if (sub) sub.textContent = `مبدع جداً في ${stage.title} — استمر نحو القمة!`;

    if (completeMsg) {
      completeMsg.textContent = isLastOverall
        ? `مبروك يا ${studentName}! أتممت جميع المستويات بنجاح 🎉`
        : `أحسنت يا ${studentName}! أتممت ${stage.title} بنجاح 🎉`;
    }
    if (nextBtn) {
      nextBtn.textContent = isLastOverall ? "البدء من المستوى 1 ↻" : "المستوى التالي ←";
    }
    if (banner) banner.classList.add("show");

    playCelebrationAudio();
    const spokenText = isLastOverall
      ? `مبروك يا ${studentName}! أتممت جميع المراحل بنجاح! نجمون يصفق لك بحماس!`
      : `أحسنت يا ${studentName}! أتممت ${stage.levelName} بنجاح! نجمون يصفق لك!`;
    setTimeout(() => speakArabicCheer(spokenText), 140);
  }

  function goToNextStage() {
    const lvl = LEVELS[currentLevelIndex] || LEVELS[0];
    if (lvl.isMultiPartLevel && Array.isArray(lvl.parts) && currentPartIndex < lvl.parts.length - 1) {
      currentPartIndex += 1;
    } else if (currentLevelIndex < LEVELS.length - 1) {
      currentLevelIndex += 1;
      currentPartIndex = 0;
    } else {
      currentLevelIndex = 0;
      currentPartIndex = 0;
    }
    renderStage();
  }

  function renderStage() {
    buildModalIfNeeded();
    resetNajmonState();

    const stage = getActiveStageConfig();
    const badge = document.getElementById("njLevelBadge");
    const paletteEl = document.getElementById("njPalette");
    const gridEl = document.getElementById("njBoardGrid");
    const progressEl = document.getElementById("njProgressText");

    if (badge) badge.textContent = stage.title;

    paintedCount = 0;
    totalCells = stage.board.reduce((sum, row) => sum + row.length, 0);
    selectedKey = stage.items[0] ? stage.items[0].key : null;

    if (progressEl) {
      progressEl.textContent = `الملوّن: ${paintedCount} / ${totalCells}`;
    }

    const itemMap = {};
    paletteEl.innerHTML = "";
    stage.items.forEach((item, idx) => {
      itemMap[item.key] = item;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nj-swatch-btn" + (item.key === selectedKey ? " selected" : "");
      btn.style.backgroundColor = item.color;
      btn.dataset.key = item.key;
      btn.innerHTML = `<span>${item.symbol}</span><span>${item.label}</span>`;
      btn.addEventListener("click", () => {
        selectedKey = item.key;
        paletteEl.querySelectorAll(".nj-swatch-btn").forEach((el) => {
          el.classList.toggle("selected", el.dataset.key === selectedKey);
        });
        const toneFreq = item.freq || RISING_SCALE[idx % RISING_SCALE.length];
        playTone(toneFreq, 0.14, 0, "sine", 0.12);
      });
      paletteEl.appendChild(btn);
    });

    gridEl.style.gridTemplateColumns = `repeat(${stage.cols}, minmax(0, 1fr))`;
    gridEl.innerHTML = "";

    stage.board.forEach((row) => {
      row.forEach((cellKey) => {
        const cell = document.createElement("button");
        cell.type = "button";
        cell.className = "nj-cell";
        cell.dataset.targetKey = cellKey;
        cell.dataset.painted = "0";
        const targetItem = itemMap[cellKey];
        cell.textContent = targetItem ? targetItem.symbol : cellKey;

        cell.addEventListener("click", () => {
          ensureAudio();
          const chosen = itemMap[selectedKey];
          if (!chosen) return;

          if (cell.dataset.targetKey === selectedKey) {
            if (cell.dataset.painted !== "1") {
              cell.dataset.painted = "1";
              cell.classList.add("painted");
              cell.style.backgroundColor = chosen.color;
              paintedCount += 1;

              const ratio = totalCells > 0 ? paintedCount / totalCells : 0;
              const scaleIndex = Math.min(
                RISING_SCALE.length - 1,
                Math.floor(ratio * RISING_SCALE.length)
              );
              playTone(RISING_SCALE[scaleIndex], 0.15, 0, "triangle", 0.14);

              if (progressEl) {
                progressEl.textContent = `الملوّن: ${paintedCount} / ${totalCells}`;
              }

              if (paintedCount >= totalCells) {
                triggerStageCelebration(stage);
              }
            } else {
              playTone(chosen.freq || 523.25, 0.1, 0, "sine", 0.08);
            }
          } else {
            playTone(220, 0.14, 0, "sawtooth", 0.07);
            cell.style.transform = "translateX(3px)";
            setTimeout(() => {
              cell.style.transform = "";
            }, 110);
          }
        });

        gridEl.appendChild(cell);
      });
    });
  }

  function openGameModal() {
    ensureAudio();
    renderStage();
    const backdrop = document.getElementById("njShapeGameBackdrop");
    if (backdrop) backdrop.classList.add("open");
  }

  function closeGameModal() {
    try {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    } catch (_) {}
    const backdrop = document.getElementById("njShapeGameBackdrop");
    if (backdrop) backdrop.classList.remove("open");
  }

  function placeGameButton() {
    injectStyles();
    let chip = document.getElementById("njShapeGameChip");
    if (!chip) {
      chip = document.createElement("button");
      chip.type = "button";
      chip.id = "njShapeGameChip";
      chip.innerHTML = `<span>🎨</span><span>تلوين الأشكال</span>`;
      chip.addEventListener("click", openGameModal);
    }

    const allBtns = Array.from(document.querySelectorAll("button, a"));
    const anchorBtn = allBtns.find((el) =>
      /مذاكرة من ١٠|المخترع الذكي/i.test((el.textContent || "").trim())
    );

    if (anchorBtn && anchorBtn.parentElement) {
      chip.classList.remove("nj-floating-chip");
      if (chip.parentElement !== anchorBtn.parentElement || chip.previousElementSibling !== anchorBtn) {
        anchorBtn.insertAdjacentElement("afterend", chip);
      }
    } else if (!chip.parentElement || chip.parentElement === document.body) {
      chip.classList.add("nj-floating-chip");
      if (!chip.parentElement) document.body.appendChild(chip);
    }
  }

  function init() {
    placeGameButton();
    const observer = new MutationObserver(() => {
      placeGameButton();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
