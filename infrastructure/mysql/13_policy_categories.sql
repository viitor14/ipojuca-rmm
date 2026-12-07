-- =============================================================================
-- RMM IPOJUCA - MIGRATION 13: CATEGORIAS EDITAVEIS DE SITES (Ciclo #70.2)
-- Responsavel: @dba | Idempotente e nao destrutiva (pode rodar varias vezes)
-- Uso: mysql -u <user> -p ipojuca_rmm < 13_policy_categories.sql
-- =============================================================================

SET NAMES utf8mb4;
USE ipojuca_rmm;

CREATE TABLE IF NOT EXISTS endpoint_policy_categories (
  category_key VARCHAR(32) PRIMARY KEY,
  label VARCHAR(80) NOT NULL,
  description VARCHAR(255) DEFAULT NULL,
  domains JSON NOT NULL,
  is_system TINYINT(1) NOT NULL DEFAULT 0,
  updated_by_user_id INT DEFAULT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_policy_categories_system (is_system, label)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SELECT COUNT(*) AS categorias_cadastradas FROM endpoint_policy_categories;
