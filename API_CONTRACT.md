# API Contract (Backend <-> Frontend)

Base URL (Local): `http://localhost:5000/api`
All responses follow `{ "success": true, "data": ... }` (or `{ "success": false, "message": "..." }` on errors).

## 1. Health Check

- **GET `/health`** -> `{ "status": "ok", "database": "connected", "uptime": 123.45 }`

## 2. Admin Auth

- **POST `/auth/login`**
  - Body: `{ "email": "admin@demo.com", "password": "password123" }`
  - Response (`200`): `{ "success": true, "token": "<JWT>" }`
  - _Note: Send `Authorization: Bearer <JWT>` header for all `(Admin)` routes below._

## 3. Menu Items

- **GET `/menu`** (Optional query: `?category=Hot%20Drinks&available=true`)
  - Response (`200`): `{ "success": true, "count": 4, "data": [{ "id": 1, "name": "Ethiopian Macchiato", "category": "Hot Drinks", "price": 60, "description": "...", "imageUrl": null, "isAvailable": true }] }`
- **POST `/menu`** _(Admin)_ -> Body: `{ "name", "category", "price", "description"?, "imageUrl"?, "isAvailable"? }` -> `201`
- **PUT `/menu/:id`** _(Admin)_ -> Partial body (e.g. `{ "isAvailable": false, "price": 75 }`) -> `200`
- **DELETE `/menu/:id`** _(Admin)_ -> `200` (Returns `409` if item has past orders; toggle `isAvailable: false` instead)

## 4. Orders (Delivery, Pickup & QR Dine-in)

- **POST `/orders`** -> Submits an order (Server calculates `totalPrice` securely from DB):
  - _Delivery:_ `{ "customerName": "Abebe Kebede", "phone": "+251911223344", "orderType": "Delivery", "address": "Bole, near Edna Mall", "items": [{ "menuItemId": 1, "quantity": 2 }] }`
  - _Dine-in (QR Table Scan):_ `{ "customerName": "Abebe Kebede", "phone": "+251911223344", "orderType": "Dine-in", "tableNumber": 5, "items": [{ "menuItemId": 1, "quantity": 2 }] }`
  - _Pickup:_ `{ "customerName": "Abebe Kebede", "phone": "+251911223344", "orderType": "Pickup", "items": [{ "menuItemId": 1, "quantity": 2 }] }`
  - Response (`201`): `{ "success": true, "data": { "id": 1, "orderCode": "ORD-A1B2C3", "status": "PENDING", "totalPrice": "120.00", "items": [...] } }`
- **GET `/orders`** _(Admin)_ (Optional query: `?status=PENDING`) -> Lists all orders with nested `items`.
- **PATCH `/orders/:id/status`** _(Admin)_ -> Body: `{ "status": "PREPARING" }` (`PENDING` | `PREPARING` | `READY` | `COMPLETED` | `CANCELLED`)

## 5. Table Reservations

- **POST `/reservations`** -> Body: `{ "customerName": "Sara Tadesse", "phone": "+251922334455", "date": "2026-12-30", "time": "19:30", "guests": 4, "notes": "Window seat" }` -> `201`
- **GET `/reservations`** _(Admin)_ (Optional query: `?date=2026-12-30&status=PENDING`) -> `200`
- **PATCH `/reservations/:id/status`** _(Admin)_ -> Body: `{ "status": "CONFIRMED" }` (`PENDING` | `CONFIRMED` | `CANCELLED` | `COMPLETED`)

## 6. Table QR Code Generator

- **GET `/qr/:tableNumber`** _(Admin)_ -> Returns `{ "success": true, "tableNumber": 5, "targetUrl": "http://localhost:5173/menu?table=5", "qrDataUrl": "data:image/png;base64,..." }`
- **GET `/qr/:tableNumber?format=png`** _(Admin)_ -> Downloads printable high-res PNG QR sticker (`table-5-qr.png`).

## 7. Payments (Chapa & Demo Simulator)

- **POST `/payments/chapa/init`** -> Body: `{ "orderCode": "ORD-UXZ9CV", "email": "customer@example.com" }` -> Returns `{ "success": true, "checkoutUrl": "...", "txRef": "..." }`
- **GET `/payments/chapa/verify/:txRef`** -> Verifies Chapa payment and marks order `PAID`.
- **POST `/payments/demo/pay`** _(Dev/Demo Mode)_ -> Body: `{ "orderCode": "ORD-UXZ9CV", "provider": "TELEBIRR" }` (`TELEBIRR` | `CBE_BIRR` | `CHAPA`) -> Immediately marks order `PAID`.
