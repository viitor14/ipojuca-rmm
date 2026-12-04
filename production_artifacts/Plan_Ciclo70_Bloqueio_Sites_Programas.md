# Especificação Técnica (Gate 1 APROVADO) — Ciclo #70: Bloqueio Centralizado de Sites e Programas

> **Status:** **GATE 1 APROVADO PELO USUÁRIO (2026-12-04) — PRONTO PARA IMPLEMENTAÇÃO DIRETA**  
> **Agentes envolvidos:** `@lead`, `@pm`, `@security`, `@dba`, `@engineer`, `@designer`, `@frontend`, `@qa`  
> **Escopo:** Módulo 2 do Roadmap (100% nativo no Pulso RMM — zero software de terceiros).  
> **Próximos ciclos no Roadmap:**
> - **Ciclo #71:** Acesso Remoto Desassistido em 1 clique com **RustDesk Self-Hosted** na VPS (arquitetura já escolhida pelo usuário).
> - **Ciclo #72:** Monitoramento e Controle de Switches, Impressoras e Equipamentos de Rede via Sonda Local no `PulsoRMMService`.

---

## 1. Objetivo & Regras de Negócio (`@pm`)

Permitir que a equipe de TI da Prefeitura de Ipojuca bloqueie **sites** e **programas** de forma centralizada pelo painel **Pulso RMM**, com sincronização automática para os computadores Windows (incluindo PCs que estejam offline no momento da alteração) e reversão limpa em 1 clique.

### Hierarquia de Escopos & Exceções
Cada política possui um escopo claro, aplicado em cascata do mais amplo para o mais específico:
1. **`GLOBAL`** — vale para todos os computadores da rede;
2. **`UNIT`** — vale para uma Unidade específica (ex.: *Secretaria Municipal de Saúde*);
3. **`SECTOR`** — vale para um Setor específico (ex.: *Sala de Treinamento* ou *Comunicação & Imprensa*);
4. **`MACHINE`** — vale para um computador específico.

- **Regra de Precedência de Exceções:** uma exceção (`allowed_domains` ou `allowed_apps`) definida em escopo mais específico **sempre vence** um bloqueio de escopo mais amplo.  
  *Exemplo prático:* Política `GLOBAL` bloqueia a categoria *Streaming & Vídeos* (`youtube.com`, `netflix.com`, etc.), mas uma política do setor *Sala de Treinamento* adiciona `youtube.com` em **Exceções liberadas** — todas as outras salas continuam bloqueadas e a Sala de Treinamento acessa o YouTube normalmente.

### Controle de Acesso (RBAC)
- **`ADMIN_N2`:** criar, editar, ativar/pausar e excluir políticas em qualquer escopo.
- **`TECH_N1` e `VIEWER`:** visualização completa das políticas e do status efetivo em cada máquina (somente leitura; mutações bloqueadas com HTTP `403` no servidor). Permite ao suporte N1 identificar imediatamente no `DiagnosticDrawer` se um chamado (*"site não abre"* ou *"programa fechou"*) decorre de política ativa da TI.

---

## 2. Arquitetura de Segurança & Proteções Obrigatórias (`@security`)

| Risco (STRIDE) | Controle Obrigatório Implementado |
| :--- | :--- |
| **Bloqueio acidental do Windows / Agente ("tijolar" PCs)** | **Allowlist inviolável no Backend E no Agente** rejeitando processos críticos (`explorer.exe`, `svchost.exe`, `lsass.exe`, `winlogon.exe`, `wininit.exe`, `csrss.exe`, `smss.exe`, `services.exe`, `dwm.exe`, `taskhostw.exe`, `sihost.exe`, `conhost.exe`, `spoolsv.exe`, `msiexec.exe`, `powershell.exe`, `net.exe`, `sc.exe`, `taskkill.exe`, `rundll32.exe`, `dllhost.exe`, `ctfmon.exe`, `ipojucarmm-agent.exe`, `ipojucarmm-setup.exe`) e domínios essenciais (`localhost`, `127.0.0.1` e o próprio host do servidor Pulso RMM). |
| **Injeção no arquivo `hosts` ou Registro** | Validação estrita de domínios (`^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$`, sem espaços, CRLF ou `#`) e executáveis (`^[a-z0-9._-]+\.exe$`) no backend e novamente no agente antes de aplicar. |
| **Bypass por DNS-over-HTTPS (DoH) ou renomeação de `.exe`** | Bloqueio web em **camada dupla** (Políticas oficiais `HKLM\SOFTWARE\Policies` de Chrome, Edge e Firefox com `DnsOverHttpsMode = off` + bloco gerenciado no `hosts`). Bloqueio de apps em **camada dupla** (Política nativa `DisallowRun` + `ProcessGuard` no `PulsoRMMService` verificando `ProcessName` **e** `OriginalFilename` do cabeçalho PE). |
| **Perda de conectividade (PC offline)** | O agente persiste a política aplicada em `C:\ProgramData\PulsoRMM\secrets\policy_cache.json` (ACL restrita a `SYSTEM`/`Administrators`) e mantém o enforcement mesmo sem acesso à VPS. |
| **Falsos positivos de Antivírus / Transparência LGPD** | Não utiliza técnicas invasivas (sem hooks de kernel, sem IFEO `Debugger` redirecionando binários, sem captura de histórico de navegação do usuário). Ao encerrar um app bloqueado, exibe aviso transparente na bandeja (*"Aplicativo bloqueado pela política de TI"*). Todas as alterações são auditadas em `audit_logs`. |

