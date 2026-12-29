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
│   └── images/            # drop photos here for local hosting
├── src/
│   ├── config/
│   │   ├── brand.js       # brand constants + package mode
│   │   └── images.js      # image URLs for menu and home page
│   ├── components/        # Navigation, Footer, SmartImage, MapEmbed, TibebBorder
│   ├── layouts/           # MainLayout (nav + footer + cart provider)
│   ├── lib/               # api.js (mock data), cart state
│   └── pages/             # Home, Menu, Reserve, Cart, Checkout, Confirmation, Admin
└── README.md
```

## Photos & Images

Images are loaded from `src/config/images.js` using Wikimedia Commons URLs (CC BY licensed, free for reuse). The `SmartImage` component shows a styled fallback if a URL fails.

### Current image URLs (Wikimedia Commons)

**Menu Items (in MOCK_MENU):**
| Item | Image URL |
|---|---|
| Ethiopian Macchiato | injera bread (placeholder) |
| Jebena Buna | [Coffee ceremony](https://commons.wikimedia.org/wiki/File:Ethiopian_coffee_ceremony_-_Addis_Ababa.jpg) |
| Spiced Ethiopian Tea | injera bread (placeholder) |
| Layered Spris Juice | injera bread (placeholder) |
| Special Beef Firfir | [Injera with stew](https://commons.wikimedia.org/wiki/File:Injera_with_eight_kinds_of_stew.jpg) |
| Chechebsa | injera bread (placeholder) |
| Ful Medames | injera bread (placeholder) |
| Rosemary Beef Tibs | injera bread (placeholder) |
| Doro Wat | injera bread (placeholder) |
| Beyaynetu | injera bread (placeholder) |
| Signature House Double Burger | injera bread (placeholder) |
| Club Sandwich | injera bread (placeholder) |

**To swap in local photos:**
1. Put images in `public/images/` (e.g., `public/images/doro-wat.jpg`)
2. Edit `src/config/images.js` to use relative paths:
   ```js
   export const IMG = {
     doroWat: 'images/doro-wat.jpg',
     // ...
   };
   ```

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
- Some dish images use placeholder injera photos (replace with real photos).
- Sample reviews, phone numbers and address are fictional.

## Sources

All images are from Wikimedia Commons, free under Creative Commons licenses:

- Ethiopian coffee ceremony - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Ethiopian_coffee_ceremony_-_Addis_Ababa.jpg) (CC BY 2.0)
- Injera with eight kinds of stew - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Injera_with_eight_kinds_of_stew.jpg) (CC BY-SA 4.0)
- Injera from ivory teff - [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Injera_from_ivory_teff.jpg) (CC BY-SA 2.0)