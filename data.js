/* ============================================================
   THE STREET BITE — MENU DATA
   This is the ONLY file you need to edit to change the menu.
   - Change a price: edit the number.
   - Add an item: copy a line, paste it, change the name/price.
   - Remove an item: delete its line.
   - An item with sizes uses  sizes: { medium: 250, large: 350 }  instead of price.
   Save, upload to GitHub, and the live menu updates in ~1 minute.
   Tip: after editing, change ?v=NUMBER in index.html to a new number
   so customers' phones load the new prices straight away.
   ============================================================ */

const SHOP = {
  name: "The Street Bite",
  phone: "+923034068782",
  whatsapp: "923034068782",    // digits only, no + or spaces
  address: "Jutt Chowk",
  hours: ""                    // e.g. "Open daily 12pm – 2am" (leave empty to hide)
};

const DEALS = [
  { name: "Small Deal",  price: 580,  items: ["1 Zinger Burger", "1 Fries", "Drink 300ml"] },
  { name: "Single Deal", price: 950,  items: ["1 Zinger Burger", "1 Small Pizza", "Drink 300ml"] },
  { name: "Double Deal", price: 1150, items: ["2 Zinger Burgers", "4 Nuggets", "Small Fries", "Drink 500ml"] },
  { name: "Deal One",    price: 1499, items: ["2 Small Pizzas", "1 Zinger Burger", "Drink 500ml"] },
  { name: "Triple Deal", price: 1899, items: ["3 Zinger Burgers", "1 Zinger Shawarma", "4 Nuggets", "Small Fries", "Drink 1.5 Litre"] },
  { name: "Ninth Deal",  price: 2199, items: ["1 Large Pizza", "1 Medium Pizza", "Drink 1.5 Litre"] },
  { name: "Eighth Deal", price: 2299, items: ["2 Large Pizzas", "Drink 1.5 Litre"] },
  { name: "Deal Two",    price: 2499, items: ["1 Medium Pizza", "1 Small Pizza", "3 Zinger Burgers", "Drink 1.5 Litre"] },
  { name: "Fourth Deal", price: 2499, items: ["5 Zinger Burgers", "1 Paratha Roll", "1 Small Fries", "Drink 1.5 Litre"] },
  { name: "Family Deal", price: 3899, items: ["1 Family Pizza", "1 Large Pizza", "2 Zinger Burgers", "Drink 1.5 Litre"], featured: true }
];

const BURGERS = [
  { name: "Zinger Burger",  price: 399, tag: "Bestseller" },
  { name: "Weshi Burger",   price: 599 },
  { name: "Mighty Burger",  price: 699, note: "with cheese slice" },
  { name: "Pizza Burger",   price: 599 },
  { name: "Grill Burger",   price: 599 },
  { name: "Fish Burger",    price: 499 },
  { name: "Chapli Burger",  price: 320 },
  { name: "Chicken Burger", price: 300 }
];

const WRAPS = [
  { name: "Zingeratha",          price: 450 },
  { name: "Zinger Shawarma",     price: 370 },
  { name: "Tikka Boti Shawarma", price: 340 },
  { name: "Grill Wrap",          price: 599 },
  { name: "Tortilla Wrap",       price: 599 }
];

const SIDES = [
  { name: "Hot Shots",     price: 599, note: "10 pcs" },
  { name: "Chicken Wings", price: 499, note: "6 pcs" },
  { name: "Nuggets",       price: 499, note: "10 pcs" },
  { name: "Fries",         sizes: { medium: 250, large: 350 } },
  { name: "Loaded Fries",  price: 700 },
  { name: "Loaded Fries",  price: 799, note: "with cheese" }
];

/* Pizza prices by size. Use null when a size is not available. */
const PIZZAS = [
  { name: "Chicken Fajita",       small: 549,  medium: 899,  large: 1299, family: 1799 },
  { name: "Chicken Tikka",        small: 549,  medium: 899,  large: 1299, family: 1799 },
  { name: "Chicken Supreme",      small: 599,  medium: 899,  large: 1399, family: 1899 },
  { name: "Malai Boti",           small: 599,  medium: 950,  large: 1399, family: 1899 },
  { name: "Kabab Pizza",          small: null, medium: 999,  large: 1599, family: 2200 },
  { name: "Lasagna Pizza",        small: null, medium: 999,  large: 1600, family: 1999 },
  { name: "Crown Crust",          small: null, medium: 1099, large: 1499, family: 2100 },
  { name: "Beef Pepperoni",       small: null, medium: 1199, large: 1599, family: 2499 },
  { name: "Kabab Crust",          small: null, medium: 1200, large: 1600, family: 2200 },
  { name: "Extreme Double Layer", small: null, medium: 1500, large: 2300, family: 3000, tag: "Hot" }
];
