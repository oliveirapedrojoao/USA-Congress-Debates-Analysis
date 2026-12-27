# Dados

Todas as tabelas desta pasta são geradas por `scripts/export_tables.py` a partir dos ficheiros do site em `docs/data/`. Os CSV estão em UTF-8, separados por vírgulas, com cabeçalho e ponto decimal.

## Convenções

- **`era`**: chave da época (`e1`…`e12`), definida em `processed/eras.csv`.
- **Percentagens (`pct_…`) e valores de enquadramentos**: percentagem das passagens com pelo menos uma expressão do dicionário.
- **Designações e atitude**: ocorrências por 100 passagens. Uma passagem pode somar várias ocorrências.
- **`passagens`**: número de passagens da classe `ok` que servem de denominador.
- **Séries**: `annals` (*Annals of Congress*), `register` (*Register of Debates*), `globe` (*Congressional Globe*), `record` (*Congressional Record*).

## `processed/`

| Ficheiro | Unidade | Colunas principais | Conteúdo |
|---|---|---|---|
| `eras.csv` | época | `era`, `inicio`, `fim`, `etiqueta` | As 12 épocas de análise |
| `series_summary.csv` | série | `palavras`, `passagens`, `mencoes` | Cobertura de cada série |
| `passage_classes.csv` | classe | `classe`, `passagens` | `ok`, `list`, `legal`, `venue`, `guantanamo`, `index` |
| `attention_by_year.csv` | ano | `palavras`, `mencoes`, `mencoes_por_milhao`, `<serie>_por_milhao`, `<serie>_mencoes` | Atenção anual, no total e por série |
| `attention_peaks.csv` | ano | `mencoes_por_milhao` | Os 15 anos de maior atenção |
| `frame_labels.csv` | enquadramento | `enquadramento`, `etiqueta` | Nomes dos 16 enquadramentos |
| `frames_by_era.csv` | época | um enquadramento por coluna | % de passagens com cada enquadramento |
| `frames_by_5yr.csv` | quinquénio | `quinquenio_inicio` + enquadramentos | O mesmo, por quinquénio |
| `designation_labels.csv` | designação | `designacao`, `etiqueta` | As 16 formas de nomear Cuba |
| `designations_by_era.csv` | época | uma designação por coluna | Ocorrências por 100 passagens |
| `stance_by_era.csv` | época | `hostil_espanha`, `hostil_regime`, `hostil_cuba`, `simpatia_povo`, `paternalismo` | Frases de atitude por 100 passagens |
| `macro_themes_by_period.csv` | período | 7 macro-temas | % de passagens por tema dominante |
| `frame_cooccurrence.csv` | par × período | `enquadramento_a`, `enquadramento_b`, `passagens_com_ambos`, `pct` | Coocorrência de enquadramentos (1789–1958 e 1959–2026) |
| `keywords_vs_eras.csv` | palavra × época | `g2`, `ocorrencias` | Palavras-chave de cada época face às outras onze (G² de Dunning) |
| `keywords_vs_baseline.csv` | palavra × época | `g2`, `ocorrencias`, `racio_vs_amostra` | Palavras-chave face à amostra aleatória da mesma época |
| `word_before_cuba.csv` | palavra × época | `por_100_passagens` | Palavra que antecede «Cuba» |
| `word_after_cuban.csv` | palavra × época | `por_100_passagens` | Palavra que segue «Cuban» |
| `register_by_era.csv` | traço × época | `por_1000_palavras_cuba`, `por_1000_palavras_amostra`, `racio` | Registo (pronomes, modais, liberdade, regime…) face à amostra |
| `party_by_era.csv` | partido × época | `pct_passagens_com_partido`, `pct_lugares` | Quota de passagens comparada com a quota de lugares (Voteview) |
| `frames_by_party.csv` | partido × época | enquadramentos | % de passagens, de 1895 em diante, para as épocas com dados suficientes |
| `designations_by_party.csv` | partido × época | designações | Ocorrências por 100 passagens, de 1959 em diante |
| `speakers_by_era.csv` | orador × época | `orador`, `estado`, `partido`, `passagens` | Oradores que mais falaram de Cuba |
| `flag_columns.csv` | coluna da bandeira | `y0`, `y1`, `n`, `ilha`, `regime`, `povo` | Dados do gráfico-bandeira (70 intervalos de cerca de 3,4 anos) |
| `analysis.json`, `extra.json` | — | — | Cópia dos resultados completos usados pelo site |

## `lexicon/lexicon.csv`

Todas as expressões regulares do estudo, uma por linha. Estão em inglês, sem distinguir maiúsculas e, salvo nos casos indicados, entre `\b…\b`.

| Coluna | Descrição |
|---|---|
| `familia` | `mencao` (gatilho), `localidade_eua_excluida`, `enquadramento`, `designacao` ou `atitude` |
| `chave` | Identificador (corresponde às colunas das tabelas de `processed/`) |
| `expressao_regular` | A expressão, em sintaxe do módulo `re` do Python |

## `passages/sample_passages.csv`

Amostra de 2 662 passagens com texto, até 240 por época. É a mesma amostra do explorador do site. Serve para ler exemplos; para proporções, use as tabelas de `processed/`, calculadas sobre o corpus completo.

| Coluna | Descrição |
|---|---|
| `id` | Identificador da passagem no corpus completo |
| `data` | `AAAA-MM-DD`; `00` quando o mês ou o dia não foram detetados |
| `serie`, `era` | Série de origem e época |
| `camara` | `S` (Senado), `H` (Câmara dos Representantes) ou vazio |
| `orador`, `estado`, `partido` | Quando identificados |
| `enquadramentos`, `designacoes` | Chaves separadas por `;` |
| `url_fonte` | Ligação à página no Internet Archive ou no govinfo, quando disponível |
| `texto` | Janela de cerca de 141 palavras, em inglês, tal como saiu do OCR ou do texto oficial |

## Procedência

| Fonte | Instituição | Cobertura | Licença / termos |
|---|---|---|---|
| *Annals of Congress*, *Register of Debates*, *Congressional Globe* (OCR) | Internet Archive | 1789–1873 | Domínio público (obras do governo dos EUA) |
| *Congressional Record for the 43rd–114th Congresses: Parsed Speeches* (`hein-bound`, `hein-daily`) | Stanford Libraries (Gentzkow, Shapiro e Taddy) | 1873–2017 | ODC-By 1.0 |
| *Congressional Record*, edição diária (HTML) | U.S. Government Publishing Office, govinfo | 2017–2026 | Domínio público |
| `HSall_members.csv`, `HSall_parties.csv` | Voteview (UCLA) | 1789–2026 | Uso académico com citação |

## Por acrescentar

Ver a tabela «Estado da disponibilização» no `README.md` da raiz. Falta acrescentar o corpus completo de passagens, a amostra de comparação, os identificadores dos itens lidos e os totais de palavras. Os ficheiros com mais de cerca de 50 MB devem ir para o Zenodo e não para o Git.
