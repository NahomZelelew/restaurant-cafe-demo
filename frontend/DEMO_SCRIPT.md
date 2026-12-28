# 5-Minute Client Demo Script — Gebeta House

**Goal:** Show the client a working frontend demo of an Ethiopian restaurant website in 5 minutes. No backend, no payments, just "does it look good and does the flow work?"

---

## 1. Arrival & Home (1 min)

**Navigator:** "Welcome! This is Gebeta House — an Ethiopian restaurant in Bole, Addis Ababa. Here's the home page."

- Point out the hero text: "From first cup to last bite"
- Point out the CTA buttons: "See the menu" and "Book a table"
- Note the two package modes (basic vs standard) are controlled by an env var

---

## 2. Menu & QR Table (1 min)

**Navigator:** "Here's the menu. Every dish has a photo slot — images are provided later, so the design never breaks."

- Click a dish → the DishPanel slides up from the bottom
- Point out the "Add to order" button only appears in **standard** package mode
- Show the QR code: `?table=5` carries the table number through to checkout

---

## 3. Reservation (30 sec)

**Navigator:** "Booking a table is simple — just fill in name, phone, date, time and guests, submit, and you get a confirmation."

- Demonstrate submitting a reservation with invalid time → error message
- Show the "Request received" confirmation screen

---

## 4. Cart & Checkout (1 min)

**Navigator (in standard mode):** "This is where the order comes together."

- Click "Add to order" on a dish → cart updates
- Show cart page: items, quantities, total
- Click "Go to checkout"
- Select payment method (CASH / Telebirr / CBE Birr / Chapa)
- Note: payment is demo-only — no money moves
- Submit order → order confirmation page with order code
- Show the table number carried through from the QR

---

## 5. Admin Dashboard (30 sec, standard mode only)

**Navigator:** "For the manager, there's a simple dashboard."

- Login: `admin@demo.com` / `password123`
- Show tabs: Orders, Reservations, Menu
- Demonstrate sold-out toggle: mark a dish sold out → immediately reflected on the customer menu
- Show a new order appearing in the Orders tab after a checkout

---

## 6. What You're Seeing

**Navigator:** "Everything here is a frontend demo. Data lives in the browser's localStorage. No real payments, no real orders go to a kitchen — but the flow, the design, and the admin workflow are all functional and ready to connect to a real backend later."

---

## Quick Tips for the Client

| What to expect | What to tell the client |
|---|---|
| Images show as placeholders | "We'll add the real photos before going live. The design won't break." |
| Two package modes | "Basic = browse only. Standard = full cart + checkout + admin." |
| Admin login | "These are demo credentials. Real auth will be added later." |
| Reservation & checkout work end-to-end in the browser | "The whole path — reserve → cart → checkout → confirmation — works without a backend." |
