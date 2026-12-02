-- =============================================================================
-- RMM IPOJUCA - MIGRATION 09: BAIRRO / DISTRITO DAS UNIDADES DE SAUDE (Ciclo #64)
-- Responsavel: @dba | Idempotente e nao destrutiva (pode rodar varias vezes)
-- Uso: mysql -u <user> -p ipojuca_rmm < 09_unit_neighborhood.sql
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

-- 1. Coluna estruturada de bairro/distrito e indice
CALL rmm_add_column_if_missing('health_units', 'neighborhood', "VARCHAR(80) NOT NULL DEFAULT '' AFTER unit_type");
CALL rmm_add_index_if_missing('health_units', 'idx_health_units_neighborhood', 'INDEX idx_health_units_neighborhood (neighborhood)');

-- 2. Backfill automatico nao-destrutivo apenas para unidades sem bairro preenchido
UPDATE health_units
   SET neighborhood = CASE
     WHEN LOWER(CONCAT(name, ' ', COALESCE(address, ''))) LIKE '%nossa senhora do%'
       OR LOWER(CONCAT(name, ' ', COALESCE(address, ''))) LIKE '%ns do o%'
       OR LOWER(CONCAT(name, ' ', COALESCE(address, ''))) LIKE '%n.s. do o%' THEN 'Nossa Senhora do Ó'
     WHEN LOWER(CONCAT(name, ' ', COALESCE(address, ''))) LIKE '%porto de galinhas%' THEN 'Porto de Galinhas'
     WHEN LOWER(CONCAT(name, ' ', COALESCE(address, ''))) LIKE '%camela%' THEN 'Camela'
     WHEN LOWER(CONCAT(name, ' ', COALESCE(address, ''))) LIKE '%serrambi%' THEN 'Serrambi'
     WHEN LOWER(CONCAT(name, ' ', COALESCE(address, ''))) LIKE '%maracaipe%'
       OR LOWER(CONCAT(name, ' ', COALESCE(address, ''))) LIKE '%maracaípe%' THEN 'Maracaípe'
     WHEN LOWER(CONCAT(name, ' ', COALESCE(address, ''))) LIKE '%ruropolis%'
       OR LOWER(CONCAT(name, ' ', COALESCE(address, ''))) LIKE '%rurópolis%' THEN 'Rurópolis'
     WHEN LOWER(CONCAT(name, ' ', COALESCE(address, ''))) LIKE '%muro alto%' THEN 'Muro Alto'
     WHEN LOWER(CONCAT(name, ' ', COALESCE(address, ''))) LIKE '%cupe%' THEN 'Cupe'
     WHEN LOWER(CONCAT(name, ' ', COALESCE(address, ''))) LIKE '%maranhao%'
       OR LOWER(CONCAT(name, ' ', COALESCE(address, ''))) LIKE '%maranhão%' THEN 'Engenho Maranhão'
     WHEN LOWER(CONCAT(name, ' ', COALESCE(address, ''))) LIKE '%suape%' THEN 'Suape'
     WHEN LOWER(CONCAT(name, ' ', COALESCE(address, ''))) LIKE '%centro%' THEN 'Ipojuca Centro'
     ELSE ''
   END
 WHERE TRIM(COALESCE(neighborhood, '')) = '';

DROP PROCEDURE IF EXISTS rmm_add_column_if_missing;
DROP PROCEDURE IF EXISTS rmm_add_index_if_missing;

SELECT neighborhood, COUNT(*) AS unidades FROM health_units WHERE is_active = 1 GROUP BY neighborhood ORDER BY unidades DESC;
