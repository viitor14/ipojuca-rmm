-- =============================================================================
-- RMM IPOJUCA - MIGRATION 27: DESLIGAMENTO PONTUAL POR DATA UNICA
-- Ciclo #92 | Adiciona coluna one_time_date DATE NULL em power_shutdown_schedules
-- para permitir agendas pontuais em data especifica (ex.: ponto facultativo ou
-- manutencao programada) sem alterar agendas semanais recorrentes.
-- Responsavel: @dba | Idempotente e nao destrutiva (pode rodar varias vezes)
-- Uso: mysql -u <user> -p ipojuca_rmm < 27_power_schedule_one_time_date.sql
-- =============================================================================

SET NAMES utf8mb4;
USE ipojuca_rmm;

SET @col_one_time_date := (
  SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
   WHERE TABLE_SCHEMA = DATABASE()
     AND TABLE_NAME = 'power_shutdown_schedules'
     AND COLUMN_NAME = 'one_time_date'
);
SET @sql_one_time_date := IF(
  @col_one_time_date = 0,
  'ALTER TABLE power_shutdown_schedules ADD COLUMN one_time_date DATE NULL DEFAULT NULL AFTER days_of_week',
  'DO 0'
);
PREPARE stmt FROM @sql_one_time_date; EXECUTE stmt; DEALLOCATE PREPARE stmt;
