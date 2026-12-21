# Revisão de engenharia

- Tela padrão substituída por um explorador funcional.
- Busca e filtros com signals, detalhes em diálogo, contrato de dados validado e retentativa.
- Dados abertos versionados substituem o endpoint descontinuado; a licença ODbL é preservada.
- Testes de contrato, filtros e erros HTTP, além do build de produção.

## Verificação reproduzível

Os comandos do README e do workflow de CI registram o escopo verificado. Build e testes de lógica não substituem validação manual de acessibilidade, implantação, integrações com serviços externos ou revisão de conteúdo. Nenhum segredo foi incluído nas configurações de CI.

## Dependências de execução

Auditoria npm com `--omit=dev` nesta revisão: nenhuma vulnerabilidade conhecida reportada. O resultado é uma consulta ao registro na data da revisão, não uma certificação de segurança.
