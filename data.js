/* ============================================================
   THE STREET BITE — MENU DATA
   This is the ONLY file you need to edit to change the menu.
   - Change a price: edit the number.
   - Add an item: copy a line, paste it, change the name/price.
   - Remove an item: delete its line.
   - An item with sizes uses  sizes: { medium: 250, large: 350 }  instead of price.
   - img is a photo number from pexels.com (the number at the end of a
     photo's link). To use your OWN photo, put the file in the "images"
     folder and write  img: "images/zinger.jpg"  instead.
   Tip: after editing, change ?v=NUMBER in index.html to a new number
   so customers' phones load the new menu straight away.
   ============================================================ */

const SHOP = {
  name: "The Street Bite",
  phone: "+923034068782",
  whatsapp: "923034068782",    // digits only, no + or spaces
  address: "Jutt Chowk",
  hours: ""                    // e.g. "Open daily 12pm – 2am" (leave empty to hide)
};

/* Photo used for each category's round button at the top */
const CATEGORY_IMG = {
  deals: 6941027,
  burgers: 5474836,
  wraps: 40262789,
  sides: 12946719,
  pizza: 8753755
};

const DEALS = [
  { name: "Solo Snack",    price: 580,  img: 36863577, items: ["1 Zinger Burger", "1 Fries", "Drink 300ml"] },
  { name: "Pizza Buddy",   price: 950,  img: 11519277, items: ["1 Zinger Burger", "1 Small Pizza", "Drink 300ml"] },
  { name: "Zinger Duo",    price: 1150, img: 14537694, items: ["2 Zinger Burgers", "4 Nuggets", "Small Fries", "Drink 500ml"] },
  { name: "Pizza Pair",    price: 1499, img: 19130186, items: ["2 Small Pizzas", "1 Zinger Burger", "Drink 500ml"] },
  { name: "Squad Box",     price: 1899, img: 6941027,  items: ["3 Zinger Burgers", "1 Zinger Shawarma", "4 Nuggets", "Small Fries", "Drink 1.5 Litre"] },
  { name: "Pizza Party",   price: 2199, img: 803290,   items: ["1 Large Pizza", "1 Medium Pizza", "Drink 1.5 Litre"] },
  { name: "Double Large",  price: 2299, img: 26575528, items: ["2 Large Pizzas", "Drink 1.5 Litre"] },
  { name: "Mix Feast",     price: 2499, img: 32955837, items: ["1 Medium Pizza", "1 Small Pizza", "3 Zinger Burgers", "Drink 1.5 Litre"] },
  { name: "Zinger Squad",  price: 2499, img: 27668695, items: ["5 Zinger Burgers", "1 Paratha Roll", "1 Small Fries", "Drink 1.5 Litre"] },
  { name: "Family Feast",  price: 3899, img: 8753755,  items: ["1 Family Pizza", "1 Large Pizza", "2 Zinger Burgers", "Drink 1.5 Litre"], featured: true }
];

const BURGERS = [
  { name: "Zinger Burger",  price: 399, img: 5474836, tag: "Bestseller" },
  { name: "Weshi Burger",   price: 599, img: 6896379 },
  { name: "Mighty Burger",  price: 699, img: 8130752, note: "with cheese slice" },
  { name: "Pizza Burger",   price: 599, img: 7962694 },
  { name: "Grill Burger",   price: 599, img: 16962426 },
  { name: "Fish Burger",    price: 499, img: 11354334 },
  { name: "Chapli Burger",  price: 320, img: 32955837 },
  { name: "Chicken Burger", price: 300, img: 11354334 }
];

const WRAPS = [
  { name: "Zingeratha",          price: 450, img: 18852568 },
  { name: "Zinger Shawarma",     price: 370, img: 40262789 },
  { name: "Tikka Boti Shawarma", price: 340, img: 18177332 },
  { name: "Grill Wrap",          price: 599, img: 5779364 },
  { name: "Tortilla Wrap",       price: 599, img: 28897047 }
];

const SIDES = [
  { name: "Hot Shots",     price: 599, img: 4061475,  note: "10 pcs" },
  { name: "Chicken Wings", price: 499, img: 8862763,  note: "6 pcs" },
  { name: "Nuggets",       price: 499, img: 10183543, note: "10 pcs" },
  { name: "Fries",         sizes: { medium: 250, large: 350 }, img: 12946719 },
  { name: "Loaded Fries",  price: 700, img: 8954208 },
  { name: "Loaded Fries",  price: 799, img: 12946720, note: "with cheese" }
];

/* Pizza prices by size. Use null when a size is not available. */
const PIZZAS = [
  { name: "Chicken Fajita",       img: 8753755,  small: 549,  medium: 899,  large: 1299, family: 1799 },
  { name: "Chicken Tikka",        img: 26575528, small: 549,  medium: 899,  large: 1299, family: 1799 },
  { name: "Chicken Supreme",      img: 803290,   small: 599,  medium: 899,  large: 1399, family: 1899 },
  { name: "Malai Boti",           img: 19130186, small: 599,  medium: 950,  large: 1399, family: 1899 },
  { name: "Kabab Pizza",          img: 2271196,  small: null, medium: 999,  large: 1599, family: 2200 },
  { name: "Lasagna Pizza",        img: 3682837,  small: null, medium: 999,  large: 1600, family: 1999 },
  { name: "Crown Crust",          img: 26575528, small: null, medium: 1099, large: 1499, family: 2100 },
  { name: "Beef Pepperoni",       img: 4109073,  small: null, medium: 1199, large: 1599, family: 2499 },
  { name: "Kabab Crust",          img: 11710526, small: null, medium: 1200, large: 1600, family: 2200 },
  { name: "Extreme Double Layer", img: 803290,   small: null, medium: 1500, large: 2300, family: 3000, tag: "Hot" }
];
