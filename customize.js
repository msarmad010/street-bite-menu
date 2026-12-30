/* ============================================================
   THE STREET BITE — CUSTOMIZER
   Lets customers build their own burger, pizza, wrap or fries.
   - Ingredients and add-on prices are listed in CUSTOM below.
   - Base prices still come from data.js (sizes and prices).
   - Removing an included ingredient never lowers the price.
   - Add-on prices are placeholders: change the numbers here.
   ============================================================ */

const CUSTOM = {
  burgers: [
    { id: "bun", label: "Bun", type: "radio", options: [
      { id: "regular", name: "Regular Bun", price: 0, def: true, sw: "#e7b35a" },
      { id: "sesame", name: "Sesame Bun", price: 0, sw: "#f3dcae" }
    ] },
    { id: "patty", label: "Patty", type: "radio", options: [
      { id: "single", name: "Single Patty", price: 0, def: true, sw: "#5a2a14" },
      { id: "double", name: "Double Patty", price: 250, sw: "#4a2010" },
      { id: "triple", name: "Triple Patty", price: 500, sw: "#3a180c" }
    ] },
    { id: "cheese", label: "Cheese", type: "multi", max: 2, options: [
      { id: "cheddar", name: "Cheddar Cheese", price: 100, sw: "#ffd23f" },
      { id: "mozz", name: "Mozzarella Cheese", price: 120, sw: "#fff6dc" },
      { id: "xcheese", name: "Extra Cheese", price: 100, sw: "#ffa41b" }
    ] },
    { id: "veg", label: "Vegetables", type: "multi", options: [
      { id: "lettuce", name: "Lettuce", price: 0, def: true, sw: "#7cc24b" },
      { id: "tomato", name: "Tomato", price: 0, def: true, sw: "#e0453a" },
      { id: "onion", name: "Onion", price: 0, def: true, sw: "#e9dcf5" },
      { id: "pickles", name: "Pickles", price: 0, def: true, sw: "#4a8f2f" },
      { id: "jalapeno", name: "Jalapenos", price: 80, sw: "#4fb53a" },
      { id: "mushroom", name: "Mushrooms", price: 120, sw: "#c8a26b" }
    ] },
    { id: "sauce", label: "Sauces", type: "multi", max: 2, options: [
      { id: "garlic", name: "Garlic Mayo", price: 0, sw: "#fff1c2" },
      { id: "chipotle", name: "Chipotle", price: 0, sw: "#d9582b" },
      { id: "bbq", name: "BBQ", price: 0, sw: "#6b2e14" },
      { id: "thousand", name: "Thousand Island", price: 0, sw: "#f3e6c4" },
      { id: "special", name: "Special Sauce", price: 0, sw: "#ffc75a" }
    ] },
    { id: "extra", label: "Extras", type: "multi", options: [
      { id: "chicken", name: "Crispy Chicken", price: 200, sw: "#c9772e" },
      { id: "xpatty", name: "Extra Beef Patty", price: 250, sw: "#4a2010" }
    ] }
  ],
  pizza: [
    { id: "crust", label: "Crust", type: "radio", options: [
      { id: "classic", name: "Classic Crust", price: 0, def: true, sw: "#c98a3f" },
      { id: "stuffed", name: "Cheese Stuffed Crust", price: 150, sw: "#9f5518" },
      { id: "thin", name: "Thin Crust", price: 0, sw: "#d9a35e" }
    ] },
    { id: "cheese", label: "Cheese", type: "radio", options: [
      { id: "light", name: "Light Cheese", price: 0, sw: "#f6e4a6" },
      { id: "normal", name: "Normal Cheese", price: 0, def: true, sw: "#ffd23f" },
      { id: "extra", name: "Extra Cheese", price: 120, sw: "#fff3c4" }
    ] },
    { id: "topping", label: "Toppings", type: "multi", options: [
      { id: "onion", name: "Onion", price: 0, def: true, sw: "#c49ad8" },
      { id: "capsicum", name: "Capsicum", price: 0, def: true, sw: "#2fa04f" },
      { id: "chicken", name: "Chicken", price: 150, sw: "#a85a22" },
      { id: "mushroom", name: "Mushrooms", price: 120, sw: "#d9b68a" },
      { id: "jalapeno", name: "Jalapenos", price: 80, sw: "#6fc43a" },
      { id: "olive", name: "Olives", price: 100, sw: "#2b2b2b" }
    ] }
  ],
  wraps: [
    { id: "filling", label: "Filling", type: "radio", options: [
      { id: "grill", name: "Grill Chicken", price: 0, def: true, sw: "#a86a2c" },
      { id: "zinger", name: "Zinger Chicken", price: 0, sw: "#9c3d1a" },
      { id: "tikka", name: "Chicken Tikka", price: 0, sw: "#d9712b" },
      { id: "boti", name: "Chicken Boti", price: 0, sw: "#7a3d17" }
    ] },
    { id: "veg", label: "Vegetables", type: "multi", options: [
      { id: "lettuce", name: "Lettuce", price: 0, def: true, sw: "#7cc24b" },
      { id: "tomato", name: "Tomato", price: 0, def: true, sw: "#e0453a" },
      { id: "onion", name: "Onion", price: 0, def: true, sw: "#e9dcf5" }
    ] },
    { id: "cheese", label: "Cheese", type: "multi", options: [
      { id: "cheese", name: "Cheese Slice", price: 100, sw: "#ffd23f" }
    ] },
    { id: "sauce", label: "Sauces", type: "multi", max: 2, options: [
      { id: "garlic", name: "Garlic Mayo", price: 0, sw: "#fff1c2" },
      { id: "chipotle", name: "Chipotle", price: 0, sw: "#d9582b" },
      { id: "bbq", name: "BBQ", price: 0, sw: "#6b2e14" },
      { id: "thousand", name: "Thousand Island", price: 0, sw: "#f3e6c4" }
    ] },
    { id: "extra", label: "Extra filling", type: "multi", options: [
      { id: "xchicken", name: "Extra Chicken", price: 200, sw: "#c9772e" }
    ] }
  ],
  fries: [
    { id: "cheese", label: "Cheese", type: "multi", options: [
      { id: "cheese", name: "Cheese Sauce", price: 100, sw: "#ffc83a" }
    ] },
    { id: "toppings", label: "Toppings", type: "multi", options: [
      { id: "chicken", name: "Chicken Pieces", price: 150, sw: "#a85a22" },
      { id: "jalapeno", name: "Jalapenos", price: 80, sw: "#4fb53a" }
    ] },
    { id: "sauce", label: "Sauces", type: "multi", max: 2, options: [
      { id: "ketchup", name: "Ketchup", price: 0, def: true, sw: "#d42a1f" },
      { id: "garlic", name: "Garlic Mayo", price: 0, sw: "#fff1c2" },
      { id: "chipotle", name: "Chipotle", price: 0, sw: "#d9582b" },
      { id: "bbq", name: "BBQ", price: 0, sw: "#6b2e14" }
    ] }
  ]
};

