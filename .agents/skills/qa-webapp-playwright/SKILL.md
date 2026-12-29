---
name: qa-webapp-playwright
description: >-
  Runs isolated local Playwright E2E tests and visual/geometric audits against
  Pulso RMM in real browser viewports (1366x768 and 1920x1080). Use to catch
  UI regressions, clipped modal buttons, broken scrolling, RBAC leaks, console
  errors, and HTTP 5xx responses before releasing changes to clients.
---

# QA Webapp Playwright — Pulso RMM

Protocolo baseado em `anthropics/skills/webapp-testing`, calibrado para validar o Pulso RMM em navegador real antes que bugs cheguem aos gestores ou clientes.

## Regra de Ouro de Segurança

- **NUNCA** execute testes E2E ou scripts destrutivos contra a VPS de produção (`31.97.86.253`).
- Sempre suba o ambiente 100% local e isolado:
  - Backend: `DB_MODE=memory` em porta local (ex.: `4010`).
  - Frontend: Vite local apontando `VITE_BACKEND_URL` para o backend local.

## Matriz Obrigatória de Verificação

1. **Viewports:**
   - **Notebook corporativo:** `1366×768` (prioridade máxima — onde modais e tabelas costumam cortar).
   - **Desktop Full HD:** `1920×1080`.
2. **Perfis:**
   - `ADMIN_N2` (fluxo completo: Dashboard, Inventário, Drawer, Impressoras/Rede, Modais, Energia, Relatórios, Auditoria).
   - `DEMO` (garantir bloqueio visual de ações de escrita, download de agente, botões de relatório e aba de servidor remoto).
3. **Critérios de Aprovação (Zero Tolerância):**
   - Zero `console.error` não esperado.
   - Zero `pageerror` (exceções JavaScript não tratadas).
   - Zero respostas HTTP `>= 500` na rede.
   - Zero overflow horizontal (`document.documentElement.scrollWidth <= window.innerWidth + 1`).
   - Todo modal aberto (`[role="dialog"]` ou `[data-netdev-modal]`) deve ter:
     - Rodapé (`.m-foot` / botões de ação principais) **100% visível dentro da viewport** (`rect.bottom <= window.innerHeight + 1`).
     - Corpo (`.m-body`) rolável quando o conteúdo exceder a altura disponível (`scrollHeight > clientHeight` → `overflowY === 'auto' || 'scroll'`).

## Execução (Windows PowerShell 5.1)

Lembre-se: PowerShell 5.1 não aceita `&&` nem `||`; use `;` e cheque `$LASTEXITCODE`.

```powershell
# 1. Testes de API, RBAC e segurança do backend
npm --prefix backend test; echo "TEST_EXIT=$LASTEXITCODE"

# 2. Build de produção do frontend
npm --prefix frontend run build; echo "BUILD_EXIT=$LASTEXITCODE"

# 3. Suíte E2E Playwright (a partir da Etapa 2)
npm --prefix frontend run test:e2e; echo "E2E_EXIT=$LASTEXITCODE"
```

## Registro de Evidências

- Consolidar resultados em `production_artifacts/QA_Report.md` (anexando nova seção para o ciclo, **sem sobrescrever** histórico anterior).
- Capturar screenshots em falhas ou em revisões antes/depois (sem commitar artefatos temporários desnecessários).
- Qualquer falha `CRITICAL`/`HIGH` ou botão cortado reprova a entrega até ser corrigido e retestado.
