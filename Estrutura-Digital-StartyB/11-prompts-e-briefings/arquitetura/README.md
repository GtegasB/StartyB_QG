# Arquitetura - Prompts e Briefings

## 1. Visão geral

Esta categoria centraliza prompts para decisões de arquitetura digital da StartyB.
Ela cobre domínios, integrações, fronteiras de ambiente e coerência estrutural do ecossistema.

## 2. Objetivo

1. Padronizar instruções de desenho arquitetural.
2. Evitar decisões locais que quebrem a visão do ecossistema.
3. Preservar separação entre institucional, QG, App, Admin, API, Docs, Status, CDN e Go.

## 3. Papel dentro do ecossistema

1. Dar base para decisões técnicas e estruturais.
2. Orientar evolução entre camadas sem sobreposição de função.
3. Garantir que o QG permaneça hub oficial da arquitetura operacional.

## 4. O que deve existir aqui

1. Prompts de definição de arquitetura por domínio.
2. Briefings de integração entre ambientes.
3. Prompts de revisão de impacto arquitetural.
4. Templates de decisão fixa, hipótese e provisório.

Exemplos de tarefas desta categoria:

1. Revisar impacto de novo subdomínio no ecossistema.
2. Definir fronteira técnica entre App e Admin.
3. Estruturar fluxo de integração entre QG, API e Docs.

## 5. O que não deve existir aqui

1. Prompt de conteúdo institucional.
2. Prompt detalhado de campanha de Go.
3. Prompt de execução operacional diária do App sem impacto arquitetural.

## 6. Estrutura recomendada

1. `prompt-arquitetura-dominios-v01.md`
2. `prompt-arquitetura-integracoes-v01.md`
3. `briefing-arquitetura-[tema]-YYYYMMDD.md`

## 7. Como agentes devem usar

1. Usar esta pasta antes de propor mudanças estruturais.
2. Registrar claramente escopo, risco e impacto por ambiente.
3. Validar aderência com governança (`10`) e roadmap (`13`) antes da execução.

## 8. Observações estratégicas

1. Decisões arquiteturais devem ser explícitas e rastreáveis.
2. Esta categoria é chave para manter o ecossistema StartyB escalável e coerente.