const PZ = { small: 66, medium: 78, large: 90, family: 100 };   // pizza width on the preview, by size
const SAUCE_CLR = { garlic: "#fff1c2", chipotle: "#d9582b", bbq: "#6b2e14", thousand: "#f3e6c4", special: "#ffc75a", ketchup: "#d42a1f" };
const CHEESE_CLR = { cheddar: "#ffd23f", mozz: "#fff6dc", xcheese: "#ffa41b" };
const BURGER_H = { bunB: 22, patty: 24, crispy: 22, cheese: 10, sauce: 7, lettuce: 16, tomato: 11, onion: 9, pickles: 9, jalapeno: 9, mushroom: 13 };
const CX = 160;
const f1 = (v) => (+v).toFixed(1);

/* ---------- Which products can be customized ---------- */
function typeOf(p) {
  if (p.cat === "burgers") return "burgers";
  if (p.cat === "pizza") return "pizza";
  if (p.cat === "wraps") return "wraps";
  if (p.cat === "sides" && /fries/i.test(p.name)) return "fries";
  return null;
}
const isCustomisable = (p) => !!typeOf(p);

function groupsFor(p) {
  const groups = JSON.parse(JSON.stringify(CUSTOM[typeOf(p)] || []));
  if (typeOf(p) === "wraps") { // default filling follows the wrap's name
    const want = /zinger/i.test(p.name) ? "zinger" : /tikka/i.test(p.name) ? "tikka" : /boti/i.test(p.name) ? "boti" : "grill";
    groups[0].options.forEach((o) => { o.def = o.id === want; });
  }
  return groups;
}

function defaultSel(p) {
  const sel = {};
  groupsFor(p).forEach((g) => { sel[g.id] = g.options.filter((o) => o.def).map((o) => o.id); });
  return sel;
}

/* Keeps only options that still exist (protects saved carts after menu edits) */
function cleanSel(p, sel) {
  const out = {};
  groupsFor(p).forEach((g) => {
    out[g.id] = ((sel && sel[g.id]) || []).filter((id) => g.options.some((o) => o.id === id));
  });
  return out;
}

const sigOf = (p, sel) => groupsFor(p).map((g) => (sel[g.id] || []).slice().sort().join("+")).join("/");
const isDefaultSel = (p, sel) => sigOf(p, sel) === sigOf(p, defaultSel(p));

