-- =============================================================================
-- RMM IPOJUCA - MIGRATION 29: PERFIL DEMO (TESTE / DEMONSTRACAO COMERCIAL)
-- Ciclo #98 | Adiciona o perfil 'DEMO' ao ENUM(role) da tabela users.
-- Contas DEMO possuem acesso estritamente somente visualizacao em todo o
-- painel, com bloqueio de download do agente, escrita e troca de senha.
-- Responsavel: @dba | Idempotente e nao destrutiva (pode rodar varias vezes)
-- Uso: mysql -u <user> -p ipojuca_rmm < 29_users_demo_role.sql
-- =============================================================================

SET NAMES utf8mb4;
USE ipojuca_rmm;

SET @has_demo_role := (
  SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
   WHERE TABLE_SCHEMA = DATABASE()
     AND TABLE_NAME = 'users'
     AND COLUMN_NAME = 'role'
     AND COLUMN_TYPE LIKE '%''DEMO''%'
);
SET @sql_users_demo_role := IF(
  @has_demo_role = 0,
  'ALTER TABLE users MODIFY COLUMN role ENUM(''DEMO'', ''VIEWER'', ''TECH_N1'', ''ADMIN_N2'') NOT NULL DEFAULT ''VIEWER''',
  'DO 0'
);
PREPARE stmt FROM @sql_users_demo_role; EXECUTE stmt; DEALLOCATE PREPARE stmt;
