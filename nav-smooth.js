/* ====== nav-smooth.js | طبقة التنقل الذكي لمنصة نجمتي ====== */
(function () {
  if (window.__njNavLoaded) return;
  window.__njNavLoaded = true;

  // 1. حقن التنسيقات الخاصة بسلاسة التنقل والأزرار العائمة
  const style = document.createElement('style');
  style.textContent = `
    html {
      scroll-behavior: smooth;
      -webkit-tap-highlight-color: transparent;
    }
    body {
      overscroll-behavior-y: contain;
      touch-action: manipulation;
    }
    button, a, [role="button"], .btn {
      transition: transform 0.14s ease, opacity 0.14s ease, box-shadow 0.14s ease;
      touch-action: manipulation;
    }
    button:active, a:active, [role="button"]:active {
      transform: scale(0.97);
    }
    #njSmartBackBtn {
      position: fixed;
      top: 14px;
      left: 14px;
      z-index: 10000;
      display: none;
      align-items: center;
      gap: 6px;
      background: rgba(30, 41, 59, 0.92);
      color: #ffffff;
      border: 1.5px solid rgba(255, 255, 255, 0.35);
      border-radius: 50px;
      padding: 8px 14px;
      font-family: 'Cairo', 'Tajawal', system-ui, sans-serif;
      font-size: 13px;
      font-weight: 800;
      box-shadow: 0 6px 16px rgba(15, 23, 42, 0.25);
      cursor: pointer;
      backdrop-filter: blur(6px);
    }
    #njScrollTopBtn {
      position: fixed;
      bottom: 86px;
      left: 14px;
      z-index: 9990;
      display: none;
      width: 42px;
      height: 42px;
      border-radius: 50%;
      border: 1.5px solid #e2e8f0;
      background: #ffffff;
      color: #4f46e5;
      font-size: 18px;
      font-weight: 900;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.14);
      cursor: pointer;
      align-items: center;
      justify-content: center;
    }
  `;
  document.head.appendChild(style);

  // 2. إنشاء أزرار الرجوع والصعود للأعلى
  const backBtn = document.createElement('button');
  backBtn.id = 'njSmartBackBtn';
  backBtn.type = 'button';
  backBtn.textContent = '⬅️ رجوع';

  const topBtn = document.createElement('button');
  topBtn.id = 'njScrollTopBtn';
  topBtn.type = 'button';
  topBtn.title = 'العودة للأعلى';
  topBtn.textContent = '↑';
  topBtn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  document.body.appendChild(backBtn);
  document.body.appendChild(topBtn);

  const modalSelectors = [
    '.modal', '.overlay', '.dialog', '.popup',
    '[role="dialog"]', '[id*="Modal"]', '[id*="modal"]',
    '[id*="Overlay"]', '[id*="overlay"]'
  ].join(',');

  function getVisibleModals() {
    return Array.from(document.querySelectorAll(modalSelectors)).filter(el => {
      if (el.id === 'njSmartBackBtn' || el.id === 'njScrollTopBtn') return false;
      const st = window.getComputedStyle(el);
      const isShown = st.display !== 'none' && st.visibility !== 'hidden' && parseFloat(st.opacity || '1') > 0;
      const isFullLayer = (st.position === 'fixed' || st.position === 'absolute') && el.offsetHeight > 120;
      return isShown && isFullLayer;
    });
  }

  function closeTopModal() {
    const open = getVisibleModals();
    if (!open.length) return false;
    const topModal = open[open.length - 1];
    const closeBtn = topModal.querySelector(
      '[data-close], .close, .close-btn, [id*="close"], [id*="Close"], button[aria-label*="إغلاق"], button[aria-label*="close"]'
    );
    if (closeBtn) {
      closeBtn.click();
    } else {
      topModal.style.display = 'none';
    }
    syncSmartControls();
    return true;
  }

  backBtn.onclick = function () {
    if (closeTopModal()) return;
    if (window.scrollY > 120) window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  let pushedGuard = false;
  function syncSmartControls() {
    const open = getVisibleModals();
    if (open.length > 0) {
      backBtn.style.display = 'inline-flex';
      if (!pushedGuard) {
        try {
          history.pushState({ njModalOpen: true }, '');
          pushedGuard = true;
        } catch (e) {}
      }
    } else {
      backBtn.style.display = 'none';
      pushedGuard = false;
    }
    topBtn.style.display = (open.length === 0 && window.scrollY > 360) ? 'flex' : 'none';
  }

  window.addEventListener('popstate', function () {
    if (closeTopModal()) pushedGuard = false;
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeTopModal();
  });

  window.addEventListener('scroll', syncSmartControls, { passive: true });
  document.addEventListener('click', () => setTimeout(syncSmartControls, 60), true);

  new MutationObserver(syncSmartControls).observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['style', 'class']
  });
})();