/* Price and labels for one selection. Included items are free and can be removed for free. */
function priceOf(p, size, sel) {
  const base = p.sizes ? p.sizes[size] : p.price;
  let add = 0;
  const adds = [], removes = [];
  groupsFor(p).forEach((g) => {
    const picked = sel[g.id] || [];
    g.options.forEach((o) => {
      const on = picked.includes(o.id);
      if (on && !o.def) {
        add += o.price;
        adds.push(o.price ? `${o.name} (+${money(o.price)})` : o.name);
      }
      if (!on && o.def && g.type === "multi") removes.push(o.name);
    });
  });
  return { base, unit: base + add, adds, removes };
}

/* ---------- Layered preview drawings ---------- */
const DEFS = `<defs>
  <linearGradient id="cbBun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe0a0"/><stop offset=".3" stop-color="#eaa84c"/><stop offset="1" stop-color="#8f4f14"/></linearGradient>
  <linearGradient id="cbPatty" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8e5530"/><stop offset=".5" stop-color="#5b2d13"/><stop offset="1" stop-color="#2a1206"/></linearGradient>
  <linearGradient id="cbCheeseG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a8"/><stop offset="1" stop-color="#f0a80c"/></linearGradient>
  <linearGradient id="cbLettuce" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c4ef8e"/><stop offset="1" stop-color="#3f8a24"/></linearGradient>
  <linearGradient id="cbSauce" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbef"/><stop offset="1" stop-color="#dcc086"/></linearGradient>
  <linearGradient id="cbFry" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe98a"/><stop offset=".5" stop-color="#f6c343"/><stop offset="1" stop-color="#c98a1a"/></linearGradient>
  <linearGradient id="cbChick" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eda859"/><stop offset="1" stop-color="#a6561b"/></linearGradient>
  <radialGradient id="cbTom" cx=".4" cy=".4" r=".6"><stop offset="0" stop-color="#ff8a7a"/><stop offset="1" stop-color="#c8241a"/></radialGradient>
  <radialGradient id="cbMush" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#e8cfa3"/><stop offset="1" stop-color="#a77c46"/></radialGradient>
  <radialGradient id="cbCheese" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#ffe98a"/><stop offset="1" stop-color="#f0b21a"/></radialGradient>
</defs>`;

