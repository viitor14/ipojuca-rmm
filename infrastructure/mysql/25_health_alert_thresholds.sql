-- =============================================================================
-- RMM IPOJUCA - MIGRATION 25: LIMITES CONFIGURAVEIS DE CRITICIDADE E ALERTAS
-- Ciclo #89 | Cria tabela health_alert_thresholds para permitir que o Admin N2
-- configure os limites de Atencao (WARNING) e Critico (CRITICAL) de CPU, RAM,
-- Disco, Temperatura e Spooler no painel, com persistencia e reavaliacao real.
-- Responsavel: @dba | Idempotente e nao destrutiva (pode rodar varias vezes)
-- Uso: mysql -u <user> -p ipojuca_rmm < 25_health_alert_thresholds.sql
-- =============================================================================

SET NAMES utf8mb4;
USE ipojuca_rmm;

CREATE TABLE IF NOT EXISTS health_alert_thresholds (
  id TINYINT UNSIGNED PRIMARY KEY DEFAULT 1,
  cpu_warning_pct TINYINT UNSIGNED NOT NULL DEFAULT 80,
  cpu_critical_pct TINYINT UNSIGNED NOT NULL DEFAULT 95,
  ram_warning_pct TINYINT UNSIGNED NOT NULL DEFAULT 85,
  ram_critical_pct TINYINT UNSIGNED NOT NULL DEFAULT 95,
  disk_warning_pct TINYINT UNSIGNED NOT NULL DEFAULT 85,
  disk_critical_pct TINYINT UNSIGNED NOT NULL DEFAULT 95,
  temp_warning_c TINYINT UNSIGNED NOT NULL DEFAULT 75,
  temp_critical_c TINYINT UNSIGNED NOT NULL DEFAULT 85,
  alert_on_spooler_stopped TINYINT(1) NOT NULL DEFAULT 1,
  updated_by_user_id INT NULL DEFAULT NULL,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO health_alert_thresholds (id) VALUES (1);
