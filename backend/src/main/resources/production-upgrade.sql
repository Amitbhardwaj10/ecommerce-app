-- Upgrade the original MySQL schema before Hibernate validates it.
-- Keep in_stock available to the previous release during the rollout.
SET @needs_quantity = NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = DATABASE() AND table_name = 'products' AND column_name = 'quantity'
);
SET @upgrade = IF(@needs_quantity, 'ALTER TABLE products ADD COLUMN quantity INT NULL', 'SELECT 1');
PREPARE upgrade_stmt FROM @upgrade;
EXECUTE upgrade_stmt;
DEALLOCATE PREPARE upgrade_stmt;

SET @upgrade = IF(EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = DATABASE() AND table_name = 'products' AND column_name = 'in_stock'
), 'UPDATE products SET quantity = COALESCE(in_stock, 0) WHERE quantity IS NULL', 'SELECT 1');
PREPARE upgrade_stmt FROM @upgrade;
EXECUTE upgrade_stmt;
DEALLOCATE PREPARE upgrade_stmt;

SET @upgrade = IF(EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = DATABASE() AND table_name = 'user' AND column_name = 'role'
), 'SELECT 1', 'ALTER TABLE `user` ADD COLUMN `role` ENUM(''USER'', ''ADMIN'') NOT NULL DEFAULT ''USER''');
PREPARE upgrade_stmt FROM @upgrade;
EXECUTE upgrade_stmt;
DEALLOCATE PREPARE upgrade_stmt;
