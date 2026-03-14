# Blueprint Oficial - App StartyB V1

## 1. Visão geral do App V1

O App V1 é a primeira versão funcional do `app.startyb.com.br`, desenhada como camada prática de uso do ecossistema StartyB.
Sua natureza é operacional: fazer, registrar, enviar, acompanhar e executar fluxos recorrentes com clareza.

No contexto estratégico institucional, Cesar Túlio é o CEO da StartyB.

## 2. Objetivo do V1

O V1 precisa resolver primeiro:

1. Experiência prática de execução para tarefas recorrentes.
2. Fluxos acionáveis com começo, meio e fim.
3. Registro de progresso e acompanhamento operacional.
4. Integração clara com QG (comando) e Admin (controle).

Princípio do V1:
entregar o núcleo operacional essencial antes de expandir escopo.

## 3. Papel do App dentro do ecossistema

1. Relação com o QG (`qg.startyb.com.br`):
o QG comanda e prioriza; o App executa e opera.
2. Relação com o site institucional (`startyb.com.br`):
o institucional comunica marca; o App não é canal de posicionamento público.
3. Relação com o Admin (`admin.startyb.com.br`):
o Admin define permissões, cadastros e controle; o App consome essas regras.
4. Relação com o Go (`go.startyb.com.br`):
Go converte e capta; o App recebe jornadas quando houver continuidade operacional.
5. Relação com Grupo B:
o Grupo B entra pelo QG e acessa o App para execução prática quando necessário.

## 4. Escopo do V1

Escopo obrigatório (núcleo):

1. Home operacional do App.
2. Fluxos de estruturação prática com etapas.
3. Formulários operacionais com registro de andamento.
4. Módulo de acompanhamento de execução.
5. Área de status pessoal/da equipe para tarefas ativas.

Escopo desejável no V1 (se não comprometer o núcleo):

1. Central de pendências e alertas de execução.
2. Histórico resumido de ações e envios.
3. Biblioteca mínima de templates operacionais.

## 5. O que fica fora do V1

Itens para fases futuras:

1. Automações avançadas de fluxo entre múltiplos domínios.
2. Relatórios analíticos complexos e BI avançado.
3. Personalização profunda por perfil e área.
4. Funcionalidades que pertencem ao comando do QG.
5. Funcionalidades de retaguarda que pertencem ao Admin.

## 6. Estrutura principal de navegação

Navegação principal recomendada para V1:

1. Início (home operacional)
2. Minhas Execuções
3. Jornadas/Etapas
4. Registros e Envios
5. Acompanhamento

Navegação secundária (desejável no V1):

1. Pendências
2. Histórico
3. Ajuda/Referências rápidas

Regras de navegação:

1. Sempre exibir caminho de retorno ao QG.
2. Não replicar módulos de comando executivo do QG.
3. Não expor bastidores administrativos do Admin na navegação principal.

## 7. Fluxos prioritários do V1

1. Iniciar execução:
entrar no App -> escolher jornada -> iniciar etapa.
2. Preencher e enviar:
preencher formulário -> validar campos -> enviar registro.
3. Acompanhar progresso:
consultar status -> identificar pendências -> concluir etapa.
4. Retomar execução:
abrir itens em andamento -> continuar -> atualizar resultado.
5. Escalonar para comando:
identificar bloqueio -> sinalizar -> retornar ao QG para decisão.
6. Encerrar ciclo:
finalizar jornada -> registrar evidência -> marcar conclusão.

## 8. Telas prioritárias do V1

1. Home Operacional:
resumo do que fazer agora, pendências e atalhos.
2. Tela de Jornada:
etapas, progresso e próxima ação.
3. Tela de Formulário Operacional:
campos, validações, anexos e envio.
4. Tela de Acompanhamento:
status de execuções, prazos e bloqueios.
5. Tela de Registros:
itens enviados, devolutivas e histórico recente.

## 9. Blocos, cards e componentes prioritários

Componentes obrigatórios para V1:

