# StartyB

## Visão geral

A StartyB é uma venture builder e tech factory.
Ela existe para estruturar, validar, organizar e acelerar negócios com visão estratégica, sistema, operação e inteligência aplicada.

Este repositório será a base oficial da estrutura digital da StartyB.

A ideia não é usar este repositório apenas para código.
A ideia é usar este repositório como base organizacional do ecossistema digital da StartyB, registrando arquitetura, decisões, domínios, estrutura institucional, QG, app, admin, campanhas, governança e documentação.

O CEO da StartyB é Cesar Túlio.

## Objetivo deste repositório

Este repositório existe para:

1. centralizar a base oficial da estrutura digital da StartyB
2. organizar o ecossistema digital da empresa
3. separar institucional, QG, app, admin, docs, API e campanhas
4. servir como base para construção por agentes no VS Code
5. manter padrão replicável para outras empresas do Grupo B

## Arquitetura oficial de domínios da StartyB

### Domínio principal
`startyb.com.br`

Função:
ser a casa institucional da marca

### Subdomínios principais

`qg.startyb.com.br`
Centro de comando da StartyB.
Hub oficial do ecossistema.
De dentro dele, a pessoa acessa todo o ecossistema StartyB.

`app.startyb.com.br`
Camada de aplicação e uso prático.
Experiências operacionais, módulos e fluxos de uso.

`admin.startyb.com.br`
Camada de retaguarda administrativa.
Permissões, configurações, cadastros e governança de bastidor.

`api.startyb.com.br`
Camada técnica de serviços e integrações.

`docs.startyb.com.br`
Base de documentação, playbooks, manuais e conhecimento.

`status.startyb.com.br`
Status operacional dos serviços, incidentes e disponibilidade.

`cdn.startyb.com.br`
Assets estáticos, imagens, ícones e arquivos públicos de apoio.

`go.startyb.com.br`
Landing pages, campanhas, páginas de captação, rotas curtas e páginas promocionais.

## Regra central do ecossistema

A raiz institucional vive em `startyb.com.br`.

O centro de comando vive em `qg.startyb.com.br`.

O Grupo B deve apontar para o QG da StartyB.

De dentro do QG, a pessoa deve conseguir acessar todo o ecossistema StartyB.

Landing pages não devem competir com o institucional.
Landing pages devem preferencialmente viver em `go.startyb.com.br`.

O App não é o QG.
O Admin não é o App.
A documentação deve ter casa própria.
Toda navegação importante do ecossistema deve partir ou voltar para o QG.

## Papel de cada ambiente

### 1. Site institucional
Função:
apresentar a StartyB, sua visão, posicionamento, liderança, ecossistema e acessos estratégicos

### 2. QG da StartyB
Função:
ser o centro de comando, visão executiva, gestão de ventures, gestão de projetos, decisões, reuniões, agentes, capital, memória, documentos e acessos

### 3. App da StartyB
Função:
ser a camada de uso prático, experiências operacionais e módulos acionáveis

### 4. Admin da StartyB
Função:
ser a camada de controle, permissões, configurações e cadastros internos

### 5. Docs, Status e CDN
Função:
sustentar conhecimento, estabilidade e ativos técnicos do ecossistema

### 6. Go
Função:
organizar campanhas, conversão, páginas rápidas, páginas de aplicação e captação

## Estrutura digital alvo

A estrutura digital alvo deste repositório deverá ser materializada futuramente neste formato:

```txt
startyb/
├── README.md
├── .gitignore
└── Estrutura-Digital-StartyB/
    ├── README.md
    ├── 00-visao-geral/
    │   └── README.md
    ├── 01-dominios-e-subdominios/
    │   └── README.md
    ├── 02-site-institucional/
    │   └── README.md
    ├── 03-qg-startyb/
    │   └── README.md
    ├── 04-app-startyb/
    │   └── README.md
    ├── 05-admin-startyb/
    │   └── README.md
    ├── 06-api-startyb/
    │   └── README.md
    ├── 07-docs-status-cdn/
    │   └── README.md
    ├── 08-go-campanhas-e-landings/
    │   └── README.md
    ├── 09-design-system-e-identidade-digital/
    │   └── README.md
    ├── 10-governanca-digital/
    │   └── README.md
    ├── 11-prompts-e-briefings/
    │   └── README.md
    ├── 12-assets-e-referencias/
    │   └── README.md
    └── 13-roadmap-de-implementacao/
        └── README.md
