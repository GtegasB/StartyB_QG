# Shared StartyB

Base compartilhada inicial do ecossistema StartyB.

## Objetivo

1. Centralizar tokens visuais oficiais.
2. Organizar convenções reutilizáveis para UI, configuração e utilitários.
3. Reduzir duplicação desnecessária entre `qg-startyb`, `site-startyb`, `app-startyb`, `admin-startyb`, `go-startyb`, `docs-startyb` e `status-startyb`.

## Estrutura

1. `tokens/` - cores, tipografia, espaçamento e tema oficial.
2. `ui/` - espaço reservado para componentes reutilizáveis futuros.
3. `config/` - mapas compartilhados de domínios, ambientes e parâmetros transversais.
4. `utils/` - helpers genéricos para camadas futuras.

## Observação

Nesta fase, a base shared nasce sem quebrar os apps já iniciados. A centralização mais profunda pode acontecer gradualmente nos próximos ciclos.
