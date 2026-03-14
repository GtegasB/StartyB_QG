# Blueprint Oficial - Admin StartyB V1

## 1. Visão geral do Admin V1

O Admin V1 é a primeira versão funcional do `admin.startyb.com.br`, criada como camada de retaguarda e controle do ecossistema StartyB.
Ele existe para governar acesso, parâmetros e consistência operacional sem competir com QG, App ou institucional.

No contexto estratégico institucional, Cesar Túlio é o CEO da StartyB.

## 2. Objetivo do V1

O V1 do Admin precisa resolver primeiro:

1. Controle de identidade e acesso com regras claras.
2. Organização de perfis, papéis e permissões por domínio/módulo.
3. Gestão de cadastros mestres e parâmetros operacionais críticos.
4. Rastreabilidade básica de ações administrativas.

Princípio do V1:
entregar base segura e utilizável de bastidor antes de expandir complexidade.

## 3. Papel do Admin dentro do ecossistema

1. Relação com o QG (`qg.startyb.com.br`):
o QG comanda; o Admin viabiliza governança e acesso para que o comando funcione com segurança.
2. Relação com o App (`app.startyb.com.br`):
o App executa jornadas; o Admin define regras de acesso, papéis e parâmetros da operação.
3. Relação com o site institucional (`startyb.com.br`):
o institucional é público; o Admin não é navegação pública.
4. Relação com a API (`api.startyb.com.br`):
o Admin consome e alimenta serviços de identidade, permissões e cadastros.
5. Relação com Docs (`docs.startyb.com.br`):
o Admin referencia políticas, guias e normas de governança.
6. Relação com Grupo B:
o Grupo B acessa a operação via QG; o Admin sustenta controles internos dessa operação.

Quem acessa o Admin:

1. Perfis de gestão interna autorizados.
2. Equipes de operação administrativa.
3. Responsáveis por segurança, compliance e governança.

## 4. Escopo do V1

Escopo obrigatório (núcleo):

1. Gestão de usuários.
2. Gestão de perfis e papéis.
3. Gestão de permissões por ambiente/módulo.
4. Cadastros mestres essenciais.
5. Configurações gerais operacionais.
6. Logs básicos de auditoria administrativa.

Escopo desejável no V1:

1. Gestão inicial de vínculos entre estruturas (usuário x papel x frente).
2. Painel resumido de integridade administrativa (alertas de acesso/permissão).
3. Exportação básica de logs e cadastros críticos.

## 5. O que fica fora do V1

Itens para fases futuras:

1. Fluxos avançados de aprovação multi-etapa.
2. Automação complexa de política de acesso.
3. Auditoria avançada com trilhas analíticas extensas.
4. Regras dinâmicas sofisticadas por contexto de uso.
5. Qualquer funcionalidade que seja comando executivo do QG.
6. Qualquer funcionalidade de execução operacional de ponta-a-ponta do App.

## 6. Estrutura principal de navegação

Navegação principal recomendada para V1:

1. Visão Geral Administrativa
2. Usuários
3. Perfis e Papéis
4. Permissões
5. Cadastros Mestre
6. Configurações Gerais
7. Logs e Auditoria

Navegação secundária (desejável no V1):

1. Vínculos
2. Parâmetros Avançados
3. Exportações

Regras de navegação:

1. Admin é ambiente interno, não público.
2. Sempre manter acesso de retorno ao QG para visão macro.
3. Não replicar menus de execução do App no Admin.

## 7. Módulos prioritários do V1

1. Módulo de Usuários
cadastro, edição, ativação/inativação e estado de acesso.
2. Módulo de Perfis e Papéis
definição de papéis e responsabilidades operacionais.
3. Módulo de Permissões
regras por domínio, módulo e ação.
4. Módulo de Cadastros Mestre
entidades base que sustentam App e QG.
5. Módulo de Configurações Gerais
parâmetros de operação e políticas administrativas.
6. Módulo de Logs Básicos
rastreamento de alterações críticas (quem, quando, o que mudou).

## 8. Telas prioritárias do V1

1. Home Administrativa
resumo de estado do backoffice e alertas principais.
2. Tela de Usuários
listagem, busca, filtros e ações de gestão.
3. Tela de Papéis e Perfis
estrutura de papéis e atribuições.
4. Tela de Permissões
matriz de permissões por ambiente/módulo/ação.
5. Tela de Cadastros Mestre
gestão de dados-base da operação.
6. Tela de Configurações Gerais
parâmetros críticos e políticas operacionais.
7. Tela de Logs
histórico básico de mudanças administrativas.