/* Wavy row (lettuce) */
function wave(cx, t, h, w, fill, stroke) {
  const n = Math.round(w / 18), step = w / n, x0 = cx - w / 2;
  let d = `M${f1(x0)} ${f1(t + h)}`;
  for (let i = 0; i < n; i++) d += ` q${f1(step / 2)} ${f1(-h * 0.9)} ${f1(step)} 0`;
  return `<path d="${d} Z" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
}

function burgerDraw(kind, t, extra) {
  const c = CX;
  const row = (n, fn) => Array.from({ length: n }, (_, i) => fn(c - 98 + (i + 0.5) * (196 / n))).join("");
  switch (kind) {
    case "bunB": return `<rect x="${c - 104}" y="${f1(t)}" width="208" height="22" rx="11" fill="url(#cbBun)"/>`;
    case "patty": return `<rect x="${c - 100}" y="${f1(t)}" width="200" height="24" rx="12" fill="url(#cbPatty)"/>` +
      `<path d="M${c - 70} ${f1(t + 8)}h26M${c - 14} ${f1(t + 16)}h30M${c + 40} ${f1(t + 8)}h24" stroke="#1e0c04" stroke-width="2.2" stroke-linecap="round" opacity=".5" fill="none"/>` +
      `<rect x="${c - 84}" y="${f1(t + 3)}" width="150" height="4" rx="2" fill="#fff" opacity=".12"/>` +
      [-78, -36, 12, 58].map((d, i) => `<ellipse cx="${c + d}" cy="${f1(t + 12 + (i % 2) * 3)}" rx="${4 + (i % 3)}" ry="2.2" fill="#140702" opacity=".35"/>`).join("");
    case "crispy": return `<rect x="${c - 98}" y="${f1(t)}" width="196" height="22" rx="9" fill="url(#cbChick)"/>` +
      [-60, -20, 25, 62].map((d) => `<circle cx="${c + d}" cy="${f1(t + 11)}" r="2.4" fill="#6b3511" opacity=".55"/>`).join("");
    case "cheese": return `<path d="M${c - 108} ${f1(t)} H${c + 108} V${f1(t + 6)} Q${c + 81} ${f1(t + 12)} ${c + 54} ${f1(t + 6)} Q${c + 27} ${f1(t + 12)} ${c} ${f1(t + 6)} Q${c - 27} ${f1(t + 12)} ${c - 54} ${f1(t + 6)} Q${c - 81} ${f1(t + 12)} ${c - 108} ${f1(t + 6)} Z" fill="url(#cbCheeseG)" stroke="rgba(120,80,0,.25)" stroke-width=".8"/>` +
        `<path d="M${c - 100} ${f1(t + 2)} H${c + 100}" stroke="#fff" stroke-opacity=".45" stroke-width="1.5" stroke-linecap="round"/>`;
    case "sauce": return `<path d="M${c - 106} ${f1(t + 1)} Q${c - 80} ${f1(t - 3)} ${c - 53} ${f1(t + 1)} T${c} ${f1(t + 1)} T${c + 53} ${f1(t + 1)} T${c + 106} ${f1(t + 1)} V${f1(t + 7)} H${c - 106} Z" fill="url(#cbSauce)"/>`;
    case "lettuce": return wave(c, t, 16, 212, "url(#cbLettuce)", "#3d7a22") + `<path d="M${c - 80} ${f1(t + 9)} q20 -4 40 0 M${c + 20} ${f1(t + 11)} q24 -3 46 1" stroke="#5f9f3a" stroke-width="1" fill="none" opacity=".6"/>`;
    case "tomato": return row(5, (x) => `<ellipse cx="${f1(x)}" cy="${f1(t + 5.5)}" rx="18" ry="5.5" fill="url(#cbTom)" stroke="#f7d6c8" stroke-width="1.6"/><ellipse cx="${f1(x - 3)}" cy="${f1(t + 4)}" rx="6" ry="2" fill="#fff" opacity=".35"/>`);
    case "onion": return row(5, (x) => `<ellipse cx="${f1(x)}" cy="${f1(t + 4.5)}" rx="15" ry="3.4" fill="none" stroke="#eadcf7" stroke-width="3"/>`);
    case "pickles": return row(6, (x) => `<ellipse cx="${f1(x)}" cy="${f1(t + 4.5)}" rx="8" ry="4" fill="#4a8f2f" stroke="#2f5f1d" stroke-width=".8"/>`);
    case "jalapeno": return row(6, (x) => `<rect x="${f1(x - 6)}" y="${f1(t + 1.5)}" width="12" height="6" rx="3" fill="#4fb53a" stroke="#2c6e1f" stroke-width=".8"/>`);
    case "mushroom": return row(4, (x) => `<ellipse cx="${f1(x)}" cy="${f1(t + 6.5)}" rx="15" ry="6.5" fill="url(#cbMush)"/>`);
    default: return "";
  }
}

function burgerArt(sel) {
  const has = (g, id) => (sel[g] || []).includes(id);
  const patties = Math.min(4, (has("patty", "triple") ? 3 : has("patty", "double") ? 2 : 1) + (has("extra", "xpatty") ? 1 : 0));
  const items = [["bunB", "bunB", ""]];
  for (let i = 0; i < patties; i++) items.push([`patty-${i}`, "patty", ""]);
  if (has("extra", "chicken")) items.push(["crispy", "crispy", ""]);
  (sel.cheese || []).forEach((c) => items.push([`cheese-${c}`, "cheese", c]));
  (sel.sauce || []).forEach((s) => items.push([`sauce-${s}`, "sauce", s]));
  ["lettuce", "tomato", "onion", "pickles", "jalapeno", "mushroom"].filter((v) => has("veg", v)).forEach((v) => items.push([`veg-${v}`, v, ""]));

  const layers = [{ k: "shadow", svg: `<ellipse cx="${CX}" cy="292" rx="118" ry="9" fill="#000" opacity=".4"/>` }];
  let y = 284;
  items.forEach(([k, kind, extra]) => {
    y -= BURGER_H[kind];
    layers.push({ k, svg: burgerDraw(kind, y, extra) + `<rect x="${CX - 96}" y="${f1(y + BURGER_H[kind] - 1)}" width="192" height="3" rx="1.5" fill="#000" opacity=".22"/>` });
  });

  const seeds = has("bun", "sesame")
    ? [-62, -40, -18, 4, 26, 48, -51, -29, -7, 15, 37, 59].map((dx, i) =>
        `<ellipse cx="${CX + dx}" cy="${f1(y - 16 - (i % 3) * 5)}" rx="3" ry="1.6" fill="#fff7e6" transform="rotate(${(i * 37) % 60 - 30} ${CX + dx} ${f1(y - 16)})"/>`).join("")
    : "";
  layers.push({ k: "top", svg: `<path d="M${CX - 108} ${f1(y)} C${CX - 108} ${f1(y - 50)} ${CX + 108} ${f1(y - 50)} ${CX + 108} ${f1(y)} Z" fill="url(#cbBun)"/>` +
    `<rect x="${CX - 106}" y="${f1(y - 8)}" width="212" height="8" rx="4" fill="#7a3f0e" opacity=".35"/>` +
    `${seeds}` });
  return { vb: `0 ${f1(y - 46)} 320 ${f1(306 - (y - 46))}`, layers };
}

function topShape(t, x, y, rot) {
  const X = f1(x), Y = f1(y), T = `transform="rotate(${rot} ${X} ${Y})"`;
  switch (t) {
    case "chicken": return `<rect x="${f1(x - 6)}" y="${f1(y - 4)}" width="12" height="8" rx="3" fill="#a85a22" ${T}/>`;
    case "mushroom": return `<ellipse cx="${X}" cy="${Y}" rx="6" ry="4.5" fill="#d9b68a" stroke="#a77c46" stroke-width="1" ${T}/>`;
    case "jalapeno": return `<circle cx="${X}" cy="${Y}" r="4.5" fill="none" stroke="#3f9b2a" stroke-width="2.4"/>`;
    case "olive": return `<circle cx="${X}" cy="${Y}" r="4.2" fill="#2b2b2b"/><circle cx="${f1(x + 1.2)}" cy="${f1(y - 1.2)}" r="1.3" fill="#9a9a9a"/>`;
    case "onion": return `<circle cx="${X}" cy="${Y}" r="5" fill="none" stroke="#c49ad8" stroke-width="2.4"/>`;
    default: return `<rect x="${f1(x - 5)}" y="${f1(y - 3)}" width="10" height="6" rx="2" fill="#2fa04f" ${T}/>`; // capsicum
  }
}

function pizzaArt(size, sel) {
  const crust = (sel.crust || ["classic"])[0];
  const cheese = (sel.cheese || ["normal"])[0];
  const crustClr = { classic: "#c98a3f", stuffed: "#9f5518", thin: "#d9a35e" }[crust];
  let base = `<circle cx="150" cy="150" r="144" fill="${crustClr}"/>`;
  if (crust === "stuffed") for (let i = 0; i < 26; i++) {
    const a = (i * Math.PI * 2) / 26;
    base += `<circle cx="${f1(150 + 134 * Math.cos(a))}" cy="${f1(150 + 134 * Math.sin(a))}" r="12" fill="#c77b2c"/>`;
  }
  base += `<circle cx="150" cy="150" r="128" fill="#f0c27b"/><circle cx="150" cy="150" r="120" fill="#d64a2b" opacity=".92"/>`;
  const layers = [
    { k: "base", svg: base },
    { k: "cheese", svg: `<circle cx="150" cy="150" r="114" fill="url(#cbCheese)" opacity="${cheese === "light" ? 0.5 : 1}"/><ellipse cx="120" cy="104" rx="46" ry="18" fill="#fff" opacity="${cheese === "light" ? 0.1 : 0.3}" transform="rotate(-30 120 104)"/>` }
  ];
  if (cheese === "extra") for (let i = 0; i < 34; i++) {
    const a = i * 2.39996, r = 100 * Math.sqrt((i + 0.5) / 34);
    layers.push({ k: `xc-${i}`, svg: `<circle cx="${f1(150 + r * Math.cos(a))}" cy="${f1(150 + r * Math.sin(a))}" r="5" fill="#fff8d6" opacity=".85"/>` });
  }
  const N = { onion: 10, capsicum: 10, chicken: 12, mushroom: 10, jalapeno: 12, olive: 12 };
  (sel.topping || []).forEach((t, ti) => {
    for (let i = 0; i < N[t]; i++) {
      const a = i * 2.39996 + ti * 0.9, r = 100 * Math.sqrt((i + 0.5) / N[t]);
      const tx = 150 + r * Math.cos(a), ty = 150 + r * Math.sin(a);
      layers.push({ k: `top-${t}-${i}`, svg: `<circle cx="${f1(tx + 1.5)}" cy="${f1(ty + 2)}" r="4" fill="#5a2a00" opacity=".3"/>` + topShape(t, tx, ty, (i * 53) % 180) });
    }
  });
  return { vb: "0 0 300 300", style: `width:${PZ[size] || 78}%`, layers };
}

function wrapArt(sel) {
  const L = [];
  const W = 260, cx = 170, x0 = cx - W / 2;
  const meat = { grill: "#a86a2c", zinger: "#9c3d1a", tikka: "#d9712b", boti: "#7a3d17" }[(sel.filling || ["grill"])[0]];
  const veg = sel.veg || [];
  L.push({ k: "wrap", svg: `<rect x="8" y="26" width="324" height="150" rx="75" fill="#efcf96" stroke="#c9995a" stroke-width="3"/>` });
  if (veg.includes("lettuce")) L.push({ k: "lettuce", svg: wave(cx, 44, 16, W, "#7cc24b", "#4f9a2e") });
  if (veg.includes("tomato")) for (let i = 0; i < 5; i++) L.push({ k: `tom-${i}`, svg: `<ellipse cx="${f1(x0 + (i + 0.5) * W / 5)}" cy="68" rx="${f1(W / 11)}" ry="6" fill="url(#cbTom)" stroke="#f7d6c8" stroke-width="1.6"/>` });
  if (veg.includes("onion")) for (let i = 0; i < 5; i++) L.push({ k: `oni-${i}`, svg: `<ellipse cx="${f1(x0 + (i + 0.5) * W / 5)}" cy="84" rx="12" ry="3.4" fill="none" stroke="#eadcf7" stroke-width="3"/>` });
  for (let i = 0; i < 7; i++) {
    const x = x0 + 14 + (i * (W - 28)) / 6 - 14;
    L.push({ k: `meat-${i}`, svg: `<rect x="${f1(x)}" y="${96 + (i % 2) * 5}" width="28" height="18" rx="9" fill="${meat}" stroke="rgba(0,0,0,.2)" transform="rotate(${(i * 23) % 30 - 15} ${f1(x + 14)} ${105 + (i % 2) * 5})"/>` });
  }
  if ((sel.extra || []).includes("xchicken")) for (let i = 0; i < 5; i++) {
    const x = x0 + 30 + i * 46;
    L.push({ k: `xmeat-${i}`, svg: `<rect x="${f1(x)}" y="112" width="28" height="14" rx="7" fill="${meat}" stroke="rgba(0,0,0,.25)"/>` });
  }
  if ((sel.cheese || []).includes("cheese")) L.push({ k: "cheese", svg: `<rect x="${f1(x0)}" y="122" width="${W}" height="8" rx="4" fill="#ffd23f"/>` });
  (sel.sauce || []).forEach((s, si) => {
    let d = `M${f1(x0)} ${36 + si * 3}`;
    for (let x = x0 + 14, i = 1; x <= x0 + W; x += 14, i++) d += ` L${f1(x)} ${36 + si * 3 + (i % 2 ? -5 : 5)}`;
    L.push({ k: `sauce-${s}`, svg: `<path d="${d}" fill="none" stroke="${SAUCE_CLR[s]}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` });
  });
  return { vb: "0 0 340 200", layers: L };
}

