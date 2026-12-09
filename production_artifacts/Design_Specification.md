# Especificação de Design System, UI/UX e Digital Twin 3D — RMM Ipojuca (v2.0 Spatial OS)

**Ciclo:** #02 (Revisão de Identidade Visual & Experiência Espacial)  
**Fase:** FASE 5 — Design e Experiência do Usuário  
**Responsável:** `@designer`  
**Skills Consultadas:** `.agents/skills/designer/design_system.md`, `.agents/skills/designer/ux_dashboard.md`

---

## 1. Conceito Criativo: "Spatial CAD Command & Tactical Telemetry"

Para romper completamente com o visual padronizado de dashboards gerados por IA (barra superior + grade de 2 colunas de cartões azuis arredondados), o RMM Ipojuca adota o paradigma **Spatial Command Canvas** (inspirado em interfaces de engenharia espacial, sistemas CAD arquitetônicos, *Teenage Engineering* e *Palantir/VisionOS*):

1. **O Digital Twin 3D É o Próprio Fundo da Aplicação (100vw × 100vh):**
   - Não existe "caixa" prendendo o mapa 3D. A planta tridimensional da Unidade de Saúde ocupa 100% do viewport como um palco espacial contínuo.
2. **HUD Tático Flutuante com Geometria Chanfrada (Chamfered Glass):**
   - Os controles e painéis flutuam sobre o espaço 3D com vidro fumê de obsidiana (`rgba(10, 11, 14, 0.78)` + `backdrop-filter: blur(22px)`), cantos cortados em 45° (`clip-path` técnico), marcas de mira (`+`) nos vértices e tipografia industrial.
3. **Câmera Inteligente com "Fly-To" Cinematográfico:**
   - Ao selecionar qualquer computador no Dock inferior ou no próprio espaço 3D, a câmera interpola suavemente (`lerp`) em direção à estação de trabalho selecionada, permitindo alternar entre **Vista Isométrica 3D**, **Planta Baixa CAD (Topo 90°)** e **Foco Aproximado na Estação**.

---

## 2. Paleta de Cores Não-Convencional & Tipografia Editorial

### 2.1. Tokens Cromáticos ("Obsidian, Acid Titanium & Bio-Phosphor")
| Token | Hexadecimal | Papel Visual |
| :--- | :--- | :--- |
| `bg.void` | `#050507` | Vácuo espacial do palco 3D e grade arquitetônica |
| `bg.hud` | `rgba(11, 12, 16, 0.80)` | Superfície translúcida dos módulos HUD flutuantes |
| `accent.acid` | `#D4FF33` | **Acid Lime / Titanium** — Foco ativo, mira de seleção e destaque de câmera |
| `text.bone` | `#F4F4F0` | Branco osso/papel técnico para máxima nitidez sem ofuscamento |
| `text.muted` | `#7E8494` | Cinza técnico para rótulos de coordenadas e telemetria secundária |
| `status.NORMAL` | `#00F5A0` | **Bio-Phosphor Mint** — Operação nominal |
| `status.WARNING` | `#FFB800` | **Solar Amber** — Atenção / Limiar preventivo |
| `status.CRITICAL` | `#FF2A54` | **Signal Vermilion** — Anomalia crítica + feixe laser vertical 3D |
| `status.OFFLINE` | `#525866` | **Carbon Slate** — Silêncio de telemetria |

### 2.2. Tipografia
- **Display & Títulos Arquitetônicos:** `'Space Grotesk', sans-serif` (caixa alta, tracking expandido, peso 700).
- **Engenharia & Coordenadas:** `'IBM Plex Mono', 'JetBrains Mono', monospace` (`tabular-nums`, índices numéricos `[01]`, coordenadas GPS das unidades de Ipojuca).

---

## 3. Anatomia Espacial da Interface

1. **Masthead Arquitetônico Superior Flutuante:**
   - Exibe coordenadas geográficas da rede municipal de saúde de Ipojuca, seletor de Unidades em formato de *chaves táticas* com LEDs de estado, seletor de Câmera (`ISO 3D`, `PLANTA CAD`, `FOCO`) e chaveador de Perfil RBAC.
2. **Radar Esquerdo de Incidentes Autônomos (n8n / WhatsApp Live Ticker):**
   - Feed compacto flutuante à esquerda com os protocolos abertos autonomamente pelo n8n e atalho de foco imediato nas máquinas críticas.
3. **Dock Inferior de Estações (Hardware Keycap Matrix):**
   - Barra flutuante horizontal na base da tela onde cada computador da unidade é representado como um **módulo físico/keycap numerado** com anel de carga de CPU/Disco. Clicar em um módulo move a câmera 3D até a mesa correspondente.
4. **Lâmina Tática Direita (`DiagnosticDrawer`):**
   - Painel chanfrado flutuante à direita com medidores circulares SVG de CPU, RAM, Disco e Temperatura, gráfico de pulso em tempo real, chapa de identificação de hardware (BIOS/MAC/Serial) e matriz de chaves de comando remoto homologado.

---

## 4. Evolução Visual & Arquitetura 3D — Ciclo #03 ("Architectural Bio-CAD & Holographic Telemetry")

1. **Planta Conectada com Corredor Central e Eletrocalhas de Fibra Óptica:**
   - O piso do Digital Twin recebe uma **passarela central técnica** integrando todos os setores da unidade, com marcações CAD de coordenadas, anéis concêntricos de radar no solo e um **Bastidor Central de Rede (Core Switch Rack)** com LEDs de atividade.
   - Cada estação real conectada exibe um **conduíte luminoso de fibra óptica** traçado ortogonalmente pelo piso desde o Core Switch até a bancada da máquina, pulsando na cor do seu estado operacional (`#00F5A0`, `#FFB800`, `#FF2A54` ou `#525866`).
2. **Detalhamento de Mobiliário Clínico e Estações de Trabalho:**
   - **Setores com Identidade Clínica Realista:**
     - *Recepção / Triagem:* Balcão de atendimento em L chanfrado, totem de retirada de senhas e longarinas de espera.
     - *Consultórios / Enfermagem:* Maca clínica estofada com travesseiro e estrutura tubular, armário vitrine de medicamentos/insumos e biombo hospitalar.
     - *Farmácia / Sala de Vacina:* Câmara fria vertical de imunobiológicos com visor digital (`+4.0°C`) e estantes modulares.
     - *Administração / TI:* Rack de servidores com painéis de LEDs e bancada técnica.
   - **Estação de Trabalho Completa:**
     - Mesa técnica chanfrada + cadeira ergonômica em base estrela + gabinete torre com janela acrílica + monitores duplos em braço articulado + teclado iluminado + mouse + **impressora física de prontuário** com LED indicador do `spooler_running` (`#00F5A0` ativa / `#FF2A54` parada).
3. **HUD Holográfico & Controle de Camadas (`Scene Layer Matrix`):**
   - Controles táticos para ativar/desativar em tempo real:
     - `CAMADA: MOBILIÁRIO` (exibe/oculta móveis clínicos para foco puro em TI)
     - `CAMADA: FIBRA / REDE` (exibe/oculta a malha de cabeamento estruturado e pulsos de dados)
     - `CAMADA: HOLOGRAMAS` (exibe/oculta os callouts flutuantes 3D)
     - `CAMADA: LUZ VOLUMÉTRICA` (feixes atmosféricos sobre os setores e o rack central)
   - Novo modo de câmera **`ORBITAL AUTO`** para apresentação contínua em monitores de NOC/Sala de Situação da TI de Ipojuca.


---

## 5. Reformulação Visual e Artística — Ciclo #08: Editorial Minimalista & Maquete Isométrica Habblaude

### 5.1. Novo Paradigma Visual: "Quiet Infrastructure & Architectural Diorama"
Substituição definitiva da estética futurista por um design editorial requintado e acolhedor:
- **Zero Neon, Zero Glow, Zero Hologramas**: Todo brilho excessivo, partículas e feixes cósmicos foram eliminados.
- **Paleta Editorial Neutra**: Fundos claros `#F4F5F2`, cartões brancos `#FFFFFF` com sombras suaves difusas, divisórias discretas `#E4E8E3` e tipografia carvão `#242925`. Cor institucional de apoio `#52796B`.
- **Cores Semânticas Reservadas**: Verde suave `#2D6A4F` para Online, Âmbar `#D97706` para Atenção, Vermelho `#DC2626` para Crítico e Cinza `#718096` para Offline.

