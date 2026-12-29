# PRODUCT.md — Pulso RMM

Documento-guia de produto para alinhar UX, copy e decisões de interface com a operação real e com a apresentação comercial do **Pulso RMM**.

## 1. Proposta de Valor

Plataforma unificada de monitoramento de computadores, impressoras, ativos de rede, consumo de energia e auditoria LGPD — projetada para dar **visibilidade financeira e operacional imediata para gestores** e **ação remota segura e auditável para equipes de TI**.

## 2. Perfis de Usuário

| Perfil | Objetivo Principal | Acesso Permitido |
| :--- | :--- | :--- |
| **`ADMIN_N2`** | Gestão total, segurança, usuários, infraestrutura e políticas | Completo (inclusive desligamento sob demanda, revogação, configurações e sondas) |
| **`TECH_N1`** | Suporte diário, diagnóstico, abertura de atendimento e impressoras | Operacional (sem gestão crítica de usuários/infraestrutura/exclusão definitiva) |
| **`VIEWER`** | Acompanhamento gerencial sem alteração | Somente leitura + relatórios permitidos |
| **`DEMO`** | Demonstração comercial para clientes interessados | Somente visualização limpa: **sem** escrita, **sem** download de agente, **sem** relatórios bloqueados, **sem** CSV de energia e **sem** aba de servidor remoto |

## 3. Mapa de Telas Principais

1. **Dashboard** (`AnalyticsDashboardView.jsx`) — Tela inicial. Resumo executivo imediato: saúde da frota, energia em tempo real vs. período anterior, impressões e alertas que exigem atenção.
2. **Inventário** (`InventoryView.jsx` + `DiagnosticDrawer.jsx`) — Estações de trabalho com filtros acima dos KPIs, ordenação por coluna, abertura de painel lateral sem perder o contexto da lista e geração do PDF de Impressões (com filtro de Unidade e Setor).
3. **Impressoras & Ativos de Rede** (`NetworkDevicesView.jsx` + `NetworkDeviceDrawer.jsx`) — Separação clara entre Impressoras e demais ativos, monitoramento autônomo via sonda local, previsão de toner, custos/franquia em R$ (quando configurados), fila ao vivo e varredura assistida de LAN.
4. **Energia** (`EnergyMonitoringView.jsx`) — Quanto as estações ligadas estão gastando agora vs. ontem/semana passada, dentro e fora do expediente, por unidade e período.
5. **Relatórios Executivos** (`ExecutiveReportsView.jsx`) — Consolidação por período, bairro, unidade e setor (tela, PDF A4 e Excel `.xlsx`).
6. **Auditoria & Segurança** (`MonitoringAuditView.jsx`) — Trilha imutável em linguagem humana clara (origem → destino em movimentações, zero códigos internos expostos).
7. **Mapa 3D / Digital Twin** (`DigitalTwin3D.jsx` / `NetworkOverviewView.jsx`) — Visão espacial das unidades e salas.
8. **Configurações** (`SettingsView.jsx`) — Usuários, políticas, agendamentos de desligamento, limites de criticidade e parâmetros de energia.

## 4. Glossário Obrigatório: Termo Técnico → Linguagem para Gestor

Telas gerenciais, banners e relatórios PDF **não devem exibir códigos crus ou jargão interno**. Use a coluna da direita:

| Evitar (Técnico / Interno) | Preferir (Linguagem de Gestor) |
| :--- | :--- |
| `AGENT_AUTH_FAILED` | Autenticação do agente recusada |
| `MACHINE_RELOCATED` | Estação movida (`Sala A → Sala B`) |
| `RESOLVED · PRINTER_ERROR` | Resolvido · Erro na impressora |
| `v2.22.0-native-exe` | Agente v2.22.0 |
| `Event ID 307` | Registro de impressão por usuário |
| `SNMP` (isolado, sem contexto) | Contador físico da impressora |
| `AUDIT. (1D)` / `REAL SNMP (1D)` | Identificado por usuário / Contador físico (hoje) |
| `path: /agent/pending · agentUuid: ...` | Resumo direto em frase PT-BR (estação, IP e motivo) |
| `Sonda Local ativa: <PC padrão>` (quando outro PC foi escolhido) | Sonda selecionada: `<PC escolhido> · <IP> · Agente vX.Y.Z` |
| `Offline > 24h` sem contexto | Desligado há mais de 24h |

## 5. Princípios de Copy Comercial & LGPD

- Sempre deixar claro que a auditoria de impressão é **estritamente quantitativa** (usuário, estação, impressora e quantidade de páginas — títulos e conteúdos de documentos nunca são coletados).
- Manter tom objetivo, institucional e sem exageros ("marketing fluff").
- Em alertas de hardware, sempre diferenciar claramente **RAM**, **SSD/Disco**, **IP** e **movimentação de setor**.