1. Card de tarefa ativa
2. Card de pendência crítica
3. Card de progresso de etapa
4. Card de prazo e próximo marco operacional
5. Lista de execuções em andamento
6. Formulário com validação de campos
7. Botão de ação primária (iniciar, salvar, enviar, concluir)
8. Timeline de jornada
9. Badge de status (novo, em andamento, bloqueado, concluído)
10. Tabela simples de acompanhamento

Padrões de componente:

1. Priorizar legibilidade e ação imediata.
2. Hierarquia visual orientada a tarefa.
3. Feedback claro de sucesso, atenção e erro.

## 10. Relação entre App e QG

Papel do App:

1. Executar fluxos práticos.
2. Registrar operação.
3. Atualizar andamento de tarefas e jornadas.

Papel do QG:

1. Comandar prioridades e contexto estratégico.
2. Centralizar visão executiva do ecossistema.
3. Distribuir acessos para App/Admin/Docs/API/Go.

Regra de fronteira:

1. App não substitui QG.
2. QG não executa fluxo operacional detalhado que pertence ao App.
3. Toda navegação importante deve manter conexão coerente entre App e QG.

## 11. Estrutura recomendada para futura implementação

Para Produto:

1. Usar este blueprint como contrato de escopo do V1.
2. Priorizar backlog por obrigatório, desejável e futuro.

Para UX:

1. Projetar jornadas curtas, claras e orientadas a conclusão.
2. Reduzir fricção entre iniciar, preencher, enviar e acompanhar.

Para Front-end:

1. Implementar primeiro as telas núcleo e componentes obrigatórios.
2. Garantir padrão de estados e feedback em todos os fluxos.

Para integração técnica:

1. Consumir API com contratos claros para formulários, status e histórico.
2. Respeitar permissões e papéis definidos no Admin.

## 12. Fase 2 e evolução futura

Fase 2 recomendada:

1. Expandir módulos por jornada específica de operação.
2. Evoluir indicadores operacionais por equipe e frente.
3. Incluir automações de notificações e lembretes.
4. Integrar melhor com documentos, playbooks e referências.
5. Refinar personalização de experiência por papel.

Regra de evolução:

1. Não transformar o App em camada de comando do ecossistema.
2. Não misturar o App com institucional.
3. Toda expansão deve manter integração clara com QG e Admin.

## 13. Direção visual oficial do App

Sensação de interface esperada:

1. uso prático
2. fluidez operacional
3. clareza de ação
4. execução orientada
5. preenchimento e acompanhamento
6. interface acionável

Direção visual:

1. base em preto, grafite, branco e cinzas para legibilidade contínua.
2. vermelho StartyB aplicado como direção de ação e estado relevante, nunca como ruído visual.
3. blocos amplos, com leitura progressiva e foco em tarefa.

## 14. Paleta, tipografia e UI no App

Paleta aplicada no App:

1. `#D90404` para ação primária, destaque de próxima etapa e marca.
2. `#B10303` para estado de atenção/erro controlado.
3. `#FFF1F1` para apoio visual de orientação leve.
4. neutros como base dominante para estabilidade operacional.

Tipografia aplicada:

1. Rubik para títulos de módulo, números de status e headings de jornada.
2. Inter para formulários, instruções, tabelas e conteúdo de operação.

Padrões de interface do App:

1. cards grandes para tarefas e progresso.
2. blocos com função explícita de executar, registrar ou acompanhar.
3. bordas de arredondamento médio e acabamento firme.
4. sombras discretas para separar contexto sem poluição visual.
5. evitar compressão de conteúdo em colunas estreitas.

Evitar no App:

1. estética de comando executivo (QG).
2. narrativa institucional de marca.
3. visual agressivo que atrapalhe execução prática.

## Classificação de prioridade do blueprint

1. Obrigatório no V1:
Home operacional, jornadas/etapas, formulários, acompanhamento e registros.
2. Desejável no V1:
pendências centralizadas, histórico resumido e templates mínimos.
3. Futuro:
automações avançadas, analytics profundo e personalização expandida.