function friesArt(size, sel) {
  const L = [];
  const n = size === "large" ? 72 : size ? 50 : 62;
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < n; i++) {
    const px = 92 + rnd() * 136;
    const dome = Math.max(0, 1 - Math.abs(px - 160) / 90);
    const py = 176 - rnd() * (30 + 110 * dome);
    const ang = -50 + rnd() * 100;
    L.push({ k: `fry-${i}`, svg: `<rect x="${f1(px - 3)}" y="${f1(py - 14)}" width="6" height="28" rx="2" fill="url(#cbFry)" stroke="#b87512" stroke-width=".6" transform="rotate(${f1(ang)} ${f1(px)} ${f1(py)})"/>` });
  }
  if ((sel.cheese || []).length) L.push({ k: "cheese", svg: `<path d="M86 150 Q120 116 160 126 T236 148 Q246 180 222 182 H100 Q80 180 86 150 Z" fill="#ffc83a" opacity=".93"/>` });
  if ((sel.toppings || []).includes("chicken")) for (let i = 0; i < 8; i++) {
    L.push({ k: `ch-${i}`, svg: `<rect x="${110 + i * 12}" y="${128 + (i % 2) * 14}" width="16" height="12" rx="5" fill="#a85a22" transform="rotate(${i * 29} ${118 + i * 12} ${134 + (i % 2) * 14})"/>` });
  }
  if ((sel.toppings || []).includes("jalapeno")) for (let i = 0; i < 8; i++) {
    L.push({ k: `jal-${i}`, svg: `<circle cx="${112 + i * 12}" cy="${142 + (i % 3) * 8}" r="4" fill="none" stroke="#3f9b2a" stroke-width="2"/>` });
  }
  (sel.sauce || []).forEach((s, si) => {
    let d = `M100 ${112 + si * 8}`;
    for (let x = 114, i = 1; x <= 224; x += 14, i++) d += ` L${x} ${112 + si * 8 + (i % 2 ? -6 : 6)}`;
    L.push({ k: `sauce-${s}`, svg: `<path d="${d}" fill="none" stroke="${SAUCE_CLR[s]}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` });
  });
  L.push({ k: "box", svg: `<path d="M58 176 H262 L236 292 H84 Z" fill="#d6312a"/><path d="M70 212 H250 L244 230 H76 Z" fill="#fff6e0"/>` });
  return { vb: "0 10 320 290", layers: L };
}

