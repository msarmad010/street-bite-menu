/* ============================================================
   THE STREET BITE — PAGE LOGIC
   Builds the menu from data.js, runs the cart, and sends the
   order to WhatsApp. You normally never need to edit this file.
   ============================================================ */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const money = (n) => "Rs " + n.toLocaleString("en-PK");
const rs = (n) => `<small>Rs</small>${n.toLocaleString("en-PK")}`;
const SIZE_LABEL = { small: "Small", medium: "Medium", large: "Large", family: "Family" };

/* ---------- Icons for each category ---------- */
const ICONS = {
  deals:   '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  burgers: '<svg viewBox="0 0 24 24"><path d="M4 11a8 6 0 0 1 16 0z"/><path d="M3 14h18"/><path d="M4 17h16a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z"/></svg>',
  wraps:   '<svg viewBox="0 0 24 24"><path d="M6 20 18 8a3 3 0 0 0-4-4L4 16z"/><path d="M9 13l3 3M12 10l3 3"/></svg>',
  sides:   '<svg viewBox="0 0 24 24"><path d="M6 10h12l-2 10H8z"/><path d="M8 10 7 4M11 10V3M14 10l1-6M17 10l1-4"/></svg>',
  pizza:   '<svg viewBox="0 0 24 24"><path d="M12 21 3 6a14 14 0 0 1 18 0z"/><circle cx="10" cy="10" r="1"/><circle cx="14" cy="13" r="1"/><circle cx="12" cy="16.5" r="1"/></svg>'
};
const PLUS = '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>';
const MINUS = '<svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg>';

/* ---------- 1. Turn data.js into one list of products ---------- */
const PRODUCTS = {};
function addProducts(list, cat) {
  return list.map((item, i) => {
    const id = `${cat}-${i}`;
    let sizes = item.sizes || null;
    if (cat === "pizza") {
      sizes = {};
      ["small", "medium", "large", "family"].forEach((s) => { if (item[s]) sizes[s] = item[s]; });
    }
    const p = { ...item, id, cat, sizes };
    p.selected = sizes ? (sizes.medium ? "medium" : Object.keys(sizes)[0]) : null;
    PRODUCTS[id] = p;
    return p;
  });
}
const LISTS = {
  deals: addProducts(DEALS, "deals"),
  burgers: addProducts(BURGERS, "burgers"),
  wraps: addProducts(WRAPS, "wraps"),
  sides: addProducts(SIDES, "sides"),
  pizza: addProducts(PIZZAS, "pizza")
};

/* Name as it should appear in the cart and the WhatsApp message */
function lineName(p) {
  let n = p.name;
  if (p.cat === "pizza" && !/pizza/i.test(n)) n += " Pizza";
  if (p.note && !p.sizes) n += ` (${p.note})`;
  return n;
}

/* ---------- 2. Cart (saved on the phone so it survives a refresh) ---------- */
let cart = {};
try { cart = JSON.parse(localStorage.getItem("sb-cart") || "{}"); } catch (e) { cart = {}; }
// drop anything that no longer exists on the menu or changed price
Object.keys(cart).forEach((k) => {
  const [id, size] = k.split("|");
  const p = PRODUCTS[id];
  const price = p && (size ? p.sizes && p.sizes[size] : p.price);
  if (!p || !price) delete cart[k]; else cart[k].price = price;
});

const keyOf = (p, size = p.selected) => (size ? `${p.id}|${size}` : p.id);
const qtyOf = (k) => (cart[k] ? cart[k].qty : 0);

function setQty(p, size, qty) {
  const k = keyOf(p, size);
  if (qty <= 0) delete cart[k];
  else cart[k] = { qty, price: size ? p.sizes[size] : p.price, name: lineName(p), size: size ? SIZE_LABEL[size] : "" };
  try { localStorage.setItem("sb-cart", JSON.stringify(cart)); } catch (e) { /* private mode: cart still works */ }
  refreshCard(p);
  refreshCart();
}

