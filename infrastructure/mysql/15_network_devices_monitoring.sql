-- =============================================================================
-- RMM IPOJUCA - MIGRATION 15: MONITORAMENTO DE ATIVOS DE REDE (Ciclo #72)
-- Switches, Impressoras, Roteadores, Access Points e Nobreaks via Sonda Local
-- Responsavel: @dba | Idempotente e nao destrutiva (pode rodar varias vezes)
-- Uso: mysql -u <user> -p ipojuca_rmm < 15_network_devices_monitoring.sql
-- =============================================================================

SET NAMES utf8mb4;
USE ipojuca_rmm;

CREATE TABLE IF NOT EXISTS unit_probe_settings (
  unit_id INT PRIMARY KEY,
  probe_mode ENUM('AUTO', 'PINNED') NOT NULL DEFAULT 'AUTO',
  preferred_machine_id INT DEFAULT NULL,
  subnet_cidr VARCHAR(32) DEFAULT NULL,
  default_snmp_community_enc TEXT DEFAULT NULL,
  updated_by_user_id INT DEFAULT NULL,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_unit_probe_unit
    FOREIGN KEY (unit_id) REFERENCES health_units(id) ON DELETE CASCADE,
  CONSTRAINT fk_unit_probe_machine
    FOREIGN KEY (preferred_machine_id) REFERENCES machines(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS network_devices (
  id INT AUTO_INCREMENT PRIMARY KEY,
  unit_id INT NOT NULL,
  sector_id INT DEFAULT NULL,
  name VARCHAR(80) NOT NULL,
  device_type ENUM('PRINTER', 'SWITCH', 'ROUTER', 'ACCESS_POINT', 'UPS', 'OTHER') NOT NULL DEFAULT 'PRINTER',
  ip_address VARCHAR(45) NOT NULL,
  mac_address VARCHAR(24) DEFAULT NULL,
  vendor VARCHAR(64) DEFAULT NULL,
  model VARCHAR(100) DEFAULT NULL,
  serial_number VARCHAR(80) DEFAULT NULL,
  management_url VARCHAR(255) DEFAULT NULL,
  notes VARCHAR(255) DEFAULT NULL,
  check_mode ENUM('AUTO', 'PING_SNMP', 'PING_TCP', 'PING_ONLY') NOT NULL DEFAULT 'AUTO',
  tcp_ports_json JSON DEFAULT NULL,
  snmp_enabled TINYINT(1) NOT NULL DEFAULT 1,
  snmp_version ENUM('2c', '1') NOT NULL DEFAULT '2c',
  snmp_port SMALLINT UNSIGNED NOT NULL DEFAULT 161,
  snmp_community_enc TEXT DEFAULT NULL,
  poll_interval_sec SMALLINT UNSIGNED NOT NULL DEFAULT 60,
  toner_warn_pct TINYINT UNSIGNED NOT NULL DEFAULT 15,
  toner_crit_pct TINYINT UNSIGNED NOT NULL DEFAULT 5,
  maintenance_mode TINYINT(1) NOT NULL DEFAULT 0,
  is_enabled TINYINT(1) NOT NULL DEFAULT 1,
  sync_approved_printer TINYINT(1) NOT NULL DEFAULT 0,
  health_status ENUM('ONLINE', 'WARNING', 'CRITICAL', 'OFFLINE', 'UNKNOWN') NOT NULL DEFAULT 'UNKNOWN',
  status_reason VARCHAR(255) DEFAULT NULL,
  latency_ms INT DEFAULT NULL,
  packet_loss_pct TINYINT UNSIGNED DEFAULT NULL,
  consecutive_failures SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  uptime_seconds BIGINT UNSIGNED DEFAULT NULL,
  sys_name VARCHAR(120) DEFAULT NULL,
  sys_descr VARCHAR(255) DEFAULT NULL,
  metrics_json JSON DEFAULT NULL,
  last_probe_machine_id INT DEFAULT NULL,
  last_checked_at DATETIME DEFAULT NULL,
  last_online_at DATETIME DEFAULT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uk_netdev_unit_ip (unit_id, ip_address),
  CONSTRAINT fk_netdev_unit
    FOREIGN KEY (unit_id) REFERENCES health_units(id) ON DELETE CASCADE,
  CONSTRAINT fk_netdev_sector
    FOREIGN KEY (sector_id) REFERENCES sectors(id) ON DELETE SET NULL,
  CONSTRAINT fk_netdev_probe_machine
    FOREIGN KEY (last_probe_machine_id) REFERENCES machines(id) ON DELETE SET NULL,
  INDEX idx_netdev_unit_status (unit_id, is_enabled, health_status),
  INDEX idx_netdev_sector (sector_id),
  INDEX idx_netdev_type (device_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS network_device_snapshots (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  device_id INT NOT NULL,
  health_status ENUM('ONLINE', 'WARNING', 'CRITICAL', 'OFFLINE', 'UNKNOWN') NOT NULL,
  latency_ms INT DEFAULT NULL,
  min_toner_pct TINYINT UNSIGNED DEFAULT NULL,
  ports_up SMALLINT UNSIGNED DEFAULT NULL,
  ports_total SMALLINT UNSIGNED DEFAULT NULL,
  battery_pct TINYINT UNSIGNED DEFAULT NULL,
  recorded_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_netdev_snap_device
    FOREIGN KEY (device_id) REFERENCES network_devices(id) ON DELETE CASCADE,
  INDEX idx_netdev_snap_device_time (device_id, recorded_at DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS network_device_alerts (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  device_id INT NOT NULL,
  unit_id INT NOT NULL,
  incident_key VARCHAR(120) NOT NULL,
  severity ENUM('WARNING', 'CRITICAL', 'OFFLINE') NOT NULL,
  alert_type ENUM('OFFLINE', 'TONER_LOW', 'TONER_CRITICAL', 'PRINTER_ERROR', 'UPS_ON_BATTERY', 'UPS_BATTERY_LOW', 'HIGH_LATENCY') NOT NULL,
  message VARCHAR(255) NOT NULL,
  status ENUM('OPEN', 'ACKNOWLEDGED', 'RESOLVED') NOT NULL DEFAULT 'OPEN',
  external_ticket_id VARCHAR(80) DEFAULT NULL,
  opened_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  acknowledged_at DATETIME DEFAULT NULL,
  acknowledged_by VARCHAR(120) DEFAULT NULL,
  resolved_at DATETIME DEFAULT NULL,
  CONSTRAINT fk_netdev_alert_device
    FOREIGN KEY (device_id) REFERENCES network_devices(id) ON DELETE CASCADE,
  CONSTRAINT fk_netdev_alert_unit
    FOREIGN KEY (unit_id) REFERENCES health_units(id) ON DELETE CASCADE,
  INDEX idx_netdev_alert_active (device_id, alert_type, status),
  INDEX idx_netdev_alert_unit_status (unit_id, status, opened_at DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS network_discovered_devices (
  id INT AUTO_INCREMENT PRIMARY KEY,
  unit_id INT NOT NULL,
  ip_address VARCHAR(45) NOT NULL,
  mac_address VARCHAR(24) DEFAULT NULL,
  suggested_type ENUM('PRINTER', 'SWITCH', 'ROUTER', 'ACCESS_POINT', 'UPS', 'OTHER') NOT NULL DEFAULT 'OTHER',
  hostname_hint VARCHAR(120) DEFAULT NULL,
  vendor VARCHAR(64) DEFAULT NULL,
  model VARCHAR(100) DEFAULT NULL,
  open_ports_json JSON DEFAULT NULL,
  snmp_responsive TINYINT(1) NOT NULL DEFAULT 0,
  discovered_by_machine_id INT DEFAULT NULL,
  last_seen_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uk_netdisc_unit_ip (unit_id, ip_address),
  CONSTRAINT fk_netdisc_unit
    FOREIGN KEY (unit_id) REFERENCES health_units(id) ON DELETE CASCADE,
  CONSTRAINT fk_netdisc_machine
    FOREIGN KEY (discovered_by_machine_id) REFERENCES machines(id) ON DELETE SET NULL,
  INDEX idx_netdisc_unit_seen (unit_id, last_seen_at DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SELECT
  (SELECT COUNT(*) FROM network_devices) AS ativos_monitorados,
  (SELECT COUNT(*) FROM network_discovered_devices) AS ativos_descobertos,
  (SELECT COUNT(*) FROM network_device_alerts) AS alertas_ativos_rede;
