# The Street Bite — Online Menu

A mobile menu and ordering website (plain HTML, CSS and JavaScript). Customers scan a QR code, add items to a cart, and send the order to the shop on WhatsApp.

## Files
- `index.html` — the page structure (header, tabs, sections, buttons)
- `style.css`  — colours, fonts, layout, animations
- `data.js`    — ALL menu items and prices. Edit this one to change the menu.
- `script.js`  — reads data.js and builds the page; cart, sizes, WhatsApp order message, search, tab highlight

## Put it online with GitHub Pages (free)
1. Sign in at github.com → New repository → name it `street-bite-menu` → Public → Create.
2. Click "uploading an existing file", drag in the 4 files above, Commit changes.
3. Settings → Pages → Source: "Deploy from a branch" → Branch: `main`, folder `/ (root)` → Save.
4. Wait 1–2 minutes. Your menu is at: https://msarmad010.github.io/street-bite-menu/
5. Make a QR code of that link and print it for the tables.

## Changing a price later
Open `data.js` on GitHub → pencil icon → change the number → Commit. The site updates in about a minute.
The QR code never changes, because the link stays the same.
