# DESIGN.md — Pulso RMM Design System

Guia oficial de identidade visual e padrões de interface do **Pulso RMM**, extraído dos tokens reais em `frontend/src/styles/theme.js`. Deve ser consultado em conjunto com `ux-product-impeccable`, `design-taste-frontend` e `web-design-react-audit`.

## 1. Princípio Visual

Interface operacional limpa, editorial e de alto contraste — voltada para **gestores tomarem decisão em 5 segundos** e **técnicos agirem sem poluição visual**.

- **Um único acento institucional:** Verde-floresta `#2D6A4F`.
- **Cor semântica reservada para estado real:** nunca usar vermelho/âmbar para decoração.
- **Hierarquia por espaço e hairline 1px**, evitando cards aninhados com bordas pesadas.

## 2. Tokens Oficiais (`frontend/src/styles/theme.js`)

| Token | Valor | Uso |
| :--- | :--- | :--- |
| `colors.bgCanvas` | `#F4F5F2` | Fundo neutro editorial das páginas |
| `colors.bgSurface` | `#FFFFFF` | Cards, tabelas, drawers e modais |
| `colors.bgSurfaceSubtle` | `#F6F7F4` | Cabeçalhos discretos, fundos de resumo |
| `colors.bgSurfaceHover` | `#EEF1EC` | Hover sutil de linhas e itens |
| `colors.borderSubtle` | `rgba(30, 36, 32, 0.09)` | Hairlines 1px padrão |
| `colors.borderStrong` | `rgba(30, 36, 32, 0.18)` | Inputs e contornos de destaque |
| `colors.textPrimary` | `#1E2420` | Títulos e dados principais (>= 12:1) |
| `colors.textSecondary` | `#5B655F` | Rótulos e descrições (>= 5.5:1) |
| `colors.textMuted` | `#7B857F` | Metadados auxiliares |
| `colors.brandPrimary` | `#2D6A4F` | Ação primária, foco, marca |
| `colors.brandPrimaryHover` | `#23533D` | Hover da ação primária |
| `colors.status.NORMAL` | `#2D6A4F` | Online / saudável |
| `colors.status.WARNING` | `#B45309` | Atenção / toner baixo |
| `colors.status.CRITICAL` | `#C81E1E` | Crítico / erro grave |
| `colors.status.OFFLINE` | `#64748B` | Offline / indisponível |

## 3. Tipografia & Números

- **Interface (`sans` / `display`):** `'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`
- **Dados técnicos (`mono`):** `'JetBrains Mono', 'Consolas', monospace` (somente para IP, código, versão ou contador técnico quando necessário).
- **Números tabulares obrigatórios:** aplicar `font-variant-numeric: tabular-nums` em KPIs, tabelas, custos em `R$`, porcentagens, contadores de páginas e timers.

## 4. Raios, Sombras e Motion

- **Raios:** `sm: 6px`, `md: 10px`, `lg: 12px`, `pill: 999px`.
- **Sombras:** `sm` (cards sutis), `md` (popovers), `lg` (modais e drawers).
- **Motion:** `ease: cubic-bezier(0.2, 0.8, 0.2, 1)`, `press: 90ms`, `fast: 150ms`, `panel: 200ms`. Nada de animações lentas ou chamativas sem função.

## 5. Regras Obrigatórias de Componentes

1. **Modais com scroll e rodapé fixo (`ModalCard`):**
   - `max-height: 88vh; display: flex; flex-direction: column; overflow: hidden;`
   - Se houver `<form>` dentro do `ModalCard`, ele **precisa** ter `display: flex; flex-direction: column; flex: 1 1 auto; min-height: 0; overflow: hidden;`.
   - `.m-head` e `.m-foot` com `flex-shrink: 0;`, garantindo botões **Cancelar / Salvar** sempre visíveis em `1366×768`.
   - `.m-body` com `flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain;`.
   - Inputs `type="number"` devem ter `onWheel={(e) => e.currentTarget.blur()}`.
2. **Filtros e ordenação:**
   - Filtros ficam **acima** dos KPIs que respondem ao filtro.
   - Opções de dropdown ordenadas alfabeticamente (pt-BR).
   - Cabeçalhos de tabela ordenáveis usam setas claras de direção.
3. **Feedback de carregamento:**
   - Ações assíncronas com latência percebida (`varredura LAN`, troca de data em impressões, geração de relatório) devem mostrar loader discreto com estado legível (e tempo decorrido quando aplicável).
4. **Cópia para área de transferência:**
   - Sempre usar `copyTextToClipboard` de `frontend/src/utils/clipboard.js` (compatível com HTTP `:8095`).
5. **Relatórios PDF A4 (`printingReportPdf.js`):**
   - Destaque visual primeiro no **número consolidado** (`Total impresso no período` + `No mês atual desde 01/MM`).
   - Ocultar tabelas redundantes (ex.: tabela por unidade quando há apenas 1 unidade ou setor).
   - Escape obrigatório de HTML (`escHtml`) em todo valor dinâmico.
6. **Texto e encoding:**
   - Aplicar `fixTextEncoding(...)` onde nomes de unidades/setores vindos do banco possam conter mojibake.
