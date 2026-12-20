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

/* ---------- 4. Highlight the tab of the section on screen ---------- */

const tabs = document.querySelectorAll(".tab");
const tabObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    tabs.forEach((t) => {
      const on = t.getAttribute("href") === "#" + e.target.id;
      t.classList.toggle("active", on);
      if (on) t.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    });
  });
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll(".section").forEach((s) => tabObserver.observe(s));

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
