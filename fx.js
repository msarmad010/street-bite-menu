/* ============================================================
   THE STREET BITE — EFFECTS
   Hero slideshow, smooth scrolling, and the dot + circle cursor.
   None of this touches the cart or WhatsApp ordering.
   ============================================================ */
(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Opening screen: show the name, then fade away ---------- */
  const loader = document.getElementById("loader");
  if (loader) {
    document.body.classList.add("loading");
    const t0 = performance.now();
    let finished = false;
    const finish = () => {
      if (finished) return; finished = true;
      const wait = Math.max(0, (reduced ? 300 : 2000) - (performance.now() - t0));
      setTimeout(() => {
        loader.classList.add("done");
        document.body.classList.remove("loading");
        setTimeout(() => loader.remove(), 900);
      }, wait);
    };
    if (document.readyState === "complete") finish(); else addEventListener("load", finish, { once: true });
    setTimeout(finish, 3000); // never wait longer than this, even on slow networks
  }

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

  /* ---------- Popular products row (uses the menu's own data and cart) ---------- */
  const row = document.getElementById("picks-row");
  if (row && typeof PRODUCTS !== "undefined") {
    const PICKS = ["burgers-0", "wraps-0", "pizza-3", "sides-7", "wraps-1", "burgers-2", "sides-2", "pizza-6"];
    const KIND = { burgers: "Burger", wraps: "Wrap", sides: "Side", pizza: "Pizza" };
    row.innerHTML = PICKS.filter((id) => PRODUCTS[id]).map((id) => {
      const p = PRODUCTS[id];
      const price = p.sizes ? "from " + money(Math.min(...Object.values(p.sizes))) : money(p.price);
      return `<article class="pick reveal">
        <div class="pick-img"><img src="${imgURL(p.img, 400)}" alt="${p.name}" loading="lazy"></div>
        <span class="pick-line" aria-hidden="true"></span>
        <p class="pick-kind">${KIND[p.cat] || ""}${p.tag ? " · " + p.tag : ""}</p>
        <h3>${p.name}</h3>
        <p class="pick-price">${price}</p>
        <button type="button" class="pick-add" data-id="${id}">Add To Cart</button>
      </article>`;
    }).join("");
    // reveal the whole row together: every card rises straight up, left to right, then the auto-slide starts
    let revealed = false;
    const revealRow = () => {
      if (revealed) return; revealed = true;
      const box = row.getBoundingClientRect();
      let n = 0;
      row.querySelectorAll(".pick").forEach((el) => {
        const r = el.getBoundingClientRect();
        const visible = r.right > box.left + 4 && r.left < box.right - 4;
        el.style.transitionDelay = visible ? (n++ * 0.12) + "s" : "0s";
        el.classList.add("in");
        setTimeout(() => (el.style.transitionDelay = ""), 1600);
      });
      setTimeout(startAuto, reduced ? 0 : 1800);
    };
    // adding here uses the same cart as the menu card below
    row.addEventListener("click", (e) => {
      const b = e.target.closest(".pick-add");
      if (!b) return;
      const card = document.querySelector(`.card[data-id="${b.dataset.id}"]`);
      const btn = card && (card.querySelector('[data-act="add"]') || card.querySelector('[data-act="inc"]'));
      if (btn) btn.click();
      b.textContent = "Added ✓"; b.classList.add("done");
      setTimeout(() => { b.textContent = "Add To Cart"; b.classList.remove("done"); }, 1400);
    });
    // move one card at a time; wrap around at the ends
    const cardW = () => { const c = row.querySelector(".pick"); return c ? c.offsetWidth + parseFloat(getComputedStyle(row).columnGap || 0) : row.clientWidth; };
    const atEnd = () => row.scrollLeft + row.clientWidth >= row.scrollWidth - 4;
    const next = () => atEnd() ? row.scrollTo({ left: 0, behavior: "smooth" }) : row.scrollBy({ left: cardW(), behavior: "smooth" });
    const prev = () => row.scrollLeft <= 4 ? row.scrollTo({ left: row.scrollWidth, behavior: "smooth" }) : row.scrollBy({ left: -cardW(), behavior: "smooth" });
    // auto-move to the next item every 5 seconds; pause while hovering or touching
    let auto, paused = false;
    const startAuto = () => { clearInterval(auto); if (!reduced) auto = setInterval(() => { if (!paused && !document.hidden) next(); }, 3000); };
    document.getElementById("picks-prev").addEventListener("click", () => { prev(); startAuto(); });
    document.getElementById("picks-next").addEventListener("click", () => { next(); startAuto(); });
    row.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") paused = true; });
    row.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") paused = false; });
    row.addEventListener("touchstart", () => { paused = true; clearTimeout(row._t); }, { passive: true });
    row.addEventListener("touchend", () => { row._t = setTimeout(() => (paused = false), 4000); }, { passive: true });
    if (reduced || !("IntersectionObserver" in window)) revealRow();
    else new IntersectionObserver((list, obs) => list.forEach((e) => {
      if (e.isIntersecting) { obs.disconnect(); revealRow(); }
    }), { threshold: 0.2 }).observe(row);
  }

  /* ---------- "Our Kitchen": play its entrance when it comes into view ---------- */
  const about = document.getElementById("about");
  if (about) {
    if (reduced) about.classList.add("play");
    else new IntersectionObserver((list, obs) => list.forEach((e) => {
      if (e.isIntersecting) { about.classList.add("play"); obs.disconnect(); }
    }), { threshold: 0.3 }).observe(about);
  }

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

/* Online orders: 3 PM to 3 AM, Pakistan time. Outside those hours: centred message, WhatsApp send switched off. */
(function () {
  var pop = document.getElementById("hours-card");
  var cartNote = document.getElementById("hours-cart");
  var send = document.getElementById("send-order");
  if (!pop || !cartNote || !send) return;
  var label = send.querySelector(".send-label");
  var shown = false, lastFocus = null;
  function pkHour() {
    try {
      return parseInt(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hourCycle: "h23", timeZone: "Asia/Karachi" }).format(new Date()), 10);
    } catch (e) {
      return (new Date().getUTCHours() + 5) % 24;
    }
  }
  function closePop() {
    pop.hidden = true;
    document.removeEventListener("keydown", onKey);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function onKey(e) {
    if (e.key === "Escape") closePop();
    if (e.key === "Tab") {
      var f = pop.querySelectorAll("a[href], button");
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }
  function openPop() {
    lastFocus = document.activeElement;
    pop.hidden = false;
    document.addEventListener("keydown", onKey);
    var c = pop.querySelector(".hours-call"); if (c) c.focus({ preventScroll: true });
  }
  function check() {
    var h = pkHour();
    var closed = h >= 3 && h < 15;
    window.sbOrdersClosed = closed;
    cartNote.hidden = !closed;
    send.classList.toggle("is-closed", closed);
    if (label) label.textContent = closed ? "Online orders open at 3 PM" : "Send Order on WhatsApp";
    var hasItems = !document.getElementById("cart-empty") || document.getElementById("cart-empty").hidden;
    send.disabled = closed || !hasItems;
    if (closed && !shown) { shown = true; setTimeout(openPop, document.body.classList.contains("loading") ? 2600 : 300); }
    if (!closed && !pop.hidden) closePop();
  }
  document.getElementById("hours-x").addEventListener("click", closePop);
  document.getElementById("hours-browse").addEventListener("click", closePop);
  pop.addEventListener("click", function (e) { if (e.target === pop) closePop(); });
  check();
  setInterval(check, 60000);
})();
