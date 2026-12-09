-- =============================================================================
-- RMM IPOJUCA - MIGRATION 18: MONITORAMENTO & GESTAO DE CONSUMO DE ENERGIA
-- Ciclo #73 | Perfil energetico de hardware em machines, calibracao opcional em
-- network_devices, tarifa municipal (Ipojuca-PE / Neoenergia Pernambuco),
-- expediente por unidade (incluindo unidades 24h) e serie horaria agregada.
-- Responsavel: @dba | Idempotente e nao destrutiva (pode rodar varias vezes)
-- Uso: mysql -u <user> -p ipojuca_rmm < 18_energy_monitoring.sql
-- =============================================================================

SET NAMES utf8mb4;
USE ipojuca_rmm;

-- 1. Colunas de perfil energetico em machines (idempotentes via INFORMATION_SCHEMA)
SET @c1 := (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'machines' AND COLUMN_NAME = 'chassis_type');
SET @s1 := IF(@c1 = 0, 'ALTER TABLE machines ADD COLUMN chassis_type VARCHAR(32) NULL DEFAULT NULL AFTER model', 'SELECT 1');
PREPARE st FROM @s1; EXECUTE st; DEALLOCATE PREPARE st;

SET @c2 := (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'machines' AND COLUMN_NAME = 'gpu_model');
SET @s2 := IF(@c2 = 0, 'ALTER TABLE machines ADD COLUMN gpu_model VARCHAR(120) NULL DEFAULT NULL AFTER cpu_threads', 'SELECT 1');
PREPARE st FROM @s2; EXECUTE st; DEALLOCATE PREPARE st;

SET @c3 := (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'machines' AND COLUMN_NAME = 'monitor_count');
SET @s3 := IF(@c3 = 0, 'ALTER TABLE machines ADD COLUMN monitor_count TINYINT UNSIGNED NULL DEFAULT NULL AFTER gpu_model', 'SELECT 1');
PREPARE st FROM @s3; EXECUTE st; DEALLOCATE PREPARE st;

SET @c4 := (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'machines' AND COLUMN_NAME = 'power_plan');
SET @s4 := IF(@c4 = 0, 'ALTER TABLE machines ADD COLUMN power_plan VARCHAR(32) NULL DEFAULT NULL AFTER monitor_count', 'SELECT 1');
PREPARE st FROM @s4; EXECUTE st; DEALLOCATE PREPARE st;

SET @c5 := (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'machines' AND COLUMN_NAME = 'battery_present');
SET @s5 := IF(@c5 = 0, 'ALTER TABLE machines ADD COLUMN battery_present TINYINT(1) NOT NULL DEFAULT 0 AFTER power_plan', 'SELECT 1');
PREPARE st FROM @s5; EXECUTE st; DEALLOCATE PREPARE st;

SET @c6 := (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'machines' AND COLUMN_NAME = 'battery_on_ac');
SET @s6 := IF(@c6 = 0, 'ALTER TABLE machines ADD COLUMN battery_on_ac TINYINT(1) NOT NULL DEFAULT 1 AFTER battery_present', 'SELECT 1');
PREPARE st FROM @s6; EXECUTE st; DEALLOCATE PREPARE st;

SET @c7 := (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'machines' AND COLUMN_NAME = 'battery_discharge_mw');
SET @s7 := IF(@c7 = 0, 'ALTER TABLE machines ADD COLUMN battery_discharge_mw INT NULL DEFAULT NULL AFTER battery_on_ac', 'SELECT 1');
PREPARE st FROM @s7; EXECUTE st; DEALLOCATE PREPARE st;

SET @c8 := (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'machines' AND COLUMN_NAME = 'custom_idle_watts');
SET @s8 := IF(@c8 = 0, 'ALTER TABLE machines ADD COLUMN custom_idle_watts DECIMAL(6,1) NULL DEFAULT NULL AFTER battery_discharge_mw', 'SELECT 1');
PREPARE st FROM @s8; EXECUTE st; DEALLOCATE PREPARE st;

SET @c9 := (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'machines' AND COLUMN_NAME = 'custom_active_watts');
SET @s9 := IF(@c9 = 0, 'ALTER TABLE machines ADD COLUMN custom_active_watts DECIMAL(6,1) NULL DEFAULT NULL AFTER custom_idle_watts', 'SELECT 1');
PREPARE st FROM @s9; EXECUTE st; DEALLOCATE PREPARE st;

-- 2. Calibracao opcional de potencia em network_devices
SET @c10 := (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'network_devices' AND COLUMN_NAME = 'custom_watts');
SET @s10 := IF(@c10 = 0, 'ALTER TABLE network_devices ADD COLUMN custom_watts DECIMAL(6,1) NULL DEFAULT NULL AFTER poll_interval_sec', 'SELECT 1');
PREPARE st FROM @s10; EXECUTE st; DEALLOCATE PREPARE st;

