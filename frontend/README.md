# Gebeta House — Client Demo (Frontend Only)

A frontend-only demo website for **Gebeta House (ገበታ)**, a fictional Ethiopian restaurant & café in Bole, Addis Ababa.

**This demo does not talk to a real backend.** All data (menu, orders, reservations, admin) is mocked in the browser and stored in `localStorage`. No money moves, no emails are sent, and every phone number/address is sample data.

## Quick start

```bash
cd frontend
npm install
npm run dev
```

Open the printed URL (usually `http://localhost:5173`).

## Package modes

The site has two demo "packages" controlled by `VITE_PACKAGE`:

| Mode | What the client sees |
|---|---|
| `basic` | Home, menu (browse only), book a table |
| `standard` | Everything above **plus** cart, checkout, order confirmation, and an admin dashboard |

Set it in `.env` (see `.env.example`):

```
VITE_PACKAGE=standard
VITE_USE_MOCKS=true
VITE_API_URL=http://localhost:5000/api
```

- `VITE_PACKAGE` — `basic` or `standard`. Anything else fails at startup and at build time.
- `VITE_USE_MOCKS` — `true` uses in-browser mock data (demo default).
- `VITE_API_URL` — where the real backend *would* live; unused while mocks are on.

Switching modes requires a dev-server restart.

## Demo logins & sample data

- **Admin dashboard** (`/admin`, standard mode only): `admin@demo.com` / `password123`
- Orders and reservations you place as a customer appear in the admin dashboard instantly.
- The sold-out toggle in the admin **Menu** tab is reflected on the customer menu.

## What's mocked (and how)

- Menu items, orders, reservations: stored in `localStorage` under `mock_menu`, `mock_orders`, `mock_reservations`.
- Cart: `gebeta_cart` in `localStorage`.
- Payments (Telebirr / CBE Birr / Chapa): demo buttons only — `payDemo` just flips `paymentStatus` to `PAID`.
- Dine-in table numbers come from a `?table=N` URL parameter (simulating a QR-code scan).

## Project structure

```
frontend/
├── netlify.toml           # SPA redirects for Netlify
├── public/
│   ├── favicon.svg
│   └── images/            # drop photos here (see below)
└── src/
    ├── components/        # Navigation, Footer, SmartImage, MapEmbed, TibebBorder
    ├── config/brand.js    # brand constants + package mode
    ├── layouts/           # MainLayout (nav + footer + cart provider)
    ├── lib/               # api.js (mock data), cart state
    └── pages/             # Home, Menu, Reserve, Cart, Checkout, Confirmation, Admin
```

## Photos

Photo slots use a `SmartImage` component: if an image file is missing it falls back to a labelled placeholder instead of a broken image, so the demo never looks broken.

Drop photos into `public/images/` with these names to fill every slot:

**Dishes** (referenced in `src/lib/api.js` → `MOCK_MENU`):
- `macchiato.jpg`, `jebena-buna.jpg`, `shai.jpg`, `spris.jpg`
- `beef-firfir.jpg`, `chechebsa.jpg`, `ful-medames.jpg`
- `beef-tibs.jpg`, `doro-wat.jpg`, `beyaynetu.jpg`
- `burger.jpg`, `club-sandwich.jpg`

**Home page** (referenced in `src/pages/HomePage.jsx`): hero, ceremony, story, gallery, and favorites slots.

> Update `imageUrl` values in `src/lib/api.js` and pass `src` in `HomePage.jsx` once real filenames are final.

## Build & deploy (Netlify)

```bash
npm run lint   # ESLint
npm run build  # production build → dist/
```

`netlify.toml` is preconfigured:
- Build command: `npm run build`
- Publish directory: `dist`
- SPA redirect: all routes serve `index.html`, so refreshing `/menu` works.

Set these environment variables in Netlify (Site settings → Environment variables):

| Variable | Value |
|---|---|
| `VITE_PACKAGE` | `basic` or `standard` |
| `VITE_USE_MOCKS` | `true` |
| `VITE_API_URL` | any placeholder, e.g. `https://api.example.com` |

## Known demo limitations

- No real authentication, payments, email, or SMS.
- Admin "login" is a hard-coded demo credential check.
- Data resets when the browser's localStorage is cleared.
- Sample reviews, phone numbers and address are fictional.
