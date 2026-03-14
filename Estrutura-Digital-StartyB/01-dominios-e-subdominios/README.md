# 01 - Domínios e Subdomínios

## Documento oficial da arquitetura de domínios StartyB

Esta é a referência oficial de escopo por domínio do ecossistema digital da StartyB.
Objetivo: garantir separação clara de responsabilidades, evitar conflitos de função e preservar a centralidade do QG.

## Regra estrutural do ecossistema

1. `startyb.com.br` é a casa institucional.
2. `qg.startyb.com.br` é o hub oficial e centro de comando.
3. App, Admin, API, Docs, Status, CDN e Go são ambientes complementares com fronteiras próprias.
4. O Grupo B deve acessar a operação da StartyB prioritariamente via QG.

## Arquitetura por domínio

### `startyb.com.br`

Função:
ambiente institucional da marca StartyB.

Objetivo:
apresentar visão, posicionamento, liderança, credenciais e contexto estratégico.

O que deve viver aqui:

1. institucional da marca
2. posicionamento da StartyB como venture builder e tech factory
3. liderança (incluindo contexto do CEO Cesar Túlio)
4. entradas estratégicas para o QG e ambientes oficiais

O que não deve viver aqui:

1. operação diária de App/Admin
2. páginas de campanha de alta rotatividade
3. funções de controle administrativo

Conexões:
aponta para `qg.startyb.com.br` como hub e para `go.startyb.com.br` quando houver campanhas específicas.

### `qg.startyb.com.br`

Função:
centro de comando e hub oficial do ecossistema.

Objetivo:
orquestrar visão executiva, governança, memória e acessos de toda a operação StartyB.

O que deve viver aqui:

1. visão executiva e estratégica
2. gestão de ventures, projetos, decisões e reuniões
3. distribuição de acessos para App, Admin, Docs, API e demais ambientes

O que não deve viver aqui:

1. páginas institucionais de marca como função principal
2. fluxos operacionais detalhados de uso final (que são do App)
3. backoffice administrativo profundo (que é do Admin)

Conexões:
recebe tráfego institucional e do Grupo B; direciona para App, Admin, Docs, Status, CDN e Go.

### `app.startyb.com.br`

Função:
camada de uso prático do ecossistema.

Objetivo:
concentrar experiências operacionais e fluxos acionáveis de trabalho.

O que deve viver aqui:

1. jornadas de usuário
2. módulos operacionais
3. execução de processos e tarefas

O que não deve viver aqui:

1. comando estratégico central do ecossistema
2. configuração global de permissões e cadastros mestres
3. função institucional de marca

Conexões:
consome `api.startyb.com.br`, depende de políticas do `admin.startyb.com.br` e retorna ao QG para navegação macro.

### `admin.startyb.com.br`

Função:
retaguarda administrativa e governança de bastidor.

Objetivo:
gerenciar acessos, permissões, configurações e cadastros internos.

O que deve viver aqui:

1. controle de usuários e perfis
2. permissões por módulo
3. cadastros e parâmetros de operação

O que não deve viver aqui:

1. navegação pública institucional
2. experiência principal de uso operacional
3. páginas de campanha

Conexões:
atua com API e políticas de segurança; mantém alinhamento com QG para gestão de acessos.

### `api.startyb.com.br`

Função:
camada técnica de serviços e integrações.

Objetivo:
fornecer contratos estáveis de dados e regras de negócio para App, Admin e QG.

O que deve viver aqui:

1. endpoints e serviços de negócio
2. integrações internas e externas
3. segurança, versionamento e observabilidade técnica

O que não deve viver aqui:

1. conteúdo de interface institucional
2. documentação de produto sem contexto técnico
3. páginas de campanha

Conexões:
serve App/Admin/QG; é documentada em `docs.startyb.com.br`; monitorada via `status.startyb.com.br`.

### `docs.startyb.com.br`

Função:
casa oficial da documentação e conhecimento.

Objetivo:
centralizar manuais, playbooks e referências para times e agentes.

O que deve viver aqui:

1. documentação funcional e técnica
2. guias de operação
3. histórico de decisões relevantes

O que não deve viver aqui:

1. páginas de marketing/campanha
2. painel operacional de incidentes em tempo real
3. assets estáticos públicos sem contexto documental

Conexões:
suporta todos os domínios e referencia contratos da API, padrões do QG e governança digital.

### `status.startyb.com.br`

Função:
transparência operacional de disponibilidade e incidentes.

Objetivo:
comunicar estado dos serviços do ecossistema de forma clara.

O que deve viver aqui:

1. estado de serviços
2. incidentes e manutenções
3. histórico de disponibilidade

O que não deve viver aqui:

1. documentação completa
2. gestão de produto
3. páginas institucionais

Conexões:
reflete saúde de API, App, Admin, QG e integrações críticas.

### `cdn.startyb.com.br`

Função:
distribuição de assets estáticos e arquivos públicos.

Objetivo:
oferecer entrega eficiente de imagens, ícones e arquivos de apoio.

O que deve viver aqui:

1. assets estáticos versionados
2. arquivos públicos de apoio
3. recursos compartilhados entre domínios

O que não deve viver aqui:

1. páginas com lógica de aplicação
2. documentação principal
3. autenticação e fluxos de negócio

Conexões:
atende institucional, QG, App, Admin e Go como camada de distribuição de recursos.

### `go.startyb.com.br`

Função:
camada de campanhas, captação e rotas promocionais.

Objetivo:
concentrar landings de conversão sem misturar estratégia institucional ou operação central.

O que deve viver aqui:

1. landing pages
2. páginas de campanha e captação
3. rotas curtas e ações promocionais

O que não deve viver aqui:

1. página institucional principal da marca
2. módulos de uso contínuo de App
3. governança administrativa do Admin

Conexões:
apoia aquisição e direciona fluxo para institucional, QG ou App, conforme jornada definida.

## Regras finais de consistência

1. O QG continua como hub oficial do ecossistema.
2. O institucional não compete com campanhas.
3. App não é QG; Admin não é App.
4. Toda mudança de arquitetura deve respeitar esta separação de domínios.
