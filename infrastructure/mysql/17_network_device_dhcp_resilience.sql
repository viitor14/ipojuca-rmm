-- =============================================================================
-- RMM IPOJUCA - MIGRATION 17: RESILIENCIA DHCP (HOSTNAME / HOSTPORT + MAC)
-- Ciclo #72.2 | Permite cadastrar e rastrear impressoras/switches por hostname
-- e MAC address mesmo quando o DHCP troca o IP da maquina.
-- Responsavel: @dba | Idempotente e nao destrutiva (pode rodar varias vezes)
-- Uso: mysql -u <user> -p ipojuca_rmm < 17_network_device_dhcp_resilience.sql
-- =============================================================================

SET NAMES utf8mb4;
USE ipojuca_rmm;

-- Permite ip_address NULL (cadastro somente por hostname antes da 1a resolucao)
ALTER TABLE network_devices
  MODIFY COLUMN ip_address VARCHAR(45) DEFAULT NULL;

-- Adiciona coluna hostname em network_devices (idempotente via INFORMATION_SCHEMA)
SET @col_nd_host := (
  SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
   WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'network_devices' AND COLUMN_NAME = 'hostname'
);
SET @sql_nd_host := IF(
  @col_nd_host = 0,
  'ALTER TABLE network_devices ADD COLUMN hostname VARCHAR(120) DEFAULT NULL AFTER ip_address',
  'SELECT 1'
);
PREPARE stmt FROM @sql_nd_host; EXECUTE stmt; DEALLOCATE PREPARE stmt;

-- Indice unico por (unit_id, hostname) e indice por (unit_id, mac_address) para rastreamento DHCP
SET @idx_nd_host := (
  SELECT COUNT(*) FROM INFORMATION_SCHEMA.STATISTICS
   WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'network_devices' AND INDEX_NAME = 'uk_netdev_unit_hostname'
);
SET @sql_idx_host := IF(
  @idx_nd_host = 0,
  'ALTER TABLE network_devices ADD UNIQUE KEY uk_netdev_unit_hostname (unit_id, hostname)',
  'SELECT 1'
);
PREPARE stmt FROM @sql_idx_host; EXECUTE stmt; DEALLOCATE PREPARE stmt;

SET @idx_nd_mac := (
  SELECT COUNT(*) FROM INFORMATION_SCHEMA.STATISTICS
   WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'network_devices' AND INDEX_NAME = 'idx_netdev_unit_mac'
);
SET @sql_idx_mac := IF(
  @idx_nd_mac = 0,
  'ALTER TABLE network_devices ADD INDEX idx_netdev_unit_mac (unit_id, mac_address)',
  'SELECT 1'
);
PREPARE stmt FROM @sql_idx_mac; EXECUTE stmt; DEALLOCATE PREPARE stmt;

-- Adiciona printer_hostname em network_print_jobs e network_print_queue (compatibilidade hostport/WSD)
SET @col_pj_host := (
  SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
   WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'network_print_jobs' AND COLUMN_NAME = 'printer_hostname'
);
SET @sql_pj_host := IF(
  @col_pj_host = 0,
  'ALTER TABLE network_print_jobs ADD COLUMN printer_hostname VARCHAR(120) DEFAULT NULL AFTER printer_ip',
  'SELECT 1'
);
PREPARE stmt FROM @sql_pj_host; EXECUTE stmt; DEALLOCATE PREPARE stmt;

ALTER TABLE network_print_jobs
  MODIFY COLUMN printer_ip VARCHAR(45) DEFAULT NULL;

SET @col_pq_host := (
  SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
   WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'network_print_queue' AND COLUMN_NAME = 'printer_hostname'
);
SET @sql_pq_host := IF(
  @col_pq_host = 0,
  'ALTER TABLE network_print_queue ADD COLUMN printer_hostname VARCHAR(120) DEFAULT NULL AFTER printer_ip',
  'SELECT 1'
);
PREPARE stmt FROM @sql_pq_host; EXECUTE stmt; DEALLOCATE PREPARE stmt;

ALTER TABLE network_print_queue
  MODIFY COLUMN printer_ip VARCHAR(45) DEFAULT NULL;

SELECT COUNT(*) AS ativos_com_suporte_dhcp FROM network_devices;
