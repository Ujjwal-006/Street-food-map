# Ujjwal — Nagpur Street-Food Map

A minimal, mobile-friendly, black-and-white interactive street-food guide featuring Nagpur's top 10 spots and what to order at each.

## Editing Any Text or Spots

All visible copy—header name, hero title, labels, descriptions, dishes, timings, and map coordinates—lives in a single file:

- **`content.js`**

To edit:
1. Open `content.js` in any editor (VS Code, Notepad, etc.).
2. Update any string inside `"..."` quotes, or reorder/edit objects in the `spots` array.
3. Save `content.js` and refresh `index.html` in your browser.

### Finding Exact Pin Coordinates
1. Open Google Maps and right-click the exact stall or corner.
2. Click the latitude/longitude numbers at the top of the menu to copy them (e.g., `21.1467, 79.0982`).
3. Paste them into `lat` and `lng` for that spot in `content.js`.

## Previewing Locally

- **Quickest way:** Double-click `index.html` to open it directly in your browser.
- **With a local server (recommended for phone preview on the same Wi-Fi):**
  ```powershell
  python -m http.server 8080
  ```
  Then open `http://localhost:8080` on your computer (or `http://<your-computer-ip>:8080` on your phone).

## Publishing Online

Because this app has zero build steps, you can upload the folder (`index.html`, `styles.css`, `app.js`, `content.js`) directly to **GitHub Pages**, **Netlify Drop**, or **Cloudflare Pages**.