function artFor(p, size, sel) {
  switch (typeOf(p)) {
    case "burgers": return burgerArt(sel);
    case "pizza": return pizzaArt(size, sel);
    case "wraps": return wrapArt(sel);
    default: return friesArt(size, sel);
  }
}

/* ---------- Configurator dialog ---------- */
let cfgState = null;

function buildConfigurator() {
  if (document.getElementById("cfg")) return;
  const el = document.createElement("div");
  el.id = "cfg";
  el.className = "cfg";
  el.hidden = true;
  el.innerHTML = `
    <div class="cfg-backdrop" data-close></div>
    <section class="cfg-panel" role="dialog" aria-modal="true" aria-labelledby="cfg-title">
      <div class="cfg-head">
        <h2 id="cfg-title"></h2>
        <button type="button" class="icon-btn" data-close aria-label="Close customizer">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
      </div>
      <div class="cfg-body">
        <div class="cfg-stage" id="cfg-stage">
          <div class="cfg-art" id="cfg-art"></div>
          <p class="cfg-hint">Tap ingredients on the right to change your order</p>
        </div>
        <div class="cfg-form">
          <p class="cfg-desc" id="cfg-desc"></p>
          <div class="cfg-sizes" id="cfg-sizes" role="group" aria-label="Size"></div>
          <div id="cfg-groups"></div>
        </div>
      </div>
      <div class="cfg-foot">
        <div class="cfg-sum">
          <span class="cfg-base" id="cfg-base"></span>
          <strong class="cfg-total" id="cfg-total"></strong>
        </div>
        <div class="stepper cfg-qty" role="group" aria-label="Quantity">
          <button type="button" data-q="-1" aria-label="Fewer">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg></button>
          <output id="cfg-qty" aria-live="polite">1</output>
          <button type="button" data-q="1" aria-label="More">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>
        </div>
        <button type="button" class="cfg-add" id="cfg-add">Add to Cart</button>
      </div>
    </section>`;
  document.body.appendChild(el);

  el.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", closeConfigurator));
  $("#cfg-groups").addEventListener("click", (e) => {
    const b = e.target.closest("button.opt");
    if (!b) return;
    const grp = groupsFor(cfgState.p).find((g) => g.id === b.dataset.g);
    const cur = cfgState.sel[grp.id] || [];
    const o = b.dataset.o;
    let next;
    if (grp.type === "radio") next = [o];
    else if (cur.includes(o)) next = cur.filter((x) => x !== o);
    else if (grp.max && cur.length >= grp.max) { toast(`Pick up to ${grp.max} ${grp.label.toLowerCase()}`); return; }
    else next = [...cur, o];
    cfgState.sel[grp.id] = next;
    renderConfigurator();
    const again = $(`#cfg-groups [data-g="${grp.id}"][data-o="${o}"]`);
    if (again) again.focus({ preventScroll: true });
  });
  $("#cfg-sizes").addEventListener("click", (e) => {
    const b = e.target.closest("button.cfg-size");
    if (!b) return;
    cfgState.size = b.dataset.size;
    renderConfigurator();
  });
  el.querySelector(".cfg-qty").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-q]");
    if (!b) return;
    cfgState.qty = Math.min(20, Math.max(1, cfgState.qty + Number(b.dataset.q)));
    renderConfigurator();
  });
  $("#cfg-add").addEventListener("click", commitConfigurator);

  // Gentle 3D tilt that follows the pointer (only where hovering is possible, and not for reduced motion)
  const stage = $("#cfg-stage");
  stage.addEventListener("pointermove", (e) => {
    if (!matchMedia("(hover: hover)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = stage.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    $("#cfg-art").style.transform = `rotateX(${(-y * 12).toFixed(2)}deg) rotateY(${(x * 16).toFixed(2)}deg)`;
  });
  stage.addEventListener("pointerleave", () => { $("#cfg-art").style.transform = ""; });

  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && cfgState) closeConfigurator(); });
}

