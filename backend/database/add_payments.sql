-- Adds Chapa payment tracking to `orders`.
ALTER TABLE orders
  ADD COLUMN IF NOT EXISTS payment_status
    ENUM('UNPAID','PENDING','PAID','FAILED') NOT NULL DEFAULT 'UNPAID',
  ADD COLUMN IF NOT EXISTS payment_method
    ENUM('CASH','CHAPA') NOT NULL DEFAULT 'CASH',
  ADD COLUMN IF NOT EXISTS chapa_tx_ref
    VARCHAR(64) NULL UNIQUE;
