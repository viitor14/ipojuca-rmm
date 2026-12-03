-- =============================================================================
-- RMM IPOJUCA - MIGRATION 11: PAVIMENTOS (ANDARES) E TEMAS EMPRESARIAIS (Ciclo #67)
-- Responsavel: @dba | Idempotente e nao destrutiva (pode rodar varias vezes)
-- Uso: mysql -u <user> -p ipojuca_rmm < 11_sector_floor_level_and_corporate.sql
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

-- 1. Coluna floor_level em sectors (1 = Terreo / 1o Andar, 2 = 2o Andar, ...)
CALL rmm_add_column_if_missing('sectors', 'floor_level', 'TINYINT UNSIGNED NOT NULL DEFAULT 1 AFTER room_theme');
CALL rmm_add_index_if_missing('sectors', 'idx_sectors_unit_floor', 'INDEX idx_sectors_unit_floor (unit_id, floor_level)');

-- Garante que room_theme comporte todos os codigos corporativos (LOBBY, OPEN, EXEC, MEET, TI, ...)
ALTER TABLE sectors MODIFY COLUMN room_theme VARCHAR(16) DEFAULT NULL;

DROP PROCEDURE IF EXISTS rmm_add_column_if_missing;
DROP PROCEDURE IF EXISTS rmm_add_index_if_missing;

SELECT
  floor_level,
  COUNT(*) AS setores
FROM sectors
GROUP BY floor_level
ORDER BY floor_level ASC;