/* Opens the customizer. opts: size, sel (saved selection), qty, editKey (cart line being edited), trigger (element to refocus) */
function openConfigurator(p, opts = {}) {
  buildConfigurator();
  const size = opts.size || (p.sizes ? p.selected : null);
  cfgState = {
    p, size,
    sel: cleanSel(p, opts.sel || defaultSel(p)),
    qty: opts.qty || 1,
    editKey: opts.editKey || null,
    trigger: opts.trigger || document.activeElement,
    seen: new Set()
  };
  $("#cfg-title").textContent = opts.editKey ? `Edit ${p.name}` : `Customize ${p.name}`;
  $("#cfg-add").textContent = opts.editKey ? "Save Changes" : "Add to Cart";
  $("#cfg").hidden = false;
  document.body.classList.add("locked");
  renderConfigurator();
  $("#cfg .icon-btn").focus({ preventScroll: true });
}

function closeConfigurator() {
  if (!cfgState) return;
  const back = cfgState.trigger;
  cfgState = null;
  $("#cfg").hidden = true;
  document.body.classList.remove("locked");
  if (back && document.contains(back) && back.focus) back.focus();
}

/* Only layers that are new since the last draw play the drop-in animation */
function svgOf(art) {
  const layers = art.layers.map((l) => {
    const fresh = !cfgState.seen.has(l.k);
    cfgState.seen.add(l.k);
    return `<g class="lay${fresh ? " enter" : ""}">${l.svg}</g>`;
  }).join("");
  return `<svg viewBox="${art.vb}" style="${art.style || ""}" role="img" aria-label="Preview of your order" xmlns="http://www.w3.org/2000/svg">${DEFS}${layers}</svg>`;
}

