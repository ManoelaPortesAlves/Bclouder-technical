# Atlas — Countries Explorer

Explorador de países em Angular, com busca, filtro de região, ordenação e inspeção dos detalhes.

## O que está implementado

- Busca por nome em português, nome oficial, capital e código, sem distinção de acentos.
- Filtros combinados e ordenação alfabética ou por área.
- Diálogo nativo para capital, região, idiomas, moedas e área.
- Contrato de dados validado, carregamento, erro com retentativa e resultados vazios.
- Snapshot de 250 países e territórios, versionado com origem e licença.

## Executar

Node.js 22 para as ferramentas JavaScript.

```sh
npm ci
npm start
```

Abra http://localhost:4200.

## Verificação

```sh
npm run test
npm run build
```

[Notas da revisão e limites de validação](REVIEW.md).

## Escopo e decisões

- O endpoint REST Countries v3.1 usado como referência original foi descontinuado e deixou de fornecer uma lista. Esta versão usa um snapshot aberto e não exige chave paga.
- Dados: https://github.com/mledoze/countries, licença ODbL 1.0. O commit e a data estão em data/source.json; a licença original está em data/LICENSE.countries.txt e se aplica ao banco derivado public/countries.json.
- Para atualizar o snapshot, execute node scripts/update-countries.mjs e revise o diff; não é executado automaticamente durante build ou teste.
- A área é medida em km²; população não é exibida porque não consta no dataset selecionado.
