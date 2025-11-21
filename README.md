# Apple Lite — Static Ecommerce Store (Frontend-only)

This is a fully client-side demo store written in plain HTML, CSS, and JavaScript. Everything is kept in the same folder and there is no backend. Product data is in `products.js` (sourced from Apple product pages for demo content). Images are placeholders.

Files

- `index.html` — main storefront and UI
- `styles.css` — styling for layout, cards, cart and modals
- `products.js` — product data array used by the app
- `script.js` — frontend logic (rendering, cart, checkout simulation)

How to run

Open `index.html` in your browser. For a better local test server run:

```bash
python3 -m http.server 8000
# then open http://localhost:8000 in your browser
```

Features

- Product grid with search and category filters
- Add to cart, change quantity, remove items
- Cart drawer with totals and persistence (localStorage)
- Simulated checkout: saves orders to localStorage and clears the cart

Notes and next steps

- This is a demo only — no real payments or third-party APIs are used.
- Replace placeholder images in `products.js` with real images if you have permission.
- I can add product detail pages, a cart badge animation, or a lightweight client-side router on request.

# SmartWatch Demo (HTML/CSS/JS)

This is a small, self-contained demo of a modern smartwatch UI built with plain HTML, CSS and JavaScript. It showcases a sleek watch face with widgets for digital time, date, heart rate, steps, battery and weather (simulated).

Files added:

- `index.html` — main demo page (watch UI)
- `styles.css` — styling with glassmorphism and premium gradients
- `script.js` — interactivity and simulated sensor data (BPM, steps, battery, weather)

How to run

Open `index.html` in your browser. For a better development experience you can serve it with a local static server, e.g. using Python:

```bash
python3 -m http.server 8000
# then open http://localhost:8000 in your browser
```

Or use the VS Code Live Server extension.

Notes

- The heart rate, steps, battery and weather are simulated for the demo. Clicking "Measure" will run a quick simulated measurement.
- Theme toggle switches between a dark and a light variant.
- The UI is intentionally minimal and easy to extend — add animations, real sensor integration or more widgets as needed.

Next steps (suggested):

- Add SVG micro-interactions or small charts for heart history
- Hook real sensor data (Web Bluetooth, companion phone app) for live metrics
- Add settings and complications customization