function renderConfigurator() {
  const { p, size, sel, qty } = cfgState;
  const pr = priceOf(p, size, sel);
  $("#cfg-art").innerHTML = svgOf(artFor(p, size, sel));
  $("#cfg-desc").textContent = p.note || "Included items can be removed at no extra cost. Extras are added to the price.";

  const sizes = $("#cfg-sizes");
  sizes.hidden = !p.sizes;
  if (p.sizes) sizes.innerHTML = Object.keys(p.sizes).map((s) =>
    `<button type="button" class="cfg-size" data-size="${s}" aria-pressed="${s === size}">${SIZE_LABEL[s]} · ${money(p.sizes[s])}</button>`).join("");

  $("#cfg-groups").innerHTML = groupsFor(p).map((g) => {
    const picked = cfgState.sel[g.id] || [];
    const hint = g.max ? `up to ${g.max}` : g.type === "radio" ? "choose one" : "tap to add or remove";
    return `<fieldset class="og"><legend>${g.label} <small>${hint}</small></legend><div class="opts">${g.options.map((o) => {
      const on = picked.includes(o.id);
      let tag;
      if (o.def && g.type === "radio") tag = "Included";
      else if (o.def) tag = on ? "Included" : "Removed";
      else tag = o.price ? `+${money(o.price)}` : "Free";
      return `<button type="button" class="opt" data-g="${g.id}" data-o="${o.id}" aria-pressed="${on}">
        <i class="sw" style="--c:${o.sw}" aria-hidden="true"></i>
        <span class="opt-name">${o.name}</span>
        <em class="opt-tag">${tag}</em>
      </button>`;
    }).join("")}</div></fieldset>`;
  }).join("");

  $("#cfg-base").textContent = pr.adds.length || pr.removes.length
    ? `Base ${money(pr.base)} · extras +${money(pr.unit - pr.base)}`
    : `Base ${money(pr.base)}`;
  $("#cfg-total").textContent = money(pr.unit * qty);
  $("#cfg-qty").textContent = qty;
}

/* Puts the configured item in the cart. A changed customization is a separate cart line. */
function commitConfigurator() {
  const { p, size, sel, qty, editKey } = cfgState;
  const pr = priceOf(p, size, sel);
  const dflt = isDefaultSel(p, sel);
  const key = dflt ? keyOf(p, size) : `${p.id}|${size || ""}|${encodeURIComponent(sigOf(p, sel))}`;
  const existing = key !== editKey && cart[key] ? cart[key].qty : 0;
  if (editKey && editKey !== key) delete cart[editKey];
  cart[key] = {
    qty: qty + existing,
    price: pr.unit,
    name: lineName(p),
    size: size && p.sizes ? SIZE_LABEL[size] : "",
    img: p.img,
    pid: p.id,
    sk: size || "",
    cfg: dflt ? null : sel,
    adds: pr.adds,
    removes: pr.removes
  };
  save();
  refreshCard(p);
  refreshCart();
  closeConfigurator();
  toast(editKey ? "Order updated" : `Added ${p.name}`);
}

/* Opens the customizer for a cart line (used by the cart's Edit button) */
function editCartLine(k) {
  const l = cart[k];
  const p = PRODUCTS[k.split("|")[0]];
  if (!l || !p) return;
  openConfigurator(p, { size: l.sk || null, sel: l.cfg || defaultSel(p), qty: l.qty, editKey: k, trigger: $("#open-cart") });
}
