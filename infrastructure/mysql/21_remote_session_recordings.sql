-- =============================================================================
-- RMM IPOJUCA - MIGRATION 21: GRAVACAO AUDITAVEL DE SESSOES REMOTAS (PAM/LGPD)
-- Ciclo #78 | Smart Frames 1-2 FPS + Timeline de Janelas Ativas + Criptografia
-- AES-256-GCM em repouso + Selo SHA-256 + Retencao automatica (30 dias / 5 GB).
-- Responsavel: @dba | Idempotente e nao destrutiva (pode rodar varias vezes)
-- Uso: mysql -u <user> -p ipojuca_rmm < 21_remote_session_recordings.sql
-- =============================================================================

SET NAMES utf8mb4;
USE ipojuca_rmm;

-- 1. Colunas de configuracao de gravacao em remote_access_config (idempotente)
SET @col_rec_en := (
  SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
   WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'remote_access_config' AND COLUMN_NAME = 'recording_enabled'
);
SET @sql_rec_en := IF(
  @col_rec_en = 0,
  'ALTER TABLE remote_access_config ADD COLUMN recording_enabled TINYINT(1) NOT NULL DEFAULT 1 AFTER rotate_password_after_session',
  'SELECT 1'
);
PREPARE stmt FROM @sql_rec_en; EXECUTE stmt; DEALLOCATE PREPARE stmt;

SET @col_rec_fps := (
  SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
   WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'remote_access_config' AND COLUMN_NAME = 'recording_fps'
);
SET @sql_rec_fps := IF(
  @col_rec_fps = 0,
  'ALTER TABLE remote_access_config ADD COLUMN recording_fps TINYINT UNSIGNED NOT NULL DEFAULT 1 AFTER recording_enabled',
  'SELECT 1'
);
PREPARE stmt FROM @sql_rec_fps; EXECUTE stmt; DEALLOCATE PREPARE stmt;

SET @col_rec_q := (
  SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
   WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'remote_access_config' AND COLUMN_NAME = 'recording_quality'
);
SET @sql_rec_q := IF(
  @col_rec_q = 0,
  'ALTER TABLE remote_access_config ADD COLUMN recording_quality TINYINT UNSIGNED NOT NULL DEFAULT 55 AFTER recording_fps',
  'SELECT 1'
);
PREPARE stmt FROM @sql_rec_q; EXECUTE stmt; DEALLOCATE PREPARE stmt;

SET @col_rec_w := (
  SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
   WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'remote_access_config' AND COLUMN_NAME = 'recording_max_width'
);
SET @sql_rec_w := IF(
  @col_rec_w = 0,
  'ALTER TABLE remote_access_config ADD COLUMN recording_max_width SMALLINT UNSIGNED NOT NULL DEFAULT 1280 AFTER recording_quality',
  'SELECT 1'
);
PREPARE stmt FROM @sql_rec_w; EXECUTE stmt; DEALLOCATE PREPARE stmt;

SET @col_rec_ret := (
  SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
   WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'remote_access_config' AND COLUMN_NAME = 'recording_retention_days'
);
SET @sql_rec_ret := IF(
  @col_rec_ret = 0,
  'ALTER TABLE remote_access_config ADD COLUMN recording_retention_days SMALLINT UNSIGNED NOT NULL DEFAULT 30 AFTER recording_max_width',
  'SELECT 1'
);
PREPARE stmt FROM @sql_rec_ret; EXECUTE stmt; DEALLOCATE PREPARE stmt;

SET @col_rec_mb := (
  SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
   WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'remote_access_config' AND COLUMN_NAME = 'recording_max_storage_mb'
);
SET @sql_rec_mb := IF(
  @col_rec_mb = 0,
  'ALTER TABLE remote_access_config ADD COLUMN recording_max_storage_mb INT UNSIGNED NOT NULL DEFAULT 5120 AFTER recording_retention_days',
  'SELECT 1'
);
PREPARE stmt FROM @sql_rec_mb; EXECUTE stmt; DEALLOCATE PREPARE stmt;

SET @col_rec_ban := (
  SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
   WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'remote_access_config' AND COLUMN_NAME = 'recording_show_banner'
);
SET @sql_rec_ban := IF(
  @col_rec_ban = 0,
  'ALTER TABLE remote_access_config ADD COLUMN recording_show_banner TINYINT(1) NOT NULL DEFAULT 1 AFTER recording_max_storage_mb',
  'SELECT 1'
);
PREPARE stmt FROM @sql_rec_ban; EXECUTE stmt; DEALLOCATE PREPARE stmt;

-- 2. Tabela imutavel de metadados e custodia das gravacoes de sessoes remotas
CREATE TABLE IF NOT EXISTS remote_session_recordings (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  session_uuid CHAR(36) NOT NULL,
  machine_id INT NOT NULL,
  user_id INT DEFAULT NULL,
  operator_name VARCHAR(120) NOT NULL,
  hostname VARCHAR(120) DEFAULT NULL,
  machine_ip VARCHAR(45) DEFAULT NULL,
  status ENUM('RECORDING', 'READY', 'EMPTY', 'EXPIRED_PURGED', 'ERROR') NOT NULL DEFAULT 'RECORDING',
  fps TINYINT UNSIGNED NOT NULL DEFAULT 1,
  frame_count INT UNSIGNED NOT NULL DEFAULT 0,
  duration_seconds INT UNSIGNED NOT NULL DEFAULT 0,
  file_size_bytes BIGINT UNSIGNED NOT NULL DEFAULT 0,
  encryption_algo VARCHAR(24) NOT NULL DEFAULT 'AES-256-GCM',
  sha256_hash CHAR(64) DEFAULT NULL,
  storage_driver VARCHAR(24) NOT NULL DEFAULT 'LOCAL_ENC',
  storage_key VARCHAR(255) DEFAULT NULL,
  window_events_json JSON DEFAULT NULL,
  started_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  finalized_at DATETIME DEFAULT NULL,
  retention_until DATETIME DEFAULT NULL,
  purged_at DATETIME DEFAULT NULL,
  UNIQUE KEY uk_rec_session_uuid (session_uuid),
  CONSTRAINT fk_rec_machine FOREIGN KEY (machine_id) REFERENCES machines(id) ON DELETE CASCADE,
  INDEX idx_rec_machine_time (machine_id, started_at DESC),
  INDEX idx_rec_status_retention (status, retention_until)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SELECT COUNT(*) AS total_gravacoes_remotas FROM remote_session_recordings;