### 5.2. Direção Artística da Maquete 3D (Inspiração Habblaude)
- **Perspectiva Isométrica de Diorama**: Câmera ajustada no clássico ângulo isométrico de 35.264° com rotação de 45°, transmitindo a sensação de uma maquete tátil em miniatura sobre uma base arquitetônica de madeira clara.
- **Paredes Cortadas em L (*Cutaway Half-Walls*)**: As paredes dos setores possuem altura reduzida e cortes estratégicos para permitir visualização completa do interior das salas sem bloqueio visual.
- **Mobiliários em Estilo Voxel / Pixel Art 3D**:
  - Mesas de trabalho estilizadas com acabamento em carvalho claro e pés metálicos escuros.
  - Cadeiras ergonômicas em miniatura.
  - Balcão de atendimento na recepção, macas clínicas e biombos nos consultórios/enfermagem, armários modulares de farmácia e mini-rack de telecomunicações.
- **Computadores em Miniatura com Micro-LEDs de Status**:
  - Mini gabinetes e telas slim proporcionais sobre as mesas reais.
  - Indicadores luminosos sutis apenas no bezel do monitor, sem iluminar a cena inteira.
  - Efeito suave de destaque na mesa e tooltip discreto ao pairar o mouse (*hover*).

---

## 6. Especificação de Design Artístico — Ciclo #17: Sala-Piloto da Recepção (Padrão Habblaude Premium)

### 6.1. Diretriz Visual da Sala-Piloto
A Sala-Piloto (Recepção & Triagem) estabelece um novo padrão artístico para o Gêmeo Digital:
- **Transição de Blocos Procedurais para Miniaturas Modeladas:** Cada peça é dotada de proporção, espessura, chanfros, texturas limpas e materiais diferenciados (madeira carvalho, tecido acolchoado, metal escovado, vidro acrílico translúcido, cerâmica esmaltada).
- **Harmonia de Cores e Iluminação de Estúdio:** O ambiente combina paredes em tom linho suave `#F5EBE0`, rodapés de madeira nobre `#5C4033`, piso em parquet de carvalho claro `#C89D66` de baixo ruído e tapete de entrada azul royal `#1D4ED8` com borda celeste `#60A5FA`.
- **Iluminação Suave sem Faixas Diagonais:** Eliminação de sombras duras com `shadow-radius = 3.5`, `shadow-bias = -0.0005` e luz de preenchimento a 120° da luz solar.

### 6.2. Especificação dos Modelos da Sala-Piloto
1. **Balcão de Recepção (`ReceptionDeskHabblaude`):**
   - Geometria em L estilizada com tampo chanfrado em madeira carvalho natural (`#C8B298`).
   - Painel frontal com acabamento de ripas verticais em marfim suave (`#FAF9F6`), rodapé metálico recuado (`#8D6E63`).
   - Divisória superior de atendimento em vidro acrílico translúcido (`#E0F2FE`, opacidade 0.35).
   - Interior equipado com gaveteiro de fichas, nicho para impressora térmica e torre do PC.
2. **Mesa Executiva (`OfficeDeskHabblaude`):**
   - Tampo encorpado de carvalho claro (`1.34m x 0.82m x 0.08m`).
   - Gaveteiro lateral integrado com 3 gavetas em acabamento branco acetinado (`#FAF9F6`) e puxadores horizontais metálicos escovados (`#94A3B8`).
   - Pés metálicos em tubo de aço grafite escuro (`#4A4F55`) com travessa inferior de reforço.
3. **Cadeira Ergonômica (`ErgonomicChairHabblaude`):**
   - Assento acolchoado em tecido grafite (`#374151`) com curvatura anatômica frontal.
   - Encosto alto anatômico com suporte lombar integrado (`#374151`).
   - Apoios de braço em T em poliuretano preto fosco (`#1F2937`).
   - Haste do pistão pneumático cromada (`#9CA3AF`) e base aranha de 5 raios com mini-rodízios de nylon (`#111827`).
4. **Miniatura de Estação de Informática (`ComputerStationHabblaude`):**
   - **Monitor Widescreen:** Bezel ultrafino preto fosco (`#1F242B`), base metálica inclinada, tela fosca com emissividade semântica suave de status (`#2D6A4F` online, `#D97706` atenção, `#DC2626` crítico, `#2D3748` offline) e micro-LED de telemetria no canto inferior direito do bezel.
   - **Gabinete Torre:** Chassi metálico cinza-chumbo (`#1F2937`), grade frontal de arrefecimento (`#111827`), botão power circular (`#9CA3AF`), portas USB e micro-LED de atividade pulsante do agente.
   - **Teclado Slim & Mouse:** Teclado baixo com linhas de relevo de teclas, mousepad retangular escuro (`#1E293B`) e mouse óptico ergonômico esculpido (`#334155`).
5. **Impressora de Prontuário (`ThermalPrinterHabblaude`):**
   - Gabinete compacto hospitalar em cinza claro (`#F9FAFB`), bandeja de saída com folha de prontuário branca projetada e micro-LED verde indicador de spooler ativo.
6. **Armário de Arquivo (`StorageCabinetHabblaude`):**
   - Armário vertical de duas portas em marfim acetinado com puxadores verticais metálicos.
7. **Longarina de Espera (`WaitingLoungeHabblaude`):**
   - Barra estrutural em tubo de aço (`#64748B`) com pés anti-derrapantes e 3 assentos anatômicos acolchoados em azul royal hospitalar (`#1E3A8A`).
8. **Bebedouro de Água Mineral (`WaterDispenserHabblaude`):**
   - Gabinete de aço esmaltado branco, pingadeira cinza, torneiras azul e vermelha e galão de 20L translúcido com água azul cristalina (`#60A5FA`, opacidade 0.78) e tampa azul escura (`#1D4ED8`).
9. **Planta de Interior (`IndoorPlantHabblaude`):**
   - Vaso cônico em cerâmica esmaltada fosca (`#DFD7CB`), terra vegetal escura (`#3D2817`) e folhagem volumétrica estilizada de monstera/samambaia com variação de tons de verde (`#2D6A4F`, `#40916C`, `#52B788`).
10. **Decoração de Parede e Acabamentos:**
    - Relógio de parede redondo com moldura em madeira nobre e ponteiros escuros.
    - Quadro de arte contemporânea com moldura de madeira e vidro.
    - Janelas com moldura de madeira nobre, vidros translúcidos duplos e peitoril.
    - Portal de acesso com batente em madeira nobre e tabuleta de setor.

---

## 7. Especificação de Modelos 3D GLB — Ciclo #18: Biblioteca Modular da Sala-Piloto

### 7.1. Especificações Geométricas e Métricas dos Arquivos GLB
Todos os modelos são compilados com escala métrica 1:1, ponto de pivô fixado no piso (`Y = 0`) para alinhamento imediato com a laje, e orientação voltada para frente (`+Z` frontal):

1. **`furniture/reception_counter.glb`:**
   - **Dimensões:** `Largura: 2.40m | Altura: 1.08m | Profundidade: 1.80m` (formato em L).
   - **Materiais PBR:** Carvalho nobre natural (`#C8B298`, roughness 0.45), ripado em marfim (`#FAF9F6`), rodapé bronze escuro (`#5C4033`) e divisória acrílica translúcida (`#E0F2FE`, opacity 0.35).
2. **`furniture/office_desk.glb`:**
   - **Dimensões:** `Largura: 1.36m | Altura: 0.74m | Profundidade: 0.82m`.
   - **Materiais PBR:** Tampo biselado carvalho acetinado (`#C8B298`), gaveteiro branco pérola com puxadores em aço escovado (`#94A3B8`, metalness 0.8) e pernas tubulares grafite (`#374151`).
3. **`furniture/ergonomic_chair.glb`:**
   - **Dimensões:** `Largura: 0.54m | Altura: 0.96m | Profundidade: 0.52m`.
   - **Materiais PBR:** Estofado anatômico grafite (`#374151`, roughness 0.75), braços pretos (`#1F2937`), coluna cromada (`#9CA3AF`, metalness 0.7) e rodízios em nylon.
