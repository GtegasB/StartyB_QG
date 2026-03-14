# 05 - Admin StartyB

## 1. Visão geral

O Admin StartyB é a camada de bastidor e controle do ecossistema digital.
Ele existe para sustentar governança operacional, segurança e consistência de configurações.

## 2. Objetivo

1. Controlar acesso, permissões e papéis.
2. Organizar cadastros e parâmetros institucionais.
3. Manter configurações críticas de operação.
4. Garantir rastreabilidade e governança administrativa.

## 3. Papel dentro do ecossistema

1. Ser o ambiente de retaguarda administrativa.
2. Suportar App e QG com políticas de acesso e configuração.
3. Centralizar gestão interna de usuários, perfis e controles.

Quem acessa o Admin:

1. Perfis de gestão interna e operação administrativa.
2. Perfis com responsabilidade de segurança, compliance e governança.
3. Times autorizados para manutenção de parâmetros do sistema.

Diferenças centrais:

1. Admin x App: o Admin configura e controla; o App executa fluxos de uso.
2. Admin x QG: o Admin governa bastidores; o QG comanda estratégia e orquestração.

## 4. Domínio oficial

`admin.startyb.com.br`

## 5. O que deve existir aqui

1. Gestão de usuários, perfis e níveis de acesso.
2. Permissões por domínio, módulo e ação.
3. Cadastros mestres e parâmetros operacionais.
4. Configurações internas de políticas e regras.
5. Gestão interna de controles administrativos.
6. Trilhas de auditoria e eventos de governança.

## 6. O que não deve existir aqui

1. Navegação pública institucional.
2. Campanhas, páginas de captação e conteúdo promocional.
3. Fluxos primários de uso final que pertencem ao App.
4. Camada de comando executivo que pertence ao QG.

## 7. Como se conecta com o QG

1. O QG direciona para o Admin quando a ação exige controle de bastidor.
2. O Admin fornece base de permissões para que QG e App operem com segurança.
3. O retorno ao QG deve ser simples para manter visão macro da operação.

## 8. Estrutura recomendada

1. Gestão de identidade e acesso (IAM).
2. Gestão de permissões por ambiente/módulo.
3. Gestão de cadastros e parâmetros.
4. Gestão de configurações de operação.
5. Gestão de auditoria e trilhas.
6. Painel interno de integridade administrativa.

## 9. Observações estratégicas

1. O Admin não é navegação pública.
2. O Admin deve operar com políticas explícitas de responsabilidade e acesso.
3. Toda evolução do Admin deve preservar separação clara entre bastidor, operação (App) e comando (QG).
