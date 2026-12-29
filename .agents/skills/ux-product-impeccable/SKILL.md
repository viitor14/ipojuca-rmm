---
name: ux-product-impeccable
description: >-
  Audits, critiques, distills, and polishes Pulso RMM operational dashboards,
  drawers, modals, and A4 PDF reports for non-technical managers and IT staff.
  Use alongside design-taste-frontend when redesigning, reviewing, simplifying,
  or polishing any frontend screen or report.
---

# UX Product Impeccable — Pulso RMM

Protocolo operacional em 4 fases (inspirado em `pbakaus/impeccable`, modo **Operate**) calibrado para o Pulso RMM. Atua em dupla com `.agents/skills/design-taste-frontend/SKILL.md`: a **Taste** governa estética, ritmo e acabamento visual; a **Impeccable** governa clareza gerencial, redução de ruído e usabilidade real.

> Leia `DESIGN.md` e `PRODUCT.md` na raiz do repositório antes de propor ou editar qualquer tela.

## Fase 1 — Critique (Persona Gestor vs. Técnico N1)

Avalie a tela ou componente sob duas lentes explícitas antes de alterar código:

1. **Gestor não-técnico (Secretário / Diretor / Cliente DEMO):**
   - **Regra dos 5 segundos:** ao abrir a tela, fica óbvio *o que está funcionando*, *o que está parado/crítico*, *quanto está custando* e *o que precisa de ação*?
   - **Zero jargão exposto:** procure e sinalize códigos `UPPER_SNAKE_CASE` (`AGENT_AUTH_FAILED`, `MACHINE_RELOCATED`, `PRINTER_ERROR`), siglas sem contexto (`SNMP`, `Event ID 307`, `IPP`, `WSD`), sufixos técnicos (`-native-exe`) e endereços MAC/IP onde deveria haver um nome legível de setor/impressora.
   - Consulte o glossário obrigatório em `PRODUCT.md` para traduzir cada termo.
2. **Técnico N1 / Admin N2:**
   - As ações frequentes (diagnosticar, ver no mapa, testar sonda, gerar PDF, limpar fila) estão a no máximo 1–2 cliques?
   - Filtros ficam **acima** dos KPIs que respondem a eles e refletem exatamente o recorte selecionado?
   - Listas de filtros e colunas relevantes estão ordenadas alfabeticamente (pt-BR) ou com setas de ordenação?

## Fase 2 — Distill (Redução de Ruído Visual)

Remova ativamente o que atrapalha a leitura:

- Elimine cards dentro de cards com bordas duplicadas; prefira separação por espaço e hairline `1px` (`borderSubtle`).
- Não duplique a mesma métrica com nomes diferentes na mesma tela (ex.: mostrar "Auditado" e "SNMP" lado a lado sem explicar qual é o **Total Consolidado**).
- Em relatórios PDF/A4 e resumos: exiba primeiro o **número consolidado em destaque** (`X páginas`), depois o breakdown discreto; oculte seções redundantes (ex.: tabela "Por Unidade" quando o escopo já é 1 única unidade ou setor).
- Remova explicações longas em parágrafos quando uma micro-nota de 1 linha ou tooltip resolve.

## Fase 3 — Audit (Layout, Scroll, Estados e Acessibilidade)

Checklist obrigatório antes de aprovar qualquer view/modal:

- **Modais roláveis (`ModalCard`):**
  - `max-height: 88vh; display: flex; flex-direction: column; overflow: hidden;`
  - Quando houver `<form>` envolvendo `.m-body` e `.m-foot`, o `<form>` **deve** ter `display: flex; flex-direction: column; flex: 1 1 auto; min-height: 0; overflow: hidden;`.
  - `.m-head` e `.m-foot` com `flex-shrink: 0;` (botões **Cancelar / Salvar** nunca podem ficar cortados fora da tela em `1366×768`).
  - `.m-body` com `flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain;`.
  - Inputs `type="number"` com `onWheel={(e) => e.currentTarget.blur()}` para o scroll não alterar valores acidentalmente.
- **Estados completos:** loading explícito (loader/skeleton com texto claro em operações > 300ms como varredura LAN e troca de data), estado vazio útil e erro acionável em PT-BR.
- **Números e tabelas:** `font-variant-numeric: tabular-nums` em KPIs, contadores, valores em R$ e colunas numéricas.
- **Contraste e legibilidade:** texto primário `>= 7:1`, secundário `>= 4.5:1` (tokens de `frontend/src/styles/theme.js`).
- **Viewports obrigatórios:** `1366×768` (notebook corporativo) e `1920×1080` (monitor desktop), sem overflow horizontal.

## Fase 4 — Polish (Acabamento Pré-Entrega)

- Alinhe espaçamentos à grade de 4px e mantenha apenas o acento institucional `#2D6A4F` (`brandPrimary`), reservando âmbar/vermelho exclusivamente para alertas reais.
- Use transições curtas e discretas (`90ms–200ms`, `cubic-bezier(0.2, 0.8, 0.2, 1)`).
- Respeite rigorosamente as travas de perfil (`DEMO` sem botões de escrita, download de agente, relatórios bloqueados ou aba de servidor remoto).

## Validação Obrigatória

1. Executar `npm --prefix frontend run build` e confirmar `BUILD_EXIT=0` (mantendo `frontend/dist/` atualizado).
2. Quando a suíte Playwright existir (Etapa 2), validar com `npm --prefix frontend run test:e2e`.
3. Reportar explicitamente: *o que foi simplificado (Distill)*, *quais jargões foram removidos*, *quais arquivos foram alterados* e *o resultado do build/teste*.