---

## 3. Modelo de Dados (`@dba` — Migration `12_endpoint_blocking_policies.sql`)

Nova migration idempotente registrada em `infrastructure/scripts/deploy_rmm_update.sh`, com paridade 100% no modo `memory` de `backend/src/database/repository.js`:

1. **Tabela `endpoint_policies`:**
   - `id` (`BIGINT AUTO_INCREMENT PK`)
   - `name` (`VARCHAR(120) NOT NULL`), `description` (`VARCHAR(255) NULL`)
   - `scope_type` (`ENUM('GLOBAL', 'UNIT', 'SECTOR', 'MACHINE') NOT NULL`), `scope_id` (`BIGINT NULL`)
   - `is_enabled` (`TINYINT(1) NOT NULL DEFAULT 1`)
   - `block_categories` (`JSON`), `blocked_domains` (`JSON`), `allowed_domains` (`JSON`), `blocked_apps` (`JSON`), `allowed_apps` (`JSON`)
   - `enforce_browser_policies` (`TINYINT(1) DEFAULT 1`), `enforce_hosts_file` (`TINYINT(1) DEFAULT 1`), `enforce_process_guard` (`TINYINT(1) DEFAULT 1`)
   - `created_by_user_id`, `updated_by_user_id`, `created_at`, `updated_at`
   - Índice composto `idx_endpoint_policies_scope (scope_type, scope_id, is_enabled)`.
2. **Tabela `machine_policy_status`:**
   - `machine_id` (`BIGINT PK FK -> machines(id) ON DELETE CASCADE`)
   - `applied_policy_hash` (`VARCHAR(64) NULL`), `applied_at` (`DATETIME NULL`)
   - `sync_status` (`ENUM('PENDING', 'APPLIED', 'ERROR') DEFAULT 'PENDING'`), `last_error` (`VARCHAR(255) NULL`)
   - `blocked_sites_count` (`INT DEFAULT 0`), `blocked_apps_count` (`INT DEFAULT 0`)
   - `blocked_events_total` (`INT DEFAULT 0`), `last_blocked_event` (`VARCHAR(255) NULL`), `updated_at` (`DATETIME`).

---

## 4. Contratos de API & Sincronização (`@lead` + `@engineer`)

### Rotas do Painel (JWT obrigatório)
- `GET /api/policies/catalog` — categorias pré-curadas (`SOCIAL`, `BETTING`, `STREAMING`, `GAMES`, `ADULT`, `MESSAGING`), sugestões de apps comuns e lista protegida do sistema.
- `GET /api/policies` — lista todas as políticas com rótulo do escopo e resumo de conformidade da frota.
- `POST /api/policies` *(`ADMIN_N2`)* — cria política validada, audita `ENDPOINT_POLICY_CREATED`, emite `policies:updated`.
- `PUT /api/policies/:id` *(`ADMIN_N2`)* — atualiza política, audita `ENDPOINT_POLICY_UPDATED`, emite `policies:updated`.
- `DELETE /api/policies/:id` *(`ADMIN_N2`)* — exclui política, audita `ENDPOINT_POLICY_DELETED`, emite `policies:updated`.
- `GET /api/machines/:id/effective-policy` — retorna a política efetiva consolidada para aquela estação (domínios, apps, origem das regras e status de sincronização do agente).

### Rotas do Agente Windows (`requireAgentAuth`)
- `GET /api/agent/pending` *(retrocompatível)* — acrescenta `policy_hash` (SHA-256 determinístico da política efetiva da estação).
- `GET /api/agent/policy` — retorna o pacote efetivo (`policy_hash`, `blocked_domains`, `allowed_domains`, `blocked_apps`, flags `enforce_*`).
- `POST /api/agent/policy-ack` — agente confirma aplicação (`applied_policy_hash`, `status`, contagens e eventos recentes de apps encerrados), atualizando `machine_policy_status` e emitindo `policy:machine_synced` em tempo real.