const cartCount = () => Object.values(cart).reduce((a, l) => a + l.qty, 0);
const cartTotal = () => Object.values(cart).reduce((a, l) => a + l.qty * l.price, 0);

/* ---------- 3. Build the menu cards ---------- */
function controlHTML(p) {
  const q = qtyOf(keyOf(p));
  if (!q) return `<button type="button" class="add" data-act="add" aria-label="Add ${p.name} to cart">${PLUS}Add</button>`;
  return `<div class="stepper" role="group" aria-label="${p.name} quantity">
      <button type="button" data-act="dec" aria-label="Remove one ${p.name}">${MINUS}</button>
      <output aria-live="polite">${q}</output>
      <button type="button" data-act="inc" aria-label="Add one more ${p.name}">${PLUS}</button>
    </div>`;
}

function cardHTML(p) {
  const price = p.sizes ? p.sizes[p.selected] : p.price;
  const search = [p.name, p.note || "", (p.items || []).join(" "), p.cat === "pizza" ? "pizza" : ""].join(" ").toLowerCase();
  return `
  <article class="card reveal${p.featured ? " featured" : ""}" data-id="${p.id}" data-search="${search}">
    <div class="card-top">
      <div class="thumb" aria-hidden="true">${ICONS[p.cat]}</div>
      <div class="card-info">
        <h3>${p.name}${p.tag ? `<span class="tag">${p.tag}</span>` : ""}</h3>
        ${p.note ? `<p class="note">${p.note}</p>` : ""}
      </div>
    </div>
    ${p.items ? `<ul class="items">${p.items.map((i) => `<li>${i}</li>`).join("")}</ul>` : ""}
    ${p.sizes ? `<div class="sizes" role="group" aria-label="Choose size">${Object.keys(p.sizes).map((s) =>
      `<button type="button" class="size" data-size="${s}" aria-pressed="${s === p.selected}">${SIZE_LABEL[s]}</button>`).join("")}</div>` : ""}
    <div class="card-foot">
      <span class="price">${rs(price)}</span>
      <span class="ctrl">${controlHTML(p)}</span>
    </div>
  </article>`;
}

Object.entries(LISTS).forEach(([cat, list]) => {
  $(`#${cat}-list`).innerHTML = list.map(cardHTML).join("");
});

function refreshCard(p) {
  const card = $(`.card[data-id="${p.id}"]`);
  if (!card) return;
  $(".ctrl", card).innerHTML = controlHTML(p);
  if (p.sizes) {
    $(".price", card).innerHTML = rs(p.sizes[p.selected]);
    $$(".size", card).forEach((b) => b.setAttribute("aria-pressed", b.dataset.size === p.selected));
  }
  const anyInCart = Object.keys(cart).some((k) => k.split("|")[0] === p.id);
  card.classList.toggle("in-cart", anyInCart);
}
Object.values(PRODUCTS).forEach(refreshCard);

/* One click listener for every card button */
$("main").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  const card = e.target.closest(".card");
  if (!btn || !card) return;
  const p = PRODUCTS[card.dataset.id];
  if (btn.dataset.size) { p.selected = btn.dataset.size; refreshCard(p); return; }
  const q = qtyOf(keyOf(p));
  if (btn.dataset.act === "add" || btn.dataset.act === "inc") {
    setQty(p, p.selected, q + 1);
    toast(`Added ${p.name}${p.selected ? " (" + SIZE_LABEL[p.selected] + ")" : ""}`);
    bump();
    $(".ctrl [data-act='inc']", card)?.focus();
  }
  if (btn.dataset.act === "dec") {
    setQty(p, p.selected, q - 1);
    if (q - 1 <= 0) $(".ctrl [data-act='add']", card)?.focus();
    else $(".ctrl [data-act='dec']", card)?.focus();
  }
});

/* ---------- 4. Cart bar, badge and cart sheet ---------- */
function bump() {
  [$("#cart-count"), $("#cb-count")].forEach((el) => {
    el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump");
  });
}

