# Blueprint Oficial - QG StartyB V1

## 1. Visão geral do QG V1

O QG V1 é a primeira versão funcional do `qg.startyb.com.br`, concebida como central de comando da StartyB.
Nesta fase, o foco é entregar um núcleo operacional claro e utilizável, capaz de organizar visão executiva, acompanhamento de execução e distribuição de acessos para todo o ecossistema.
No contexto estratégico institucional, a liderança executiva da StartyB é de Cesar Túlio, CEO.

Este documento é base prática de construção para produto, front-end e design.

## 2. Objetivo do V1

O V1 precisa resolver primeiro:

1. Comando central: uma entrada única e confiável para o ecossistema.
2. Clareza de operação: visão de ventures e projetos ativos sem ambiguidade.
3. Navegação estratégica: acesso rápido e governado para App, Admin, Docs, API, Status e Go.
4. Ritmo executivo: leitura de status, alertas e marcos com baixa fricção.

Princípio do V1:
entregar o essencial com qualidade, sem tentar cobrir todo o escopo futuro do QG.

## 3. Papel do QG dentro do ecossistema

1. Relação com o site institucional (`startyb.com.br`):
o institucional posiciona a marca; o QG operacionaliza comando e gestão.
2. Relação com o App (`app.startyb.com.br`):
o App executa fluxos; o QG coordena e prioriza.
3. Relação com o Admin (`admin.startyb.com.br`):
o Admin controla permissões e bastidor; o QG concentra comando e acesso.
4. Relação com Docs (`docs.startyb.com.br`):
o QG referencia conhecimento e playbooks operacionais.
5. Relação com Go (`go.startyb.com.br`):
o QG acompanha iniciativas/campanhas e direciona para rotas de aquisição quando aplicável.
6. Relação com Grupo B:
o Grupo B deve apontar para o QG como porta principal da operação StartyB.

## 4. Escopo do V1

Escopo obrigatório (núcleo):

1. Home do QG
2. Ventures
3. Projetos
4. Acessos
5. Dashboard executivo inicial

Escopo desejável no V1 (se houver capacidade sem comprometer núcleo):

1. Decisões (modo enxuto)
2. Reuniões (modo enxuto)
3. Documentos (atalhos e organização mínima)

## 5. O que fica fora do V1

Itens de expansão controlada para fases futuras:

1. Módulos avançados de capital e análises profundas.
2. Automações complexas multiambiente.
3. Memória institucional completa com busca semântica avançada.
4. Customizações avançadas por perfil/equipe.
5. Fluxos detalhados de operação que pertencem ao App.

## 6. Estrutura principal de navegação

Menu lateral principal recomendado para V1:

1. Home
2. Ventures
3. Projetos
4. Dashboard Executivo
5. Acessos

Menu lateral secundário (desejável no V1, expansão controlada):

1. Decisões
2. Reuniões
3. Documentos

Regras de navegação:

1. Sempre manter caminho de retorno para Home.
2. Toda saída para outros domínios deve passar por área de Acessos ou atalhos validados na Home.
3. Não incluir menus de fluxo operacional detalhado do App dentro do QG.

## 7. Telas prioritárias do V1

1. Home do QG:
painel central de comando, com visão executiva e atalhos estratégicos.
2. Ventures:
lista e status das ventures ativas, com prioridade e estágio.
3. Projetos:
projetos em execução, responsáveis, marcos e risco.
4. Dashboard Executivo:
indicadores iniciais, alertas e panorama de execução.
5. Acessos:
hub de entrada para App, Admin, Docs, API, Status, Go e institucional.

Telas desejáveis no V1 (com escopo enxuto):

1. Decisões
2. Reuniões
3. Documentos

## 8. Estrutura da Home do QG

Blocos obrigatórios da Home:

1. Visão Executiva Geral
resumo do estado atual, prioridades e pontos críticos.
2. Ventures Ativas
quantidade, status e destaque das frentes mais estratégicas.
3. Projetos em Execução
progresso, responsáveis e gargalos.
4. Alertas Estratégicos
riscos, bloqueios e pendências de alta prioridade.
5. Atalhos para Ecossistema
acessos rápidos para App, Admin, Docs, API, Status, Go e institucional.
6. Sprint Ativa
foco da semana/ciclo com metas e status.
7. Status Geral
saúde operacional resumida para leitura rápida.
8. Próximos Marcos
entregas críticas e checkpoints futuros.

Prioridade de leitura visual da Home:

1. Estado geral e alertas
2. Execução de ventures/projetos
3. Ações imediatas e atalhos
4. Marcos e continuidade

## 9. Cards e componentes prioritários

Componentes obrigatórios para V1:

