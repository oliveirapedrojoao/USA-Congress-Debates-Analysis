# Cuba no Congresso dos EUA (1789–2026)

**Análise textual computacional dos *Annals of Congress*, *Register of Debates*, *Congressional Globe* e *Congressional Record*.**

Este repositório guarda os dados, as tabelas e o site do estudo sobre a forma como o Congresso dos Estados Unidos falou de Cuba ao longo de 237 anos de debate.

**🌐 Site do estudo: [oliveirapedrojoao.github.io/USA-Congress-Debates-Analysis](https://oliveirapedrojoao.github.io/USA-Congress-Debates-Analysis/)**. Inclui gráficos interativos, um explorador de passagens, as conclusões, a metodologia e a forma de citar. O site está em português e em inglês: o botão **PT / EN** na barra de navegação muda a língua.

> **English summary.** A computational text analysis of how the U.S. Congress discussed Cuba from 1789 to 2026, drawing on the four series of congressional debates. About 2.45 billion words were read and 52,576 passages about Cuba were found. Each passage is a window of 141 words around each mention, annotated with explicit regular-expression dictionaries for frames, designations and stance. The results are published as a bilingual (Portuguese/English) website in `docs/` and as open CSV tables in `data/`. **English version of the site:** [oliveirapedrojoao.github.io/USA-Congress-Debates-Analysis/?lang=en](https://oliveirapedrojoao.github.io/USA-Congress-Debates-Analysis/?lang=en)

| | |
|---|---|
| Período | 1789–2026 (1.º ao 119.º Congresso) |
| Texto lido | 2 452 161 886 palavras |
| Menções a Cuba, Cuban(s) ou Havana | 169 703 |
| Passagens (janelas de ±70 palavras) | 53 251 no total; 52 576 sem índices; 50 747 analisáveis (classe `ok`) |
| Épocas de análise | 12 |
| Língua do corpus | inglês · Site: português e inglês · Documentação: português |

## Segundo estudo: data centers no parlamento (1957–2026)

O mesmo repositório guarda também o estudo **[Data centers no parlamento: Congresso dos EUA e Assembleia da República, 1957–2026](docs/data-centers/)**. Mostra como os data centers entraram nos debates dos dois parlamentos: como arquivo de ciência e ficheiro de cidadãos, depois como informática do Estado e, por fim, como infraestrutura que consome energia. Inclui a votação de 2026 no Congresso, as 58 propostas e a rede de subscritores, o caso de Sines na Assembleia, as conclusões, a metodologia e a forma de citar.

- Site: https://oliveirapedrojoao.github.io/USA-Congress-Debates-Analysis/data-centers/
- Dados (CSV) e dicionário de dados: [`docs/data-centers/`](docs/data-centers/README.md)

## Estrutura do repositório

```
.
├── docs/                      site estático, publicado no GitHub Pages
│   ├── index.html             ensaio de dados: gráficos, explorador, metodologia, citação
│   ├── data/
│   │   ├── analysis.json      resultados agregados (atenção, enquadramentos, keyness, partidos…)
│   │   ├── extra.json         bandeira-gráfico, macro-temas, coocorrência, dicionários
│   │   ├── explorer.json      amostra de 2 662 passagens com texto e ligação à fonte
│   │   ├── text.js            textos do site (português)
│   │   └── i18n.en.js         tradução inglesa do site (textos fixos, rótulos e notas)
│   ├── img/                   recortes das páginas originais citadas na secção «Vozes»
│   └── data-centers/          segundo estudo: site, gráficos e CSV sobre data centers no parlamento
├── data/
│   ├── processed/             uma tabela CSV por análise + cópia dos JSON de resultados
│   ├── lexicon/lexicon.csv    todas as expressões regulares usadas
│   ├── passages/              amostra de passagens com texto (CSV)
│   ├── README.md              dicionário de dados e procedência
│   └── LICENSE                licença dos dados derivados (CC BY 4.0)
├── scripts/
│   └── export_tables.py       gera data/ a partir de docs/data/ (só biblioteca padrão)
├── CITATION.cff               metadados de citação (botão «Cite this repository»)
├── LICENSE                    licença do código (MIT)
└── README.md
```

## Fontes

| Série | Anos | Texto digital usado | Palavras | Passagens |
|---|---|---|---:|---:|
| *Annals of Congress* | 1789–1824 | OCR das digitalizações em microfilme do Internet Archive | 32,5 M | 526 |
| *Register of Debates* | 1824–1837 | OCR do Internet Archive (primeira série de microfilme) | 26,8 M | 467 |
| *Congressional Globe* | 1833–1873 | OCR do Internet Archive + 7 volumes digitalizados pela Google (1870–1872) | 209,3 M | 3 727 |
| *Congressional Record* | 1873–2026 | Stanford, *Parsed Speeches* (1873–2017) + govinfo, HTML diário (2017–2026) | 2 183,6 M | 47 856 |

Os partidos dos oradores vêm do Voteview (`HSall_members.csv`, `HSall_parties.csv`). As referências completas estão na secção [Como citar](#como-citar).

## Metodologia, em resumo

1. **Deteção.** Uma expressão regular, sem distinguir maiúsculas, apanha Cuba, Cuban(s), Cubano(s), Havana, Habana e as confusões de OCR mais frequentes (ver `data/lexicon/lexicon.csv`, família `mencao`). «Castro» não serve de gatilho, porque também é apelido de membros do Congresso.
2. **Passagens.** As menções juntam-se em janelas de ±70 palavras, e as janelas sobrepostas fundem-se numa só passagem. Excluem-se as localidades homónimas dos EUA (por exemplo, `Cuba, N.Y.` e `Havana, Ill.`). Entre digitalizações sobrepostas, uma passagem conta como duplicada quando partilha mais de 35% dos seus 4-gramas com outra.
3. **Classes.** Cada passagem fica com uma classe: `ok`, `list`, `legal`, `venue`, `guantanamo` ou `index`. Só as `ok` entram nas medidas de retórica (ver `data/processed/passage_classes.csv`).
4. **Anotação com dicionários.** São 16 enquadramentos, 16 designações, medidas de atitude (hostilidade e simpatia × alvo, mais tutela) e 7 macro-temas.
5. **Medidas.**
   - Atenção: menções por milhão de palavras debatidas.
   - Designações: ocorrências por 100 passagens.
   - Enquadramentos: percentagem de passagens.
   - Keyness: G² de Dunning, contra as outras épocas e contra uma amostra aleatória de debate do mesmo tempo.
   - Partidos: quota de passagens comparada com a quota de lugares.

A descrição completa (12 passos, fórmulas, parâmetros e limites conhecidos) está na secção **Metodologia** do site.

## Como usar

**Ver o site localmente:**

```bash
git clone https://github.com/oliveirapedrojoao/USA-Congress-Debates-Analysis
cd USA-Congress-Debates-Analysis
python3 -m http.server -d docs      # abrir http://localhost:8000
```

**Regenerar as tabelas CSV** a partir dos JSON do site (Python 3.9 ou mais recente, sem dependências):

```bash
python3 scripts/export_tables.py
```

**Site publicado:** https://oliveirapedrojoao.github.io/USA-Congress-Debates-Analysis/. O GitHub Pages publica a pasta `/docs` do ramo `main`, e cada alteração em `docs/` fica online um ou dois minutos depois do push.

**Língua do site:** o site escolhe a língua pelo navegador (português para quem tem o navegador em português, inglês para os restantes) e guarda a escolha feita no botão **PT / EN**. Para abrir já numa língua, junte `?lang=en` ou `?lang=pt` ao endereço, por exemplo https://oliveirapedrojoao.github.io/USA-Congress-Debates-Analysis/?lang=en. As traduções estão em `docs/data/i18n.en.js`. Os textos em português continuam no HTML e em `text.js`. Ao mudar um texto em português, atualize também a tradução.

## Estado da disponibilização

| Componente | Estado |
|---|---|
| Resultados agregados (`analysis.json`, `extra.json`) e tabelas CSV | ✅ incluídos |
| Dicionários (expressões regulares) | ✅ incluídos |
| Site e recortes das fontes citadas | ✅ incluídos |
| Amostra de passagens com texto (2 662) | ✅ incluída |
| Corpus completo de passagens (`data/passages/*.jsonl.gz`) e amostra de comparação (`data/baseline/`) | ⏳ por acrescentar |
| Pipeline de recolha e análise (`download_sources.sh`, `build_corpus.py`, `analyze.py`, `run_all.sh`…) | ⏳ por acrescentar |
| Identificadores das fontes lidas (`data/sources/`) e totais de palavras (`data/totals/`) | ⏳ por acrescentar |
| Depósito com DOI (Zenodo) | ⏳ por fazer |

Enquanto o pipeline não estiver no repositório, a secção «Reproduzir» do site descreve comandos (`scripts/run_all.sh`) que ainda não podem ser executados a partir daqui.

## Limites

- Os dicionários medem a presença de vocabulário, não a posição política. Não leem negação nem ironia, e a sua precisão não foi medida com uma amostra anotada à mão.
- Até 1873 os debates foram resumidos por jornalistas e editores. O OCR dos microfilmes perde menções, e a cobertura do Globe em 1866–1873 é parcial.
- Só 31% das passagens de 1848–1861 têm um orador com partido identificado.

## Como citar

> Oliveira, J. P. (2026). *Cuba no Congresso dos EUA (1789–2026): Análise textual computacional dos Annals of Congress, Register of Debates, Congressional Globe e Congressional Record* (Versão 1.0.0) [Dados, código e site]. GitHub. https://github.com/oliveirapedrojoao/USA-Congress-Debates-Analysis

Os metadados legíveis por máquina estão em [`CITATION.cff`](CITATION.cff). Se usar as fontes diretamente, cite-as também:

- Gentzkow, M., Shapiro, J. M., & Taddy, M. (2018). *Congressional Record for the 43rd–114th Congresses: Parsed speeches and phrase counts* [Conjunto de dados]. Stanford Libraries. https://data.stanford.edu/congress_text (licença ODC-By: a atribuição é obrigatória)
- U.S. Government Publishing Office. (2017–2026). *Congressional Record* (edição diária). govinfo. https://www.govinfo.gov/app/collection/crec
- Internet Archive. (s.d.). *Annals of Congress*, *Register of Debates in Congress* e *Congressional Globe* [Digitalizações de microfilme e texto OCR]. https://archive.org/details/pub_united-states-congress-congressional-globe
- Lewis, J. B., Poole, K., Rosenthal, H., Boche, A., Rudkin, A., & Sonnet, L. (2026). *Voteview: Congressional roll-call votes database*. https://voteview.com/

## Licenças

- **Código** (`scripts/`, `docs/index.html`): MIT, ver [`LICENSE`](LICENSE).
- **Dados derivados** (`data/`, `docs/data/`): CC BY 4.0, ver [`data/LICENSE`](data/LICENSE).
- **Textos dos debates:** obras do governo federal dos EUA, em domínio público (17 U.S.C. § 105). O texto processado de Stanford (1873–2017) tem licença ODC-By.
