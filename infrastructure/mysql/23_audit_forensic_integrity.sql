-- =============================================================================
-- RMM IPOJUCA - MIGRATION 23: AUDITORIA FORENSE BLINDADA (WORM + HASH CHAIN)
-- Ciclo #81 | Cadeia criptografica HMAC-SHA-256 em audit_logs, congelamento de
-- identidade do operador (actor_name/email/role), triggers WORM anti-alteracao
-- e exigencia configuravel de motivo no acesso remoto (require_session_reason).
-- Responsavel: @dba + @security | 100% idempotente e nao destrutiva.
-- =============================================================================

SET NAMES utf8mb4;
USE ipojuca_rmm;

-- 1. Colunas de congelamento do operador e cadeia criptografica em audit_logs
SET @col_actor_name := (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'audit_logs' AND COLUMN_NAME = 'actor_name');
SET @sql := IF(@col_actor_name = 0, 'ALTER TABLE audit_logs ADD COLUMN actor_name VARCHAR(120) DEFAULT NULL AFTER user_id', 'SELECT 1');
PREPARE s FROM @sql; EXECUTE s; DEALLOCATE PREPARE s;

SET @col_actor_email := (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'audit_logs' AND COLUMN_NAME = 'actor_email');
SET @sql := IF(@col_actor_email = 0, 'ALTER TABLE audit_logs ADD COLUMN actor_email VARCHAR(160) DEFAULT NULL AFTER actor_name', 'SELECT 1');
PREPARE s FROM @sql; EXECUTE s; DEALLOCATE PREPARE s;

SET @col_actor_role := (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'audit_logs' AND COLUMN_NAME = 'actor_role');
SET @sql := IF(@col_actor_role = 0, 'ALTER TABLE audit_logs ADD COLUMN actor_role VARCHAR(32) DEFAULT NULL AFTER actor_email', 'SELECT 1');
PREPARE s FROM @sql; EXECUTE s; DEALLOCATE PREPARE s;

SET @col_chain_seq := (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'audit_logs' AND COLUMN_NAME = 'chain_seq');
SET @sql := IF(@col_chain_seq = 0, 'ALTER TABLE audit_logs ADD COLUMN chain_seq BIGINT DEFAULT NULL AFTER details_json', 'SELECT 1');
PREPARE s FROM @sql; EXECUTE s; DEALLOCATE PREPARE s;

SET @col_chain_ts := (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'audit_logs' AND COLUMN_NAME = 'chain_ts');
SET @sql := IF(@col_chain_ts = 0, 'ALTER TABLE audit_logs ADD COLUMN chain_ts BIGINT DEFAULT NULL AFTER chain_seq', 'SELECT 1');
PREPARE s FROM @sql; EXECUTE s; DEALLOCATE PREPARE s;

SET @col_prev_hash := (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'audit_logs' AND COLUMN_NAME = 'prev_hash');
SET @sql := IF(@col_prev_hash = 0, 'ALTER TABLE audit_logs ADD COLUMN prev_hash CHAR(64) DEFAULT NULL AFTER chain_ts', 'SELECT 1');
PREPARE s FROM @sql; EXECUTE s; DEALLOCATE PREPARE s;

SET @col_entry_hash := (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'audit_logs' AND COLUMN_NAME = 'entry_hash');
SET @sql := IF(@col_entry_hash = 0, 'ALTER TABLE audit_logs ADD COLUMN entry_hash CHAR(64) DEFAULT NULL AFTER prev_hash', 'SELECT 1');
PREPARE s FROM @sql; EXECUTE s; DEALLOCATE PREPARE s;

-- 2. Indices para filtro por operador e verificacao sequencial da cadeia
SET @idx_user := (SELECT COUNT(*) FROM INFORMATION_SCHEMA.STATISTICS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'audit_logs' AND INDEX_NAME = 'idx_audit_user_created');
SET @sql := IF(@idx_user = 0, 'ALTER TABLE audit_logs ADD INDEX idx_audit_user_created (user_id, created_at DESC, id DESC)', 'SELECT 1');
PREPARE s FROM @sql; EXECUTE s; DEALLOCATE PREPARE s;

SET @idx_chain := (SELECT COUNT(*) FROM INFORMATION_SCHEMA.STATISTICS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'audit_logs' AND INDEX_NAME = 'idx_audit_chain_seq');
SET @sql := IF(@idx_chain = 0, 'ALTER TABLE audit_logs ADD INDEX idx_audit_chain_seq (chain_seq)', 'SELECT 1');
PREPARE s FROM @sql; EXECUTE s; DEALLOCATE PREPARE s;

-- 3. Coluna require_session_reason em remote_access_config (motivo obrigatorio padrao = 1)
SET @col_req_reason := (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'remote_access_config' AND COLUMN_NAME = 'require_session_reason');
SET @sql := IF(@col_req_reason = 0, 'ALTER TABLE remote_access_config ADD COLUMN require_session_reason TINYINT(1) NOT NULL DEFAULT 1 AFTER recording_show_banner', 'SELECT 1');
PREPARE s FROM @sql; EXECUTE s; DEALLOCATE PREPARE s;

-- 4. Triggers WORM (Append-Only) bloqueando UPDATE e DELETE na trilha de auditoria
DROP TRIGGER IF EXISTS trg_audit_logs_no_update;
DROP TRIGGER IF EXISTS trg_audit_logs_no_delete;

DELIMITER //
CREATE TRIGGER trg_audit_logs_no_update
BEFORE UPDATE ON audit_logs
FOR EACH ROW
BEGIN
  SIGNAL SQLSTATE '45000'
    SET MESSAGE_TEXT = 'Pulso RMM WORM: audit_logs e somente inclusao (UPDATE bloqueado).';
END//

CREATE TRIGGER trg_audit_logs_no_delete
BEFORE DELETE ON audit_logs
FOR EACH ROW
BEGIN
  SIGNAL SQLSTATE '45000'
    SET MESSAGE_TEXT = 'Pulso RMM WORM: audit_logs e somente inclusao (DELETE bloqueado).';
END//
DELIMITER ;

SELECT COUNT(*) AS audit_logs_count FROM audit_logs;
