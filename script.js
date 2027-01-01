/* ============================================================
   THE STREET BITE — PAGE LOGIC
   Builds the menu from data.js, runs the cart, and sends the
   order to WhatsApp. You normally never need to edit this file.
   ============================================================ */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const money = (n) => "Rs " + n.toLocaleString("en-PK");
const SIZE_LABEL = { small: "Small", medium: "Medium", large: "Large", family: "Family" };
const sizeLabel = (s) => SIZE_LABEL[s] || s;   // other sizes (e.g. "5 pcs") show as written
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)");

/* A number = a Pexels photo; text = your own image file */
function imgURL(img, w = 600) {
  if (!img) return "";
  if (typeof img === "string") return img;
  return `https://images.pexels.com/photos/${img}/pexels-photo-${img}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
}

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

/* Name as it appears in the cart and the WhatsApp message */
function lineName(p) {
  let n = p.name;
  if (p.cat === "pizza" && !/pizza/i.test(n)) n += " Pizza";
  if (p.cat === "deals" && !/deal/i.test(n)) n += " Deal";
  if (p.note && !p.sizes) n += ` (${p.note})`;
  return n;
}

/* ---------- 2. Cart (saved on the phone so it survives a refresh) ---------- */
let cart = {};
try { cart = JSON.parse(localStorage.getItem("sb-cart-v3") || "{}"); } catch (e) { cart = {}; }
Object.keys(cart).forEach((k) => { // drop items that left the menu; refresh prices
  const [id, size] = k.split("|");
  const p = PRODUCTS[id];
  const price = p && (size ? p.sizes && p.sizes[size] : p.price);
  if (!p || !price) delete cart[k]; else { cart[k].price = price; cart[k].name = lineName(p); }
});

const keyOf = (p, size = p.selected) => (size ? `${p.id}|${size}` : p.id);
const qtyOf = (k) => (cart[k] ? cart[k].qty : 0);
const cartCount = () => Object.values(cart).reduce((a, l) => a + l.qty, 0);
const cartTotal = () => Object.values(cart).reduce((a, l) => a + l.qty * l.price, 0);

function save() { try { localStorage.setItem("sb-cart-v3", JSON.stringify(cart)); } catch (e) {} }

function setQty(p, size, qty) {
  const k = keyOf(p, size);
  if (qty <= 0) delete cart[k];
  else cart[k] = { qty, price: size ? p.sizes[size] : p.price, name: lineName(p), size: size ? sizeLabel(size) : "", img: p.img };
  save();
  refreshCard(p);
  refreshCart();
}

/* ---------- 3. Build categories and cards ---------- */
function controlHTML(p) {
  const q = qtyOf(keyOf(p));
  if (!q) return `<button type="button" class="add" data-act="add" aria-label="Add ${p.name} to cart">Add To Cart</button>`;
  return `<div class="stepper" role="group" aria-label="${p.name} quantity">
      <button type="button" data-act="dec" aria-label="Remove one ${p.name}">${MINUS}</button>
      <output aria-live="polite">${q} in cart</output>
      <button type="button" data-act="inc" aria-label="Add one more ${p.name}">${PLUS}</button>
    </div>`;
}

/* Extra words each category is found by, so "wrap" or "fries" finds the right items */
const CAT_WORDS = { deals: "deal combo", burgers: "burger burgers", wraps: "wrap wraps shawarma", sides: "side sides fries", pizza: "pizza pizzas" };

function cardHTML(p) {
  const price = p.sizes ? p.sizes[p.selected] : p.price;
  const desc = p.items ? p.items.join(", ") : (p.note || "");
  const search = [p.name, desc, CAT_WORDS[p.cat] || ""].join(" ").toLowerCase();
  return `
  <article class="card reveal${p.featured ? " featured" : ""}" data-id="${p.id}" data-search="${search}">
    <div class="card-media">
      <img src="${imgURL(p.img)}" alt="${p.name}" loading="lazy" width="300" height="246">
      ${p.cat === "deals" ? `<div class="name-over" aria-hidden="true">${p.name}</div>` : ""}
      ${p.tag ? `<span class="ribbon">${p.tag}</span>` : ""}
      ${p.featured ? `<span class="ribbon">Family size</span>` : ""}
    </div>
    <div class="card-body">
      <h3>${p.name}</h3>
      ${desc ? `<p class="desc">${desc}</p>` : ""}
      ${p.sizes ? `<div class="sizes" role="group" aria-label="Choose size">${Object.keys(p.sizes).map((s) =>
        `<button type="button" class="size" data-size="${s}" aria-pressed="${s === p.selected}">${sizeLabel(s)}</button>`).join("")}</div>` : ""}
      <p class="price">${money(price)}</p>
      <div class="ctrl">${controlHTML(p)}</div>
    </div>
  </article>`;
}

Object.entries(LISTS).forEach(([cat, list]) => { $(`#${cat}-list`).innerHTML = list.map(cardHTML).join(""); });

function refreshCard(p) {
  const card = $(`.card[data-id="${p.id}"]`);
  if (!card) return;
  $(".ctrl", card).innerHTML = controlHTML(p);
  if (p.sizes) {
    $(".price", card).textContent = money(p.sizes[p.selected]);
    $$(".size", card).forEach((b) => b.setAttribute("aria-pressed", b.dataset.size === p.selected));
  }
  card.classList.toggle("in-cart", Object.keys(cart).some((k) => k.split("|")[0] === p.id));
}
Object.values(PRODUCTS).forEach(refreshCard);

/* ---------- 4. Card buttons ---------- */
$("main").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  const card = e.target.closest(".card");
  if (!btn || !card) return;
  const p = PRODUCTS[card.dataset.id];
  if (btn.dataset.size) { p.selected = btn.dataset.size; refreshCard(p); return; }
  const q = qtyOf(keyOf(p));
  if (btn.dataset.act === "add" || btn.dataset.act === "inc") {
    ripple(btn, e);
    flyToCart(btn);
    setQty(p, p.selected, q + 1);
    toast(`Added ${p.name}${p.selected ? " (" + sizeLabel(p.selected) + ")" : ""}`);
    $(".ctrl [data-act='inc']", card)?.focus();
  }
  if (btn.dataset.act === "dec") {
    setQty(p, p.selected, q - 1);
    ($(".ctrl [data-act='dec']", card) || $(".ctrl [data-act='add']", card))?.focus();
  }
});

