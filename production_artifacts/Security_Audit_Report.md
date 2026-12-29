# Security Audit Report — Ciclo #107 (Etapa 1)

**Data:** 2026-12-29  
**Responsável:** `@security` (protocolo `.agents/skills/security-appsec-rmm/SKILL.md` — `insecure-defaults` + OWASP ASVS/API + LGPD)  
**Escopo:** `frontend/nginx.conf`, `backend/src/app.js`, `backend/src/config/env.js`, `backend/src/middlewares/auth.js`, `backend/src/routes/api.js`, `backend/src/realtime/socketHub.js`, `docker-compose.yml`, cofres AES-256-GCM, geradores HTML/PDF e `agent/native/IpojucaAgent.cs`.  
**Restrição de Ambiente:** VPS de produção opera atualmente em `http://31.97.86.253:8095` sem domínio próprio nem HTTPS/TLS. Controles que exigiriam TLS obrigatório (HSTS, cookies `Secure`) não foram forçados para não derrubar o painel nem os agentes instalados.

---

## 1. Matriz de Achados e Correções

| ID | Severidade | Arquivo / Localização | Resumo do Risco | Status |
| :--- | :--- | :--- | :--- | :--- |
| **SEC-01** | **HIGH** | `frontend/nginx.conf` (`location = /index.html`, `location /assets/`, `/models/`, `/textures/`, `/draco/`) | No Nginx, qualquer `add_header` dentro de um `location` anula todos os `add_header` do bloco `server`. Com isso, a página principal (`/index.html`) e os bundles JS estavam sendo servidos **sem** `CSP`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` e `Permissions-Policy`. Além disso, faltava `server_tokens off;`. | **CORRIGIDO** (`server_tokens off;` + headers completos replicados nos `location`) |
| **SEC-02** | **HIGH** | `backend/src/middlewares/auth.js` (`requireRole`) e `backend/src/routes/api.js` (9 rotas `ENERGY`/`POWER`) | `requireRole("ADMIN_N2")` passava string em vez de array. Em JavaScript, `"ADMIN_N2".includes(role)` aceitaria `role: ""` ou `"ADMIN"` (*type confusion / substring bypass*). | **CORRIGIDO** (normalização para array + checagem de tipo string não-vazia em `requireRole`, e conversão das 9 rotas para `requireRole(["ADMIN_N2"])`) |
| **SEC-03** | **HIGH** | `backend/src/routes/api.js` (`/remote/sessions`, `/machines/:id/remote-status`) e `backend/src/realtime/socketHub.js` | Usuários do perfil `DEMO` (demonstração comercial) conseguiam consultar metadados de sessões remotas via REST e recebiam eventos `remote:*` em tempo real via Socket.io. | **CORRIGIDO** (`403` explícito para `DEMO` nas 2 rotas REST + `broadcastToRoles(['ADMIN_N2','TECH_N1','VIEWER'])` para eventos `remote:*`) |
| **SEC-04** | **MEDIUM** | `backend/src/app.js` | Cabeçalho `X-Powered-By: Express` exposto (fingerprinting) e ausência de `X-Permitted-Cross-Domain-Policies: none`. | **CORRIGIDO** (`app.disable('x-powered-by')` + header adicionado) |
| **SEC-05** | **MEDIUM** | `backend/src/config/env.js` e `docker-compose.yml` | `RECORDING_ENCRYPTION_KEY` e `AUDIT_CHAIN_KEY` não estavam expostas no `docker-compose.yml`; `validateProductionConfig()` não emitia aviso para `AGENT_ENROLLMENT_KEY` default nem para uso de `ALLOW_INSECURE_DEFAULTS=1` em produção. | **MITIGADO (transição segura)** (variáveis declaradas no Compose com default vazio + avisos explícitos no boot sem quebrar agentes/gravações já ativos) |
| **SEC-06** | **LOW / BACKLOG** | `docker-compose.yml` (porta `4005`) e ausência de HTTPS/TLS | Porta `4005` do backend ainda mapeada em `0.0.0.0` e tráfego web/agente sem TLS por ausência de domínio próprio. | **PENDENTE (infra futura)** — requer confirmação dos clientes/agentes que apontam para `:4005` e aquisição de domínio próprio para Caddy/Certbot + HSTS |

---

## 2. Detalhamento Técnico dos Achados

### SEC-01 — Perda de Security Headers no Nginx (`HIGH`)
- **Cenário:** Atacante realiza clickjacking em iframe ou explora injeção de script porque `/index.html` não carregava `Content-Security-Policy` nem `X-Frame-Options: DENY`.
- **Correção:** Adicionado `server_tokens off;` e replicados todos os 5 cabeçalhos de segurança (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Content-Security-Policy`) em `location = /index.html` e `location /assets/`, além de `Permissions-Policy` em `/models/`, `/textures/` e `/draco/`.
- **Validação:** Coberto por verificação estática no **Teste #63** em `backend/tests/api.test.js`.

