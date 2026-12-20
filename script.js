/* ============================================================
   THE STREET BITE — PAGE LOGIC
   Reads the menu from data.js and builds the page.
   You normally never need to edit this file.
   ============================================================ */

const $ = (sel) => document.querySelector(sel);
const rs = (n) => `<small>Rs</small>${n}`;

/* ---------- 1. Build the sections from data.js ---------- */

function dealCard(d) {
  return `
    <article class="deal reveal${d.featured ? " featured" : ""}" data-search="${(d.name + " " + d.items.join(" ")).toLowerCase()}">
      <div class="deal-top">
        <h3>${d.name}</h3>
        <span class="price-chip">${rs(d.price)}</span>
      </div>
      <ul>${d.items.map((i) => `<li>${i}</li>`).join("")}</ul>
    </article>`;
}

function itemRow(item) {
  return `
    <div class="row reveal" data-search="${(item.name + " " + (item.note || "")).toLowerCase()}">
      <span class="name">${item.name}${item.tag ? `<span class="tag">${item.tag}</span>` : ""}
        ${item.note ? `<span class="note">${item.note}</span>` : ""}</span>
      <span class="fill"></span>
      <span class="price">${rs(item.price)}</span>
    </div>`;
}

function pizzaRow(p, size) {
  const price = p[size];
  return `
    <div class="row reveal in" data-search="${p.name.toLowerCase()} pizza">
      <span class="name">${p.name}${p.tag ? `<span class="tag">${p.tag}</span>` : ""}</span>
      <span class="fill"></span>
      ${price ? `<span class="price">${rs(price)}</span>` : `<span class="price na">Not in this size</span>`}
    </div>`;
}

$("#deals-list").innerHTML   = DEALS.map(dealCard).join("");
$("#burgers-list").innerHTML = BURGERS.map(itemRow).join("");
$("#wraps-list").innerHTML   = WRAPS.map(itemRow).join("");
$("#sides-list").innerHTML   = SIDES.map(itemRow).join("");

let pizzaSize = "medium";
function renderPizzas() {
  $("#pizza-list").innerHTML = PIZZAS.map((p) => pizzaRow(p, pizzaSize)).join("");
  applySearch(); // keep the search filter after switching size
}

/* ---------- 2. Pizza size switch ---------- */

document.querySelectorAll("#sizes button").forEach((btn) => {
  btn.addEventListener("click", () => {
    pizzaSize = btn.dataset.size;
    document.querySelectorAll("#sizes button").forEach((b) => {
      const on = b === btn;
      b.classList.toggle("on", on);
      b.setAttribute("aria-checked", on);
    });
    renderPizzas();
  });
});

/* ---------- 3. Search ---------- */

function applySearch() {
  const q = $("#search").value.trim().toLowerCase();
  let anyVisible = false;
  document.querySelectorAll(".section").forEach((section) => {
    let visibleInSection = 0;
    section.querySelectorAll("[data-search]").forEach((el) => {
      const match = !q || el.dataset.search.includes(q);
      el.classList.toggle("hidden", !match);
      if (match) { visibleInSection++; el.classList.add("in"); }
    });
    section.classList.toggle("hidden", visibleInSection === 0);
    if (visibleInSection) anyVisible = true;
  });
  $("#empty").hidden = anyVisible;
}
$("#search").addEventListener("input", applySearch);

/* ---------- 4. Tabs: jump to a section + highlight the one on screen ---------- */

const tabs = [...document.querySelectorAll(".tab")];
const sections = [...document.querySelectorAll(".section")];
const navH = () => document.querySelector(".tabs-wrap").offsetHeight;
let jumping = false;

// Slide the tab row sideways only (never scrolls the page itself)
function showTab(tab) {
  const row = document.getElementById("tabs");
  row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
}

function setActive(id) {
  tabs.forEach((t) => {
    const on = t.getAttribute("href") === "#" + id;
    if (on && !t.classList.contains("active")) showTab(t);
    t.classList.toggle("active", on);
  });
}

// Tapping a tab: scroll straight to its section, below the sticky bar
tabs.forEach((tab) => {
  tab.addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.querySelector(tab.getAttribute("href"));
    if (!target || target.classList.contains("hidden")) return;
    setActive(target.id);
    jumping = true;
    window.scrollTo({ top: target.getBoundingClientRect().top + scrollY - navH() - 8 });
    clearTimeout(tab._t);
    tab._t = setTimeout(() => (jumping = false), 1200);
  });
});

// While scrolling: the active section is the last one whose top has passed the bar
function onScroll() {
  if (jumping) return;
  const line = navH() + 40;
  let current = sections[0].id;
  sections.forEach((s) => {
    if (!s.classList.contains("hidden") && s.getBoundingClientRect().top <= line) current = s.id;
  });
  // at the very bottom of the page, highlight the last section
  if (innerHeight + scrollY >= document.body.scrollHeight - 4) {
    const visible = sections.filter((s) => !s.classList.contains("hidden"));
    current = visible[visible.length - 1].id;
  }
  setActive(current);
}
addEventListener("scroll", onScroll, { passive: true });

/* ---------- 5. Fade items in as you scroll ---------- */

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); revealObserver.unobserve(e.target); }
  });
}, { threshold: 0.1 });
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

/* ---------- 6. Spotlight glow on deal cards ---------- */

document.querySelectorAll(".deal").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--x", `${e.clientX - r.left}px`);
    card.style.setProperty("--y", `${e.clientY - r.top}px`);
  });
  card.addEventListener("pointerdown", () => card.classList.add("lit"));
  card.addEventListener("pointerup", () => card.classList.remove("lit"));
});

/* ---------- 7. Shop details + order buttons ---------- */

$("#shop-address").textContent = SHOP.address + " · " + SHOP.phone.replace("+92", "0");
$("#shop-hours").textContent = SHOP.hours;
$("#shop-hours").hidden = !SHOP.hours;
$("#call-btn").href = `tel:${SHOP.phone}`;
$("#wa-btn").href = `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent("Hi The Street Bite, I'd like to order:")}`;

renderPizzas();