1. Card de KPI executivo
2. Card de status de venture
3. Card de status de projeto
4. Card de alerta estratégico
5. Card de sprint ativa
6. Card de próximo marco
7. Card de atalho de acesso (ecossistema)
8. Tabela resumida de execução
9. Badge de risco/prioridade
10. Filtro de período (semana/mês)

Padrões de componente para V1:

1. Alto contraste e legibilidade.
2. Hierarquia clara de título, métrica, contexto e ação.
3. Estados visuais mínimos: normal, atenção, crítico.

## 10. Visão executiva e visão operacional

No QG V1, as duas camadas convivem assim:

1. Visão executiva:
camada de decisão, prioridade, risco e direção estratégica.
2. Visão operacional:
camada de execução, andamento e bloqueios.

Regra de convivência:

1. Executiva responde "o que importa agora e por quê".
2. Operacional responde "o que está sendo feito, por quem e com qual status".
3. As duas camadas devem ser visíveis na Home sem competir por contexto.

## 11. Fluxos principais do V1

1. Fluxo de entrada e leitura do estado:
acessar Home -> ler visão executiva -> verificar alertas -> definir ação.
2. Fluxo de acompanhamento de ventures:
Home -> Ventures -> revisar status e prioridade -> voltar para Dashboard.
3. Fluxo de acompanhamento de projetos:
Home -> Projetos -> identificar gargalos -> registrar ação no ciclo.
4. Fluxo de distribuição para ecossistema:
Home/Acessos -> escolher destino (App/Admin/Docs/API/Status/Go) -> executar -> retornar ao QG.
5. Fluxo de checkpoint semanal:
Home -> Sprint Ativa + Próximos Marcos -> atualizar foco da semana.
6. Fluxo executivo de risco:
Alertas Estratégicos -> abrir item crítico -> decidir encaminhamento -> registrar no ciclo.

## 12. Estrutura recomendada para futura implementação

Para Produto:

1. Tratar este blueprint como contrato de escopo do V1.
2. Priorizar backlog por "obrigatório", "desejável" e "futuro".

Para Front-end:

1. Implementar primeiro Home + navegação principal + componentes obrigatórios.
2. Garantir consistência de layout e componentes entre telas núcleo.

Para Design:

1. Entregar wireframes e sistema de blocos da Home por prioridade.
2. Garantir leitura executiva e operacional com hierarquia clara.

Para Gestão técnica:

1. Integrar gradualmente dados reais via API sem bloquear o layout base.
2. Evoluir por incrementos curtos, validando usabilidade do comando central.

## 13. Fase 2 e evolução futura

Fase 2 recomendada (após estabilizar V1):

1. Expandir Decisões, Reuniões e Documentos para operação completa.
2. Evoluir Dashboard Executivo com séries históricas e drill-down.
3. Incluir Memória institucional estruturada.
4. Refinar integrações com App/Admin/API/Docs/Status em profundidade.
5. Adicionar automações de alertas e rituais executivos.

Regra de evolução:

1. Nenhuma expansão pode descaracterizar o QG como hub oficial.
2. Não mover para o QG responsabilidades que pertencem ao App ou ao institucional.
3. Toda evolução deve respeitar governança e roadmap da StartyB.

## 14. Direção visual oficial do QG

Sensação de interface esperada:

1. comando
2. estrutura
3. leitura executiva
4. sistema premium
5. operação séria
6. cockpit estratégico

Direção visual:

1. base fortemente apoiada em preto, grafite, branco e contraste limpo.
2. vermelho StartyB como marcação estratégica de prioridade e direção, sem excesso promocional.
3. leitura progressiva com blocos maiores e respiro generoso.

## 15. Paleta, tipografia e UI no QG

Paleta aplicada no QG:

1. `#D90404` para destaque de decisão, alerta estratégico e ação principal.
2. `#B10303` para estados críticos controlados e aprofundamento de destaque.
3. `#FFF1F1` para apoio suave em áreas de atenção.
4. neutros (preto/grafite/branco/cinzas) como base dominante de interface.

Tipografia aplicada:

1. Rubik para headings, métricas executivas e números-chave.
2. Inter para tabelas, descrições, contexto operacional e formulários.

Padrões de interface do QG:

1. cards grandes e funcionais para visão executiva.
2. blocos com propósito explícito e sem decoração gratuita.
3. bordas com arredondamento médio e visual firme.
4. sombras suaves, discretas e elegantes.
5. densidade controlada, evitando colunas apertadas e painéis claustrofóbicos.

Evitar no QG:

1. estética chamativa de campanha.
2. excesso de vermelho em áreas extensas.
3. visual improvisado sem hierarquia de decisão.

## Classificação de prioridade do blueprint

1. Obrigatório no V1:
Home, Ventures, Projetos, Acessos, Dashboard Executivo inicial.
2. Desejável no V1:
Decisões, Reuniões, Documentos em modo enxuto.
3. Futuro:
módulos avançados, automações complexas e inteligência expandida.
