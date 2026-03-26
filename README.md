ShopDemo — Simple Static Online Store

This folder contains a small demo online store built with plain HTML, Tailwind (CDN), CSS, and JavaScript.

Files

- `index.html` — main page
- `shop.html` — products listing
- `contact.html` — contact form
- `style.css` — custom CSS (small additions to Tailwind)
- `script.js` — store logic (products, cart, localStorage)

Images

- Product images are hotlinked from Unsplash via the source API (e.g. `https://source.unsplash.com/600x400/?headphones`).

Quick local testing

1. Serve with a simple static server (recommended):

Python 3:

```bash
cd pergveeb2
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

Node (npx http-server):

```bash
cd pergveeb2
npx http-server -p 8000
# open http://localhost:8000
```

VS Code Live Server

- Install the Live Server extension
- Right-click `index.html` and choose "Open with Live Server"

Notes: Tailwind is loaded via CDN (`https://cdn.tailwindcss.com`) so no build step is required.

Deploy options

- GitHub Pages, Netlify, Vercel — see previous instructions.
