# Data centers no parlamento: Congresso dos EUA e Assembleia da República, 1957–2026

**Site:** https://oliveirapedrojoao.github.io/USA-Congress-Debates-Analysis/data-centers/

Este estudo mostra como os data centers entraram nos debates do Congresso dos EUA, a partir de 1957, e da Assembleia da República, a partir de 1984. O site faz a história e a análise política dos dados, com as primeiras menções, os sentidos da palavra em cada época, a votação de 2026, as propostas e as redes de subscritores. Tem ainda uma comparação entre os dois países, as conclusões, a metodologia e a forma de citar.

> **English summary.** How data centers entered the debates of the U.S. Congress (since 1957) and the Portuguese Assembleia da República (since 1984). 1,362 U.S. interventions and 860 Portuguese passages were found with regular expressions. The 250 U.S. interventions from 2025–26 and the 25 Portuguese plenary interventions from 2021–26 were coded one by one for position (critical, conditional, favourable, neutral).

## Ficheiros

```
docs/data-centers/
├── index.html          o site (HTML estático, sem dependências de compilação)
├── style.css           estilos
├── app.js              gráficos (SVG feito à mão), filtros e botões
├── data.js             dados agregados para os gráficos (window.DADOS)
├── grain.png           textura de papel
├── us_col_duo.png      recorte do Congressional Record, 30 ago. 1957, p. 16763
└── dados/
    ├── eua_intervencoes_1957_2026.csv
    ├── eua_discursos_2025_26.csv
    ├── eua_discursos.json          os mesmos 251 discursos, para o explorador do site
    ├── eua_propostas_2026.csv
    ├── pt_passagens_1984_2026.csv
    └── pt_intervencoes_2021_26.csv
```

## Dicionário de dados

| Ficheiro | Linhas | Colunas |
|---|---:|---|
| `eua_intervencoes_1957_2026.csv` | 1362 | `data`, `ano`, `camara`, `tipo` (speech, bill, amendment…), `nome`, `partido`, `estado`, `sentido` (ciencia, vigilancia, estado, infraestrutura…), `titulo`, `url` (govinfo, quando existe) |
| `eua_discursos_2025_26.csv` | 251 | `data`, `nome`, `partido`, `estado`, `camara`, `posicao` (crítica, com condições, favorável, neutra), `trecho`, `url` |
| `eua_propostas_2026.csv` | 58 | `numero`, `data`, `tipo`, `proponente`, `partido`, `subscritores_iniciais`, `titulo_oficial`, `fonte` |
| `pt_passagens_1984_2026.csv` | 860 | `data`, `serie` (I ou II), `termo`, `orador`, `partido`, `sentido`, `trecho` |
| `pt_intervencoes_2021_26.csv` | 25 | `data`, `nome`, `partido`, `posicao`, `temas`, `resumo`, `dar_i_serie_n`, `pagina`, `url` |

Os CSV estão em UTF-8, separados por vírgulas, com aspas onde é preciso.

## Ver localmente

```bash
python3 -m http.server -d docs     # abrir http://localhost:8000/data-centers/
```

## Fontes

- Gentzkow, M., Shapiro, J. M., & Taddy, M. (2018). *Congressional Record for the 43rd–114th Congresses: Parsed speeches and phrase counts*. Stanford Libraries. https://data.stanford.edu/congress_text (licença ODC-By)
- U.S. Government Publishing Office. *Congressional Record*, edição diária. https://www.govinfo.gov/app/collection/crec
- Lewis, J. B., et al. (2026). *Voteview: Congressional roll-call votes database*. https://voteview.com/
- PORTULAN CLARIN. *ParlamentoPT*. https://huggingface.co/datasets/PORTULAN/parlamento-pt
- *Democrac_IA*, intervenções no plenário da Assembleia da República, a partir de https://debates.parlamento.pt/

A metodologia completa e os limites conhecidos estão na secção [Metodologia](https://oliveirapedrojoao.github.io/USA-Congress-Debates-Analysis/data-centers/#metodologia) do site. O script de recolha e o de empacotamento (`scripts/pack.py`, citado em `data.js`) ainda não estão neste repositório.

## Como citar

> Oliveira, J. P. (2026). *Data centers no parlamento: Congresso dos EUA e Assembleia da República, 1957–2026* (Versão 1.0) [Site e conjunto de dados]. https://oliveirapedrojoao.github.io/USA-Congress-Debates-Analysis/data-centers/

```bibtex
@misc{oliveira2026datacenters,
  author  = {Oliveira, Jo{\~a}o Pedro},
  title   = {Data centers no parlamento: Congresso dos EUA e Assembleia da Rep{\'u}blica, 1957--2026},
  year    = {2026},
  month   = dec,
  version = {1.0},
  note    = {Site e conjunto de dados},
  url     = {https://oliveirapedrojoao.github.io/USA-Congress-Debates-Analysis/data-centers/}
}
```

## Licenças

Código (`index.html`, `app.js`, `style.css`): MIT, ver [`LICENSE`](../../LICENSE). Dados derivados (`dados/`, `data.js`): CC BY 4.0, ver [`data/LICENSE`](../../data/LICENSE). Os textos do Congresso são obras do governo federal dos EUA, em domínio público. O Diário da Assembleia da República é publicado pela própria Assembleia.