function refreshCart() {
  const n = cartCount(), total = cartTotal();
  $("#cart-count").textContent = n;
  $("#cart-count").hidden = !n;
  $("#open-cart").setAttribute("aria-label", `Open cart, ${n} item${n === 1 ? "" : "s"}`);
  $("#cb-count").textContent = n;
  $("#cb-total").textContent = money(total);
  $("#cart-bar").hidden = !n || !$("#sheet").hidden;
  $("#sheet-total").textContent = money(total);
  $("#cart-empty").hidden = !!n;
  $("#order-form").hidden = !n;
  $("#send-order").disabled = !n;
  $("#clear-cart").hidden = !n;

  $("#cart-lines").innerHTML = Object.entries(cart).map(([k, l]) => `
    <div class="line" data-key="${k}">
      <div class="line-info"><b>${l.name}</b><span>${l.size ? l.size + " · " : ""}${money(l.price)} each</span></div>
      <div class="stepper" role="group" aria-label="${l.name} quantity">
        <button type="button" data-act="dec" aria-label="Remove one ${l.name}">${MINUS}</button>
        <output>${l.qty}</output>
        <button type="button" data-act="inc" aria-label="Add one more ${l.name}">${PLUS}</button>
      </div>
      <span class="line-total">${money(l.qty * l.price)}</span>
    </div>`).join("");
}

$("#cart-lines").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-act]");
  if (!btn) return;
  const k = btn.closest(".line").dataset.key;
  const [id, size] = k.split("|");
  const p = PRODUCTS[id];
  setQty(p, size || null, qtyOf(k) + (btn.dataset.act === "inc" ? 1 : -1));
  const again = $(`.line[data-key="${k}"] [data-act="${btn.dataset.act}"]`);
  (again || $("#close-cart")).focus();
});

$("#clear-cart").addEventListener("click", () => {
  const ids = new Set(Object.keys(cart).map((k) => k.split("|")[0]));
  cart = {};
  try { localStorage.removeItem("sb-cart"); } catch (e) {}
  ids.forEach((id) => refreshCard(PRODUCTS[id]));
  refreshCart();
});

let lastFocus = null;
function openCart() {
  lastFocus = document.activeElement;
  $("#sheet").hidden = false;
  $("#backdrop").hidden = false;
  document.body.classList.add("locked");
  refreshCart();
  $("#close-cart").focus();
}
function closeCart() {
  $("#sheet").hidden = true;
  $("#backdrop").hidden = true;
  document.body.classList.remove("locked");
  refreshCart();
  (lastFocus || $("#open-cart")).focus();
}
$("#open-cart").addEventListener("click", openCart);
$("#cart-bar").addEventListener("click", openCart);
$("#close-cart").addEventListener("click", closeCart);
$("#backdrop").addEventListener("click", closeCart);
$("#sheet").addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeCart();
  if (e.key === "Tab") { // keep keyboard focus inside the sheet
    const f = $$("button:not([disabled]), input, textarea", $("#sheet")).filter((el) => el.offsetParent);
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  }
});

/* Delivery needs an address; takeaway and dine-in don't */
function syncOrderType() {
  const type = $("input[name=type]:checked").value;
  $("#addr-field").hidden = type !== "Delivery";
}
$$("input[name=type]").forEach((r) => r.addEventListener("change", syncOrderType));
syncOrderType();
$$(".field input, .field textarea").forEach((el) => el.addEventListener("input", () => el.closest(".field").classList.remove("bad")));

