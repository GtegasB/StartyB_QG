# 11 - Prompts e Briefings

## 1. Visão geral

Esta pasta é a biblioteca operacional de prompts e briefings da StartyB para execução recorrente por agentes no VS Code.
Ela organiza instruções por categoria para manter consistência entre estratégia, arquitetura e operação.

## 2. Objetivo

1. Padronizar como tarefas são instruídas e executadas.
2. Reduzir ambiguidade na atuação de agentes.
3. Preservar a arquitetura oficial da StartyB em toda execução.
4. Garantir continuidade entre agentes, times e ciclos de trabalho.

## 3. Papel dentro do ecossistema

1. Ser a camada de comando operacional de texto para execução assistida.
2. Traduzir contexto de negócio em instruções acionáveis.
3. Manter o QG (`qg.startyb.com.br`) como hub oficial e referência de navegação.
4. Conectar demandas institucionais, de App, Admin e Arquitetura com padrão único.

## 4. O que deve existir aqui

1. Prompts mestres por categoria.
2. Briefings reutilizáveis por tipo de tarefa.
3. Modelos de handoff entre agentes.
4. Checklists de validação de saída.
5. Registro claro de contexto, objetivo e critérios de aceite.

Categorias oficiais e localização:

1. QG: [`qg/`](./qg/README.md)
2. Site institucional: [`site/`](./site/README.md)
3. App: [`app/`](./app/README.md)
4. Admin: [`admin/`](./admin/README.md)
5. Arquitetura: [`arquitetura/`](./arquitetura/README.md)

## 5. O que não deve existir aqui

1. Prompt sem contexto de domínio e objetivo.
2. Prompt que contradiga a arquitetura oficial da StartyB.
3. Briefing sem critérios de aceite.
4. Arquivos soltos sem padrão de nomenclatura.
5. Materiais visuais (que pertencem a `12-assets-e-referencias`).

## 6. Estrutura recomendada

1. Um `README.md` por categoria com regras próprias.
2. Prompts em arquivos `.md` separados por tema recorrente.
3. Briefings com template fixo para leitura rápida.
4. Atualizações com versão/data quando houver mudança relevante.

Padrão de nome para prompts:

1. `prompt-[categoria]-[tema]-v01.md`
2. Exemplo: `prompt-qg-planejamento-semanal-v01.md`
3. Usar minúsculas e hífen.

Padrão de nome para briefings:

1. `briefing-[categoria]-[objetivo]-YYYYMMDD.md`
2. Exemplo: `briefing-app-fluxo-onboarding-20260312.md`

## 7. Como agentes devem usar

1. Ler este índice antes de criar novo prompt.
2. Escolher a categoria correta (`qg`, `site`, `app`, `admin`, `arquitetura`).
3. Reusar templates existentes antes de criar formato novo.
4. Registrar novos briefings com contexto, escopo e critérios de aceite.
5. Manter separação entre institucional, QG, App, Admin, API e Go.

Template mínimo de briefing:

1. Contexto da demanda.
2. Objetivo de negócio.
3. Domínio impactado.
4. Escopo incluído.
5. Escopo excluído.
6. Critérios de aceite.
7. Riscos e dependências.
8. Resultado esperado.

## 8. Observações estratégicas

1. Esta biblioteca deve ser tratada como ativo operacional da StartyB.
2. Todo prompt precisa reforçar coerência arquitetural e centralidade do QG.
3. A direção estratégica institucional está alinhada à liderança de Cesar Túlio.
