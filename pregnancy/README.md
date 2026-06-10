# 🍼 Nestling — Pregnancy Product Finder

A mobile-first web app that helps you find the **best products to buy at every stage of your pregnancy**, personalized to your week and trimester.

It's a fully self-contained, installable Progressive Web App (PWA) — no build step, no backend, no accounts. Open it on your phone and add it to your home screen for an app-like experience that even works offline.

## ✨ Features

- **Personalized "For You" feed** — set how far along you are and get product picks tailored to your trimester, plus a sweet week-by-week "size of your baby" tracker.
- **Smart recommendations** — products are scored by what's relevant *now* and what's worth prepping for *next*.
- **Browse by category** — Health & Supplements, Maternity Wear, Skincare & Body, Sleep & Comfort, Feeding & Nursing, Nursery & Gear, Hospital Bag, and Postpartum Care.
- **Search & filter** — search by name/brand and filter by category or trimester.
- **Editorial guidance** — every product includes *why it's worth it for you*, what makes it good, and honest safety notes.
- **Essentials checklist** — a stage-by-stage checklist of what to gather, with progress tracking.
- **Saved wishlist** — heart anything to build your own list. Everything persists locally on your device.
- **Find it online** — jumps to a web search so you can compare prices and retailers.

## 🩺 Safety first

Nestling shares **general product ideas, not medical advice**. Supplement needs and safe skincare ingredients vary from person to person, so each relevant item includes a reminder to check with your doctor or midwife. Nestling is not a store and doesn't sell anything — prices are typical US ranges shown for guidance only.

## 🚀 Run it

It's just static files. Any static server works:

```bash
cd pregnancy
python3 -m http.server 8000
# then open http://localhost:8000
```

Or open `index.html` directly (the service worker / offline mode only activates when served over http/https).

### Install on your phone

1. Open the app's URL in your mobile browser.
2. **iOS Safari:** Share → *Add to Home Screen*.
3. **Android Chrome:** menu → *Install app* / *Add to Home Screen*.

## 🗂️ Project structure

| File | Purpose |
|------|---------|
| `index.html` | App shell, layout, and all styling |
| `data.js` | Curated product database, categories, week-size data, checklist |
| `app.js` | App logic: rendering, navigation, state, personalization |
| `manifest.webmanifest` | PWA metadata (name, icon, theme) |
| `sw.js` | Service worker for offline caching |

## 🛠️ Customizing

All products live in `PRODUCTS` in `data.js`. Each entry is plain data:

```js
{
  id, cat, emoji, name, brand, price, rating, reviews,
  tri: [1,2,3],         // trimesters when most relevant
  tags: ["Editor's pick"],
  why,                  // one-line personalized reason
  pros: [...],          // detail bullets
  safety                // optional caution note
}
```

Add, edit, or remove entries and the whole app updates automatically.