## 9. Controles, tabelas e componentes prioritários

Componentes obrigatórios para V1:

1. Tabela de usuários com filtros e paginação.
2. Matriz de permissões com estados (permitido, restrito, negado).
3. Formulário de criação/edição de perfil.
4. Formulário de cadastro mestre com validações.
5. Card de alerta administrativo (acesso crítico, inconsistência, pendência).
6. Timeline simples de logs administrativos.
7. Badge de status (ativo, inativo, bloqueado, pendente).
8. Modal de confirmação para ações críticas.
9. Componente de busca rápida por usuário/papel.
10. Painel de parâmetros com histórico básico de alteração.

Padrões de componente:

1. Clareza de ação e impacto.
2. Feedback explícito para alterações críticas.
3. Segurança visual para ações destrutivas (dupla confirmação quando necessário).

## 10. Relação entre Admin, App e QG

Papel do Admin:

1. Controlar acesso e governança de bastidor.
2. Gerir cadastros, parâmetros e permissões.
3. Sustentar consistência da operação.

Papel do App:

1. Executar tarefas e jornadas operacionais.
2. Registrar produção e andamento de execução.

Papel do QG:

1. Comandar estratégia, prioridades e visão executiva.
2. Distribuir acessos para os ambientes do ecossistema.

Regra de fronteira:

1. Admin não vira App.
2. Admin não vira QG.
3. App não absorve controle administrativo profundo.
4. QG não substitui gestão de bastidor do Admin.

## 11. Estrutura recomendada para futura implementação

Para Front-end:

1. Construir primeiro telas núcleo (usuários, papéis, permissões, cadastros, configurações e logs).
2. Padronizar feedback de erro/sucesso e ações críticas.

Para Backoffice:

1. Definir políticas mínimas de acesso por papel.
2. Criar rotina operacional para revisão de permissões e cadastros.

Para Produto:

1. Tratar este blueprint como contrato de escopo V1 do Admin.
2. Priorizar backlog por obrigatório, desejável e futuro.

Para Governança:

1. Garantir rastreabilidade de mudanças administrativas.
2. Alinhar evolução com regras de `10-governanca-digital`.

## 12. Fase 2 e evolução futura

Fase 2 recomendada:

1. Workflow de aprovação para mudanças sensíveis.
2. Auditoria expandida com trilha detalhada e relatórios.
3. Governança avançada de parâmetros por domínio.
4. Gestão de ambientes e vínculos complexos.
5. Alertas automáticos de anomalia em permissões.

Regra de evolução:

1. Nenhuma expansão pode transformar o Admin em navegação pública.
2. Nenhuma expansão pode invadir escopo de execução do App.
3. Nenhuma expansão pode deslocar o QG do papel de hub oficial.

## 13. Direção visual oficial do Admin

Sensação de interface esperada:

1. controle
2. backoffice
3. gestão
4. configuração
5. segurança
6. governança operacional

Direção visual:

1. base neutra dominante com preto, grafite, branco e cinzas.
2. vermelho StartyB para pontos de decisão crítica e identidade, sem excesso.
3. densidade informacional organizada, com leitura limpa e sem claustrofobia.

## 14. Paleta, tipografia e UI no Admin

Paleta aplicada no Admin:

1. `#D90404` para alertas de impacto e ações críticas confirmáveis.
2. `#B10303` para estado crítico controlado.
3. `#FFF1F1` para apoio leve de contexto de atenção.
4. neutros como base principal para ambientes de tabela, controle e formulário.

Tipografia aplicada:

1. Rubik para headings de módulo e métricas de controle.
2. Inter para tabelas, formulários, logs, políticas e descrições operacionais.

Padrões de interface do Admin:

1. cards grandes com função explícita de controle.
2. tabelas legíveis com espaçamento adequado e filtros claros.
3. blocos separados por propósito (acesso, cadastro, configuração, log).
4. bordas de arredondamento médio com visual firme.
5. sombras suaves e discretas para hierarquia de camada.

Evitar no Admin:

1. estética promocional ou pública.
2. concentração excessiva de elementos em uma única tela.
3. visual de fluxo operacional de uso final (que é do App).

## Classificação de prioridade do blueprint

1. Obrigatório no V1:
usuários, papéis, permissões, cadastros mestre, configurações gerais e logs básicos.
2. Desejável no V1:
vínculos iniciais, painel de integridade e exportação básica.
3. Futuro:
aprovações avançadas, auditoria expandida, automações e governança sofisticada.
