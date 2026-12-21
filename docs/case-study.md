# Bclouder: um explorador de países com dados rastreáveis

## Problema observado

O repositório tinha a estrutura inicial do Angular, mas ainda precisava entregar o comportamento descrito pelo projeto: explorar países com busca, filtros e detalhes. Durante a implementação, a resposta do endpoint externo utilizado não seguia o contrato esperado: HTTP 200 também podia trazer um objeto de falha.

## Solução e decisões

- Interface Angular com signals e estado derivado para busca por país, capital e código, normalização de acentos, filtro regional e ordenação por nome ou área.
- Snapshot de 250 países com origem, revisão e licença ODbL registradas em data/source.json. Isso permite reproduzir a demonstração quando o serviço externo muda; os dados não se atualizam automaticamente.
- Validação do formato dos dados e estados de carregamento, erro e retentativa, evitando interpretar somente o status HTTP como sucesso.
- Diálogo nativo para detalhes, controles rotulados e navegação por teclado. Acessibilidade completa ainda exige revisão manual com tecnologias assistivas.

## Alternativas consideradas

Consumir somente a API remota manteria dados atualizados, mas tornaria a demonstração dependente da disponibilidade e estabilidade do contrato externo. O snapshot privilegia reprodutibilidade e explicita sua data de origem. Em um produto real, eu acrescentaria atualização controlada e monitoramento de divergências antes de substituir a fonte.

## Verificação e limites

Os testes verificam filtragem, normalização, ordenação e validade do snapshot. O build de produção e um smoke test de navegador foram executados. Os comandos estão no [README](../README.md) e as verificações são repetidas em CI.

O resultado observável é uma aplicação executável com 250 registros e fluxos de busca, seleção e detalhes. Não medi ganho de performance, conversão ou satisfação de usuários; não atribuo percentuais a essas dimensões.

Este é um projeto de portfólio. O conjunto de dados pertence aos autores identificados na atribuição; as alterações de implementação não transferem autoria dos dados.
