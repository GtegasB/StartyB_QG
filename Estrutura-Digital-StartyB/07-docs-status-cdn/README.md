# 07 - Docs, Status e CDN

## 1. Visão geral

`docs`, `status` e `cdn` são camadas de suporte do ecossistema StartyB.
Elas sustentam conhecimento, transparência operacional e distribuição de ativos sem disputar função com QG, App, Admin ou institucional.

## 2. Objetivo

1. Centralizar conhecimento técnico e operacional em `docs.startyb.com.br`.
2. Garantir visibilidade de disponibilidade em `status.startyb.com.br`.
3. Padronizar distribuição de arquivos estáticos em `cdn.startyb.com.br`.

## 3. Papel dentro do ecossistema

1. `docs.startyb.com.br` - casa oficial de documentação, guias, playbooks e contratos.
2. `status.startyb.com.br` - painel oficial de saúde de serviços e incidentes.
3. `cdn.startyb.com.br` - camada oficial de entrega de assets públicos.

## 4. O que deve existir aqui

### `docs.startyb.com.br`

1. Documentação por domínio (QG, App, Admin, API, Go).
2. Guias de onboarding para times e agentes.
3. Playbooks operacionais e registros de decisão.
4. Referência técnica de contratos da API.

### `status.startyb.com.br`

1. Status de serviços críticos do ecossistema.
2. Registro de incidentes, manutenção e recuperação.
3. Histórico de uptime e disponibilidade.

### `cdn.startyb.com.br`

1. Imagens, ícones e arquivos estáticos versionados.
2. Assets compartilhados entre institucional, QG, App, Admin e Go.
3. Arquivos públicos de apoio com política de organização.

## 5. O que não deve existir aqui

### `docs.startyb.com.br`

1. Fluxos de aplicação que pertencem ao App ou QG.
2. Conteúdo promocional que pertence ao Go.

### `status.startyb.com.br`

1. Documentação extensa de produto.
2. Páginas institucionais ou marketing.

### `cdn.startyb.com.br`

1. Lógica de negócio.
2. Painéis administrativos.
3. Páginas completas com navegação de produto.

## 6. Como se conecta com os outros ambientes

1. QG usa Docs para referência e Status para saúde operacional.
2. App/Admin/API usam Docs para contratos e playbooks.
3. Institucional e Go usam CDN para ativos visuais e arquivos públicos.
4. Status consolida sinais de API, App, Admin e integrações.

## 7. Estrutura recomendada

1. Docs organizado por domínio e por tipo de documento.
2. Status organizado por serviço e criticidade.
3. CDN organizado por projeto, tipo de asset e versão.
4. Padrão de naming e versionamento consistente entre os três ambientes.

## 8. Observações estratégicas

1. Esses ambientes são infraestrutura de confiança do ecossistema.
2. Sem Docs, Status e CDN bem definidos, o QG perde previsibilidade operacional.
3. Toda mudança estrutural em serviços deve refletir em documentação e status.
