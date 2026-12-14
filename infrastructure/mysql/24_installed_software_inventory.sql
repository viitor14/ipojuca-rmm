-- =============================================================================
-- RMM IPOJUCA - MIGRATION 24: INVENTARIO DE SOFTWARES INSTALADOS NAS ESTACOES
-- Ciclo #86 | Adiciona colunas de resumo (software_count, software_hash,
-- software_updated_at) em machines e cria a tabela machine_installed_software
-- para inventario de programas instalados por maquina e catalogo consolidado.
-- Responsavel: @dba | Idempotente e nao destrutiva (pode rodar varias vezes)
-- Uso: mysql -u <user> -p ipojuca_rmm < 24_installed_software_inventory.sql
-- =============================================================================

SET NAMES utf8mb4;
USE ipojuca_rmm;

-- 1. Colunas leves de resumo em machines (idempotente)
SET @col_sw_cnt := (
  SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
   WHERE TABLE_SCHEMA = DATABASE()
     AND TABLE_NAME = 'machines'
     AND COLUMN_NAME = 'software_count'
);
SET @sql_sw_cnt := IF(
  @col_sw_cnt = 0,
  'ALTER TABLE machines ADD COLUMN software_count INT UNSIGNED NOT NULL DEFAULT 0 AFTER spooler_running',
  'DO 0'
);
PREPARE stmt FROM @sql_sw_cnt; EXECUTE stmt; DEALLOCATE PREPARE stmt;

SET @col_sw_hash := (
  SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
   WHERE TABLE_SCHEMA = DATABASE()
     AND TABLE_NAME = 'machines'
     AND COLUMN_NAME = 'software_hash'
);
SET @sql_sw_hash := IF(
  @col_sw_hash = 0,
  'ALTER TABLE machines ADD COLUMN software_hash VARCHAR(64) NULL DEFAULT NULL AFTER software_count',
  'DO 0'
);
PREPARE stmt FROM @sql_sw_hash; EXECUTE stmt; DEALLOCATE PREPARE stmt;

SET @col_sw_upd := (
  SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
   WHERE TABLE_SCHEMA = DATABASE()
     AND TABLE_NAME = 'machines'
     AND COLUMN_NAME = 'software_updated_at'
);
SET @sql_sw_upd := IF(
  @col_sw_upd = 0,
  'ALTER TABLE machines ADD COLUMN software_updated_at DATETIME NULL DEFAULT NULL AFTER software_hash',
  'DO 0'
);
PREPARE stmt FROM @sql_sw_upd; EXECUTE stmt; DEALLOCATE PREPARE stmt;

-- 2. Tabela de softwares instalados por estacao
CREATE TABLE IF NOT EXISTS machine_installed_software (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  machine_id INT NOT NULL,
  software_name VARCHAR(220) NOT NULL,
  version VARCHAR(100) NULL DEFAULT NULL,
  publisher VARCHAR(180) NULL DEFAULT NULL,
  install_date VARCHAR(32) NULL DEFAULT NULL,
  size_kb INT UNSIGNED NULL DEFAULT NULL,
  install_scope ENUM('MACHINE', 'USER') NOT NULL DEFAULT 'MACHINE',
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_mis_machine FOREIGN KEY (machine_id) REFERENCES machines(id) ON DELETE CASCADE,
  INDEX idx_mis_machine (machine_id, software_name),
  INDEX idx_mis_name_pub (software_name, publisher)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
