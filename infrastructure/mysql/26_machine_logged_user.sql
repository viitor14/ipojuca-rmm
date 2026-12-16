-- =============================================================================
-- RMM IPOJUCA - MIGRATION 26: USUARIO LOGADO NO WINDOWS / ACTIVE DIRECTORY
-- Ciclo #91 | Adiciona as colunas logged_user (login ex.: vitor.franca) e
-- logged_user_display (nome de exibicao AD) na tabela machines para exibir no
-- Mapa 3D, Inspetor Lateral e Inventario.
-- Responsavel: @dba | Idempotente e nao destrutiva (pode rodar varias vezes)
-- Uso: mysql -u <user> -p ipojuca_rmm < 26_machine_logged_user.sql
-- =============================================================================

SET NAMES utf8mb4;
USE ipojuca_rmm;

SET @col_logged_user := (
  SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
   WHERE TABLE_SCHEMA = DATABASE()
     AND TABLE_NAME = 'machines'
     AND COLUMN_NAME = 'logged_user'
);
SET @sql_logged_user := IF(
  @col_logged_user = 0,
  'ALTER TABLE machines ADD COLUMN logged_user VARCHAR(120) NULL DEFAULT NULL AFTER idle_seconds',
  'DO 0'
);
PREPARE stmt FROM @sql_logged_user; EXECUTE stmt; DEALLOCATE PREPARE stmt;

SET @col_logged_user_display := (
  SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
   WHERE TABLE_SCHEMA = DATABASE()
     AND TABLE_NAME = 'machines'
     AND COLUMN_NAME = 'logged_user_display'
);
SET @sql_logged_user_display := IF(
  @col_logged_user_display = 0,
  'ALTER TABLE machines ADD COLUMN logged_user_display VARCHAR(180) NULL DEFAULT NULL AFTER logged_user',
  'DO 0'
);
PREPARE stmt FROM @sql_logged_user_display; EXECUTE stmt; DEALLOCATE PREPARE stmt;