4. **`furniture/storage_cabinet.glb`:**
   - **Dimensões:** `Largura: 1.15m | Altura: 1.48m | Profundidade: 0.46m`.
   - **Materiais PBR:** Corpo marfim acetinado com tampo de carvalho e puxadores verticais metálicos.
5. **`tech/workstation_pc.glb`:**
   - **Dimensões:** `Largura: 0.90m | Altura: 0.46m | Profundidade: 0.52m`.
   - **Sub-nós Nomeados para Telemetria:**
     - `ScreenDisplay`: display 16:9 widescreen com material emissivo dinâmico.
     - `StatusLed`: micro-LED cilíndrico na moldura inferior.
     - `Chassis`: carcaça do monitor e torre miniatura com grelhas e botão power.
     - `Peripherals`: teclado slim e mousepad com mouse óptico.
6. **`tech/thermal_printer.glb`:**
   - **Dimensões:** `Largura: 0.28m | Altura: 0.18m | Profundidade: 0.24m`.
   - **Sub-nós:** Fenda com folha de papel e LED indicador `SpoolerLed`.

---

## 8. Especificação Artística dos Modelos de Mobiliário 3D — Ciclo #21 (`@designer`)

Em continuidade direta à homologação do `workstation_pc.glb`, a biblioteca de mobiliário adota o **Padrão Estético Habblaude de Alta Fidelidade**:

1. **Linguagem Geométrica:**
   - Construção com arestas suavizadas via modificadores `Bevel` (de 6mm a 12mm de chanfro com 3 a 4 segmentos).
   - Eliminação completa de caixas procedurais puras ou arestas em ângulo de 90° sem acabamento.
   - Proporções críveis e antropométricas (altura de mesa a 0.76m, assento de cadeira a 0.48m, balcão a 1.10m).
2. **Paleta de Materiais e Shaders PBR:**
   - `Mat_LightOak`: Carvalho claro natural (`#D4B895`, `roughness: 0.45`, `metallic: 0.0`) para tampos e superfícies nobres.
   - `Mat_DarkSteel`: Tubos de aço carbono estrutural (`#2A2F35`, `roughness: 0.40`, `metallic: 0.25`) para pernas e vigas.
   - `Mat_CharcoalFabric`: Tecido técnico anatômico (`#252B33`, `roughness: 0.80`) para estofados e assentos.
   - `Mat_OffWhiteLacquer`: Laca off-white acetinada (`#F0EFEA`, `roughness: 0.35`) para armários e painel do balcão.
   - `Mat_BrushedMetal`: Alumínio escovado reflexivo (`#C5CBD3`, `roughness: 0.25`, `metallic: 0.88`) para puxadores e pistões.
   - `Mat_GlassAcrylic`: Acrílico translúcido protetor (`#E8F4F8`, `roughness: 0.05`, `transmission: 0.90`) para o balcão.
   - `Mat_SlatePolypropylene`: Polipropileno azul ardósia hospitalar (`#4A6572`, `roughness: 0.50`) para a longarina.
3. **Escala e Pivô Padronizados:**
   - Ponto de pivô `(0, 0, 0)` centralizado na base do piso (`Z = 0` no Blender, mapeando para o plano de apoio).
   - Orientação frontal apontando para `+Y` no Blender (mapeando para `+Z` no glTF / Three.js).

---

## 9. Design Espacial, Iluminação e Zoneamento Ergonômico da Recepção — Ciclo #22

**Responsável:** `@designer`  
**Skills Consultadas:** `.agents/skills/designer/design_system.md`, `.agents/skills/designer/ux_dashboard.md`

### 1. Diretrizes de Composição Estética da Recepção (Estilo Habblaude)
- **Atmosfera Acolhedora e Desobstruída:** A recepção de uma unidade de saúde pública moderna deve transmitir serenidade, clareza e acolhimento. As mesas não devem parecer amontoadas nem invadir a área de espera.
- **Zona de Espera Nobre:** A longarina hospitalar em azul ardósia (`waiting_bench.glb`) ganha destaque visual rente à parede oeste, com campo de visão livre para o tapete e a circulação.
- **Tapete Central Limpo:** O tapete azul royal (`#1D4ED8`) com borda suave (`#60A5FA`) atua como âncora visual da sala, sem pernas de mesa ou caixas sobrepostas.
- **Balcão de Recepção como Ponto Focal:** O balcão em L com vidro temperado translúcido é o primeiro elemento visível a quem adentra pelo acesso, integrando a estação piloto com tela discreta de monitoramento e impressora de senhas.

### 2. Parâmetros de Iluminação e Sombras Suaves (Soft Studio Lighting)
- **Direcional Principal:** Intensidade 1.15, `shadow-bias={-0.00004}`, `shadow-normalBias={0.025}`, `shadow-radius={2.5}`. Penumbra de contato suave e gradual sob as sapatas dos móveis e rodízios das cadeiras.
- **Luz de Preenchimento:** Luz fria difusa secundária em ângulo oposto, preenchendo as cavidades verticais e eliminando faixas escuras.


---

## 10. Ergonomia de Posto de Trabalho — Alinhamento entre Cadeira, Vão de Pernas, Teclado e Monitor — Ciclo #23

**Responsável:** `@designer`  
**Skills Consultadas:** `.agents/skills/designer/design_system.md`, `.agents/skills/designer/ux_dashboard.md`

### 1. Diretrizes de Ergonomia Visual e Antropometria 3D
Para assegurar credibilidade visual de maquete arquitetônica premium (estética Habblaude) em todos os postos do hospital:
- **Relação Cadeira $\leftrightarrow$ Mesa $\leftrightarrow$ Periféricos:**
  - A cadeira ergonômica (`ergonomic_chair.glb`) deve obrigatoriamente situar-se no mesmo lado do teclado, mouse e tela do monitor (frente funcional da mesa), jamais atrás do painel de modéstia ou das costas do monitor.
  - O eixo lateral $X = -0.15\text{m}$ alinha o usuário diretamente ao teclado (`kbd_x = -0.06m`) e à faixa central do vão livre de pernas da `office_desk.glb` ($X \in [-0.60, +0.20]$), garantindo distância confortável em relação ao gaveteiro lateral direito ($X \ge +0.23\text{m}$).
  - A distância de profundidade $Z = -0.52\text{m}$ com rotação de $180^\circ$ acomoda a borda frontal do assento próximo ao tampo sem intersecção de geometrias com as gavetas.
- **Orientação Funcional dos Atendentes na Recepção:**
  - Todos os postos da recepção seguem o princípio de **atendimento voltado para o fluxo**:
    - No balcão (Posto 1), o atendente opera dentro da cabine voltado para o visor de vidro e para o acesso público.
    - Nos postos de parede norte e sul (Postos 2, 3 e 4), o operador senta entre a mesa e a parede, olhando para a área central de circulação e recepcionando o paciente pelo lado frontal do painel de modéstia.


---

## 11. Refinamento Proporcional, Mobiliário sem Colisões e Coerência Visual da Recepção — Ciclo #24

**Responsável:** `@designer`  
**Skills Consultadas:** `.agents/skills/designer/design_system.md`, `.agents/skills/designer/ux_dashboard.md`

### 1. Proporção Maquete Cutaway e Limpeza Perimetral
- **Armário Abaixo da Cota de Corte (`1.38m < 1.45m`):** Ao reduzir o armário de arquivos para `1.38m`, toda a peça permanece visualmente contida na escala de diorama isométrico sem ultrapassar o topo das paredes internas, enquanto mantém as portas duplas e puxadores metálicos chanfrados em evidência no canto noroeste.
- **Respiro nas Paredes e Janelas:** A janela norte-oeste (`[-3.30, -2.00]`) fica completamente desimpedida tanto em relação ao armário (`X <= -3.42`) quanto em relação ao quadro de arte (`X = -1.45`), restaurando a entrada de luz natural e a leitura arquitetônica da sala.
- **Longarina com Visada de Atendimento:** Com rotação `-90°` (`-Math.PI / 2`), os 3 assentos em polipropileno azul ardósia voltados para o centro da recepção convidam o usuário visualmente para a área de espera, com viga contínua alinhada na altura correta (`0.38m`).
- **Balcão Funcional e Limpo:** A impressora térmica repousa na extremidade oeste do tampo superior público (`Y = 1.10m`), liberando toda a visão da estação piloto (`machine.id = 9`) sobre a bancada interna de carvalho (`Y = 0.76m`).


