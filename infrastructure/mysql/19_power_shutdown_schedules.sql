-- =============================================================================
-- RMM IPOJUCA - MIGRATION 19: DESLIGAMENTO AUTOMATICO FORA DO EXPEDIENTE
-- Ciclo #75 | Agendas hierarquicas (GLOBAL/UNIT/SECTOR/MACHINE) com aviso previo
-- na bandeja, opcao de adiamento para atendimentos emergenciais, trava automatica
-- para unidades 24h (UPA/Hospital) e historico auditavel de execucoes.
-- Responsavel: @dba | Idempotente e nao destrutiva (pode rodar varias vezes)
-- Uso: mysql -u <user> -p ipojuca_rmm < 19_power_shutdown_schedules.sql
-- =============================================================================

SET NAMES utf8mb4;
USE ipojuca_rmm;

CREATE TABLE IF NOT EXISTS power_shutdown_schedules (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  scope_type ENUM('GLOBAL', 'UNIT', 'SECTOR', 'MACHINE') NOT NULL DEFAULT 'UNIT',
  unit_id INT NULL DEFAULT NULL,
  sector_id INT NULL DEFAULT NULL,
  machine_id INT NULL DEFAULT NULL,
  is_enabled TINYINT(1) NOT NULL DEFAULT 1,
  shutdown_time CHAR(5) NOT NULL DEFAULT '18:30',
  days_of_week VARCHAR(20) NOT NULL DEFAULT '1,2,3,4,5',
  action_type ENUM('SHUTDOWN', 'HIBERNATE') NOT NULL DEFAULT 'SHUTDOWN',
  warning_minutes TINYINT UNSIGNED NOT NULL DEFAULT 5,
  allow_user_defer TINYINT(1) NOT NULL DEFAULT 1,
  defer_minutes TINYINT UNSIGNED NOT NULL DEFAULT 60,
  max_defers_per_day TINYINT UNSIGNED NOT NULL DEFAULT 2,
  skip_if_active_minutes TINYINT UNSIGNED NOT NULL DEFAULT 5,
  respect_unit_24h TINYINT(1) NOT NULL DEFAULT 1,
  schedule_hash CHAR(64) NOT NULL,
  created_by VARCHAR(120) NULL DEFAULT NULL,
  updated_by VARCHAR(120) NULL DEFAULT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_pwr_sched_unit FOREIGN KEY (unit_id) REFERENCES health_units(id) ON DELETE CASCADE,
  CONSTRAINT fk_pwr_sched_sector FOREIGN KEY (sector_id) REFERENCES sectors(id) ON DELETE CASCADE,
  CONSTRAINT fk_pwr_sched_machine FOREIGN KEY (machine_id) REFERENCES machines(id) ON DELETE CASCADE,
  INDEX idx_pwr_sched_scope (scope_type, is_enabled),
  INDEX idx_pwr_sched_unit (unit_id, is_enabled)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS power_shutdown_events (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  schedule_id INT NULL DEFAULT NULL,
  machine_id INT NOT NULL,
  unit_id INT NOT NULL,
  event_type ENUM('SCHEDULED_SHUTDOWN', 'USER_DEFERRED', 'SKIPPED_24H', 'SKIPPED_ACTIVE', 'FAILED') NOT NULL,
  details VARCHAR(255) NULL DEFAULT NULL,
  occurred_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_pwr_ev_sched FOREIGN KEY (schedule_id) REFERENCES power_shutdown_schedules(id) ON DELETE SET NULL,
  CONSTRAINT fk_pwr_ev_machine FOREIGN KEY (machine_id) REFERENCES machines(id) ON DELETE CASCADE,
  CONSTRAINT fk_pwr_ev_unit FOREIGN KEY (unit_id) REFERENCES health_units(id) ON DELETE CASCADE,
  INDEX idx_pwr_ev_time (occurred_at),
  INDEX idx_pwr_ev_machine (machine_id, occurred_at)
) ENGINE=InnoDB;

SELECT COUNT(*) AS agendas_desligamento FROM power_shutdown_schedules;
