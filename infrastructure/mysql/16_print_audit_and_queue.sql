-- =============================================================================
-- RMM IPOJUCA - MIGRATION 16: AUDITORIA DE IMPRESSOES E FILA AO VIVO (Ciclo #72.1)
-- Contabiliza paginas impressas por usuario/estacao (LGPD: sem nome de documento)
-- e fila de impressao em tempo real por impressora de rede.
-- Responsavel: @dba | Idempotente e nao destrutiva (pode rodar varias vezes)
-- Uso: mysql -u <user> -p ipojuca_rmm < 16_print_audit_and_queue.sql
-- =============================================================================

SET NAMES utf8mb4;
USE ipojuca_rmm;

CREATE TABLE IF NOT EXISTS network_print_jobs (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  unit_id INT NOT NULL,
  device_id INT DEFAULT NULL,
  machine_id INT NOT NULL,
  printer_ip VARCHAR(45) NOT NULL,
  printer_name VARCHAR(100) DEFAULT NULL,
  user_name VARCHAR(80) NOT NULL,
  machine_hostname VARCHAR(80) NOT NULL,
  event_record_id BIGINT NOT NULL DEFAULT 0,
  pages INT UNSIGNED NOT NULL DEFAULT 1,
  copies SMALLINT UNSIGNED NOT NULL DEFAULT 1,
  size_bytes BIGINT UNSIGNED DEFAULT NULL,
  status ENUM('COMPLETED', 'ERROR') NOT NULL DEFAULT 'COMPLETED',
  error_message VARCHAR(255) DEFAULT NULL,
  printed_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uk_print_job_machine_rec (machine_id, event_record_id),
  CONSTRAINT fk_print_job_unit
    FOREIGN KEY (unit_id) REFERENCES health_units(id) ON DELETE CASCADE,
  CONSTRAINT fk_print_job_device
    FOREIGN KEY (device_id) REFERENCES network_devices(id) ON DELETE SET NULL,
  CONSTRAINT fk_print_job_machine
    FOREIGN KEY (machine_id) REFERENCES machines(id) ON DELETE CASCADE,
  INDEX idx_print_job_unit_ip_time (unit_id, printer_ip, printed_at DESC),
  INDEX idx_print_job_device_time (device_id, printed_at DESC),
  INDEX idx_print_job_user (unit_id, user_name, printed_at DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS network_print_queue (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  unit_id INT NOT NULL,
  device_id INT DEFAULT NULL,
  machine_id INT NOT NULL,
  printer_ip VARCHAR(45) NOT NULL,
  printer_name VARCHAR(100) DEFAULT NULL,
  spooler_job_id INT NOT NULL DEFAULT 0,
  user_name VARCHAR(80) NOT NULL,
  machine_hostname VARCHAR(80) NOT NULL,
  pages_total INT UNSIGNED NOT NULL DEFAULT 0,
  pages_printed INT UNSIGNED NOT NULL DEFAULT 0,
  job_status VARCHAR(80) NOT NULL DEFAULT 'Na fila',
  is_error TINYINT(1) NOT NULL DEFAULT 0,
  submitted_at DATETIME DEFAULT NULL,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_print_queue_unit
    FOREIGN KEY (unit_id) REFERENCES health_units(id) ON DELETE CASCADE,
  CONSTRAINT fk_print_queue_device
    FOREIGN KEY (device_id) REFERENCES network_devices(id) ON DELETE SET NULL,
  CONSTRAINT fk_print_queue_machine
    FOREIGN KEY (machine_id) REFERENCES machines(id) ON DELETE CASCADE,
  INDEX idx_print_queue_unit_ip (unit_id, printer_ip, updated_at DESC),
  INDEX idx_print_queue_machine (machine_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SELECT
  (SELECT COUNT(*) FROM network_print_jobs) AS impressoes_auditadas,
  (SELECT COUNT(*) FROM network_print_queue) AS trabalhos_em_fila;
