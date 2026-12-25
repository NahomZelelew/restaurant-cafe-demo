CREATE DATABASE IF NOT EXISTS restaurant_cafe_db
CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE restaurant_cafe_db;
SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS admins (
  id           INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  email         VARCHAR(191) NOT NULL,
  password_hash VARCHAR(255) NOT NULL, role  ENUM('superadmin','manager') NOT NULL DEFAULT'manager',
  created_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_admins_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS menu_items (
  id           INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name         VARCHAR(150) NOT NULL,
  category     VARCHAR(80) NOT NULL,
  price        DECIMAL(10,2) UNSIGNED NOT NULL,
  description  TEXT NULL,
  image_url    VARCHAR(500) NULL,
  is_available BOOLEAN NOT NULL DEFAULT TRUE,
  created_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT chk_menu_price CHECK (price >= 0),
  KEY idx_menu_category_available (category, is_available)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS orders (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  order_code    VARCHAR(20) NOT NULL,
  customer_name VARCHAR(120) NOT NULL,
  phone         VARCHAR(20) NOT NULL,
  order_type    ENUM('Delivery','Pickup','Dine-in') NOT NULL,
  table_number  INT UNSIGNED NULL,
  address       VARCHAR(255) NULL,
  total_price   DECIMAL(10,2) UNSIGNED NOT NULL,
  status        ENUM('PENDING','PREPARING','READY','COMPLETED','CANCELLED') NOT NULL DEFAULT 'PENDING',
  created_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_orders_code (order_code),
  CONSTRAINT chk_orders_total CHECK (total_price >= 0),
  KEY idx_orders_status_created (status, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS order_items (
  id                 INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  order_id           INT UNSIGNED NOT NULL,
  menu_item_id       INT UNSIGNED NOT NULL,
  item_name_snapshot VARCHAR(150) NOT NULL,
  quantity           INT UNSIGNED NOT NULL,
  unit_price         DECIMAL(10,2) UNSIGNED NOT NULL,
  CONSTRAINT chk_order_items_quantity CHECK (quantity > 0),
  CONSTRAINT chk_order_items_price CHECK (unit_price >= 0),
  KEY idx_order_items_order (order_id),
  KEY idx_order_items_menu (menu_item_id),
  CONSTRAINT fk_order_items_order FOREIGN KEY (order_id)
    REFERENCES orders (id) ON DELETE CASCADE,
  CONSTRAINT fk_order_items_menu FOREIGN KEY (menu_item_id)
    REFERENCES menu_items (id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS reservations (
  id               INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  customer_name    VARCHAR(120) NOT NULL,
  phone            VARCHAR(20) NOT NULL,
  reservation_date DATE NOT NULL,
  reservation_time TIME NOT NULL,
  guests           INT UNSIGNED NOT NULL,
  notes            TEXT NULL,
  status           ENUM('PENDING','CONFIRMED','CANCELLED','COMPLETED') NOT NULL DEFAULT 'PENDING',
  created_at       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT chk_reservations_guests CHECK (guests > 0),
  KEY idx_reservations_date_status (reservation_date, status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO menu_items (name, category, price, description)
SELECT seed.name, seed.category, seed.price, seed.description
FROM (
  SELECT 'Ethiopian Macchiato' AS name, 'Hot Drinks' AS category, 60.00 AS price,'Espresso from Ethiopian beans topped with steamed milk' AS description
  UNION ALL SELECT 'Special Firfir', 'Breakfast', 220.00, 'Torn injera tossed in berbere sauce, served with egg'
  UNION ALL SELECT 'Beef Tibs', 'Main Dishes', 450.00, 'Sautéed beef with onion, rosemary and green pepper, served with injera'
  UNION ALL SELECT 'Avocado Juice', 'Cold Drinks', 150.00, 'Fresh blended avocado with lime'
) AS seed
WHERE NOT EXISTS (SELECT 1 FROM menu_items m WHERE m.name = seed.name);
