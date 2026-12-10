-- =============================================================================
-- RMM IPOJUCA - MIGRATION 20: INDICES DE PERFORMANCE DA TRILHA DE AUDITORIA
-- Ciclo #77 | Suporte a filtros por categoria (action_type), busca por estacao
-- e paginacao historica eficiente em audit_logs mesmo com alto volume de logs.
-- Responsavel: @dba | Idempotente e nao destrutiva (pode rodar varias vezes)
-- Uso: mysql -u <user> -p ipojuca_rmm < 20_audit_logs_performance_indexes.sql
-- =============================================================================

SET NAMES utf8mb4;
USE ipojuca_rmm;

-- Indice composto por (action_type, created_at DESC, id DESC) para filtros por categoria
SET @idx_audit_action := (
  SELECT COUNT(*) FROM INFORMATION_SCHEMA.STATISTICS
   WHERE TABLE_SCHEMA = DATABASE()
     AND TABLE_NAME = 'audit_logs'
     AND INDEX_NAME = 'idx_audit_action_created'
);
SET @sql_audit_action := IF(
  @idx_audit_action = 0,
  'ALTER TABLE audit_logs ADD INDEX idx_audit_action_created (action_type, created_at DESC, id DESC)',
  'SELECT 1'
);
PREPARE stmt FROM @sql_audit_action; EXECUTE stmt; DEALLOCATE PREPARE stmt;

-- Indice composto por (machine_id, created_at DESC, id DESC) para consultas por estacao
SET @idx_audit_machine := (
  SELECT COUNT(*) FROM INFORMATION_SCHEMA.STATISTICS
   WHERE TABLE_SCHEMA = DATABASE()
     AND TABLE_NAME = 'audit_logs'
     AND INDEX_NAME = 'idx_audit_machine_created'
);
SET @sql_audit_machine := IF(
  @idx_audit_machine = 0,
  'ALTER TABLE audit_logs ADD INDEX idx_audit_machine_created (machine_id, created_at DESC, id DESC)',
  'SELECT 1'
);
PREPARE stmt FROM @sql_audit_machine; EXECUTE stmt; DEALLOCATE PREPARE stmt;

SELECT COUNT(*) AS total_audit_logs FROM audit_logs;
