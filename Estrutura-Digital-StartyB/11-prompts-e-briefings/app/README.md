# App - Prompts e Briefings

## 1. Visão geral

Esta categoria concentra prompts para `app.startyb.com.br`, camada de execução operacional da StartyB.
Aqui ficam instruções para fluxos de uso, produtividade e rotinas acionáveis.

## 2. Objetivo

1. Padronizar demandas de produto operacional.
2. Guiar agentes em tarefas orientadas a fluxo e jornada.
3. Manter distinção clara entre App, QG e Admin.

## 3. Papel dentro do ecossistema

1. Suportar o ambiente de uso prático do ecossistema.
2. Transformar diretrizes do QG em tarefas e módulos operacionais.
3. Integrar consumo de API com experiência de uso.

## 4. O que deve existir aqui

1. Prompts para definição e melhoria de fluxos operacionais.
2. Briefings de módulos de execução e produtividade.
3. Prompts para UI funcional do App e etapas de jornada.

Exemplos de tarefas desta categoria:

1. Estruturar fluxo de onboarding operacional.
2. Definir módulo de tarefas por squad.
3. Melhorar jornada de execução com checkpoints.

## 5. O que não deve existir aqui

1. Prompt de comando executivo do QG.
2. Prompt de bastidor administrativo do Admin.
3. Prompt institucional de marca.

## 6. Estrutura recomendada

1. `prompt-app-fluxos-operacionais-v01.md`
2. `prompt-app-modulos-e-jornadas-v01.md`
3. `briefing-app-[tema]-YYYYMMDD.md`

## 7. Como agentes devem usar

1. Usar esta pasta apenas para demandas de execução no App.
2. Declarar dependência de API e permissões do Admin no briefing.
3. Garantir caminho de ida/volta para o QG em navegações importantes.

## 8. Observações estratégicas

1. O App executa; o QG comanda.
2. Qualquer prompt desta categoria deve preservar foco operacional e mensurável.
