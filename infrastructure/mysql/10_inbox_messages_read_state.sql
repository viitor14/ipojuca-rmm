-- =============================================================================
-- RMM IPOJUCA - MIGRATION 10: ESTADO DE LEITURA DA INBOX DE MENSAGENS (Ciclo #66)
-- Responsavel: @dba | Idempotente e nao destrutiva (pode rodar varias vezes)
-- Uso: mysql -u <user> -p ipojuca_rmm < 10_inbox_messages_read_state.sql
-- =============================================================================

SET NAMES utf8mb4;
USE ipojuca_rmm;

DROP PROCEDURE IF EXISTS rmm_add_column_if_missing;
DROP PROCEDURE IF EXISTS rmm_add_index_if_missing;

DELIMITER //

CREATE PROCEDURE rmm_add_column_if_missing(IN p_table VARCHAR(64), IN p_column VARCHAR(64), IN p_ddl TEXT)
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.COLUMNS
    WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = p_table AND COLUMN_NAME = p_column
  ) THEN
    SET @rmm_sql = CONCAT('ALTER TABLE `', p_table, '` ADD COLUMN `', p_column, '` ', p_ddl);
    PREPARE rmm_stmt FROM @rmm_sql;
    EXECUTE rmm_stmt;
    DEALLOCATE PREPARE rmm_stmt;
  END IF;
END//

CREATE PROCEDURE rmm_add_index_if_missing(IN p_table VARCHAR(64), IN p_index VARCHAR(64), IN p_ddl TEXT)
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.STATISTICS
    WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = p_table AND INDEX_NAME = p_index
  ) THEN
    SET @rmm_sql = CONCAT('ALTER TABLE `', p_table, '` ADD ', p_ddl);
    PREPARE rmm_stmt FROM @rmm_sql;
    EXECUTE rmm_stmt;
    DEALLOCATE PREPARE rmm_stmt;
  END IF;
END//

DELIMITER ;

-- 1. Colunas de reconhecimento/leitura pela equipe de TI na Central de Mensagens
CALL rmm_add_column_if_missing('machine_messages', 'read_at', 'DATETIME NULL DEFAULT NULL AFTER delivered_to_agent');
CALL rmm_add_column_if_missing('machine_messages', 'read_by_user_id', 'INT NULL DEFAULT NULL AFTER read_at');

-- 2. Indices compostos para consultas rapidas da Inbox unificada e contadores pendentes
CALL rmm_add_index_if_missing('machine_messages', 'idx_machine_messages_inbox', 'INDEX idx_machine_messages_inbox (machine_id, direction, id)');
CALL rmm_add_index_if_missing('machine_messages', 'idx_machine_messages_unread', 'INDEX idx_machine_messages_unread (direction, read_at, machine_id)');

-- 3. Backfill nao-destrutivo: mensagens antigas de clientes que ja receberam resposta da TI
UPDATE machine_messages mm
JOIN (
  SELECT machine_id, MAX(id) AS last_reply_id
    FROM machine_messages
   WHERE direction = 'SERVER_TO_CLIENT'
   GROUP BY machine_id
) srv ON srv.machine_id = mm.machine_id
   SET mm.read_at = COALESCE(mm.read_at, mm.created_at)
 WHERE mm.direction = 'CLIENT_TO_SERVER'
   AND mm.read_at IS NULL
   AND mm.id <= srv.last_reply_id;

DROP PROCEDURE IF EXISTS rmm_add_column_if_missing;
DROP PROCEDURE IF EXISTS rmm_add_index_if_missing;

SELECT
  COUNT(*) AS total_mensagens,
  SUM(CASE WHEN direction = 'CLIENT_TO_SERVER' AND read_at IS NULL THEN 1 ELSE 0 END) AS pendentes_atuais
FROM machine_messages;
