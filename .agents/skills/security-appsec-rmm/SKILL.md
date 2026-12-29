---
name: security-appsec-rmm
description: >-
  Performs insecure-defaults audits, differential git-diff security reviews,
  OWASP ASVS/API checks, Windows agent security checks, and LGPD privacy audits
  for Pulso RMM. Use before production deploys, when modifying auth/RBAC/infra/
  agent code, or when auditing the codebase for client readiness.
---

# Security AppSec — Pulso RMM

Protocolo baseado nas metodologias `insecure-defaults` e `differential-review` de `trailofbits/skills`, combinado com **OWASP ASVS**, **OWASP API Security Top 10** e **LGPD**.

## Restrição de Ambiente Atual (Importante)

- A VPS de produção atual (`http://31.97.86.253:8095`) **ainda não possui domínio próprio nem HTTPS/TLS**.
- **Não** ativar `Strict-Transport-Security` (HSTS), cookies `Secure` obrigatórios ou bloquear acesso HTTP `:8095` nesta fase, pois isso derrubaria o painel web e os agentes já instalados. Documente blocos TLS/HSTS como prontos/comentados para ativação imediata assim que o domínio for apontado.

## Modo 1 — `insecure-defaults` (Configuração & Fallbacks)

Inspecionar sistematicamente buscando configurações *fail-open* (que permitem subir em produção de forma insegura):

1. **`backend/src/config/env.js`:**
   - Verificar `JWT_SECRET`, `TASK_SIGNING_SECRET`, `N8N_WEBHOOK_SECRET`, `AGENT_ENROLLMENT_KEY`, `RECORDING_ENCRYPTION_KEY`, `AUDIT_CHAIN_KEY`.
   - Confirmar se `validateProductionConfig()` bloqueia placeholders, chaves curtas e defaults conhecidos (ex.: `rmm-ipojuca-enroll-2026`) quando `NODE_ENV=production`.
   - Confirmar `CORS_ORIGIN` restrito em produção (nunca `*`).
2. **`docker-compose.yml`:**
   - Verificar variáveis obrigatórias repassadas ao container backend (`RECORDING_ENCRYPTION_KEY`, `AUDIT_CHAIN_KEY`).
   - Verificar exposição de portas (`MySQL` apenas `127.0.0.1`; avaliar `BACKEND_PORT` `4005` antes de restringir para não quebrar agentes que acessem `:4005` diretamente).
   - Verificar `mem_limit`, `restart`, ausência de credenciais hardcoded e volumes adequados.
3. **`frontend/nginx.conf`:**
   - Verificar `server_tokens off;`.
   - **Armadilha clássica Nginx:** qualquer bloco `location` que defina `add_header` (ex.: `location = /index.html` e `location /assets/` com `Cache-Control`) **anula todos os `add_header` do bloco `server`**. Conferir se `CSP`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` e `Permissions-Policy` estão efetivamente presentes em todas as respostas HTML e estáticas.

## Modo 2 — `differential-review` (Revisão Pré-Deploy)

Antes de recomendar commit/deploy ou ao revisar um `git diff`:

1. Mapear áreas de risco tocadas: autenticação, RBAC, execução remota, SQL, proxy/rede, criptografia, agente C# ou geradores HTML/PDF.
2. **RBAC no servidor (`backend/src/routes/api.js`):**
   - Toda rota protegida exige `requireAuth` e `requireRole(...)` compatível.
   - Perfis `DEMO` e `VIEWER` bloqueados em toda mutação, download de agente, exportação proibida e configuração sensível.
   - Verificar isolamento contra IDOR (acesso por `:id` validando permissões e existência).
3. **Injeção, SSRF e XSS:**
   - SQL 100% parametrizado (`?` placeholders) em `backend/src/database/repository.js`.
   - Anti-SSRF em sondas de rede / SNMP / webhooks (bloquear destinos proibidos e não permitir execução arbitrária).
   - Anti-XSS em qualquer HTML gerado (`escHtml(...)` em relatórios PDF/A4).
   - Anti-Formula Injection em exportações CSV/Excel (`executiveReports.js`, `xlsxBuilder.js`).
4. **Agente Windows (`agent/native/IpojucaAgent.cs`):**
   - Autenticação individual (`X-Agent-Uuid` + `X-Agent-Token`), validação HMAC de tarefas remotas, catálogo fechado de ações (sem PowerShell arbitrário irrestrito), sanitização de argumentos de processos e ausência de segredos hardcoded.
5. **Rate limiting & DoS:** verificar limites em login, enrollment e rotas pesadas.

## Modo 3 — Conformidade LGPD & Proteção de Segredos

- Zero títulos/conteúdos de documentos impressos coletados ou retornados pela API.
- Zero vazamento de `agent_token_hash`, senhas RustDesk em texto claro, `snmp_community` descriptografada ou chaves `.env` em respostas JSON, logs ou commits.
- Integridade da trilha de auditoria append-only / HMAC chain (`audit_logs`).

## Formato Obrigatório do Relatório

Registrar achados em `production_artifacts/Security_Audit_Report.md` com:

- **Severidade:** `CRITICAL` | `HIGH` | `MEDIUM` | `LOW`
- **Localização:** caminho do arquivo e linha(s)
- **Evidência & Cenário de Exploração:** como um atacante ou usuário mal-intencionado exploraria
- **Impacto:** segurança, operação ou LGPD/comercial
- **Correção Recomendada / Aplicada**
- **Status de Validação:** teste de regressão criado ou verificação executada

## Validação Obrigatória

1. Executar `npm --prefix backend test` e confirmar 100% de aprovação (incluindo novos testes de regressão para cada correção `CRITICAL`/`HIGH`).
2. Se `agent/native/IpojucaAgent.cs` for alterado, compilar com `csc.exe` e confirmar `CSC_EXIT=0`.
3. Nunca executar testes destrutivos contra a VPS de produção.
4. Bloquear recomendação de deploy caso existam achados `CRITICAL` ou `HIGH` abertos sem mitigação aprovada.
