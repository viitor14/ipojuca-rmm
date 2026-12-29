---
name: web-design-react-audit
description: >-
  Reviews and optimizes React 18, Vite, Styled Components, and Socket.io UI
  code for web interface accessibility, clipboard compatibility over HTTP, and
  multi-user rendering performance. Use when auditing, refactoring, or adding
  features to large frontend components in Pulso RMM.
---

# Web Design & React Audit — Pulso RMM

Protocolo baseado em `vercel-labs/agent-skills` (`web-design-guidelines` + `react-best-practices`), calibrado para a stack real do Pulso RMM (**React 18 + Vite 6 + Styled Components 6 + Socket.io Client + Three.js/R3F**).

## 1. Web Interface Guidelines & Acessibilidade

- **Botões apenas com ícone:** exigir `aria-label` claro e descritivo em PT-BR (e `title` quando útil).
- **Modais e drawers:**
  - `role="dialog"` e `aria-modal="true"`.
  - Suporte a fechar com tecla `Escape` quando não estiver salvando (`!busy`).
  - Foco visível preservado (nunca usar `outline: none` sem substituto).
- **Formulários:** todo `<input>` / `<select>` / `<textarea>` associado a `<label htmlFor="...">` ou envolvido diretamente por `<label>`, com mensagens de erro legíveis e `disabled` durante submit.
- **Compatibilidade Clipboard em HTTP (CRÍTICO neste projeto):**
  - Produção atual (`http://31.97.86.253:8095`) opera em HTTP (não é *secure context*, então `navigator.clipboard` pode ser `undefined`).
  - **Proibido** chamar `navigator.clipboard.writeText(...)` diretamente. Sempre importar e usar `copyTextToClipboard` de `frontend/src/utils/clipboard.js`.
- **Links e downloads:** não expor rotas restritas ao perfil `DEMO`; manter estados de bloqueio consistentes com o backend.

## 2. React 18 Performance (Multi-Gestores Logados)

Componentes críticos de alto volume no projeto: `DiagnosticDrawer.jsx`, `InventoryView.jsx`, `MonitoringAuditView.jsx`, `NetworkDevicesView.jsx`, `AnalyticsDashboardView.jsx`.

- **Sem waterfalls de fetch:** disparar chamadas independentes em paralelo (`Promise.all`) e cancelar/ignorar respostas obsoletas quando o usuário troca rapidamente de máquina ou data.
- **Memoização intencional:** listas filtradas, ordenadas e agrupadas (`units`, `machines`, `networkDevices`, `sectors`) devem usar `useMemo` com dependências estáveis e `useCallback` em handlers passados para filhos pesados.
- **Controle de re-render em tempo real (Socket.io):**
  - Agrupar ou aplicar throttle em eventos de alta frequência (`machine:updated`, `network:updated`) antes de disparar `setState` global no `App.jsx` quando houver vários operadores logados.
  - Nunca recriar `styled.div` ou componentes dentro do corpo de renderização.
- **Bundle & Three.js:** manter `DigitalTwin3D` e módulos pesados carregados via lazy import quando aplicável e verificar tamanho de chunks no output do `vite build`.

## 3. Segurança no Frontend

- Nunca renderizar HTML não escapado vindo da API (`dangerouslySetInnerHTML`).
- Em geradores HTML/PDF (`printingReportPdf.js`, `ExecutiveReportsView.jsx`), todo campo dinâmico deve passar por `escHtml(...)`.
- Nunca persistir segredos sensíveis além do necessário no `localStorage` nem logar tokens JWT em `console.log`.

## Validação Obrigatória

1. Verificar que não há chamadas diretas a `navigator.clipboard`:
   ```powershell
   Get-ChildItem -Path "frontend\src" -Recurse -Include "*.js","*.jsx" | Select-String -Pattern "navigator\.clipboard"
   ```
   (Permitido apenas dentro de `frontend/src/utils/clipboard.js`.)
2. Executar `npm --prefix frontend run build` e confirmar `BUILD_EXIT=0` (sem erros de sintaxe/import e verificando se algum novo chunk ultrapassou limites excessivos).
3. Registrar no resumo os gargalos corrigidos, verificações de acessibilidade e resultado do build.
