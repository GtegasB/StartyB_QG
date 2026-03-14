# 10 - Governança Digital

## 1. Visão geral

Este documento define as regras oficiais de governança da estrutura digital StartyB.
A governança existe para manter coerência arquitetural, clareza documental e continuidade operacional conforme o ecossistema cresce.

## 2. Objetivo

1. Preservar a arquitetura principal da StartyB.
2. Evitar sobreposição de função entre ambientes.
3. Padronizar decisões, mudanças e documentação.
4. Garantir que novos agentes atuem com contexto e responsabilidade.

## 3. Papel dentro do ecossistema

1. Ser o guardrail oficial de estrutura digital.
2. Definir como decisões são tomadas e registradas.
3. Manter o QG (`qg.startyb.com.br`) como hub oficial do ecossistema.
4. Sustentar execução alinhada à direção estratégica da StartyB e da liderança de Cesar Túlio.

## 4. O que deve existir aqui

1. Regras de organização da estrutura digital.
2. Regras de nomeação de pastas, arquivos e ambientes.
3. Regras de documentação e atualização de conteúdo.
4. Regras para atuação de novos agentes.
5. Regras para expansão de domínio/ambiente sem romper arquitetura.
6. Critérios de classificação de decisão.

Decisões fixas de infraestrutura:

1. Supabase é a base oficial de backend operacional da StartyB.
2. Netlify é a base oficial de deploy e publicação web da StartyB.
3. Qualquer mudança dessa stack exige justificativa formal e atualização documental.

Regras de nomeação:

1. Pastas com prefixo numérico quando fizer parte da estrutura principal.
2. Nome em minúsculas com hífen para pastas temáticas.
3. READMEs como ponto de entrada obrigatório por pasta.

Regras de documentação:

1. Toda pasta oficial deve ter objetivo, escopo, limites e conexões.
2. Toda alteração relevante deve registrar motivo e impacto.
3. Contradições entre documentos devem ser resolvidas no mesmo ciclo de atualização.

Regras para novos agentes:

1. Ler `README.md` da raiz antes de qualquer mudança.
2. Ler o índice de `Estrutura-Digital-StartyB/README.md`.
3. Não criar estrutura paralela sem justificativa formal.
4. Respeitar a separação entre institucional, QG, App, Admin, API, Docs, Status, CDN e Go.
5. Respeitar Supabase e Netlify como stack oficial, salvo decisão futura documentada formalmente.

## 5. O que não deve existir aqui

1. Decisão arquitetural sem responsável.
2. Mudança estrutural sem registro.
3. Novo ambiente criado por conveniência sem critério.
4. Mistura de papel entre QG, App, Admin e Institucional.

## 6. Como se conecta com os outros ambientes

1. Arquitetura de domínios (`01`) define fronteiras funcionais.
2. Governança valida se cada ambiente está aderente ao papel definido.
3. Roadmap (`13`) prioriza evoluções de acordo com esta governança.
4. Docs registra decisões e histórico de mudanças.

## 7. Estrutura recomendada

1. Bloco de decisões fixas.
2. Bloco de hipóteses ativas.
3. Bloco de itens provisórios.
4. Bloco de mudanças aprovadas e histórico.

Classificação de decisão:

1. Decisão fixa:
regra inegociável da arquitetura (ex.: QG como hub oficial).
2. Hipótese:
direção em validação com critério de teste e prazo.
3. Provisório:
definição temporária até decisão fixa.

Decisões fixas atuais da stack:

1. Supabase Auth deve ser considerado caminho preferencial para autenticação.
2. Supabase Database deve ser considerado base preferencial para dados estruturados.
3. Supabase Storage deve ser considerado base preferencial para arquivos e assets operacionais.
4. Netlify deve ser considerado base preferencial para deploy dos ambientes web da StartyB.
5. A arquitetura deve funcionar de forma coerente para `startyb.com.br`, `qg.startyb.com.br`, `app.startyb.com.br`, `admin.startyb.com.br` e `go.startyb.com.br`.

Registro de mudanças (padrão mínimo):

1. Data
2. Responsável
3. Escopo afetado
4. Tipo (fixa, hipótese, provisório)
5. Motivo
6. Impacto esperado
7. Documentos atualizados

## 8. Observações estratégicas

1. Governança não é burocracia: é proteção da estratégia.
2. Coerência entre ambientes é requisito de escala da StartyB.
3. Toda expansão deve fortalecer, e não fragmentar, o papel do QG como hub oficial.
4. A decisão por Supabase + Netlify reduz dispersão técnica e acelera a maturação inicial do ecossistema.
