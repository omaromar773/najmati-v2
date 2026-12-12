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

  let currentLevelIndex