---

## 5. Evolução do Agente Windows Nativo (`v2.8.0-native-exe`)

Em `agent/native/IpojucaAgent.cs` (compilado com `C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe` para `backend/public/IpojucaRMM-Setup.exe`, com atualização OTA silenciosa automática para estações `v2.7.0`):

1. **Nova classe `EndpointPolicyEnforcer` (rodando no serviço `PulsoRMMService`):**
   - **Chrome & Edge:** grava `URLBlocklist` / `URLAllowlist` e `DnsOverHttpsMode = "off"` em `HKLM\SOFTWARE\Policies\Google\Chrome` e `HKLM\SOFTWARE\Policies\Microsoft\Edge` (limpa exatamente as chaves gerenciadas quando a política é removida).
   - **Firefox:** grava `HKLM\SOFTWARE\Policies\Mozilla\Firefox\WebsiteFilter\Block` / `Exceptions` e `DNSOverHTTPS\Enabled = 0`.
   - **Arquivo `hosts`:** atualiza apenas o trecho delimitado `# BEGIN PULSO-RMM-WEB-POLICY` ... `# END PULSO-RMM-WEB-POLICY` preservando 100% das entradas manuais pré-existentes + `ipconfig /flushdns`.
   - **Bloqueio de Programas (`ProcessGuard` + `DisallowRun`):** monitora processos a cada `2,5 s` comparando `ProcessName` e `OriginalFilename` (PE header) contra `blocked_apps` (filtrado pela allowlist de sistema), encerra processos bloqueados, registra evento para o painel e notifica a bandeja (`--tray`) via Named Pipe IPC.
   - **Reversão limpa:** ao desativar/excluir políticas no painel ou ao rodar `--uninstall`, todas as regras no Registro e no `hosts` são removidas automaticamente.
   - **CLI de auto-teste isolado (`--test-policy`):** valida sanitização, proteção de processos críticos e escrita de bloco `hosts` em arquivo temporário sem tocar no Registro ou `hosts` da máquina de desenvolvimento.

---

## 6. Interface do Usuário (`@designer` + `@frontend`)

Seguindo o Design System editorial claro do Pulso RMM sem adicionar novas abas à `TopBar`:
1. **`Configurações` → `Bloqueios (Sites e Apps)` (`frontend/src/components/EndpointPoliciesSection.jsx`):**
   - Painel de resumo (políticas ativas, estações sincronizadas, tentativas bloqueadas).
   - Lista de políticas com filtro por escopo, badges claros de alcance, toggle instantâneo `Ativa / Pausada`, editar e excluir.
   - Editor estruturado com seleção de escopo (Global / Unidade / Setor / Estação), chips de categorias prontas de sites, lista de domínios personalizados, **Exceções liberadas**, chips/lista de programas `.exe` bloqueados e opções de aplicação.
2. **`DiagnosticDrawer` → aba `Ações`:**
   - Cartão compacto **"Políticas de bloqueio nesta estação"** exibindo sincronização (`Aplicado` / `Pendente` / `Sem bloqueios`), quantidade de sites e programas efetivos, último bloqueio registrado e atalho rápido para `ADMIN_N2` abrir as regras.

---

## 7. Critérios de Aceitação & Verificação (`@qa`)

- [ ] **CA-01 (Backend + Herança + Segurança):** `npm --prefix backend test` com nova Suíte #27 validando CRUD, RBAC `403`, anti-injeção de domínios, rejeição de processos críticos do Windows, cascata `GLOBAL → UNIT → SECTOR → MACHINE` com exceções e fluxo completo `pending → policy → policy-ack`.
- [ ] **CA-02 (Agente `v2.8.0` Compilado + Self-Test):** `IpojucaAgent.cs` compilando limpo com `csc.exe` para `backend/public/IpojucaRMM-Setup.exe` + execução bem-sucedida de `--test-policy` isolado (zero alteração no sistema local).
- [ ] **CA-03 (UI, Tempo Real & Build):** `vite build` limpo com `SECRET_SCAN_HITS = 0`, E2E Chrome Headless (`qa_ciclo70_policies.mjs`) validando criação/edição/toggle/exclusão de política, exceção por setor, sincronização ao vivo no `DiagnosticDrawer`, modo leitura em `TECH_N1`/`VIEWER`, `1280×720` zero overflow e `0` erros JS/HTTP.
- [ ] **CA-04 (Deploy Seguro):** `12_endpoint_blocking_policies.sql` adicionada a `deploy_rmm_update.sh` (testado com `DRY_RUN=1`) e preview interativo local disponível para homologação no Gate Final.
