# Estrutura Digital StartyB

## O que é esta estrutura

Esta pasta concentra a documentação oficial do ecossistema digital da StartyB.
Ela organiza a empresa por ambientes, funções e responsabilidades para evitar sobreposição de escopo e garantir escala.

Princípios-base:

1. `qg.startyb.com.br` é o hub oficial do ecossistema.
2. Cada domínio tem função própria e fronteiras claras.
3. Institucional, QG, App, Admin, API, Docs, Status, CDN e Go não devem se confundir.
4. Esta documentação deve orientar times e agentes com clareza operacional.

## Como o ecossistema está organizado

1. Estratégia e contexto global (`00` e `01`).
2. Ambientes de operação digital (`02` a `08`).
3. Camadas de padrão, governança e evolução (`09` a `13`).

## Índice mestre por pasta

1. [00 - Visão geral](./00-visao-geral/README.md)
Define o contexto da StartyB como venture builder e tech factory, seu papel no Grupo B e a lógica macro de separação dos ambientes.

2. [01 - Domínios e subdomínios](./01-dominios-e-subdominios/README.md)
Documento oficial da arquitetura de domínios da StartyB, com função, limites e conexão entre os ambientes.

3. [02 - Site institucional](./02-site-institucional/README.md)
Direciona o papel institucional de `startyb.com.br`: marca, posicionamento, liderança e conexão estratégica com o QG.

4. [03 - QG StartyB](./03-qg-startyb/README.md)
Define o QG como centro de comando do ecossistema e ponto de distribuição de acessos para os demais ambientes.

5. [04 - App StartyB](./04-app-startyb/README.md)
Documenta a camada de uso prático e jornadas operacionais.

6. [05 - Admin StartyB](./05-admin-startyb/README.md)
Documenta retaguarda administrativa, permissões, cadastros e configurações internas.

7. [06 - API StartyB](./06-api-startyb/README.md)
Documenta serviços técnicos, integrações e contratos de dados.

8. [07 - Docs, Status e CDN](./07-docs-status-cdn/README.md)
Documenta a base de conhecimento, observabilidade operacional e distribuição de assets.

9. [08 - Go: campanhas e landings](./08-go-campanhas-e-landings/README.md)
Documenta campanhas, captação e páginas rápidas sem competir com o institucional.

10. [09 - Design system e identidade digital](./09-design-system-e-identidade-digital/README.md)
Define consistência visual e padrões de interface em todo o ecossistema.

11. [10 - Governança digital](./10-governanca-digital/README.md)
Define regras de decisão, ownership e evolução da arquitetura.

12. [11 - Prompts e briefings](./11-prompts-e-briefings/README.md)
Centraliza instruções operacionais para agentes e times.

13. [12 - Assets e referências](./12-assets-e-referencias/README.md)
Organiza materiais de apoio, referências e arquivos reutilizáveis.

14. [13 - Roadmap de implementação](./13-roadmap-de-implementacao/README.md)
Orienta sequência de execução e expansão da estrutura digital.

## Ordem sugerida de leitura

1. `00-visao-geral`
2. `01-dominios-e-subdominios`
3. `03-qg-startyb`
4. `02-site-institucional`
5. `04-app-startyb` e `05-admin-startyb`
6. `06-api-startyb` e `07-docs-status-cdn`
7. `08-go-campanhas-e-landings`
8. `09`, `10`, `11`, `12` e `13` para padronização, governança e execução contínua

## Guia para quem está chegando

1. Leia o `README.md` da raiz para contexto institucional e arquitetura macro.
2. Use este arquivo como mapa principal de navegação.
3. Ao editar qualquer documento, preserve a centralidade do QG e a separação entre ambientes.
