# Rancho Vale Esmeralda

Calculadora de produção, economia e ponto de venda do Rancho Vale Esmeralda (West Elizabeth, est. 1899).

Adaptado de [barrosgg/botanicajohnsons](https://github.com/barrosgg/botanicajohnsons), sob licença MIT (ver `LICENSE`).

## Páginas
- **Planejamento** (`index.html`): informe as unidades desejadas e veja lotes, tempo, ingredientes, custo, faturamento e lucro bruto.
- **Economia** (`economia/`): tabela de preços da Gazeta e do condado.
- **PDV** (`pdv/`): ponto de venda com total e troco.

## Receitas
As 14 receitas do rancho estão em `data.js` (rendimento, tempo de 25 s e ingredientes por lote). Os preços vêm de `gazette.js` e `county-prices.js`; para atualizar, edite esses arquivos. A Água não tem cotação oficial e entra como custo pendente no Planejamento e como estimativa (Garrafa de Água) na Economia.

## Executar
```sh
python3 -m http.server 3000
```

## GitHub Pages
Em **Settings → Pages → Source**, escolha **GitHub Actions**. O workflow `.github/workflows/pages.yml` publica a cada push em `main`.