---

## 12. Linguagem Visual de Telemetria em 3 Camadas — Ciclo #25

**Responsável:** `@designer`  
**Skills Consultadas:** `.agents/skills/designer/design_system.md`, `.agents/skills/designer/ux_dashboard.md`

### 1. Hierarquia Visual Sem Ruído Poluído
- **Paleta Semântica Refinada (`STATUS_BADGE_THEME`):**
  - `NORMAL` (`ONLINE`): Esmeralda institucional (`#10B981`), pulso lento (`2.4s`), fundo translúcido claro (`rgba(255,255,255,0.94)`).
  - `WARNING` (`ATENÇÃO`): Âmbar de alerta (`#F59E0B`), pulso acelerado (`1.1s`), fundo marfim suave (`rgba(255,251,235,0.97)`) + moldura CAD âmbar no tampo.
  - `CRITICAL` (`CRÍTICO`): Vermelho crítico (`#EF4444`), pulso acelerado (`1.1s`), fundo coral suave (`rgba(254,242,242,0.97)`) + moldura CAD vermelha no tampo.
  - `OFFLINE` (`OFFLINE`): Ardósia neutra (`#64748B`), emissividade zerada (`0.0`), sem animação de pulso e tela em modo standby.
- **Equilíbrio com Estética Habblaude:** O monitor mantém sua tela corporativa realista (sem blocos sólidos neon cobrindo o display), enquanto a leitura de estado é imediatamente óbvia tanto pelo *pill badge* flutuante quanto pelo friso LED no topo do gabinete visível em 360°.


---

## 13. Experiência do Gerenciador de Unidades e Setores e Planta 3D Adaptativa — Ciclo #26

**Responsável:** `@designer`  
**Skills Consultadas:** `.agents/skills/designer/design_system.md`, `.agents/skills/designer/ux_dashboard.md`