/* ---------- 5. Cart bar, WhatsApp button and cart sheet ---------- */
function refreshCart() {
  const n = cartCount(), total = cartTotal();
  $("#cart-count").textContent = n;
  $("#cart-count").hidden = !n;
  $("#open-cart").setAttribute("aria-label", `Open cart, ${n} item${n === 1 ? "" : "s"}`);
  $("#cb-count").textContent = n;
  $("#cb-total").textContent = money(total);
  $("#cart-bar").hidden = !n;
  $(".bottom-dock").classList.toggle("has-cart", !!n);
  $("#sheet-total").textContent = money(total);
  $("#cart-empty").hidden = !!n;
  $("#order-form").hidden = !n;
  $("#send-order").disabled = !n || window.sbOrdersClosed === true;
  $("#clear-cart").hidden = !n;
  $("#cart-lines").innerHTML = Object.entries(cart).map(([k, l]) => `
    <div class="line" data-key="${k}">
      <img src="${imgURL(l.img, 160)}" alt="" width="54" height="54">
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
  setQty(PRODUCTS[id], size || null, qtyOf(k) + (btn.dataset.act === "inc" ? 1 : -1));
  ($(`.line[data-key="${k}"] [data-act="${btn.dataset.act}"]`) || $("#close-cart")).focus();
});

$("#clear-cart").addEventListener("click", () => {
  const ids = new Set(Object.keys(cart).map((k) => k.split("|")[0]));
  cart = {}; save();
  ids.forEach((id) => refreshCard(PRODUCTS[id]));
  refreshCart();
});

let lastFocus = null;
function openCart() {
  lastFocus = document.activeElement;
  $("#sheet").hidden = false; $("#backdrop").hidden = false;
  document.body.classList.add("locked");
  refreshCart();
  $("#close-cart").focus();
}
function closeCart() {
  $("#sheet").hidden = true; $("#backdrop").hidden = true;
  document.body.classList.remove("locked");
  (lastFocus || $("#open-cart")).focus();
}
$("#open-cart").addEventListener("click", openCart);
$("#cart-bar").addEventListener("click", openCart);
$("#close-cart").addEventListener("click", closeCart);
$("#backdrop").addEventListener("click", closeCart);
$("#sheet").addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeCart();
  if (e.key === "Tab") { // keep keyboard focus inside the cart
    const f = $$("button:not([disabled]), input, textarea", $("#sheet")).filter((el) => el.offsetParent);
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  }
});

/* WhatsApp button: with items → open the cart to send the order; empty → chat with the shop */
$("#wa-fab").addEventListener("click", (e) => {
  if (cartCount()) { e.preventDefault(); openCart(); }
});
$("#wa-fab").href = `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(`Hi ${SHOP.name}, I'd like to place an order.`)}`;
// show the "Order on WhatsApp" label for a few seconds, then tuck it away
setTimeout(() => $("#wa-fab").classList.add("open"), 900);
setTimeout(() => $("#wa-fab").classList.remove("open"), 6500);

function syncOrderType() {
  const radios = $$("input[name=type]");
  const i = radios.findIndex((r) => r.checked);
  $("#seg-opts").style.setProperty("--i", i);   // slides the black pill to the chosen option
  $("#addr-field").hidden = radios[i].value !== "Delivery";
}
$$("input[name=type]").forEach((r) => r.addEventListener("change", syncOrderType));
syncOrderType();
$$(".field input, .field textarea").forEach((el) => el.addEventListener("input", () => el.closest(".field").classList.remove("bad")));

/* ---------- 6. Send the order to WhatsApp ---------- */
$("#send-order").addEventListener("click", () => {
  if (window.sbOrdersClosed === true) return;
  const type = $("input[name=type]:checked").value;
  const name = $("#f-name").value.trim();
  const address = $("#f-address").value.trim();
  const note = $("#f-note").value.trim();
  const err = $("#form-error");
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

  const msg = [
    `*Hi ${SHOP.name}, I would like to order:*`,
    "",
    ...Object.values(cart).map((l) => `${l.qty} x ${l.name}${l.size ? " (" + l.size + ")" : ""} = ${money(l.qty * l.price)}`),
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

/* ---------- 7. Search: whole words from the start of each word; name matches first ---------- */
const CARD_ORDER = new Map($$(".card").map((c, i) => [c, i]));
$("#search").addEventListener("input", () => {
  const terms = $("#search").value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let any = false;
  $$(".section").forEach((section) => {
    const grid = $(".grid, .carousel", section);
    const scored = $$(".card", section).map((card) => {
      const words = card.dataset.search.split(/[^a-z0-9.]+/).filter(Boolean);
      const name = $("h3", card).textContent.toLowerCase();
      const ok = !terms.length || terms.every((t) => words.some((w) => w.startsWith(t)));
      const score = !terms.length ? 0 : terms.every((t) => name.includes(t)) ? 2 : 1;
      return { card, ok, score };
    });
    let shown = 0;
    scored.forEach(({ card, ok }) => {
      card.classList.toggle("hidden", !ok);
      if (ok) { shown++; card.classList.add("in"); }
    });
    scored
      .sort((a, b) => b.score - a.score || CARD_ORDER.get(a.card) - CARD_ORDER.get(b.card))
      .forEach(({ card }) => grid.appendChild(card));
    section.classList.toggle("hidden", !shown);
    if (shown) any = true;
  });
  $("#empty").hidden = any;
  if (terms.length) $(".tabs-wrap").scrollIntoView({ block: "start" });
});

/* ---------- 8. Tabs + category buttons: jump and highlight ---------- */
const tabs = $$(".tab");
const sections = $$(".section");
const navH = () => $(".tabs-wrap").offsetHeight + ($(".header") ? $(".header").offsetHeight : 0);
let jumping = false;

function setActive(id) {
  tabs.forEach((t) => {
    const on = t.getAttribute("href") === "#" + id;
    if (on && !t.classList.contains("active")) {
      const row = $("#tabs"); // slide the tab row sideways only, never the page
      row.scrollTo({ left: t.offsetLeft - (row.clientWidth - t.offsetWidth) / 2, behavior: REDUCED.matches ? "auto" : "smooth" });
    }
    t.classList.toggle("active", on);
  });
}
function jumpTo(id) {
  const target = document.getElementById(id);
  if (!target || target.classList.contains("hidden")) return;
  setActive(id);
  jumping = true;
  const top = target.getBoundingClientRect().top + scrollY - navH() - 6;
  if (window.sbLenis) window.sbLenis.scrollTo(top, { duration: 1.2 }); else window.scrollTo({ top });
  clearTimeout(jumpTo.t);
  jumpTo.t = setTimeout(() => (jumping = false), 1200);
}
[...tabs, $("#hero-cta")].forEach((a) => a.addEventListener("click", (e) => {
  e.preventDefault();
  jumpTo(a.getAttribute("href").slice(1));
}));
addEventListener("scroll", () => {
  if (jumping) return;
  const line = navH() + 60;
  const visible = sections.filter((s) => !s.classList.contains("hidden"));
  if (!visible.length) return;
  let current = visible[0].id;
  visible.forEach((s) => { if (s.getBoundingClientRect().top <= line) current = s.id; });
  if (innerHeight + scrollY >= document.body.scrollHeight - 4) current = visible[visible.length - 1].id;
  setActive(current);
}, { passive: true });

/* Deals carousel arrows (bigger screens) */
const car = $("#deals-list");
$("#deals-prev").addEventListener("click", () => car.scrollBy({ left: -car.clientWidth * 0.8, behavior: "smooth" }));
$("#deals-next").addEventListener("click", () => car.scrollBy({ left: car.clientWidth * 0.8, behavior: "smooth" }));

/* ---------- 9. Motion: ripple, fly-to-cart, reveal, toast ---------- */
function ripple(btn, e) {
  if (REDUCED.matches) return;
  const r = btn.getBoundingClientRect();
  const s = Math.max(r.width, r.height);
  const dot = document.createElement("span");
  dot.className = "ripple";
  dot.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
  btn.appendChild(dot);
  setTimeout(() => dot.remove(), 600);
}

function flyToCart(fromEl) {
  const bump = () => [$("#cart-count"), $("#cb-count"), $("#open-cart")].forEach((el) => {
    el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump");
  });
  if (REDUCED.matches) return bump();
  const target = $("#cart-bar").hidden ? $("#open-cart") : $("#cb-count");
  const a = fromEl.getBoundingClientRect();
  const b = (target.offsetParent ? target : $("#open-cart")).getBoundingClientRect();
  const dot = document.createElement("div");
  dot.className = "fly";
  dot.style.left = a.left + a.width / 2 - 11 + "px";
  dot.style.top = a.top + a.height / 2 - 11 + "px";
  document.body.appendChild(dot);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2);
  const dy = b.top + b.height / 2 - (a.top + a.height / 2);
  dot.animate([
    { transform: "translate(0,0) scale(1)", opacity: 1 },
    { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 80}px) scale(1.2)`, opacity: 1, offset: 0.5 },
    { transform: `translate(${dx}px, ${dy}px) scale(.4)`, opacity: 0.6 }
  ], { duration: 650, easing: "cubic-bezier(.5,0,.6,1)" }).onfinish = () => { dot.remove(); bump(); };
}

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
}), { threshold: 0.05 });
$$(".reveal").forEach((el) => reveal.observe(el));

/* Shop details */
$("#shop-address").textContent = `${SHOP.address} · ${SHOP.phone.replace("+92", "0")}`;
if (SHOP.hours) { $("#shop-hours").textContent = SHOP.hours; $("#shop-hours").hidden = false; }
$("#hdr-call").href = `tel:${SHOP.phone}`;

refreshCart();
