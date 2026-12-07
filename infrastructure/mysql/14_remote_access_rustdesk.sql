-- =============================================================================
-- RMM IPOJUCA - MIGRATION 14: ACESSO REMOTO DESASSISTIDO RUSTDESK (Ciclo #71)
-- Responsavel: @dba | Idempotente e nao destrutiva (pode rodar varias vezes)
-- Uso: mysql -u <user> -p ipojuca_rmm < 14_remote_access_rustdesk.sql
-- =============================================================================

SET NAMES utf8mb4;
USE ipojuca_rmm;

CREATE TABLE IF NOT EXISTS remote_access_config (
  id TINYINT UNSIGNED PRIMARY KEY,
  is_enabled TINYINT(1) NOT NULL DEFAULT 0,
  provider VARCHAR(24) NOT NULL DEFAULT 'RUSTDESK',
  server_host VARCHAR(120) NOT NULL DEFAULT '',
  relay_host VARCHAR(120) NOT NULL DEFAULT '',
  public_key VARCHAR(255) NOT NULL DEFAULT '',
  client_download_url VARCHAR(500) NOT NULL DEFAULT '',
  client_sha256 VARCHAR(64) NOT NULL DEFAULT '',
  auto_install_client TINYINT(1) NOT NULL DEFAULT 0,
  default_access_mode ENUM('UNATTENDED', 'DISABLED') NOT NULL DEFAULT 'UNATTENDED',
  rotate_password_after_session TINYINT(1) NOT NULL DEFAULT 1,
  updated_by_user_id INT DEFAULT NULL,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS machine_remote_access (
  machine_id INT PRIMARY KEY,
  rustdesk_id VARCHAR(32) DEFAULT NULL,
  rustdesk_installed TINYINT(1) NOT NULL DEFAULT 0,
  rustdesk_version VARCHAR(32) DEFAULT NULL,
  unattended_ready TINYINT(1) NOT NULL DEFAULT 0,
  password_ciphertext TEXT DEFAULT NULL,
  password_rotated_at DATETIME DEFAULT NULL,
  rotate_requested TINYINT(1) NOT NULL DEFAULT 0,
  last_error VARCHAR(255) DEFAULT NULL,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_machine_remote_access_machine
    FOREIGN KEY (machine_id) REFERENCES machines(id) ON DELETE CASCADE,
  INDEX idx_machine_remote_ready (unattended_ready, rustdesk_installed)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS remote_sessions (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  session_uuid CHAR(36) NOT NULL,
  machine_id INT NOT NULL,
  user_id INT DEFAULT NULL,
  user_name VARCHAR(120) NOT NULL,
  reason VARCHAR(255) DEFAULT NULL,
  status ENUM('ACTIVE', 'ENDED', 'EXPIRED') NOT NULL DEFAULT 'ACTIVE',
  started_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  ended_at DATETIME DEFAULT NULL,
  duration_seconds INT DEFAULT NULL,
  ip_address VARCHAR(45) DEFAULT NULL,
  UNIQUE KEY uk_remote_sessions_uuid (session_uuid),
  CONSTRAINT fk_remote_sessions_machine
    FOREIGN KEY (machine_id) REFERENCES machines(id) ON DELETE CASCADE,
  INDEX idx_remote_sessions_machine_time (machine_id, started_at DESC),
  INDEX idx_remote_sessions_status (status, started_at DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO remote_access_config (id, is_enabled, provider) VALUES (1, 0, 'RUSTDESK');

SELECT
  (SELECT COUNT(*) FROM remote_access_config) AS config_rows,
  (SELECT COUNT(*) FROM machine_remote_access) AS estacoes_remotas,
  (SELECT COUNT(*) FROM remote_sessions) AS sessoes_registradas;
