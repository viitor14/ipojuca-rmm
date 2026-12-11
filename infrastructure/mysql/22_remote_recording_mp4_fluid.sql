-- =============================================================================
-- RMM IPOJUCA - MIGRATION 22: GRAVACAO FLUIDA EM VIDEO MP4 H.264 (8 FPS)
-- Ciclo #79 | Adiciona coluna media_format ('FRAMES' | 'MP4') em
-- remote_session_recordings e atualiza padrao de recording_fps para 8 FPS
-- adaptativo (com opcoes 2, 5 e 8 FPS configuraveis no painel).
-- Responsavel: @dba | Idempotente e nao destrutiva (pode rodar varias vezes)
-- Uso: mysql -u <user> -p ipojuca_rmm < 22_remote_recording_mp4_fluid.sql
-- =============================================================================

SET NAMES utf8mb4;
USE ipojuca_rmm;

-- 1. Adiciona media_format em remote_session_recordings (idempotente)
SET @col_rec_fmt := (
  SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
   WHERE TABLE_SCHEMA = DATABASE()
     AND TABLE_NAME = 'remote_session_recordings'
     AND COLUMN_NAME = 'media_format'
);
SET @sql_rec_fmt := IF(
  @col_rec_fmt = 0,
  'ALTER TABLE remote_session_recordings ADD COLUMN media_format VARCHAR(16) NOT NULL DEFAULT ''FRAMES'' AFTER encryption_algo',
  'SELECT 1'
);
PREPARE stmt FROM @sql_rec_fmt; EXECUTE stmt; DEALLOCATE PREPARE stmt;

-- 2. Atualiza default de recording_fps para 8 FPS e migra configuracao padrao antiga (1 FPS -> 8 FPS)
ALTER TABLE remote_access_config
  MODIFY COLUMN recording_fps TINYINT UNSIGNED NOT NULL DEFAULT 8;

UPDATE remote_access_config
   SET recording_fps = 8
 WHERE id = 1 AND recording_fps = 1;

SELECT id, recording_enabled, recording_fps, recording_retention_days, recording_max_storage_mb
  FROM remote_access_config
 WHERE id = 1;
