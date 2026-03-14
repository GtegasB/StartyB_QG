# 06 - API StartyB

## 1. Visão geral

A API StartyB é a camada técnica central do ecossistema digital.
Ela concentra serviços, regras de negócio, integrações e contratos de dados usados por QG, App, Admin, institucional e serviços de apoio.

Domínio oficial:
`api.startyb.com.br`

## 2. Objetivo

1. Fornecer contratos estáveis para aplicações da StartyB.
2. Centralizar regras de negócio para evitar duplicação entre ambientes.
3. Garantir segurança, rastreabilidade e previsibilidade operacional.
4. Permitir evolução do ecossistema com integração controlada.

Decisão oficial de infraestrutura:

1. A StartyB adota oficialmente o Supabase como base de backend operacional.
2. A StartyB adota oficialmente a Netlify como base de deploy e publicação web.
3. Esta decisão vale como padrão inicial do ecossistema, salvo mudança futura documentada formalmente.

## 3. Papel dentro do ecossistema

1. Servir `qg.startyb.com.br` com dados de comando e gestão.
2. Servir `app.startyb.com.br` com fluxos operacionais e execução.
3. Servir `admin.startyb.com.br` com controles de acesso, cadastros e parâmetros.
4. Apoiar `startyb.com.br` e `go.startyb.com.br` em formulários, captura e eventos.
5. Integrar serviços externos com governança técnica.

## 4. O que deve existir aqui

1. Endpoints versionados por domínio de negócio.
2. Serviços de autenticação, autorização e identidade técnica.
3. Regras de negócio compartilhadas entre QG, App e Admin.
4. Integrações externas com controle de erro, retry e auditoria.
5. Telemetria técnica (logs, métricas, traces e health checks).
6. Contratos bem documentados para consumo interno.
7. Estrutura pensada para operar bem com Supabase Auth, Supabase Database e Supabase Storage quando fizer sentido.

## 5. O que não deve existir aqui

1. Interface visual de produto ou páginas públicas.
2. Conteúdo institucional de marca.
3. Regras críticas isoladas em cliente (App/QG/Admin) sem passar pela API.
4. Documentação solta fora de padrão e sem versionamento.

## 6. Como se conecta com os outros ambientes

1. QG consome dados estratégicos e estado operacional consolidado.
2. App consome serviços de execução e jornada de trabalho.
3. Admin consome serviços de governança, permissões e cadastro.
4. Docs registra contratos e guias de integração.
5. Status publica disponibilidade e incidentes da camada API.
6. CDN pode servir artefatos técnicos públicos quando necessário.

## 7. Estrutura recomendada

1. `v1/` como primeira versão oficial de contratos.
2. Domínios de serviço por contexto (ex.: identidade, ventures, projetos, operacao, governanca).
3. Camada de autenticação separada de regras de negócio.
4. Camada de integração externa com monitoramento dedicado.
5. Política de erro padronizada (códigos, mensagens e correlação).
6. Coleção de referência de endpoints para Docs.

Stack operacional oficial:

1. Supabase Auth como caminho preferencial para autenticação dos ambientes da StartyB.
2. Supabase Database como base preferencial para dados estruturados e relacionais.
3. Supabase Storage como base preferencial para arquivos e assets operacionais.
4. Netlify como camada preferencial de deploy e publicação dos ambientes web que consomem esta API.

## 8. Observações estratégicas

1. Endpoints devem nascer com versionamento explícito.
2. Autenticação deve combinar sessão de usuário e tokens de serviço quando aplicável.
3. Toda rota crítica deve ter autorização por papel/permissão definida pelo Admin.
4. Serviços da API devem ser monitorados e refletidos em `status.startyb.com.br`.
5. Mudanças de contrato exigem registro em documentação e impacto no roadmap.
6. O agente não deve trocar Supabase por outra solução sem justificativa formal registrada.
7. O agente não deve trocar Netlify por outra solução sem justificativa formal registrada.