### SEC-02 — Type Confusion em `requireRole` (`HIGH`)
- **Cenário:** Se algum token ou contexto tivesse `role: ""` ou `"ADMIN"`, `"ADMIN_N2".includes(role)` retornaria `true`, contornando a restrição de administrador nas rotas de energia e agendamento de desligamento.
- **Correção:** `requireRole` agora sempre converte para array (`Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles]`) e exige `typeof role === 'string' && role.length > 0 && allowed.includes(role)`. As 9 chamadas em `api.js` foram padronizadas para `requireRole(["ADMIN_N2"])`.
- **Validação:** **Teste #63** valida rejeição `403` para `""`, `"ADMIN"` e `null`, e liberação `200` apenas para `"ADMIN_N2"`.

### SEC-03 — Exposição de Metadados Remotos ao Perfil `DEMO` (`HIGH`)
- **Cenário:** Durante uma demonstração comercial para novo cliente, uma conta `DEMO` podia inspecionar histórico de sessões remotas via REST e receber atualizações `remote:*` via WebSocket `/dashboard`.
- **Correção:** Bloqueado `DEMO` com `403` em `GET /api/remote/sessions` e `GET /api/machines/:id/remote-status` (mantendo `VIEWER`, `TECH_N1` e `ADMIN_N2` íntegros) e adicionado `broadcastToRoles` em `socketHub.js` para restringir `remote:config_updated`, `remote:session_updated`, `remote:recording_updated` e `remote:machine_updated` a `ADMIN_N2`, `TECH_N1` e `VIEWER`.
- **Validação:** **Teste #63** verifica `403` para `DEMO`, `200` para `VIEWER` e exclusão de `role:DEMO` nos rooms do Socket.io.

### SEC-04 — Hardening de Cabeçalhos Express (`MEDIUM`)
- **Correção:** `app.disable('x-powered-by')` e `X-Permitted-Cross-Domain-Policies: none` em `backend/src/app.js`.
- **Validação:** **Teste #63** executa requisição HTTP real contra `app` e valida os cabeçalhos.

### SEC-05 — Chaves de Criptografia e Alertas de `insecure-defaults` (`MEDIUM`)
- **Correção:** Declaradas `RECORDING_ENCRYPTION_KEY` e `AUDIT_CHAIN_KEY` no `docker-compose.yml` com default vazio (preservando descriptografia de gravações já existentes até rotação planejada) e adicionados logs `console.warn` estruturados em `validateProductionConfig()` para `ALLOW_INSECURE_DEFAULTS=1`, `AGENT_ENROLLMENT_KEY` default e ausência de chaves dedicadas.

---

## 3. Controles Validados como Saudáveis (Sem Achados Críticos)

- **Autenticação & Senhas:** `scrypt$` com salt aleatório individual, `timingSafeEqual` em JWT e `agent_token_hash`, blacklist de logout JWT em memória, `is_active = 1` verificado em `findUserByEmail`.
- **Anti-SSRF (Sondas de Rede/SNMP):** `isPrivateIpv4Strict` permite apenas RFC 1918 (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), bloqueando loopback, metadata `169.254.x.x` e IPs públicos.
- **Cofres Criptográficos:** Senhas RustDesk, community strings SNMP e gravações MP4/FRAMES cifrados em repouso com **AES-256-GCM** e IV aleatório de 12 bytes.
- **Trilha Forense & LGPD:** `audit_logs` com HMAC-SHA-256 encadeado e JSON canônico; relatórios de impressão estritamente quantitativos (sem títulos nem conteúdo de documentos).
- **Anti-XSS em Relatórios HTML/PDF:** `printingReportPdf.js`, `ExecutiveReportsView.jsx` e `MonitoringAuditView.jsx` escapam campos dinâmicos via `escHtml` / `esc`.
- **Agente Windows C# (`IpojucaAgent.cs`):** Validação obrigatória de assinatura `HMACSHA256` em tarefas remotas (`VerifyTaskHmac`), whitelist de parâmetros, `EnrollmentKey` limpa após enrollment.

---

## 4. Próximos Passos de Infraestrutura (Quando Houver Domínio Próprio)

1. Apontar domínio (ex.: `rmm.empresa.com.br`) com proxy reverso **Caddy/Nginx + TLS 1.3** (Let's Encrypt automático).
2. Ativar `Strict-Transport-Security` (HSTS) e cookies `HttpOnly; Secure; SameSite=Lax` quando aplicável.
3. Confirmar migração de todos os agentes para porta `:8095`/HTTPS e fechar `BACKEND_PORT` (`4005`) para `127.0.0.1:4005:4000` no `docker-compose.yml`.
4. Definir `RECORDING_ENCRYPTION_KEY`, `AUDIT_CHAIN_KEY` e rotacionar `AGENT_ENROLLMENT_KEY` em janela controlada com o instalador dos agentes.
