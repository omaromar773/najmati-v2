/* writing-mission.js v2 - Compact & Complete */
(function () {
  if (window.__njWMv2) return;
  window.__njWMv2 = true;

  const DONE_K = "nj_wm_done_v2", GAL_K = "nj_wm_gal_v2";
  const NO_L = new Set(["أ", "د", "ذ", "ر", "ز", "و"]);
  const AR_D = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  const toAr = (n) => String(n).replace(/\d/g, (d) => AR_D[+d]);

  const AR_L = [
    ["أ","الألف"],["ب","الباء"],["ت","التاء"],["ث","الثاء"],["ج","الجيم"],["ح","الحاء"],["خ","الخاء"],
    ["د","الدال"],["ذ","الذال"],["ر","الراء"],["ز","الزاي"],["س","السين"],["ش","الشين"],["ص","الصاد"],
    ["ض","الضاد"],["ط","الطاء"],["ظ","الظاء"],["ع","العين"],["غ","الغين"],["ف","الفاء"],["ق","القاف"],
    ["ك","الكاف"],["ل","اللام"],["م","الميم"],["ن","النون"],["ه","الهاء"],["و","الواو"],["ي","الياء"]
  ].map(([c, n]) => ({
    id: "ar_" + c, tab: "ar", d: c, lbl: "حرف " + n,
    forms: NO_L.has(c)
      ? [["منفرد", c], ["أول الكلمة", c], ["وسط الكلمة", "ـ" + c], ["آخر الكلمة", "ـ" + c]]
      : [["منفرد", c], ["أول الكلمة", c + "ـ"], ["وسط الكلمة", "ـ" + c + "ـ"], ["آخر الكلمة", "ـ" + c]]
  }));

  const AR_N = ["صفر","واحد","اثنان","ثلاثة","أربعة","خمسة","ستة","سبعة","ثمانية","تسعة","عشرة","أحد عشر","اثنا عشر","ثلاثة عشر","أربعة عشر","خمسة عشر","ستة عشر","سبعة عشر","ثمانية عشر","تسعة عشر","عشرون"]
    .map((n, i) => ({ id: "arn_" + i, tab: "arNum", d: toAr(i), lbl: "الرقم " + n }));

  const EN_N = Array.from({ length: 21 }, (_, i) => ({ id: "enn_" + i, tab: "enNum", d: String(i), lbl: "الرقم " + i }));
  const EN_L = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((c) => ({ id: "en_" + c, tab: "en", d: c + c.toLowerCase(), u: c, l: c.toLowerCase(), lbl: "الحرف " + c }));

  const TABS = [
    { id: "ar", t: "أ ب • حروف عربي", items: AR_L },
    { id: "arNum", t: "١٢٣ • أرقام عربي", items: AR_N },
    { id: "enNum", t: "123 • أرقام إنجليزي", items: EN_N },
    { id: "en", t: "Aa • حروف إنجليزي", items: EN_L }
  ];

  let tab = "ar", cur = null, rawImg = null, stamped = null, actx = null;

  const childName = () => {
    try {
      const m = (document.body.innerText || "").match(/أهلاً\s+يا\s+([^\n!؟]+)/);
      if (m && m[1]) { const s = m[1].replace(/[!؟.,]/g, "").trim(); if (s) return s.split(/\s+/)[0]; }
    } catch (_) {}
    return "بطل";
  };
  const getDone = () => { try { return JSON.parse(localStorage.getItem(DONE_K) || "{}"); } catch (_) { return {}; } };
  const setDone = (id) => { const d = getDone(); d[id] = 1; try { localStorage.setItem(DONE_K, JSON.stringify(d)); } catch (_) {} };
  const getGal = () => { try { return JSON.parse(localStorage.getItem(GAL_K) || "[]"); } catch (_) { return []; } };
  const addGal = (e) => {
    let l = getGal(); l.unshift(e); if (l.length > 12) l = l.slice(0, 12);
    while (l.length) { try { localStorage.setItem(GAL_K, JSON.stringify(l)); return; } catch (_) { l.pop(); } }
  };
  const delGal = (ts) => { try { localStorage.setItem(GAL_K, JSON.stringify(getGal().filter((x) => x.ts !== ts))); } catch (_) {} };

  const say = (txt) => {
    try {
      if (!("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(txt);
      u.lang = "ar-SA"; u.rate = 0.98; u.pitch = 1.12;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  };

  const clap = () => {
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      if (!actx) actx = new AC(); if (actx.state === "suspended") actx.resume();
      const t = actx.currentTime;
      [523, 659, 784, 1046].forEach((f, i) => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = "triangle"; o.frequency.setValueAtTime(f, t + i * 0.08);
        g.gain.setValueAtTime(0.15, t + i * 0.08); g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.08 + 0.25);
        o.connect(g); g.connect(actx.destination); o.start(t + i * 0.08); o.stop(t + i * 0.08 + 0.26);
      });
      [0.06, 0.2, 0.34, 0.48, 0.62].forEach((off) => {
        const sz = actx.sampleRate * 0.06, b = actx.createBuffer(1, sz, actx.sampleRate), ch = b.getChannelData(0);
        for (let i = 0; i < sz; i++) ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sz * 0.25));
        const n = actx.createBufferSource(), fl = actx.createBiquadFilter(), g = actx.createGain();
        n.buffer = b; fl.type = "bandpass"; fl.frequency.value = 1200; g.gain.setValueAtTime(0.28, t + off);
        n.connect(fl); fl.connect(g); g.connect(actx.destination); n.start(t + off);
      });
    } catch (_) {}
  };

  const confetti = (el) => {
    if (!el) return;
    ["👏", "⭐", "🎉", "✨", "🌟", "✍️"].forEach((ic, i) => {
      const s = document.createElement("span");
      s.className = "nj-wm-sp"; s.textContent = ic;
      s.style.left = (12 + i * 14) + "%"; s.style.animationDelay = (i * 0.05) + "s";
      el.appendChild(s); setTimeout(() => s.remove(), 1000);
    });
  };

  const stampImg = (img, item, name, maxW) => {
    const sc = Math.min(1, maxW / (img.naturalWidth || 600));
    const w = Math.max(240, Math.round((img.naturalWidth || 600) * sc));
    const h = Math.max(200, Math.round((img.naturalHeight || 450) * sc));
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    const x = c.getContext("2d"); x.drawImage(img, 0, 0, w, h);
    x.strokeStyle = "#f59e0b"; x.lineWidth = Math.max(6, Math.round(w * 0.015)); x.strokeRect(0, 0, w, h);
    const bh = Math.max(50, Math.round(h * 0.14));
    x.fillStyle = "rgba(15,23,42,.8)"; x.fillRect(0, h - bh, w, bh);
    x.fillStyle = "#fde047"; x.textAlign = "center"; x.textBaseline = "middle";
    x.font = `900 ${Math.max(14, Math.round(w * 0.04))}px Cairo,Tajawal,sans-serif`;
    x.fillText(`⭐ خط رائع يا ${name}! (${item.d}) • نجمتي`, w / 2, h - bh / 2);
    const r = Math.max(28, Math.round(w * 0.085)), sx = w - r - 12, sy = r + 12;
    x.beginPath(); x.arc(sx, sy, r, 0, Math.PI * 2); x.fillStyle = "#f59e0b"; x.fill();
    x.lineWidth = 3; x.strokeStyle = "#fff"; x.stroke();
    x.fillStyle = "#fff"; x.font = `900 ${Math.max(11, Math.round(r * 0.36))}px Cairo,sans-serif`;
    x.fillText("⭐ ممتاز", sx, sy - r * 0.16); x.fillText("نجمون", sx, sy + r * 0.28);
    return c.toDataURL("image/jpeg", 0.78);
  };

  const shareImg = async (url, fname, title) => {
    try {
      const blob = await (await fetch(url)).blob();
      const file = new File([blob], fname, { type: "image/jpeg" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title, text: title + " - منصة نجمتي 🌟" }); return;
      }
    } catch (_) {}
    const a = document.createElement("a"); a.href = url; a.download = fname; document.body.appendChild(a); a.click(); a.remove();
  };

  const addCSS = () => {
    if (document.getElementById("njWMCss")) return;
    const s = document.createElement("style"); s.id = "njWMCss";
    s.textContent = `
      #njWritingLaunchBtn{width:100%;margin:0 0 12px;padding:13px 16px;border-radius:16px;border:2px solid #10b981;background:linear-gradient(135deg,#ecfdf5,#d1fae5);color:#065f46;font-family:"Cairo","Tajawal",sans-serif;font-size:14.5px;font-weight:900;display:flex;align-items:center;justify-content:space-between;cursor:pointer}
      #njWM{position:fixed!important;inset:0!important;z-index:2147483651!important;background:rgba(15,23,42,.72);backdrop-filter:blur(4px);display:none;align-items:center;justify-content:center;padding:10px;direction:rtl;font-family:"Cairo","Tajawal",sans-serif}
      #njWM.open{display:flex!important}
      .wm-box{position:relative;width:100%;max-width:480px;max-height:90vh;overflow-y:auto;background:#fff;border-radius:26px;padding:16px 14px 20px;box-shadow:0 24px 50px rgba(15,23,42,.35);text-align:center}
      .wm-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;gap:6px}
      .wm-ttl{margin:0;font-size:16.5px;font-weight:900;color:#0f172a}
      .wm-nb{padding:6px 10px;border-radius:12px;border:1.5px solid #f59e0b;background:#fffbeb;color:#b45309;font:900 12px inherit;cursor:pointer}
      .wm-x{width:34px;height:34px;border-radius:50%;border:none;background:#f1f5f9;color:#475569;font-size:21px;font-weight:800;cursor:pointer}
      .wm-tabs{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-bottom:12px}
      .wm-tab{padding:9px 6px;border-radius:14px;border:1.5px solid #e2e8f0;background:#f8fafc;color:#334155;font:900 12.5px inherit;cursor:pointer}
      .wm-tab.on{background:linear-gradient(135deg,#10b981,#059669);color:#fff;border-color:#059669}
      .wm-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:10px}
      .wm-c{position:relative;padding:12px 4px;border-radius:16px;border:1.5px solid #e2e8f0;background:#f8fafc;color:#0f172a;font:900 23px inherit;cursor:pointer}
      .wm-c.ok{background:#ecfdf5;border-color:#10b981;color:#065f46}
      .wm-st{position:absolute;top:3px;left:5px;font-size:11px}
      .wm-nj{display:flex;align-items:center;gap:10px;background:#fffbeb;border:1.5px solid #fde68a;border-radius:18px;padding:10px 12px;margin-bottom:12px;text-align:right}
      .wm-av{font-size:32px;line-height:1}.wm-av.hap{animation:wmB .55s ease infinite}
      .wm-msg{font-size:13px;font-weight:900;color:#92400e;flex:1}
      .wm-say{border:none;background:#fef3c7;border-radius:10px;padding:6px 8px;font-size:15px;cursor:pointer}
      .wm-fms{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px}
      .wm-fm{background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:16px;padding:8px 6px 12px}
      .wm-ft{font-size:11.5px;font-weight:900;color:#64748b;margin-bottom:4px}
      .wm-ar{font-size:42px;font-weight:900;color:#1e293b;line-height:1.45;border-bottom:2.5px solid #38bdf8;display:inline-block;min-width:75%}
      .wm-en{background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:18px;padding:16px 10px;margin-bottom:12px;direction:ltr}
      .wm-enl{position:relative;height:92px;display:flex;align-items:center;justify-content:center}
      .wm-enl::before{content:"";position:absolute;left:8%;right:8%;top:12px;bottom:12px;border-top:2px solid #94a3b8;border-bottom:2px solid #94a3b8}
      .wm-em{position:absolute;left:8%;right:8%;top:42px;border-top:2px dashed #60a5fa}
      .wm-eb{position:absolute;left:8%;right:8%;top:66px;border-top:2.5px solid #ef4444}
      .wm-eg{position:relative;z-index:2;font:800 58px Arial,sans-serif;color:#1e293b;letter-spacing:6px;transform:translateY(-6px)}
      .wm-nm{background:#f0f9ff;border:2px dashed #7dd3fc;border-radius:20px;padding:16px 10px;margin-bottom:12px}
      .wm-ng{font-size:66px;font-weight:900;color:#0369a1;border-bottom:3px solid #38bdf8;display:inline-block;padding:0 24px}
      .wm-btn{width:100%;padding:13px;border-radius:16px;border:none;font:900 14.5px inherit;cursor:pointer;margin-top:8px}
      .wm-g{background:linear-gradient(135deg,#10b981,#059669);color:#fff}
      .wm-ok{background:linear-gradient(135deg,#16a34a,#15803d);color:#fff}
      .wm-no{background:#fee2e2;color:#b91c1c}
      .wm-sh{background:linear-gradient(135deg,#4f46e5,#6366f1);color:#fff}
      .wm-bk{background:#f1f5f9;color:#475569}
      .wm-pw{position:relative;border-radius:18px;overflow:hidden;border:2px solid #cbd5e1;margin:10px 0;background:#0f172a}
      .wm-pw img{width:100%;max-height:270px;object-fit:contain;display:block}
      .wm-sc{position:absolute;left:0;right:0;height:5px;background:linear-gradient(90deg,transparent,#38bdf8,#10b981,transparent);box-shadow:0 0 14px #10b981;animation:wmS 1.1s ease-in-out infinite alternate}
      .wm-pr{font-size:11.5px;font-weight:800;color:#64748b;background:#f8fafc;border-radius:12px;padding:7px 10px;margin-top:10px}
      .wm-gl{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}
      .wm-gi{background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:16px;overflow:hidden;padding-bottom:6px}
      .wm-gi img{width:100%;height:125px;object-fit:cover;display:block}
      .wm-gb{display:flex;justify-content:space-between;align-items:center;padding:5px 7px 0;font-size:11.5px;font-weight:900}
      .nj-wm-sp{position:absolute;top:45%;font-size:24px;pointer-events:none;animation:wmF .95s ease-out forwards;z-index:25}
      @keyframes wmS{0%{top:6%}100%{top:92%}}
      @keyframes wmB{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-7px) scale(1.18)}}
      @keyframes wmF{0%{transform:translateY(0) scale(.7);opacity:1}100%{transform:translateY(-120px) scale(1.3);opacity:0}}
    `;
    document.head.appendChild(s);
  };

  const renderHome = () => {
    cur = null; rawImg = null; stamped = null;
    const b = document.getElementById("njWmBody"), dn = getDone(), nm = childName();
    const tObj = TABS.find((x) => x.id === tab) || TABS[0];
    b.innerHTML = `
      <div class="wm-nj"><div class="wm-av">✍️🌟</div><div class="wm-msg">أهلاً يا ${nm}! اختر حرفاً أو رقماً، اكتبه على ورقة حقيقية، ثم صوّره لنجمون!</div></div>
      <div class="wm-tabs">${TABS.map((t) => `<button type="button" class="wm-tab ${t.id === tab ? "on" : ""}" data-t="${t.id}">${t.t}</button>`).join("")}</div>
      <div class="wm-grid">${tObj.items.map((it) => `<button type="button" class="wm-c ${dn[it.id] ? "ok" : ""}" data-id="${it.id}">${dn[it.id] ? `<span class="wm-st">⭐</span>` : ""}${it.d}</button>`).join("")}</div>
      <div class="wm-pr">🔒 خصوصية تامة: صور طفلك تبقى محفوظة على جهازك فقط ولا تُرفع لأي سيرفر خارجي.</div>
    `;
    b.querySelectorAll(".wm-tab").forEach((x) => (x.onclick = () => { tab = x.dataset.t; renderHome(); }));
    b.querySelectorAll(".wm-c").forEach((x) => (x.onclick = () => { const f = tObj.items.find((i) => i.id === x.dataset.id); if (f) renderMission(f); }));
  };

  const renderMission = (it) => {
    cur = it; rawImg = null; stamped = null;
    const nm = childName(), b = document.getElementById("njWmBody");
    const v = `يا بطل يا ${nm}، أحضر ورقة وقلماً، واكتب ${it.lbl} بخطك الجميل، ثم صوّره لي!`;
    say(v);
    let mod = "";
    if (it.tab === "ar") {
      mod = `<div class="wm-fms">${it.forms.map(([tg, vl]) => `<div class="wm-fm"><div class="wm-ft">${tg}</div><div class="wm-ar">${vl}</div></div>`).join("")}</div>`;
    } else if (it.tab === "en") {
      mod = `<div class="wm-en"><div class="wm-ft">Capital & Small على 4 أسطر</div><div class="wm-enl"><div class="wm-em"></div><div class="wm-eb"></div><div class="wm-eg">${it.u} ${it.l}</div></div></div>`;
    } else {
      mod = `<div class="wm-nm"><div class="wm-ft" style="color:#0284c7">اكتب الرقم بوضوح على السطر</div><div class="wm-ng">${it.d}</div></div>`;
    }
    b.innerHTML = `
      <div class="wm-nj"><div class="wm-av" id="wmAv">🌟</div><div class="wm-msg" id="wmMsg">يا بطل يا ${nm}، أحضر ورقة وقلماً واكتب <b>${it.lbl} (${it.d})</b> بخطك الجميل، ثم صوّره لي!</div><button type="button" class="wm-say" id="wmSay">🔊</button></div>
      ${mod}
      <div id="wmStg"><input type="file" id="wmCam" accept="image/*" capture="environment" style="display:none"><button type="button" id="wmCamB" class="wm-btn wm-g">📸 صوّر ورقتك لنجمون</button></div>
      <div class="wm-pr">🔒 صور طفلك تبقى محفوظة على جهازك فقط بخصوصية تامة.</div>
      <button type="button" id="wmBk" class="wm-btn wm-bk">العودة لقائمة الحروف والأرقام</button>
    `;
    document.getElementById("wmSay").onclick = () => say(v);
    document.getElementById("wmBk").onclick = renderHome;
    const inp = document.getElementById("wmCam");
    document.getElementById("wmCamB").onclick = () => { inp.value = ""; inp.click(); };
    inp.onchange = (e) => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = (ev) => { const im = new Image(); im.onload = () => { rawImg = im; scan(ev.target.result); }; im.src = ev.target.result; };
      r.readAsDataURL(f);
    };
  };

  const scan = (src) => {
    const stg = document.getElementById("wmStg"), msg = document.getElementById("wmMsg"), nm = childName();
    if (msg) msg.textContent = `نجمون يتفحص خطك الجميل يا ${nm}... 🔍✨`;
    stg.innerHTML = `<div class="wm-pw"><img src="${src}"><div class="wm-sc"></div></div><div style="font:900 13.5px inherit;color:#0284c7">جاري فحص الورقة بالماسح السحري... ✨</div>`;
    setTimeout(() => {
      if (!cur || !rawImg) return;
      if (msg) msg.textContent = `تأكيد سريع للأم: هل خط ${nm} في (${cur.d}) جميل وواضح؟`;
      stg.innerHTML = `
        <div class="wm-pw"><img src="${src}"></div>
        <button type="button" id="wmOk" class="wm-btn wm-ok">👍 خط جميل (شجّع الطفل واختم الورقة!)</button>
        <button type="button" id="wmNo" class="wm-btn wm-no">🔄 حاول كتابته مرة أخرى</button>
      `;
      document.getElementById("wmOk").onclick = approve;
      document.getElementById("wmNo").onclick = () => { say(`لا بأس يا ${nm}، أنت بطل! جرب كتابة ${cur.lbl} مرة أخرى.`); renderMission(cur); };
    }, 1500);
  };

  const approve = () => {
    if (!cur || !rawImg) return;
    const nm = childName(), box = document.querySelector("#njWM .wm-box");
    const av = document.getElementById("wmAv"), msg = document.getElementById("wmMsg"), stg = document.getElementById("wmStg");
    stamped = stampImg(rawImg, cur, nm, 760);
    setDone(cur.id);
    addGal({ ts: Date.now(), lbl: `${cur.lbl} (${cur.d})`, img: stampImg(rawImg, cur, nm, 340) });
    const ch = `رائع يا بطل! أحسنت يا جميل يا ${nm}! خطك في ${cur.lbl} ممتاز جداً، نجمون يصفق لك!`;
    if (av) { av.textContent = "👏🌟"; av.classList.add("hap"); }
    if (msg) { msg.style.color = "#15803d"; msg.textContent = ch + " 👏🎉"; }
    clap(); confetti(box); say(ch);
    stg.innerHTML = `
      <div class="wm-pw" style="border-color:#f59e0b"><img src="${stamped}"></div>
      <button type="button" id="wmSh" class="wm-btn wm-sh">📤 حفظ ومشاركة خطي على واتساب</button>
      <button type="button" id="wmNx" class="wm-btn wm-g">✍️ اختر حرفاً أو رقماً جديداً</button>
    `;
    document.getElementById("wmSh").onclick = () => shareImg(stamped, `najmati-${cur.id}.jpg`, `خط ${nm} في ${cur.lbl}`);
    document.getElementById("wmNx").onclick = renderHome;
  };

  const renderGal = () => {
    const b = document.getElementById("njWmBody"), l = getGal(), nm = childName();
    b.innerHTML = `
      <div class="wm-nj"><div class="wm-av">📓⭐</div><div class="wm-msg">دفتر خط ${nm} الجميل! هنا تُحفظ أجمل أوراقك المختومة على جهازك فقط.</div></div>
      ${!l.length ? `<p style="color:#64748b;font-weight:800;margin:20px 0">الدفتر فارغ حالياً. صوّر أول ورقة خط ليختمها نجمون هنا!</p>` : `<div class="wm-gl">${l.map((x) => `
        <div class="wm-gi"><img src="${x.img}"><div class="wm-gb"><span>${x.lbl}</span><div>
          <button type="button" class="wm-gs" data-ts="${x.ts}" style="border:none;background:none;font-size:15px;cursor:pointer">📤</button>
          <button type="button" class="wm-gd" data-ts="${x.ts}" style="border:none;background:none;font-size:14px;cursor:pointer">🗑️</button>
        </div></div></div>`).join("")}</div>`}
      <div class="wm-pr">🔒 جميع الصور مخزنة محلياً على هذا الهاتف فقط.</div>
      <button type="button" id="wmGb" class="wm-btn wm-bk">العودة لكراسة الكتابة</button>
    `;
    document.getElementById("wmGb").onclick = renderHome;
    b.querySelectorAll(".wm-gs").forEach((x) => (x.onclick = () => { const f = l.find((i) => String(i.ts) === x.dataset.ts); if (f) shareImg(f.img, `najmati-${f.ts}.jpg`, `خط ${nm} - ${f.lbl}`); }));
    b.querySelectorAll(".wm-gd").forEach((x) => (x.onclick = () => { delGal(+x.dataset.ts); renderGal(); }));
  };

  const open = () => {
    const o = document.getElementById("njOptionsBackdrop"); if (o) o.classList.remove("is-open");
    const m = document.getElementById("njWM"); if (m) { renderHome(); m.classList.add("open"); }
  };
  const close = () => {
    try { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); } catch (_) {}
    const m = document.getElementById("njWM"); if (m) m.classList.remove("open");
  };

  const mount = () => {
    if (document.getElementById("njWM")) return;
    const m = document.createElement("div"); m.id = "njWM";
    m.innerHTML = `<div class="wm-box"><div class="wm-top"><h3 class="wm-ttl">✍️ كراسة الخط والكتابة</h3><div style="display:flex;gap:6px"><button type="button" class="wm-nb" id="wmNb">📓 دفتري</button><button type="button" class="wm-x" id="wmX">×</button></div></div><div id="njWmBody"></div></div>`;
    m.onclick = (e) => { if (e.target === m) close(); };
    m.querySelector("#wmX").onclick = close;
    m.querySelector("#wmNb").onclick = renderGal;
    document.body.appendChild(m);
  };

  const attach = () => {
    const sh = document.querySelector("#njOptionsBackdrop .nj-options-sheet");
    if (!sh || document.getElementById("njWritingLaunchBtn")) return;
    const mb = document.getElementById("njMentalMathLaunchBtn"), hd = sh.querySelector(".nj-sheet-header");
    const b = document.createElement("button"); b.type = "button"; b.id = "njWritingLaunchBtn";
    b.innerHTML = `<span>✍️ كراسة الخط والكتابة (ورقة وقلم)</span><span style="font-size:12px">ابدأ ◀</span>`;
    b.onclick = open;
    if (mb && mb.nextSibling) sh.insertBefore(b, mb.nextSibling);
    else if (hd && hd.nextSibling) sh.insertBefore(b, hd.nextSibling);
    else sh.appendChild(b);
  };

  const init = () => {
    addCSS(); mount(); attach();
    let n = 0; const tm = setInterval(() => { n++; attach(); if (document.getElementById("njWritingLaunchBtn") || n >= 15) clearInterval(tm); }, 500);
  };

  window.njOpenWritingMission = open;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
