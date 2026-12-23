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

CREATE TABLE IF NOT EXISTS refresh_tokens (
    id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    token VARCHAR(1024) CHARACTER SET ascii COLLATE ascii_bin NOT NULL UNIQUE,
    expiry_date TIMESTAMP(6) NOT NULL,
    user_id BIGINT NOT NULL,
    CONSTRAINT fk_refresh_token_user FOREIGN KEY (user_id) REFERENCES `user` (id)
);