- **Acesso Contextual Sem Poluição Visual ([App.jsx](file:///c:/Users/vitor.franca/Desktop/Vitor/monitor/ipojuca-rmm/frontend/src/App.jsx)):**
  - Barra superior (`UnitSwitcherPod`) ganhou os botões `+ Unidade` e `✎ Unidade` com `flex-wrap` natural para escalar de 1 a múltiplas unidades sem quebrar o layout.
  - Card lateral `SETORES` recebeu o botão `+ Setor` e micro-ações `✎` (editar) e `✕` (excluir) em cada `SectorMiniRow` para perfis autorizados.
- **Modal Unificado `UnitSectorManagerModal` ([UnitSectorManagerModal.jsx](file:///c:/Users/vitor.franca/Desktop/Vitor/monitor/ipojuca-rmm/frontend/src/components/UnitSectorManagerModal.jsx)):**
  - Segue rigorosamente o Design System (`Plus Jakarta Sans`, `JetBrains Mono`, superfícies `#FFFFFF`/`#F8FAF8`, acento institucional `#52796B` e alertas `#DC2626`/`#D97706`).
  - Sugestão automática de sigla editável ao digitar o nome, seletor visual em 5 cartões de estilo 3D (`Recepção`, `Consultório`, `Farmácia / Vacina`, `Admin / Enfermagem`, `Sala Técnica / TI`), seção avançada retrátil de medidas/coordenadas 3D e painel de confirmação com escolha de destino ao excluir unidades ou setores que contenham computadores.

---

## 14. Revisão da Direção Visual — Digital Twin Realista ArchViz PBR (Atualização do Ciclo #21)

**Data:** 2026-12-03 · **Responsáveis:** `@designer`, `@frontend`, `@lead`, `@security`

- **Abandono definitivo da estética Pixel Art / Voxel / Habbo:** removido `PixelArtTwin.jsx` e o alternador `Pixel Art | 3D` da barra do Mapa, bem como os 9 modelos `.glb` sem textura (`models/refined/`) e o mobiliário em `<boxGeometry>`.
- **Identidade ArchViz Institucional Humanizada (`ArchitecturalShell.jsx` + `pbrMaterials.js` + `LightingEnvironment.jsx`):**
  - Paredes minerais off-white com micro-relevo PBR, rodapé arquitetônico (`12 cm`), divisórias de corredor em meia-alvenaria + vidro temperado com faixa jateada clínica, portas reais em carvalho entreabertas com visor hospitalar e maçaneta inox, janelas em vão real com esquadria alumínio grafite e persianas horizontais.
  - Pisos diferenciados por `room_theme` usando texturas CC0 reais (`frontend/public/textures/pbr/`, `LICENSES.md`): porcelanato acetinado (`REC` / Corredor), vinílico amadeirado carvalho (`CONS` / `ADM`), porcelanato clínico claro (`FARM`) e piso técnico elevado grafite (`TI`).
  - **Altura adaptativa (Cutaway ↔ Interior):** cutaway limpo na visão isométrica e pé-direito integral `2,85 m` com forro de gesso + painéis LED embutidos `4000K` + iluminação interna suave ao entrar em **1ª Pessoa**.
  - **IBL 100% auto-hospedado:** `<Environment>` composto exclusivamente por `<Lightformer>` locais + `<ContactShadows frames={1}>` (zero CDN externo).
- **Biblioteca PBR + Draco (`frontend/public/models/archviz/`, 15 modelos, `5,07 MB` totais):**
  - Gerada em Blender 5.3 ([build_archviz_assets.py](file:///C:/Users/vitor.franca/Desktop/Vitor/monitor/ipojuca-rmm/frontend/tools/blender/build_archviz_assets.py)) com curadoria plug-and-play para modelos externos de IA ([curate_ai_asset.py](file:///C:/Users/vitor.franca/Desktop/Vitor/monitor/ipojuca-rmm/frontend/tools/blender/curate_ai_asset.py) + [manifest.json](file:///C:/Users/vitor.franca/Desktop/Vitor/monitor/ipojuca-rmm/frontend/public/models/archviz/manifest.json)).
  - `workstation_pc_v2.glb`: monitor 24" slim com tela realista em 3 estados (*Online*, *Ocioso*, *Offline*), gabinete SFF corporativo, deskmat, teclado e mouse em apenas `4` meshes (`-93%` *draw calls*), com filete de status discreto na base substituindo a antiga moldura CAD.


---

## 15. Edifício Empresarial Multi-Pavimentos (Secretaria de Saúde — 2 Andares) — Ciclo #67

**Data:** 2026-12-03 · **Responsáveis:** `@designer`, `@frontend`, `@dba`, `@engineer`, `@qa`

- **Suporte Nativo a Pavimentos (`FLOOR_HEIGHT = 3,25 m`):** setores agora possuem `floor_level` (`1 = Térreo`, `2 = 2º Andar`, expansível até `5`), com alocação espacial independente por pavimento e zero impacto em unidades assistenciais de 1 andar (o seletor de andares só é exibido em prédios multi-pavimentos).
- **Estética Arquitetônica Empresarial (`unit_type === 'SEDE'`):**
  - Fachada executiva com marquise ampla em aço grafite + vidro laminado + iluminação quente, totem institucional verde-floresta/grafite e janelas corporativas panorâmicas (`1,48 m` de altura).
  - Laje estrutural intermediária (`0,34 m`) com friso perimetral em alumínio grafite separando 1º e 2º andares.
  - **Núcleo de Circulação Vertical (`CorporateVerticalCore`):** poço de elevador em aço inox escovado com visor luminoso por pavimento + escada arquitetônica de 2 lances em carvalho e guarda-corpo de vidro.
- **5 Arquétipos Corporativos + 6 Novos Modelos PBR/Draco (21 GLBs totais, `8,67 MB`):**
  - `LOBBY` (Recepção Empresarial), `OPEN` (Escritório Departamental com multifuncional de piso `multifunction_printer_v2.glb`), `EXEC` (Gabinete da Diretoria com mesa executiva em L `exec_desk_v2.glb`, lounge `corporate_sofa_v2.glb` e `coffee_credenza_v2.glb`), `MEET` (Sala de Reuniões com `meeting_table_v2.glb` + 6 cadeiras e `wall_display_tv_v2.glb` 75" videoconferência) e `TI` (CPD com rack 42U).
- **Navegação Integrada:** seletor `[Prédio (2) | 1º Andar | 2º Andar]` na barra do Mapa, lista lateral agrupada por pavimento, troca automática de andar ao clicar em estações (Mapa, Dock, Inventário, Alertas ou Mensagens) e 1ª Pessoa completa em ambos os pisos com salto entre andares direto no `FirstPersonHud`.


---

## 16. Planta Multi-Corredores Balanceada & Galeria Transversal — Ciclo #68

**Data:** 2026-12-03 · **Responsáveis:** `@lead`, `@engineer`, `@frontend`, `@designer`, `@qa`

- **Crescimento Equilibrado por Blocos de Corredor (`repository.js`):** cada corredor cresce de forma simétrica entre ala Norte e ala Sul (diferença máxima de 1 sala) até `3 colunas × 2 alas = 6 salas`. A partir da 7ª sala no mesmo pavimento, um novo corredor (`2,2 m` em `SEDE`, `2,0 m` em unidades assistenciais) é aberto automaticamente — eliminando alas desbalanceadas e salas empilhadas sem circulação.
- **Galeria Transversal Oeste (`floorPlan.js` + `ArchitecturalShell.jsx`):** sempre que um pavimento possui 2 ou mais corredores horizontais, o motor gera automaticamente uma galeria longitudinal envidraçada (`2,2 m` de largura) na face Oeste unindo Corredor 1 ↔ Corredor 2 ↔ Corredor N em uma rede única caminhável em **1ª Pessoa** (`WASD` e clique no piso).
- **Integridade de Portas, Paredes Compartilhadas e Mobiliário (`ArchitecturalShell.jsx` + `layoutEngine.js`):**
  - Detecção de vizinhos nas 4 direções (`north`, `south`, `west`, `east`) garante que paredes compartilhadas entre salas coladas de costas sejam alvenaria interna sólida única (sem janelas externas voltadas para outra sala, sem Z-fighting e jamais com portas apontando para a parede vizinha).
  - Mesas, balcões, TVs (`MEET` na ala Sul posicionada na parede Leste de altura integral) e computadores são orientados pelo lado real da porta de cada corredor (`doorWallSide`).
- **Reorganização em 1 Clique para Unidades Existentes (`POST /api/units/:id/reorganize-layout`):** disponível para `ADMIN_N2` em **`✎ Unidade`** e como pílula contextual **`Organizar corredores`** na barra do mapa sempre que o pavimento atual possuir salas legadas empilhadas ou desbalanceadas, preservando 100% dos computadores, siglas, nomes, andares e temas.


---

## 17. Otimização de FPS e Fluidez do Digital Twin 3D — Ciclo #69

**Data:** 2026-12-04 · **Responsáveis:** `@frontend`, `@lead`, `@designer`, `@qa`

- **Sombras Estáticas Assadas sob Demanda (`LightingEnvironment.jsx`):** `StaticShadowController` desativa `gl.shadowMap.autoUpdate` por frame e dispara o recálculo da sombra direcional exclusivamente em mudanças de planta/andar/modo (mais 2 passagens curtas de estabilização pós-`<Suspense>`), reduzindo o custo de sombra durante órbita e caminhada em 1ª Pessoa para **`0` passagens FBO/frame**.
- **Blindagem de IBL e `ContactShadows` (`React.memo`):** `StaticArchVizEnvironment` (isolado por `qualityMode`) e `StaticContactShadows` (chaveado por `contactBakeKey` + posição memoizada) eliminam recálculos ocultos de `CubeCamera` (6 faces) e depth+blur em trocas de andar ou entrada em 1ª Pessoa.
- **Batching Geométrico (`mergeGeometries`) & Culling de Pavimentos Fechados (`ArchitecturalShell.jsx` + `DigitalTwin3D.jsx`):**
  - Substituição integral de `<meshPhysicalMaterial>` por `SHARED_MATS` (`THREE.MeshStandardMaterial` singleton em cache), consolidação do painel ripado da recepção (`19 → 1` mesh PBR) e mesclagem em cache (`_mergedGeomCache`) de esquadrias de janelas, batentes/ferragens de portas, divisórias de corredor, folhagens e torre vertical (pilares + degraus).
  - Em edifícios multi-pavimentos, andares inferiores fechados sob laje renderizam apenas a envoltória de fachada (sem montar mobiliário, estações nem interiores invisíveis).
- **Cache de Texturas PBR & Clonagem Seletiva (`pbrMaterials.js` + `assetLoader.js`):** cache compartilhado por `repeat` quantizado (`0,25 m`), clonagem seletiva somente dos materiais dinâmicos (`ScreenDisplay`, `StatusLed`, `ActivityLed`) nas estações de trabalho e remoção de `backdrop-filter: blur` nos rótulos flutuantes HTML sobre o WebGL.
- **3 Perfis Adaptativos de Desempenho (`Realista` · `Equilibrado` · `Fluido`):** ciclo em 1 clique na barra do Mapa persistido em `localStorage` (`rmm.twinQuality`) com auto-detecção inicial por capacidade da máquina (`navigator.hardwareConcurrency`), calibragem de DPR (`[1, 1.5]` / `[1, 1.15]` / `1`), flags WebGL rápidas (`preserveDrawingBuffer: false`, `stencil: false`) e `React.memo(DigitalTwin3D)` blindado contra ticks de 1s do HUD.


---

## 18. Bloqueio Centralizado de Sites e Programas (Políticas de Endpoints) — Ciclo #70

**Data:** 2026-12-07 · **Responsáveis:** `@lead`, `@pm`, `@security`, `@dba`, `@engineer`, `@designer`, `@frontend`, `@qa`

- **Políticas Hierárquicas com Exceções (`endpointPolicies.js` + `12_endpoint_blocking_policies.sql`):** cascata determinística **`GLOBAL → UNIT → SECTOR → MACHINE`** onde exceções liberadas (`allowed_domains` / `allowed_apps`) em escopo igual ou mais específico sobrescrevem bloqueios mais amplos, protegidas por allowlist inviolável de processos críticos do Windows/Pulso RMM e validação anti-injeção de `hosts`.
- **Agente Windows Nativo `v2.8.0-native-exe` (`EndpointPolicyEnforcer` em `IpojucaAgent.cs`):**
  - **Camada Web:** políticas oficiais `HKLM\SOFTWARE\Policies` para Chrome, Edge e Firefox (`URLBlocklist` / `URLAllowlist` + `DnsOverHttpsMode = off`) somadas a bloco gerenciado delimitado (`# BEGIN/END PULSO-RMM-WEB-POLICY`) no arquivo `hosts` (preservando entradas manuais + `ipconfig /flushdns`).
  - **Camada Apps:** `Policies\Explorer\DisallowRun` + `ProcessGuard` leve (`2,5 s`) validando `ProcessName` e `OriginalFilename` do cabeçalho PE (anti-renomeação), com aviso transparente via Named Pipe IPC na bandeja (`--tray`), cache offline em `C:\ProgramData\PulsoRMM\secrets\policy_cache.json` e limpeza automática ao pausar/excluir políticas ou rodar `--uninstall`.
- **Interface Editorial (`Configurações → Bloqueios (Sites e Apps)` + `DiagnosticDrawer`):**
  - Nova seção [EndpointPoliciesSection.jsx](file:///C:/Users/vitor.franca/Desktop/Vitor/monitor/ipojuca-rmm/frontend/src/components/EndpointPoliciesSection.jsx) sem adicionar abas à `TopBar`, com KPIs de conformidade, filtros por escopo, editor em modal com 6 categorias prontas de sites + 12 atalhos de programas + campos de exceções e toggle instantâneo `Pausar / Ativar` (`ADMIN_N2`; leitura para `TECH_N1`/`VIEWER`).
  - Cartão compacto **"Bloqueios nesta estação"** na aba `Ações` do `DiagnosticDrawer` atualizado em tempo real via Socket.io (`policies:updated` / `policy:machine_synced`) exibindo status (`Aplicado` / `Aguardando agente` / `Sem bloqueios`), contagem efetiva, último app bloqueado e atalho direto `Gerenciar bloqueios`.
- **Gestão Completa de Categorias de Sites (Ciclo #70.2 — Migration `13_policy_categories.sql`):**
  - Sub-aba dedicada **`Categorias de sites`** exibindo todos os domínios de cada categoria em tags legíveis, edição com chips removíveis (`×`) + inclusão em lote, criação de categorias personalizadas (`POST /api/policies/categories`) e restauração de categorias de fábrica (`POST /api/policies/categories/:key/reset`).
  - No editor de políticas: botão **`Selecionar todas`** (1 clique), ícone **`👁`** em cada categoria e painel expansível **`Ver sites selecionados`** exibindo a lista deduplicada completa antes de aplicar. Qualquer edição em uma categoria recalcula o `policy_hash` e sincroniza automaticamente nos agentes `v2.8.1`.

### 10.22 Acesso Remoto Desassistido em 1 Clique — RustDesk Self-Hosted (Ciclo #71)
- **Infraestrutura Self-Hosted Privada (`@devops` + `@security`):**
  - Compose dedicado [docker-compose.rustdesk.yml](file:///C:/Users/vitor.franca/Desktop/Vitor/monitor/ipojuca-rmm/infrastructure/rustdesk/docker-compose.rustdesk.yml) subindo `hbbs` (ID/Rendezvous) e `hbbr` (Relay) com trava obrigatória de chave Ed25519 (`-k _`) nas portas `21115–21117/tcp` e `21116/udp`, acompanhado do provisionador [setup_rustdesk_vps.sh](file:///C:/Users/vitor.franca/Desktop/Vitor/monitor/ipojuca-rmm/infrastructure/scripts/setup_rustdesk_vps.sh) e `.gitignore` protegendo `infrastructure/rustdesk/data/` contra versionamento da chave privada.
- **Persistência e Cofre AES-256-GCM (`@dba` + `@security`):**
  - Migration [14_remote_access_rustdesk.sql](file:///C:/Users/vitor.franca/Desktop/Vitor/monitor/ipojuca-rmm/infrastructure/mysql/14_remote_access_rustdesk.sql) criando `remote_access_config`, `machine_remote_access` e `remote_sessions` (`INT` FK para `machines(id)`), registrada no [deploy_rmm_update.sh](file:///C:/Users/vitor.franca/Desktop/Vitor/monitor/ipojuca-rmm/infrastructure/scripts/deploy_rmm_update.sh).
  - Serviço [remoteAccess.js](file:///C:/Users/vitor.franca/Desktop/Vitor/monitor/ipojuca-rmm/backend/src/services/remoteAccess.js) cifrando a senha individual de 20 caracteres de cada estação em `aes256gcm:<iv>:<tag>:<ct>`. Nenhuma listagem (`/api/machines`, `/api/machines/:id/remote-status`, `/api/remote/config`, `/api/remote/sessions` ou eventos Socket.io) expõe a senha nem o ciphertext; a senha em texto claro é entregue somente na resposta autenticada de `POST /api/machines/:id/remote-sessions` (`TECH_N1` / `ADMIN_N2`) e rotacionada automaticamente no agente ao encerrar a sessão.
- **Agente Windows Nativo `v2.9.0-native-exe` (`@engineer`):**
  - Novo `RemoteAccessManager` em [IpojucaAgent.cs](file:///C:/Users/vitor.franca/Desktop/Vitor/monitor/ipojuca-rmm/agent/native/IpojucaAgent.cs): detecta/instala silenciosamente o RustDesk (com validação opcional de SHA-256), grava `RustDesk2.toml` nos perfis de serviço apontando para a VPS + chave Ed25519, gera senha individual criptográfica (`RNGCryptoServiceProvider`, 20 chars), aplica via `--password`, lê ID via `--get-id`, sincroniza com o cofre do backend, rotaciona a senha quando `remote_rotate_requested = true` e exibe aviso transparente LGPD na bandeja (`ServiceTrayContext` via Named Pipe IPC) sem pedir código ao usuário. `rustdesk.exe` incluído na lista de processos protegidos contra bloqueio acidental.
- **Experiência 1 Clique e Auditoria (`@designer` + `@frontend`):**
  - Nova seção **`Configurações → Acesso Remoto`** ([RemoteAccessSettingsSection.jsx](file:///C:/Users/vitor.franca/Desktop/Vitor/monitor/ipojuca-rmm/frontend/src/components/RemoteAccessSettingsSection.jsx)) com KPIs em tempo real, configuração do servidor (`ADMIN_N2`), guia rápido da VPS, download 1-clique do script do técnico (`pulso-remote-setup.ps1` registrando o protocolo `pulso-remote://` em `HKCU`, sem UAC) e histórico auditável de sessões.
  - Cartão **`Acesso remoto (RustDesk)`** na aba `Ações` do [DiagnosticDrawer.jsx](file:///C:/Users/vitor.franca/Desktop/Vitor/monitor/ipojuca-rmm/frontend/src/components/DiagnosticDrawer.jsx) com botão **`Acesso Remoto`**, modal auditado (motivo/chamado opcional), abertura 1-clique (`pulso-remote://` + fallback `rustdesk://`), senha mascarada com revelar/copiar e botão **`Encerrar e rotacionar`**. Perfil `VIEWER` restrito a somente leitura.

---

### 19. Monitoramento e Controle de Ativos de Rede via Sonda Local (Ciclo #72 — 2026-12-08)

- **Sonda Local (*Network Probe*) com Failover Automático:** qualquer estação Windows rodando `PulsoRMMService` **`v2.10.0-native-exe`** na LAN da unidade é eleita automaticamente pelo backend (`resolveUnitProbeMachine` em modo `AUTO` ou `PINNED` com failover imediato caso a sonda principal fique `OFFLINE`) para sondar ativos privados (`10.x` / `172.16–31.x` / `192.168.x`) inacessíveis diretamente à VPS em nuvem.
- **Banco de Dados (`15_network_devices_monitoring.sql`):** adiciona `unit_probe_settings`, `network_devices`, `network_device_snapshots`, `network_device_alerts` e `network_discovered_devices`, registrados em `infrastructure/scripts/deploy_rmm_update.sh`.
- **Segurança & LGPD (`@security`):** community string SNMP cifrada em repouso com **AES-256-GCM** (`pulso-rmm-snmp-vault-v1`), bloqueio estrito RFC 1918 anti-SSRF no backend e no agente (`IsPrivateIpv4Strict`), cliente SNMP estritamente somente leitura (`GET`/`GETNEXT`, bloqueando `SET`), rate limit `1/60s` por unidade na descoberta `/24`, isolamento multi-unidade na ingestão da sonda e zero coleta de nomes de documentos/usuários.
- **Agente Windows Nativo (`v2.10.0-native-exe`):** novo módulo `SnmpV2Client` (ASN.1/BER puro sem dependências externas) + `NetworkProbeEngine` (ICMP, TCP, SNMP MIB-II / Printer-MIB RFC 3805 / IF-MIB RFC 1213 / UPS-MIB RFC 1628, fallback IPP, `SendARP`/OUI de fabricantes, descoberta assistida `/24` e auto-teste isolado `--test-probe`).
- **Interface Integrada:** sub-aba **`Inventário → Ativos de Rede`** (`NetworkDevicesView.jsx`), **Drawer de Diagnóstico dedicado** (`NetworkDeviceDrawer.jsx` com barras de toner, grade visual de portas UP/DOWN, painel elétrico de nobreak, histórico, `Testar agora`, `Abrir PC Sonda` e `Modo manutenção`), renderização no **Digital Twin 3D** (`NetworkDeviceModel.jsx` reutilizando `multifunction_printer_v2.glb`, `thermal_printer_v2.glb` e `server_rack_v2.glb`), badges no **Painel NOC / Modo TV** (`NetworkOverviewView.jsx`) e alertas unificados em `MonitoringAuditView.jsx` + webhook assinado **n8n / WhatsApp** (`triggerN8nNetworkDeviceWebhook`).
- **Ciclo #72.1 — Auditoria de Impressões por Usuário, Fila ao Vivo, Tinta/Toner IPP+SNMP e Identificação de Roteadores (`v2.10.1-native-exe`):**
  - Migration `16_print_audit_and_queue.sql` (`network_print_jobs`, `network_print_queue`) registrada em `deploy_rmm_update.sh`.
  - `PrintAuditCollector` no `PulsoRMMService` habilita `Microsoft-Windows-PrintService/Operational`, coleta Event ID `307`/`372` (usuário, estação, IP da impressora, páginas, erros — **LGPD: nunca coleta `Param2`/nome do documento**) e fila ao vivo `Win32_PrintJob` (sem `Document`), enviando via `POST /api/agent/print-audit-report` com deduplicação por `(machine_id, event_record_id)`.
  - `NetworkProbeEngine` aprimorado com **IPP RFC 8011 (`631` `Get-Printer-Attributes`)** para leitura de tinta/toner, erros e fila mesmo sem SNMP, walk SNMP robusto por sufixo OID + `prtAlertDescription`, tabela OUI expandida (~85 prefixos incluindo `74:FE:CE` TP-Link) + **HTTP `<title>`/`Server:`** + **SSH Banner** para classificação precisa de roteadores, switches e APs.
  - Drawer da Impressora exibe **Tinta/Toner & Status de Hardware**, **Fila de impressão ao vivo** (com botão **`Limpar fila`** disparando `RESTART_SPOOLER`) e **Impressões auditadas (por quem)** com seletor `Hoje | 7d | 30d`, ranking por usuário e últimas impressões.
- **Ciclo #72.2 — Resiliência a DHCP: Cadastro por Hostname/Hostport, Auto-Rastreamento por MAC Address e Auditoria de Impressões via Hostport/WSD (`v2.10.2-native-exe`):**
  - Migration `17_network_device_dhcp_resilience.sql` (registrada em `deploy_rmm_update.sh`): torna `network_devices.ip_address` opcional, adiciona `network_devices.hostname VARCHAR(120)` + `uk_netdev_unit_hostname` + `idx_netdev_unit_mac`, adiciona `printer_hostname VARCHAR(120)` e torna `printer_ip` anulável em `network_print_jobs` e `network_print_queue`.
  - **Sonda Local (`v2.10.2-native-exe`):** `NetworkProbeEngine` resolve `hostname` via DNS/mDNS (`.local`) com filtro estrito RFC 1918 anti-SSRF (`ResolvePrivateIpv4ByHostname`), detecta troca de IP DHCP (inclusive conflito quando outro dispositivo assume o IP antigo comparando o `mac_address` via `SendARP`), localiza o novo IP do ativo na sub-rede `/24` por `RelocateIpByMac` (cooldown `5 min` por MAC) e reporta `resolved_ip` + `ip_relocated_via` (`HOSTNAME_DNS` ou `MAC_ARP`).
  - **Backend & Continuidade de Auditoria:** `recordNetworkProbeReports` e `recordUnitNetworkDiscovery` atualizam automaticamente `network_devices.ip_address`, `management_url` e `approved_printers` (registrando evento `NETWORK_DEVICE_IP_CHANGED` em `audit_logs`); `PrintAuditCollector` lê portas `Win32_TCPIPPrinterPort` por hostname + portas `WSD-*` (registro Windows) e o backend correlaciona histórico e fila por `device_id`, `ip_address` ou `hostname`, garantindo continuidade total das estatísticas por usuário mesmo após renovação DHCP.
  - **Interface:** modal `Cadastrar / Editar ativo` aceita **Hostname/Hostport** (sem exigir IP fixo) com orientação DHCP e pré-preenchimento automático a partir da Descoberta LAN; tabela exibe tag `DHCP` em ativos com hostname e o Drawer detalha `Hostname (DHCP)` + modo de `Rastreio DHCP`.

---

### 20. Monitoramento e Gestão de Consumo de Energia Elétrica (Ciclo #73 — 2026-12-09)

- **Escopo Aprovado:** Monitoramento elétrico somente leitura (sem alteração remota de plano de energia, por solicitação do usuário) cobrindo **PCs com agente + Ativos de Rede** (impressoras, switches, roteadores, APs e perda interna de nobreaks sem dupla contagem) em **dois modos complementares**:
  1. **Consumo Real (Máquinas Ligadas):** potência ao vivo (`W`) exclusivamente de equipamentos `ONLINE`, acumulação horária minuto a minuto (`sampleFleetEnergyTick` a cada 60s em `server.js`, `0 Wh` para máquinas desligadas) e separação automática entre horário comercial (`America/Recife`) e **desperdício fora do expediente** (com simulador de economia mensal e exceção para unidades 24h como UPAs).
  2. **Projeção por Frota Cadastrada (Hora / Dia / Mês):** calcula o consumo e custo em R$ de **todos os equipamentos cadastrados em cada unidade — mesmo os atualmente desligados** — por **hora, dia e mês**, respeitando o expediente de cada unidade (PCs/impressoras) e regime contínuo 24h para switches/roteadores/APs.
- **Banco de Dados (`18_energy_monitoring.sql`):** adiciona colunas de perfil energético em `machines` (`chassis_type`, `gpu_model`, `monitor_count`, `power_plan`, `battery_present`, `battery_on_ac`, `battery_discharge_mw`, `custom_idle_watts`, `custom_active_watts`), `custom_watts` em `network_devices`, e cria `energy_settings` (padrão oficial **Ipojuca - PE · Neoenergia Pernambuco Grupo B3**: `R$ 1,125/kWh` com ICMS PE 20,5% + PIS/COFINS, e atalho `R$ 0,844/kWh` base ANEEL), `unit_energy_settings` (regime 24h / expediente / tarifa por unidade) e `energy_hourly_rollups` (retenção automática de 180 dias).
- **Motor Físico (`energyEstimator.js`) & Agente `v2.11.0-native-exe`:**
  - Catálogo de TDP real de CPUs Intel/AMD + inferência de chassi (`DESKTOP`, `MINI_PC`, `ALL_IN_ONE`, `LAPTOP`, `SERVER`) compatível imediatamente com agentes antigos (`v2.6`–`v2.10.2`), enriquecido na `v2.11.0-native-exe` com coleta WMI somente leitura de `Win32_SystemEnclosure`, `Win32_VideoController`, `WmiMonitorBasicDisplayParams`, `powercfg /getactivescheme`, `BatteryStatus` (`DischargeRate` real em mW para notebooks) e CPU ao vivo no polling (`X-Agent-Cpu-Pct`).
- **Interface Editorial:** nova sub-aba **`Monitoramento → Consumo de Energia`** ([EnergyMonitoringView.jsx](file:///C:/Users/vitor.franca/Desktop/Vitor/monitor/ipojuca-rmm/frontend/src/components/EnergyMonitoringView.jsx)), seção **`Configurações → Energia e Tarifa`** ([EnergySettingsSection.jsx](file:///C:/Users/vitor.franca/Desktop/Vitor/monitor/ipojuca-rmm/frontend/src/components/EnergySettingsSection.jsx) com RBAC `ADMIN_N2`), cartão compacto no [DiagnosticDrawer.jsx](file:///C:/Users/vitor.franca/Desktop/Vitor/monitor/ipojuca-rmm/frontend/src/components/DiagnosticDrawer.jsx) (com calibração manual de Watts) e indicador de potência/custo nos cards das unidades em [NetworkOverviewView.jsx](file:///C:/Users/vitor.franca/Desktop/Vitor/monitor/ipojuca-rmm/frontend/src/components/NetworkOverviewView.jsx).

---

### 21. Relatórios Executivos & Desligamento Automático Fora do Expediente (Ciclos #74 e #75 — `v2.12.0-native-exe` — 2026-12-09)

- **Ciclo #74 — Relatórios Executivos & Prestação de Contas (`PDF A4` + `Excel .xlsx` nativo):**
  - **4 Seções Homologadas:** (1) *SLA & Disponibilidade* (consolidado por unidade, alertas abertos e estações inativas >24h), (2) *Consumo de Energia Elétrica* (Real ligados + Projeção Frota Hora/Dia/Mês + tarifa Ipojuca-PE/Neoenergia PE), (3) *Auditoria de Impressões LGPD* (ranking por impressora e por usuário, zero coleta de nomes de documentos) e (4) *Inventário Crítico & Produtividade TI* (acessos RustDesk, tarefas remotas, chat TI, desligamentos automáticos/adiamentos e alertas de disco/RAM/temperatura).
  - **Zero Dependências Externas (Regra #9):** novo gerador nativo OOXML `.xlsx` em [xlsxBuilder.js](file:///C:/Users/vitor.franca/Desktop/Vitor/monitor/ipojuca-rmm/backend/src/services/xlsxBuilder.js) (ZIP + `zlib.deflateRawSync` + CRC-32 + estilos institucionais `#2D6A4F` + proteção contra Formula Injection `=+-@`) e consolidador [executiveReports.js](file:///C:/Users/vitor.franca/Desktop/Vitor/monitor/ipojuca-rmm/backend/src/services/executiveReports.js) gerando até 6 abas.
  - **Rotas & Auditoria:** `GET /api/reports/executive`, `GET /api/reports/executive/xlsx` e `POST /api/reports/executive/audit-export` acessíveis a `VIEWER`, `TECH_N1` e `ADMIN_N2`, registrando obrigatoriamente `EXECUTIVE_REPORT_EXPORTED` em `audit_logs`.
  - **Interface:** nova 4ª sub-aba **`Monitoramento → Relatórios`** ([ExecutiveReportsView.jsx](file:///C:/Users/vitor.franca/Desktop/Vitor/monitor/ipojuca-rmm/frontend/src/components/ExecutiveReportsView.jsx)) com filtros por período (`24h`, `7d`, `30d`, `Mês atual`, `Mês anterior`, `Personalizado`), bairro, unidade, seleção das 4 seções e botões **`Exportar PDF (A4)`** e **`Exportar Excel (.xlsx)`**.
  - **Diferenciação Desktop × Notebook (Mapa 3D + Relatórios + Inventário + Drawer):** novo modelo PBR + Draco **`workstation_laptop_v2.glb`** (`297,9 KB`, `4` malhas, `1.810` triângulos) gerado em [build_archviz_assets.py](file:///C:/Users/vitor.franca/Desktop/Vitor/monitor/ipojuca-rmm/frontend/tools/blender/build_archviz_assets.py) com o mesmo contrato de tela dinâmica e LEDs (`ScreenDisplay`, `StatusLed`, `ActivityLed`), renderizado automaticamente em [WorkstationModel.jsx](file:///C:/Users/vitor.franca/Desktop/Vitor/monitor/ipojuca-rmm/frontend/src/components/models/WorkstationModel.jsx) para equipamentos `LAPTOP`; `inferred_chassis` exposto em `/api/machines`, rota `PUT /api/machines/:id/chassis` (`ADMIN_N2`, auditada `MACHINE_CHASSIS_UPDATED` com atualização ao vivo via Socket.io), quantitativos e filtros Desktop/Notebook no `InventoryView.jsx`, seletor de tipo no `DiagnosticDrawer.jsx` e colunas dedicadas no `ExecutiveReportsView.jsx` (tela, PDF A4 e Excel `.xlsx`).
- **Ciclo #75 — Desligamento Automático Fora do Expediente (`v2.12.0-native-exe`):**
  - **Banco de Dados (`19_power_shutdown_schedules.sql`):** cria `power_shutdown_schedules` e `power_shutdown_events`, registrada em `infrastructure/scripts/deploy_rmm_update.sh`.
  - **Motor Hierárquico & Proteção Anti-Desastre ([powerSchedules.js](file:///C:/Users/vitor.franca/Desktop/Vitor/monitor/ipojuca-rmm/backend/src/services/powerSchedules.js)):** precedência estrita `MACHINE > SECTOR > UNIT > GLOBAL`; proteção automática para unidades `is_24h` (`UPA`/`HOSPITAL`) quando `respect_unit_24h = true` e bloqueio de desligamento automático em chassis `SERVER` por regras amplas.
  - **Agente Windows `v2.12.0-native-exe` ([IpojucaAgent.cs](file:///C:/Users/vitor.franca/Desktop/Vitor/monitor/ipojuca-rmm/agent/native/IpojucaAgent.cs)):** `PowerShutdownManager` sincroniza `power_schedule_hash`/`power_schedule` no polling, persiste cache offline (`power_schedule_cache.json`) e controle anti-loop diário (`power_schedule_state.json`), exibe aviso interativo `PowerShutdownWarningForm` na bandeja via Named Pipe IPC (`GET_SNAPSHOT` + operação whitelisted `DEFER_SHUTDOWN`) com contagem regressiva (`MM:SS`) e botão **"Adiar X min"** (auditado via `POST /api/agent/power-event`), executando `shutdown.exe` com argumentos fixos anti-injeção (`/s /t 30 /f` ou `/h`) ao fim da contagem (inclusive em estações sem usuário logado).
  - **Interface:** sub-aba **`Configurações → Energia e Tarifa → Desligamento Automático`** ([PowerSchedulesSection.jsx](file:///C:/Users/vitor.franca/Desktop/Vitor/monitor/ipojuca-rmm/frontend/src/components/PowerSchedulesSection.jsx)) com CRUD `ADMIN_N2` (leitura para `TECH_N1`/`VIEWER`), contagem ao vivo de `PCs Alvo`, histórico auditável de execuções/adiamentos e atalho 1-clique **`Desligamento auto`** na aba `Consumo de Energia`.






---

### 20. Experiência Responsiva Completa — Notebook, Tablet e Celular Móvel (Ciclo #76 — 2026-12-09)

**Responsáveis:** `@designer`, `@frontend`, `@qa` · **Skills Aplicadas:** `design-taste-frontend` (`tasteskill 2.5.1`), `designer/design_system.md`, `designer/ux_dashboard.md`, `frontend/react_dashboard.md`

- **Sistema Único, 4 Faixas Progressivas sem Quebrar Desktop Grande:**
  - **Desktop Grande (`≥ 1400px`):** preservado integralmente (`LeftRail` + `DigitalTwin3D` + `DiagnosticDrawer` full-height `824px` + `BottomMatrixDock` + `TopBar` completa com seletor de unidade legível).
  - **Notebook (`1024px–1366px`, altura `580px–720px`):**
    - `TopBar` adaptativa: `.brand-status` vira ponto verde inline em `≤ 1366px`, `.u-meta` oculta em `≤ 1260px` (mantendo avatar + tooltip + logout), ícones secundários de abas compactam em `≤ 1180px`, garantindo `UnitNeighborhoodPicker` com `≥ 194px` de largura útil (eliminando o esmagamento anterior de `18px`) e `headerOverflow === 0`.
    - **Reestruturação do Mapa 3D (`MapStageRow` + `MapMainColumn`):** `DiagnosticDrawer` promovido a irmão flex direto de altura integral (`542px` em `1280×610` e `512px` em `1093×580`, ganho de **`+81%` a `+90%`** sobre os `299px`/`269px` anteriores), com botão `×` para fechar e pílula flutuante para reabrir. `LeftRail` inicia recolhido em `≤ 1366px` (e recolhe automaticamente ao selecionar uma estação) e `BottomMatrixDock` inicia recolhido em telas baixas (`≤ 640px`), desobstruindo o Gêmeo Digital 3D.
    - **Central de Mensagens (`MessagesInboxView.jsx`):** coluna técnica direita recolhida por padrão em `≤ 1339px` (abre como overlay sob demanda), respostas rápidas em linha única com rolagem horizontal.
    - **Inventário & Relatórios:** `PageContainer` compacto (`16px 20px`), `QuantList` reduzida (`192px` em telas curtas) e células de tabela ajustadas eliminando overflow horizontal (`0px`).
  - **Tablet (`768×1024`):** `MobileMenuBtn` (`40×40px`) + `MobileNavSheet` lateral com identidade do operador, todos os 6 módulos + badges ao vivo, ações da unidade, download do agente e logout; `Mapa 3D` abre desobstruído com `LeftRail` e `DiagnosticDrawer` como drawers flutuantes sob demanda (removido antigo `display: none` em `≤ 960px`); KPIs em grade simétrica 2 colunas (5º card expandido em `grid-column: 1 / -1`); `SettingsView` com navegação superior horizontal deslizável.
  - **Celular Móvel (`390×844`):** `MobileBottomNav` fixa na base (`58px + env(safe-area-inset-bottom)`, 5 alvos `≥ 44px`: `Rede`, `Mapa`, `Mensagens`, `Inventário`, `Mais`), `DiagnosticDrawer` e `NetworkDeviceDrawer` em modal fullscreen com botão `×` tátil, `MessagesInboxView` em padrão **Master-Detail** (lista ↔ thread com botão `← Conversas`), faixas de filtros em carrossel horizontal de linha única, formulários em coluna única e `100dvh` em `GlobalStyles.js`.