/* ---------- 5. Send the order to WhatsApp ---------- */
$("#send-order").addEventListener("click", () => {
  const type = $("input[name=type]:checked").value;
  const name = $("#f-name").value.trim();
  const address = $("#f-address").value.trim();
  const note = $("#f-note").value.trim();
  const err = $("#form-error");

  $$(".field").forEach((f) => f.classList.remove("bad"));
  const problems = [];
  if (!name) { problems.push("your name"); $("#f-name").closest(".field").classList.add("bad"); }
  if (type === "Delivery" && !address) { problems.push("your delivery address"); $("#f-address").closest(".field").classList.add("bad"); }
  if (problems.length) {
    err.textContent = "Please add " + problems.join(" and ") + ".";
    err.hidden = false;
    (name ? $("#f-address") : $("#f-name")).focus();
    return;
  }
  err.hidden = true;

  const lines = Object.values(cart).map((l) =>
    `${l.qty} x ${l.name}${l.size ? " (" + l.size + ")" : ""} = ${money(l.qty * l.price)}`);
  const msg = [
    `*New order — ${SHOP.name}*`,
    "",
    ...lines,
    "",
    `*Total: ${money(cartTotal())}*`,
    "",
    `Order type: ${type}`,
    `Name: ${name}`,
    type === "Delivery" ? `Address: ${address}` : null,
    note ? `Note: ${note}` : null
  ].filter((l) => l !== null).join("\n");

  toast("Opening WhatsApp…");
  window.location.href = `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(msg)}`;
});

/* ---------- 6. Search ---------- */
function applySearch() {
  const q = $("#search").value.trim().toLowerCase();
  let any = false;
  $$(".section").forEach((section) => {
    let shown = 0;
    $$(".card", section).forEach((card) => {
      const match = !q || card.dataset.search.includes(q);
      card.classList.toggle("hidden", !match);
      if (match) { shown++; card.classList.add("in"); }
    });
    section.classList.toggle("hidden", !shown);
    if (shown) any = true;
  });
  $("#empty").hidden = any;
}
$("#search").addEventListener("input", applySearch);

/* ---------- 7. Category chips: jump + highlight ---------- */
const chips = $$(".chip");
const sections = $$(".section");
const navH = () => $(".nav").offsetHeight;
let jumping = false;

function setActive(id) {
  chips.forEach((c) => {
    const on = c.getAttribute("href") === "#" + id;
    if (on && !c.classList.contains("active")) {
      const row = $("#chips"); // slide the chip row sideways only, never the page
      row.scrollTo({ left: c.offsetLeft - (row.clientWidth - c.offsetWidth) / 2, behavior: "smooth" });
    }
    c.classList.toggle("active", on);
  });
}
chips.forEach((chip) => chip.addEventListener("click", (e) => {
  e.preventDefault();
  const target = $(chip.getAttribute("href"));
  if (!target || target.classList.contains("hidden")) return;
  setActive(target.id);
  jumping = true;
  window.scrollTo({ top: target.getBoundingClientRect().top + scrollY - navH() - 8 });
  clearTimeout(chip._t);
  chip._t = setTimeout(() => (jumping = false), 1200);
}));
addEventListener("scroll", () => {
  if (jumping) return;
  const line = navH() + 40;
  const visible = sections.filter((s) => !s.classList.contains("hidden"));
  if (!visible.length) return;
  let current = visible[0].id;
  visible.forEach((s) => { if (s.getBoundingClientRect().top <= line) current = s.id; });
  if (innerHeight + scrollY >= document.body.scrollHeight - 4) current = visible[visible.length - 1].id;
  setActive(current);
}, { passive: true });

/* ---------- 8. Little touches ---------- */
let toastTimer;
function toast(text) {
  const t = $("#toast");
  t.textContent = text;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 1600);
}

const reveal = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("in"); reveal.unobserve(e.target); }
}), { threshold: 0.08 });
$$(".reveal").forEach((el) => reveal.observe(el));

$$(".card").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--x", `${e.clientX - r.left}px`);
    card.style.setProperty("--y", `${e.clientY - r.top}px`);
  });
  card.addEventListener("pointerdown", () => card.classList.add("lit"));
  card.addEventListener("pointerup", () => card.classList.remove("lit"));
  card.addEventListener("pointerleave", () => card.classList.remove("lit"));
});

/* Shop details */
$("#shop-address").textContent = `${SHOP.address} · ${SHOP.phone.replace("+92", "0")}`;
if (SHOP.hours) { $("#shop-hours").textContent = SHOP.hours; $("#shop-hours").hidden = false; }
$("#call-link").href = `tel:${SHOP.phone}`;

refreshCart();
