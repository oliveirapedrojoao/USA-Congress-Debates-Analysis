# Cuba no Congresso dos EUA: análise computacional do discurso

Repositório de dados e código do projeto de **análise computacional do discurso sobre Cuba nos debates do Congresso dos Estados Unidos**, ao longo de várias legislaturas (*Congresses*).

> **English summary.** Data and code for a computational analysis of how Cuba is discussed in U.S. congressional debates across multiple Congresses.

---

## Estrutura do repositório

```
.
├── data/
│   ├── raw/          # dados originais, sem alteração (somente leitura)
│   ├── interim/      # dados intermediários (limpeza, filtragem)
│   ├── processed/    # dados finais usados nas análises
│   └── README.md     # dicionário de dados e procedência
├── notebooks/        # notebooks exploratórios e de análise (numerados: 01_, 02_, ...)
├── src/              # código-fonte reutilizável (coleta, pré-processamento, modelos)
├── results/
│   ├── figures/      # gráficos gerados
│   └── tables/       # tabelas geradas
├── docs/             # documentação metodológica complementar
├── CITATION.cff      # como citar este repositório
├── LICENSE           # licença do código (MIT)
└── README.md
```

## Fontes de dados

_A preencher._ Para cada fonte, indicar: nome, instituição responsável, URL, data de acesso, período (Congressos/anos) coberto e licença ou termos de uso. Detalhes em [`data/README.md`](data/README.md).

## Metodologia

_A preencher._ Resumo do pipeline: coleta → filtragem dos discursos que mencionam Cuba → pré-processamento → análises (por exemplo, frequência, modelagem de tópicos, sentimento, comparação por partido ou legislatura).

## Como reproduzir

_A preencher quando o código for adicionado._ Passos previstos:

1. Clonar o repositório.
2. Criar o ambiente (`requirements.txt` ou `environment.yml`, com versões fixadas).
3. Obter os dados brutos em `data/raw/`, conforme `data/README.md`.
4. Executar os scripts de `src/` ou os notebooks, na ordem numérica.
5. Os resultados são gravados em `results/`.

## Como citar

Use os metadados de [`CITATION.cff`](CITATION.cff); no GitHub, o botão **"Cite this repository"** gera a referência em APA e BibTeX.

## Licença

- **Código:** MIT, ver [`LICENSE`](LICENSE).
- **Dados derivados** produzidos por este projeto: CC BY 4.0, ver [`data/README.md`](data/README.md).
- Os textos do *Congressional Record* são obras do governo federal dos EUA e estão em domínio público (17 U.S.C. § 105). Dados de terceiros seguem as licenças de origem.