-- 3. Configuracao global de tarifa eletrica e expediente (singleton id = 1)
-- Referencia Ipojuca-PE (Neoenergia Pernambuco, Grupo B3 Baixa Tensao 2025/2026):
-- Base ANEEL TUSD+TE ~R$ 0,844/kWh; com ICMS PE 20,5% + PIS/COFINS ~4,5% por dentro => ~R$ 1,125/kWh
CREATE TABLE IF NOT EXISTS energy_settings (
  id TINYINT UNSIGNED NOT NULL PRIMARY KEY,
  city_name VARCHAR(80) NOT NULL DEFAULT 'Ipojuca - PE',
  utility_provider VARCHAR(80) NOT NULL DEFAULT 'Neoenergia Pernambuco',
  kwh_tariff_brl DECIMAL(8,5) NOT NULL DEFAULT 1.12500,
  tariff_flag ENUM('GREEN', 'YELLOW', 'RED_1', 'RED_2', 'CUSTOM') NOT NULL DEFAULT 'GREEN',
  flag_surcharge_brl DECIMAL(8,5) NOT NULL DEFAULT 0.00000,
  timezone VARCHAR(40) NOT NULL DEFAULT 'America/Recife',
  work_start_hour TINYINT UNSIGNED NOT NULL DEFAULT 7,
  work_end_hour TINYINT UNSIGNED NOT NULL DEFAULT 17,
  work_days VARCHAR(20) NOT NULL DEFAULT '1,2,3,4,5',
  include_network_devices TINYINT(1) NOT NULL DEFAULT 1,
  co2_kg_per_kwh DECIMAL(6,4) NOT NULL DEFAULT 0.0385,
  updated_by VARCHAR(120) NULL DEFAULT NULL,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

INSERT INTO energy_settings (
  id, city_name, utility_provider, kwh_tariff_brl, tariff_flag, flag_surcharge_brl,
  timezone, work_start_hour, work_end_hour, work_days, include_network_devices, co2_kg_per_kwh
)
SELECT
  1, 'Ipojuca - PE', 'Neoenergia Pernambuco', 1.12500, 'GREEN', 0.00000,
  'America/Recife', 7, 17, '1,2,3,4,5', 1, 0.0385
WHERE NOT EXISTS (SELECT 1 FROM energy_settings WHERE id = 1);

-- 4. Excecoes de expediente/tarifa por unidade (ex.: UPA/Hospital 24h)
CREATE TABLE IF NOT EXISTS unit_energy_settings (
  unit_id INT NOT NULL PRIMARY KEY,
  is_24h TINYINT(1) NOT NULL DEFAULT 0,
  work_start_hour TINYINT UNSIGNED NULL DEFAULT NULL,
  work_end_hour TINYINT UNSIGNED NULL DEFAULT NULL,
  work_days VARCHAR(20) NULL DEFAULT NULL,
  kwh_tariff_override_brl DECIMAL(8,5) NULL DEFAULT NULL,
  updated_by VARCHAR(120) NULL DEFAULT NULL,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_unit_energy_unit FOREIGN KEY (unit_id) REFERENCES health_units(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 5. Serie horaria agregada de consumo real (1 linha por equipamento/hora online — retencao 180 dias)
CREATE TABLE IF NOT EXISTS energy_hourly_rollups (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  asset_type ENUM('MACHINE', 'NETWORK_DEVICE') NOT NULL,
  asset_id INT NOT NULL,
  unit_id INT NOT NULL,
  sector_id INT NULL DEFAULT NULL,
  hour_bucket_utc DATETIME NOT NULL,
  is_after_hours TINYINT(1) NOT NULL DEFAULT 0,
  samples_count SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  online_minutes SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  idle_minutes SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  watts_sum DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  watts_peak DECIMAL(7,2) NOT NULL DEFAULT 0.00,
  kwh DECIMAL(10,5) NOT NULL DEFAULT 0.00000,
  cost_brl DECIMAL(10,4) NOT NULL DEFAULT 0.0000,
  after_hours_kwh DECIMAL(10,5) NOT NULL DEFAULT 0.00000,
  after_hours_cost_brl DECIMAL(10,4) NOT NULL DEFAULT 0.0000,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uk_energy_asset_hour (asset_type, asset_id, hour_bucket_utc),
  INDEX idx_energy_unit_hour (unit_id, hour_bucket_utc),
  INDEX idx_energy_hour (hour_bucket_utc),
  CONSTRAINT fk_energy_rollup_unit FOREIGN KEY (unit_id) REFERENCES health_units(id) ON DELETE CASCADE
) ENGINE=InnoDB;

SELECT id, city_name, utility_provider, kwh_tariff_brl FROM energy_settings;
