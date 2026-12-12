/* writing-mission.js v1 - Complete Paper & Pen Writing Academy for Najmati */
(function () {
  if (window.__njWritingMissionV1) return;
  window.__njWritingMissionV1 = true;

  const DONE_KEY = "nj_writing_done_v1";
  const GALLERY_KEY = "nj_writing_gallery_v1";

  const NON_LEFT = new Set(["أ", "د", "ذ", "ر", "ز", "و"]);

  const AR_LETTERS = [
    ["أ", "الألف"], ["ب", "الباء"], ["ت", "التاء"], ["ث", "الثاء"],
    ["ج", "الجيم"], ["ح", "الحاء"], ["خ", "الخاء"], ["د", "الدال"],
    ["ذ", "الذال"], ["ر", "الراء"], ["ز", "الزاي"], ["س", "السين"],
    ["ش", "الشين"], ["ص", "الصاد"], ["ض", "الضاد"], ["ط", "الطاء"],
    ["ظ", "الظاء"], ["ع", "العين"], ["غ", "الغين"], ["ف", "الفاء"],
    ["ق", "القاف"], ["ك", "الكاف"], ["ل", "اللام"], ["م", "الميم"],
    ["ن", "النون"], ["ه", "الهاء"], ["و", "الواو"], ["ي", "الياء"]
  ].map(([ch, name]) => ({
    id: `ar_${ch}`, tab: "ar", display: ch, label: `حرف ${name}`,
    forms: NON_LEFT.has(ch)
      ? [
          { tag: "منفرد", val: ch },
          { tag: "أول الكلمة", val: ch },
          { tag: "وسط الكلمة", val: `ـ${ch}` }, { tag: "آخر الكلمة", val: `ـ${ch}` }
        ]
      : [
          { tag: "منفرد", val: ch },
          { tag: "أول الكلمة", val: `${ch}ـ` }, { tag: "وسط الكلمة", val: `ـ${ch}ـ` },
          { tag: "آخر الكلمة", val: `ـ${ch}` } ] }));  const AR_NUM_NAMES = [ "صفر", "واحد", "اثنان", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة", "عشرة", "أحد عشر", "اثنا عشر", "ثلاثة عشر", "أربعة عشر", "خمسة عشر", "ستة عشر", "سبعة عشر", "ثمانية عشر", "تسعة عشر", "عشرون" ]; const AR_DIGITS = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"]; function toArNum(n) { return String(n).replace(/\d/g, (d) => AR_DIGITS[Number(d)]); }  const AR_NUMBERS = AR_NUM_NAMES.map((name, i) => ({ id: `arn_${i}`,
    tab: "arNum",
    display: toArNum(i),
    label: `الرقم ${name}` }));  const EN_NUMBERS = Array.from({ length: 21 }, (_, i) => ({ id: `enn_${i}`,
    tab: "enNum",
    display: String(i),
    label: `الرقم ${i}` }));  const EN_LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((ch) => ({ id: `en_${ch}`,
    tab: "en",
    display: `${ch}${ch.toLowerCase()}`,
    upper: ch,
    lower: ch.toLowerCase(),
    label: `الحرف ${ch}` }));  const TABS = [ { id: "ar", title: "الحروف العربية", icon: "أ ب", items: AR_LETTERS }, { id: "arNum", title: "أرقام عربي", icon: "١٢٣", items: AR_NUMBERS }, { id: "enNum", title: "أرقام إنجليزي", icon: "123", items: EN_NUMBERS }, { id: "en", title: "حروف إنجليزي", icon: "Aa", items: EN_LETTERS } ];  let activeTab = "ar"; let currentItem = null; let pendingRawImg = null; let stampedDataUrl = null; let audioCtx = null;  function getChildName() { try { const txt = document.body ? document.body.innerText \vert{}\vert{} "" : ""; const m = txt.match(/أهلاً\s+يا\s+([^\n!؟]+)/); if (m && m[1]) { const clean = m[1].replace(/[!؟.,]/g, "").trim(); if (clean) return clean.split(/\s+/)[0]; } } catch (_) {} return "بطل"; }  function loadDone() { try { return JSON.parse(localStorage.getItem(DONE_KEY) \vert{}\vert{} "{}"); } catch (_) { return {}; } }  function markDone(id) { const d = loadDone(); d[id] = true; try { localStorage.setItem(DONE_KEY, JSON.stringify(d)); } catch (_) {} }  function loadGallery() { try { return JSON.parse(localStorage.getItem(GALLERY_KEY) \vert{}\vert{} "[]"); } catch (_) { return []; } }  function saveToGallery(entry) { let list = loadGallery(); list.unshift(entry); if (list.length > 12) list = list.slice(0, 12); while (list.length > 0) { try { localStorage.setItem(GALLERY_KEY, JSON.stringify(list)); return; } catch (_) { list.pop(); } } }  function deleteFromGallery(ts) { const list = loadGallery().filter((item) => item.ts !== ts); try { localStorage.setItem(GALLERY_KEY, JSON.stringify(list)); } catch (_) {} }  function speakArabic(text) { try { if (!("speechSynthesis" in window)) return; window.speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = "ar-SA"; u.rate = 0.98; u.pitch = 1.12; window.speechSynthesis.speak(u); } catch (_) {} }  function playClapAndChime() { try { const AC = window.AudioContext \vert{}\vert{} window.webkitAudioContext; if (!AC) return; if (!audioCtx) audioCtx = new AC(); if (audioCtx.state === "suspended") audioCtx.resume(); const now = audioCtx.currentTime;  [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => { const osc = audioCtx.createOscillator(); const gain = audioCtx.createGain(); osc.type = "triangle"; osc.frequency.setValueAtTime(freq, now + i * 0.08); gain.gain.setValueAtTime(0.15, now + i * 0.08); gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.25); osc.connect(gain); gain.connect(audioCtx.destination); osc.start(now + i * 0.08); osc.stop(now + i * 0.08 + 0.26); });  [0.06, 0.2, 0.34, 0.48, 0.62].forEach((offset) => { const bufSize = audioCtx.sampleRate * 0.06; const buf = audioCtx.createBuffer(1, bufSize, audioCtx.sampleRate); const data = buf.getChannelData(0); for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.25)); const noise = audioCtx.createBufferSource(); noise.buffer = buf; const filter = audioCtx.createBiquadFilter(); filter.type = "bandpass"; filter.frequency.value = 1200; const gain = audioCtx.createGain(); gain.gain.setValueAtTime(0.28, now + offset); noise.connect(filter); filter.connect(gain); gain.connect(audioCtx.destination); noise.start(now + offset); }); } catch (_) {} }  function spawnConfetti(container) { if (!container) return; const icons = ["👏", "⭐", "🎉", "✨", "🌟", "✍️"]; for (let i = 0; i < 10; i++) { const sp = document.createElement("span"); sp.className = "nj-wm-spark"; sp.textContent = icons[i \% icons.length]; sp.style.left = `${10 + Math.random() * 80}%`;
      sp.style.animationDelay = `${Math.random() * 0.22}s`; container.appendChild(sp); setTimeout(() => sp.remove(), 1000); } }  function createStampedImage(imgEl, item, childName, maxWidth) { const scale = Math.min(1, maxWidth / (imgEl.naturalWidth \vert{}\vert{} imgEl.width \vert{}\vert{} 600)); const w = Math.max(240, Math.round((imgEl.naturalWidth \vert{}\vert{} imgEl.width \vert{}\vert{} 600) * scale)); const h = Math.max(200, Math.round((imgEl.naturalHeight \vert{}\vert{} imgEl.height \vert{}\vert{} 450) * scale)); const canvas = document.createElement("canvas"); canvas.width = w; canvas.height = h; const ctx = canvas.getContext("2d");  ctx.drawImage(imgEl, 0, 0, w, h);  // Subtle golden frame ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = Math.max(6, Math.round(w * 0.015)); ctx.strokeRect(0, 0, w, h);  // Bottom celebration banner const barH = Math.max(54, Math.round(h * 0.14)); ctx.fillStyle = "rgba(15, 23, 42, 0.78)"; ctx.fillRect(0, h - barH, w, barH);  ctx.fillStyle = "#fde047"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = `900 ${Math.max(15, Math.round(w * 0.042))}px Cairo, Tajawal, sans-serif`;
    ctx.fillText(`⭐ خط رائع يا ${childName}! (${item.display}) • منصة نجمتي`, w / 2, h - barH / 2);  // Top-right golden seal const sealR = Math.max(30, Math.round(w * 0.085)); const sx = w - sealR - 14; const sy = sealR + 14; ctx.beginPath(); ctx.arc(sx, sy, sealR, 0, Math.PI * 2); ctx.fillStyle = "#f59e0b"; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = "#ffffff"; ctx.stroke();  ctx.fillStyle = "#ffffff"; ctx.font = `900 ${Math.max(11, Math.round(sealR * 0.36))}px Cairo, Tajawal, sans-serif`;
    ctx.fillText("⭐ ممتاز", sx, sy - sealR * 0.16);
    ctx.fillText("نجمون", sx, sy + sealR * 0.28);

    return canvas.toDataURL("image/jpeg", 0.78);
  }

  async function shareOrDownload(dataUrl, filename, title) {
    try {
      const res = await fetch(dataUrl);
      const blob = await res.blob();
      const file = new File([blob], filename, { type: "image/jpeg" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: title, text: `${title} - منصة نجمتي 🌟` });
        return;
      }
    } catch (_) {}
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function injectStyles() {
    if (document.getElementById("njWritingMissionStylesV1")) return;
    const style = document.createElement("style");
    style.id = "njWritingMissionStylesV1";
    style.textContent = `
      #njWritingLaunchBtn {
        width: 100%; margin: 0 0 12px; padding: 13px 16px; border-radius: 16px;
        border: 2px solid #10b981; background: linear-gradient(135deg, #ecfdf5, #d1fae5);
        color: #065f46; font-family: "Cairo","Tajawal",system-ui,sans-serif;
        font-size: 14.5px; font-weight: 900; display: flex; align-items: center;
        justify-content: space-between; cursor: pointer; touch-action: manipulation;
      }
      #njWritingModal {
        position: fixed !important; inset: 0 !important; z-index: 2147483651 !important;
        background: rgba(15, 23, 42, 0.72); backdrop-filter: blur(4px);
        display: none; align-items: center; justify-content: center; padding: 10px;
        direction: rtl; font-family: "Cairo","Tajawal",system-ui,sans-serif;
      }
      #njWritingModal.is-open { display: flex !important; }
      .nj-wm-box {
        position: relative; width: 100%; max-width: 480px; max-height: 90vh;
        overflow-y: auto; overflow-x: hidden; background: #ffffff;
        border-radius: 26px; padding: 16px 14px 20px;
        box-shadow: 0 24px 50px rgba(15, 23, 42, 0.35); text-align: center;
      }
      .nj-wm-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; gap: 8px; }
      .nj-wm-title { margin: 0; font-size: 16.5px; font-weight: 900; color: #0f172a; }
      .nj-wm-top-actions { display: flex; align-items: center; gap: 6px; }
      .nj-wm-notebook-btn {
        padding: 6px 10px; border-radius: 12px; border: 1.5px solid #f59e0b;
        background: #fffbeb; color: #b45309; font-family: inherit;
        font-size: 12px; font-weight: 900; cursor: pointer;
      }
      .nj-wm-close {
        width: 34px; height: 34px; border-radius: 50%; border: none;
        background: #f1f5f9; color: #475569; font-size: 21px; font-weight: 800; cursor: pointer;
      }
      .nj-wm-tabs {
        display: grid; grid-template-columns: repeat(2, 1fr); gap: 7px; margin-bottom: 12px;
      }
      .nj-wm-tab {
        padding: 9px 8px; border-radius: 14px; border: 1.5px solid #e2e8f0;
        background: #f8fafc; color: #334155; font-family: inherit;
        font-size: 12.5px; font-weight: 900; cursor: pointer; touch-action: manipulation;
      }
      .nj-wm-tab.is-active {
        background: linear-gradient(135deg, #10b981, #059669); color: #ffffff; border-color: #059669;
      }
      .nj-wm-grid {
        display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 10px;
      }
      .nj-wm-card {
        position: relative; padding: 12px 4px; border-radius: 16px;
        border: 1.5px solid #e2e8f0; background: #f8fafc; color: #0f172a;
        font-family: inherit; font-size: 24px; font-weight: 900;
        cursor: pointer; touch-action: manipulation;
      }
      .nj-wm-card.is-done { background: #ecfdf5; border-color: #10b981; color: #065f46; }
      .nj-wm-done-star {
        position: absolute; top: 4px; left: 5px; font-size: 12px;
      }
      .nj-wm-najmoon {
        display: flex; align-items: center; gap: 10px; background: #fffbeb;
        border: 1.5px solid #fde68a; border-radius: 18px; padding: 10px 12px;
        margin-bottom: 12px; text-align: right;
      }
      .nj-wm-avatar { font-size: 34px; line-height: 1; flex-shrink: 0; }
      .nj-wm-avatar.is-happy { animation: njWmBounce 0.55s ease infinite; }
      .nj-wm-speech { font-size: 13px; font-weight: 900; color: #92400e; flex: 1; }
      .nj-wm-say-btn {
        border: none; background: #fef3c7; color: #b45309; border-radius: 10px;
        padding: 6px 8px; font-size: 15px; cursor: pointer; flex-shrink: 0;
      }
      .nj-wm-forms {
        display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; margin-bottom: 12px;
      }
      .nj-wm-form-box {
        background: #f8fafc; border: 1.5px solid #cbd5e1; border-radius: 16px; padding: 8px 6px 12px;
      }
      .nj-wm-form-tag { font-size: 11.5px; font-weight: 900; color: #64748b; margin-bottom: 6px; }
      .nj-wm-ar-line {
        position: relative; font-size: 44px; font-weight: 900; color: #1e293b;
        line-height: 1.45; border-bottom: 2.5px solid #38bdf8; display: inline-block;
        min-width: 78%; padding-bottom: 2px;
      }
      .nj-wm-en-paper {
        position: relative; background: #f8fafc; border: 1.5px solid #cbd5e1;
        border-radius: 18px; padding: 18px 12px; margin-bottom: 12px; direction: ltr;
      }
      .nj-wm-en-lines {
        position: relative; height: 96px; display: flex; align-items: center; justify-content: center;
      }
      .nj-wm-en-lines::before {
        content: ""; position: absolute; left: 8%; right: 8%; top: 14px; bottom: 14px;
        border-top: 2px solid #94a3b8; border-bottom: 2px solid #94a3b8; pointer-events: none;
      }
      .nj-wm-en-mid {
        position: absolute; left: 8%; right: 8%; top: 44px;
        border-top: 2px dashed #60a5fa; pointer-events: none;
      }
      .nj-wm-en-base {
        position: absolute; left: 8%; right: 8%; top: 68px;
        border-top: 2.5px solid #ef4444; pointer-events: none;
      }
      .nj-wm-en-glyph {
        position: relative; z-index: 2; font-size: 62px; font-weight: 800;
        color: #1e293b; font-family: Arial, system-ui, sans-serif; letter-spacing: 6px;
        transform: translateY(-6px);
      }
      .nj-wm-num-paper {
        background: #f0f9ff; border: 2px dashed #7dd3fc; border-radius: 20px;
        padding: 18px 10px; margin-bottom: 12px;
      }
      .nj-wm-num-glyph {
        font-size: 68px; font-weight: 900; color: #0369a1; line-height: 1.2;
        border-bottom: 3px solid #38bdf8; display: inline-block; padding: 0 26px;
      }
      .nj-wm-btn {
        width: 100%; padding: 13px; border-radius: 16px; border: none;
        font-family: inherit; font-size: 14.5px; font-weight: 900;
        cursor: pointer; touch-action: manipulation; margin-top: 8px;
      }
      .nj-wm-btn-cam { background: linear-gradient(135deg, #10b981, #059669); color: #ffffff; }
      .nj-wm-btn-approve { background: linear-gradient(135deg, #16a34a, #15803d); color: #ffffff; }
      .nj-wm-btn-retry { background: #fee2e2; color: #b91c1c; }
      .nj-wm-btn-share { background: linear-gradient(135deg, #4f46e5, #6366f1); color: #ffffff; }
      .nj-wm-btn-back { background: #f1f5f9; color: #475569; }
      .nj-wm-preview-wrap {
        position: relative; border-radius: 18px; overflow: hidden;
        border: 2px solid #cbd5e1; margin: 10px 0; background: #0f172a;
      }
      .nj-wm-preview-img { width: 100%; max-height: 280px; object-fit: contain; display: block; }
      .nj-wm-scan-line {
        position: absolute; left: 0; right: 0; height: 5px;
        background: linear-gradient(90deg, transparent, #38bdf8, #10b981, transparent);
        box-shadow: 0 0 14px #10b981; animation: njWmScan 1.1s ease-in-out infinite alternate;
      }
      .nj-wm-privacy {
        font-size: 11.5px; font-weight: 800; color: #64748b;
        background: #f8fafc; border-radius: 12px; padding: 7px 10px; margin-top: 10px;
      }
      .nj-wm-gallery { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-top: 10px; }
      .nj-wm-gal-item {
        background: #f8fafc; border: 1.5px solid #e2e8f0; border-radius: 16px;
        overflow: hidden; padding-bottom: 8px;
      }
      .nj-wm-gal-item img { width: 100%; height: 130px; object-fit: cover; display: block; }
      .nj-wm-gal-bar { display: flex; justify-content: space-between; align-items: center; padding: 6px 8px 0; font-size: 12px; font-weight: 900; }
      .nj-wm-spark {
        position: absolute; top: 45%; font-size: 24px; pointer-events: none;
        animation: njWmFloatUp 0.95s ease-out forwards; z-index: 25;
      }
      @keyframes njWmScan { 0% { top: 6%; } 100% { top: 92%; } }
      @keyframes njWmBounce {
        0%, 100% { transform: translateY(0) scale(1); }
        50% { transform: translateY(-7px) scale(1.18); }
      }
      @keyframes njWmFloatUp {
        0% { transform: translateY(0) scale(0.7); opacity: 1; }
        100% { transform: translateY(-120px) scale(1.3); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }

  function renderHome() {
    currentItem = null;
    pendingRawImg = null;
    stampedDataUrl = null;
    const body = document.getElementById("njWmBody");
    if (!body) return;
    const done = loadDone();
    const child = getChildName();
    const tabObj = TABS.find((t) => t.id === activeTab) || TABS[0];

    let html = `
      <div class="nj-wm-najmoon">
        <div class="nj-wm-avatar">✍️🌟</div>
        <div class="nj-wm-speech">أهلاً يا ${child}! اختر حرفاً أو رقماً، اكتبه على ورقة حقيقية، ثم صوّره لنجمون!</div>
      </div>
      <div class="nj-wm-tabs">
        ${TABS.map((t) => `
          <button type="button" class="nj-wm-tab ${t.id === activeTab ? "is-active" : ""}" data-tab="${t.id}">
            ${t.icon} • ${t.title}
          </button>
        `).join("")}
      </div>
      <div class="nj-wm-grid">
        ${tabObj.items.map((item) => {
          const isDone = !!done[item.id];
          return `
            <button type="button" class="nj-wm-card ${isDone ? "is-done" : ""}" data-id="${item.id}">
              ${isDone ? `<span class="nj-wm-done-star">⭐</span>` : ""}
              <span>${item.display}</span>
            </button>
          `;
        }).join("")}
      </div>
      <div class="nj-wm-privacy">🔒 خصوصية تامة: صور طفلك تبقى محفوظة على جهازك فقط ولا تُرفع لأي سيرفر خارجي.</div>
    `;

    body.innerHTML = html;
    body.querySelectorAll(".nj-wm-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.dataset.tab;
        renderHome();
      });
    });
    body.querySelectorAll(".nj-wm-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = tabObj.items.find((x) => x.id === btn.dataset.id);
        if (found) renderMission(found);
      });
    });
  }

  function renderMission(item) {
    currentItem = item;
    pendingRawImg = null;
    stampedDataUrl = null;
    const child = getChildName();
    const body = document.getElementById("njWmBody");
    if (!body) return;

    const promptVoice = `يا بطل يا ${child}، أحضر ورقة وقلماً، واكتب ${item.label} بخطك الجميل، ثم صوّره لي!`;
    speakArabic(promptVoice);

    let modelHtml = "";
    if (item.tab === "ar") {
      modelHtml = `
        <div class="nj-wm-forms">
          ${item.forms.map((f) => `
            <div class="nj-wm-form-box">
              <div class="nj-wm-form-tag">${f.tag}</div>
              <div class="nj-wm-ar-line">${f.val}</div>
            </div>
          `).join("")}
        </div>
      `;
    } else if (item.tab === "en") {
      modelHtml = `
        <div class="nj-wm-en-paper">
          <div style="font-size:12px;font-weight:900;color:#64748b;margin-bottom:4px;">Capital & Small على 4 أسطر</div>
          <div class="nj-wm-en-lines">
            <div class="nj-wm-en-mid"></div>
            <div class="nj-wm-en-base"></div>
            <div class="nj-wm-en-glyph">${item.upper}${item.lower}</div>
          </div>
        </div>
      `;
    } else {
      modelHtml = `
        <div class="nj-wm-num-paper">
          <div style="font-size:12.5px;font-weight:900;color:#0284c7;margin-bottom:6px;">اكتب الرقم بوضوح على السطر</div>
          <div class="nj-wm-num-glyph">${item.display}</div>
        </div>
      `;
    }

    body.innerHTML = `
      <div class="nj-wm-najmoon">
        <div class="nj-wm-avatar" id="njWmAvatar">🌟</div>
        <div class="nj-wm-speech" id="njWmSpeech">يا بطل يا ${child}، أحضر ورقة وقلماً واكتب <b>${item.label} (${item.display})</b> بخطك الجميل، ثم صوّره لي!</div>
        <button type="button" class="nj-wm-say-btn" id="njWmSayBtn" title="استمع مجدداً">🔊</button>
      </div>
      ${modelHtml}
      <div id="njWm
      <div id="njWmStage">
        <input type="file" id="njWmCamInput" accept="image/*" capture="environment" style="display:none;" />
        <button type="button" id="njWmCamBtn" class="nj-wm-btn nj-wm-btn-cam">📸 صوّر ورقتك لنجمون</button>
      </div>
      <div class="nj-wm-privacy">🔒 صور طفلك تبقى محفوظة على جهازك فقط بخصوصية تامة.</div>
      <button type="button" id="njWmBackBtn" class="nj-wm-btn nj-wm-btn-back">العودة لقائمة الحروف والأرقام</button>
    `;

    document.getElementById("njWmSayBtn").addEventListener("click", () => speakArabic(promptVoice));
    document.getElementById("njWmBackBtn").addEventListener("click", renderHome);

    const camInput = document.getElementById("njWmCamInput");
    const camBtn = document.getElementById("njWmCamBtn");
    camBtn.addEventListener("click", () => {
      camInput.value = "";
      camInput.click();
    });

    camInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          pendingRawImg = img;
          startMagicScan(ev.target.result);
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function startMagicScan(rawSrc) {
    const stage = document.getElementById("njWmStage");
    const speech = document.getElementById("njWmSpeech");
    const child = getChildName();
    if (!stage) return;

    if (speech) speech.textContent = `نجمون يتفحص خطك الجميل يا ${child}... 🔍✨`;
    stage.innerHTML = `
      <div class="nj-wm-preview-wrap">
        <img src="${rawSrc}" class="nj-wm-preview-img" alt="ورقة الطفل" />
        <div class="nj-wm-scan-line"></div>
      </div>
      <div style="font-size:13.5px;font-weight:900;color:#0284c7;">جاري فحص الورقة بالماسح السحري... ✨</div>
    `;

    setTimeout(() => {
      if (!currentItem || !pendingRawImg) return;
      if (speech) speech.textContent = `تأكيد سريع للأم: هل خط ${child} في (${currentItem.display}) جميل وواضح؟`;
      stage.innerHTML = `
        <div class="nj-wm-preview-wrap">
          <img src="${rawSrc}" class="nj-wm-preview-img" alt="ورقة الطفل" />
        </div>
        <button type="button" id="njWmApproveBtn" class="nj-wm-btn nj-wm-btn-approve">👍 خط جميل (شجّع الطفل واختم الورقة!)</button>
        <button type="button" id="njWmRetryBtn" class="nj-wm-btn nj-wm-btn-retry">🔄 حاول كتابته مرة أخرى</button>
      `;

      document.getElementById("njWmApproveBtn").addEventListener("click", approveWriting);
      document.getElementById("njWmRetryBtn").addEventListener("click", () => {
        speakArabic(`لا بأس يا ${child}، أنت بطل! جرب كتابة ${currentItem.label} مرة أخرى بخط أجمل.`);
        renderMission(currentItem);
      });
    }, 1600);
  }

  function approveWriting() {
    if (!currentItem || !pendingRawImg) return;
    const child = getChildName();
    const box = document.querySelector("#njWritingModal .nj-wm-box");
    const avatar = document.getElementById("njWmAvatar");
    const speech = document.getElementById("njWmSpeech");
    const stage = document.getElementById("njWmStage");

    stampedDataUrl = createStampedImage(pendingRawImg, currentItem, child, 760);
    const thumbUrl = createStampedImage(pendingRawImg, currentItem, child, 340);

    markDone(currentItem.id);
    saveToGallery({
      ts: Date.now(),
      label: `${currentItem.label} (${currentItem.display})`,
      img: thumbUrl
    });

    const cheer = `رائع يا بطل! أحسنت يا جميل يا ${child}! خطك في ${currentItem.label} ممتاز جداً، نجمون يصفق لك!`;
    if (avatar) { avatar.textContent = "👏🌟"; avatar.classList.add("is-happy"); }
    if (speech) { speech.style.color = "#15803d"; speech.textContent = `${cheer} 👏🎉`; }

    playClapAndChime();
    spawnConfetti(box);
    speakArabic(cheer);

    stage.innerHTML = `
      <div class="nj-wm-preview-wrap" style="border-color:#f59e0b;">
        <img src="${stampedDataUrl}" class="nj-wm-preview-img" alt="ورقة مختومة" />
      </div>
      <button type="button" id="njWmShareBtn" class="nj-wm-btn nj-wm-btn-share">📤 حفظ ومشاركة خطي على واتساب</button>
      <button type="button" id="njWmNextBtn" class="nj-wm-btn nj-wm-btn-cam">✍️ اختر حرفاً أو رقماً جديداً</button>
    `;

    document.getElementById("njWmShareBtn").addEventListener("click", () => {
      shareOrDownload(stampedDataUrl, `najmati-${currentItem.id}.jpg`, `خط ${child} في ${currentItem.label}`);
    });
    document.getElementById("njWmNextBtn").addEventListener("click", renderHome);
  }

  function renderGallery() {
    const body = document.getElementById("njWmBody");
    if (!body) return;
    const list = loadGallery();
    const child = getChildName();

    let html = `
      <div class="nj-wm-najmoon">
        <div class="nj-wm-avatar">📓⭐</div>
        <div class="nj-wm-speech">دفتر خط ${child} الجميل! هنا تُحفظ أجمل أوراقك المختومة على جهازك فقط.</div>
      </div>
    `;

    if (!list.length) {
      html += `<p style="color:#64748b;font-weight:800;margin:22px 0;">الدفتر فارغ حالياً. صوّر أول ورقة خط ليختمها نجمون ويحفظها هنا!</p>`;
    } else {
      html += `<div class="nj-wm-gallery">`;
      list.forEach((item) => {
        html += `
          <div class="nj-wm-gal-item">
            <img src="${item.img}" alt="${item.label}" />
            <div class="nj-wm-gal-bar">
              <span>${item.label}</span>
              <div>
                <button type="button" class="nj-wm-gal-share" data-ts="${item.ts}" style="border:none;background:none;font-size:16px;cursor:pointer;" title="مشاركة">📤</button>
                <button type="button" class="nj-wm-gal-del" data-ts="${item.ts}" style="border:none;background:none;font-size:15px;cursor:pointer;" title="حذف">🗑️</button>
              </div>
            </div>
          </div>
        `;
      });
      html += `</div>`;
    }

    html += `
      <div class="nj-wm-privacy">🔒 خصوصية تامة: جميع الصور مخزنة محلياً على هذا الهاتف فقط.</div>
      <button type="button" id="njWmGalBack" class="nj-wm-btn nj-wm-btn-back">العودة لكراسة الكتابة</button>
    `;

    body.innerHTML = html;
    document.getElementById("njWmGalBack").addEventListener("click", renderHome);
    body.querySelectorAll(".nj-wm-gal-share").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = list.find((x) => String(x.ts) === btn.dataset.ts);
        if (found) shareOrDownload(found.img, `najmati-${found.ts}.jpg`, `خط ${child} - ${found.label}`);
      });
    });
    body.querySelectorAll(".nj-wm-gal-del").forEach((btn) => {
      btn.addEventListener("click", () => {
        deleteFromGallery(Number(btn.dataset.ts));
        renderGallery();
      });
    });
  }

  function openModal() {
    const opts = document.getElementById("njOptionsBackdrop");
    if (opts) opts.classList.remove("is-open");
    const modal = document.getElementById("njWritingModal");
    if (modal) { renderHome(); modal.classList.add("is-open"); }
  }

  function closeModal() {
    try { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); } catch (_) {}
    const modal = document.getElementById("njWritingModal");
    if (modal) modal.classList.remove("is-open");
  }

  function mountModal() {
    if (document.getElementById("njWritingModal")) return;
    const modal = document.createElement("div");
    modal.id = "njWritingModal";
    modal.innerHTML = `
      <div class="nj-wm-box" role="dialog" aria-modal="true" aria-label="كراسة الخط والكتابة الشاملة">
        <div class="nj-wm-top">
          <h3 class="nj-wm-title">✍️ كراسة الخط والكتابة</h3>
          <div class="nj-wm-top-actions">
            <button type="button" class="nj-wm-notebook-btn" id="njWmNotebookBtn">📓 دفتري</button>
            <button type="button" class="nj-wm-close" id="njWmCloseBtn" aria-label="إغلاق">×</button>
          </div>
        </div>
        <div id="njWmBody"></div>
      </div>
    `;
    modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
    modal.querySelector("#njWmCloseBtn").addEventListener("click", closeModal);
    modal.querySelector("#njWmNotebookBtn").addEventListener("click", renderGallery);
    document.body.appendChild(modal);
  }

  function attachToOptionsMenu() {
    const sheet = document.querySelector("#njOptionsBackdrop .nj-options-sheet");
    if (!sheet || document.getElementById("njWritingLaunchBtn")) return;
    const mentalBtn = document.getElementById("njMentalMathLaunchBtn");
    const header = sheet.querySelector(".nj-sheet-header");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "njWritingLaunchBtn";
    btn.innerHTML = `<span>✍️ كراسة الخط والكتابة (ورقة وقلم)</span><span style="font-size:12px;">ابدأ ◀</span>`;
    btn.addEventListener("click", openModal);

    if (mentalBtn && mentalBtn.nextSibling) sheet.insertBefore(btn, mentalBtn.nextSibling);
    else if (header && header.nextSibling) sheet.insertBefore(btn, header.nextSibling);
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
      if (document.getElementById("njWritingLaunchBtn") || tries >= 15) clearInterval(timer);
    }, 500);
  }

  window.njOpenWritingMission = openModal;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
