/* ============================================================
   THE STREET BITE — EFFECTS
   Hero slideshow, smooth scrolling, and the dot + circle cursor.
   None of this touches the cart or WhatsApp ordering.
   ============================================================ */
(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Hero slideshow: fade between photos every 5 seconds ---------- */
  const slides = [...document.querySelectorAll(".hero-slide")];
  const dots = [...document.querySelectorAll(".hero-dots i")];
  let cur = 0, timer;
  function show(n) {
    slides[cur].classList.remove("on"); dots[cur] && dots[cur].classList.remove("on");
    cur = (n + slides.length) % slides.length;
    slides[cur].classList.add("on"); dots[cur] && dots[cur].classList.add("on");
  }
  function start() { clearInterval(timer); if (!reduced && slides.length > 1) timer = setInterval(() => show(cur + 1), 5000); }
  dots.forEach((d, i) => d.addEventListener("click", () => { show(i); start(); }));
  start();

  /* ---------- Smooth scrolling (like the first site) ---------- */
  if (!reduced && window.Lenis) {
    const lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
    window.sbLenis = lenis;
    document.documentElement.classList.add("lenis");
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    // stop page scrolling while the cart is open
    new MutationObserver(() => {
      document.body.classList.contains("locked") ? lenis.stop() : lenis.start();
    }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
    // header links (#menu, #deals, #about, #contact) glide to their section
    document.querySelectorAll('.main-nav a[href^="#"], .logo[href^="#"]').forEach((a) => {
      a.addEventListener("click", (e) => {
        const el = document.querySelector(a.getAttribute("href"));
        if (!el) return;
        e.preventDefault();
        const off = a.getAttribute("href") === "#top" ? 0 : -(document.querySelector(".header").offsetHeight + 10);
        lenis.scrollTo(el, { offset: off, duration: 1.3 });
      });
    });
  }

  /* ---------- Dot + hollow circle cursor (computers only) ---------- */
  if (reduced || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");
  if (!dot || !ring) return;
  document.documentElement.classList.add("has-cursor");
  let mx = -100, my = -100, rx = -100, ry = -100;
  addEventListener("pointermove", (e) => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px, ${my}px)`;
    document.documentElement.classList.remove("cursor-out");
  }, { passive: true });
  document.addEventListener("pointerleave", () => document.documentElement.classList.add("cursor-out"));
  addEventListener("pointerdown", () => ring.classList.add("press"));
  addEventListener("pointerup", () => ring.classList.remove("press"));
  // the circle follows with a soft delay
  (function loop() {
    rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
    ring.style.transform = `translate(${rx.toFixed(1)}px, ${ry.toFixed(1)}px)`;
    requestAnimationFrame(loop);
  })();
  // grow the circle over anything clickable
  const HOT = "a, button, label, .tab, .size, input, textarea";
  document.addEventListener("pointerover", (e) => { if (e.target.closest(HOT)) ring.classList.add("hot"); });
  document.addEventListener("pointerout", (e) => { if (e.target.closest(HOT) && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest(HOT))) ring.classList.remove("hot"); });
})();
