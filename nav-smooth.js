/* nav-smooth.js - Smooth navigation without blocking touch scroll */
(function () {
  if (window.__njNavLoaded) return;
  window.__njNavLoaded = true;

  document.addEventListener(
    "click",
    function (e) {
      const navTarget = e.target.closest(".nav-btn, .subj-tab, .unit-pill, .btn-start, .btn-back");
      if (navTarget) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    { passive: true }
  );

  const scrollTopBtn = document.createElement("button");
  scrollTopBtn.id = "najmatiScrollTop";
  scrollTopBtn.type = "button";
  scrollTopBtn.setAttribute("aria-label", "Scroll to top");
  scrollTopBtn.innerHTML = "⬆️";
  scrollTopBtn.style.cssText = [
    "position:fixed",
    "bottom:140px",
    "left:14px",
    "z-index:850",
    "width:42px",
    "height:42px",
    "border-radius:14px",
    "border:2px solid #ffffff",
    "background:rgba(79,70,229,0.9)",
    "color:#ffffff",
    "font-size:18px",
    "box-shadow:0 4px 12px rgba(79,70,229,0.25)",
    "display:none",
    "align-items:center",
    "justify-content:center",
    "touch-action:manipulation"
  ].join(";");

  scrollTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  document.body.appendChild(scrollTopBtn);

  let isTicking = false;
  window.addEventListener(
    "scroll",
    function () {
      if (!isTicking) {
        window.requestAnimationFrame(function () {
          scrollTopBtn.style.display = window.scrollY > 450 ? "flex" : "none";
          isTicking = false;
        });
        isTicking = true;
      }
    },
    { passive: true }
  );
})();
