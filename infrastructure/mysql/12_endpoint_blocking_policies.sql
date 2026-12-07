-- =============================================================================
-- RMM IPOJUCA - MIGRATION 12: POLITICAS DE BLOQUEIO DE SITES E PROGRAMAS (Ciclo #70)
-- Responsavel: @dba | Idempotente e nao destrutiva (pode rodar varias vezes)
-- Uso: mysql -u <user> -p ipojuca_rmm < 12_endpoint_blocking_policies.sql
-- =============================================================================

SET NAMES utf8mb4;
USE ipojuca_rmm;

CREATE TABLE IF NOT EXISTS endpoint_policies (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  description VARCHAR(255) DEFAULT NULL,
  scope_type ENUM('GLOBAL', 'UNIT', 'SECTOR', 'MACHINE') NOT NULL DEFAULT 'GLOBAL',
  scope_id INT DEFAULT NULL,
  is_enabled TINYINT(1) NOT NULL DEFAULT 1,
  block_categories JSON NOT NULL,
  blocked_domains JSON NOT NULL,
  allowed_domains JSON NOT NULL,
  blocked_apps JSON NOT NULL,
  allowed_apps JSON NOT NULL,
  enforce_browser_policies TINYINT(1) NOT NULL DEFAULT 1,
  enforce_hosts_file TINYINT(1) NOT NULL DEFAULT 1,
  enforce_process_guard TINYINT(1) NOT NULL DEFAULT 1,
  created_by_user_id INT DEFAULT NULL,
  updated_by_user_id INT DEFAULT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_endpoint_policies_scope (scope_type, scope_id, is_enabled),
  INDEX idx_endpoint_policies_enabled (is_enabled, updated_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS machine_policy_status (
  machine_id INT PRIMARY KEY,
  applied_policy_hash VARCHAR(64) DEFAULT NULL,
  applied_at DATETIME DEFAULT NULL,
  sync_status ENUM('PENDING', 'APPLIED', 'ERROR') NOT NULL DEFAULT 'PENDING',
  last_error VARCHAR(255) DEFAULT NULL,
  blocked_sites_count INT NOT NULL DEFAULT 0,
  blocked_apps_count INT NOT NULL DEFAULT 0,
  blocked_events_total INT NOT NULL DEFAULT 0,
  last_blocked_event VARCHAR(255) DEFAULT NULL,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_machine_policy_status_machine
    FOREIGN KEY (machine_id) REFERENCES machines(id) ON DELETE CASCADE,
  INDEX idx_machine_policy_sync (sync_status, updated_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SELECT
  (SELECT COUNT(*) FROM endpoint_policies) AS politicas_cadastradas,
  (SELECT COUNT(*) FROM machine_policy_status) AS estacoes_rastreadas;
