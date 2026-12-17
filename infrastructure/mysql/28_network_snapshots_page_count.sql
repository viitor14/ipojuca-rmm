-- =============================================================================
-- RMM IPOJUCA - MIGRATION 28: HISTORICO DE CONTADOR SNMP DE PAGINAS
-- Ciclo #96 | Adiciona coluna page_count BIGINT UNSIGNED NULL em
-- network_device_snapshots para calcular delta real de paginas impressas por
-- impressora/unidade no periodo (via SNMP), complementando os eventos 307/372.
-- Responsavel: @dba | Idempotente e nao destrutiva (pode rodar varias vezes)
-- Uso: mysql -u <user> -p ipojuca_rmm < 28_network_snapshots_page_count.sql
-- =============================================================================

SET NAMES utf8mb4;
USE ipojuca_rmm;

SET @col_snap_page_count := (
  SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
   WHERE TABLE_SCHEMA = DATABASE()
     AND TABLE_NAME = 'network_device_snapshots'
     AND COLUMN_NAME = 'page_count'
);
SET @sql_snap_page_count := IF(
  @col_snap_page_count = 0,
  'ALTER TABLE network_device_snapshots ADD COLUMN page_count BIGINT UNSIGNED NULL DEFAULT NULL AFTER battery_pct',
  'DO 0'
);
PREPARE stmt FROM @sql_snap_page_count; EXECUTE stmt; DEALLOCATE PREPARE stmt;
