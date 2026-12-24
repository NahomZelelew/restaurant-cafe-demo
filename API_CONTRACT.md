# API Contract (Backend <-> Frontend)

Base URL (Local): http://localhost:5000/api

## 1. Menu Items

- **GET `/menu`** -> Returns list of all menu items:
  ```json
  [
    {
      "id": 1,
      "name": "Burger",
      "category": "Modern",
      "price": 750,
      "description": "Burger with...",
      "imageUrl": "https://example.com",
      "isAvailable": true
    }
  ]
  ```
- **POST `/menu`** (Admin) -> Creates a new menu item.
- **PUT `/menu/:id`** (Admin) -> Edits an item or toggles availability.
- **DELETE `/menu/:id`** (Admin) -> Deletes an item.

## 2. Online Orders (Standard Package)

- **POST `/orders`** -> Submits a customer order:
  ```json
  {
    "customerName": "Abebe Kebede",
    "phone": "+251911223344",
    "orderType": "Delivery",
    "address": "Bole, near Edna Mall",
    "items": [
      { "menuItemId": 1, "name": "Burger", "quantity": 2, "price": 750 }
    ],
    "totalPrice": 1500
  }
  ```
- **GET `/orders`** (Admin) -> Lists all incoming orders.

## 3. Reservations (Standard Package)

- **POST `/reservations`** -> Submits a table booking:
  ```json
  {
    "customerName": "Sara Tadesse",
    "phone": "+251922334455",
    "date": "2026-12-30",
    "time": "19:30",
    "guests": 4,
    "notes": "Window seat if possible"
  }
  ```
- **GET `/reservations`** (Admin) -> Lists all reservations.

## 4. Admin Auth

- **POST `/auth/login`** -> Body: `{ "email": "admin@demo.com", "password": "password123" }` -> Returns `{ "token": "..." }`
