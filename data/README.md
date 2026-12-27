# Dados

## Organização

| Pasta        | Conteúdo                                                        | Versionado? |
|--------------|-----------------------------------------------------------------|-------------|
| `raw/`       | Dados originais, exatamente como obtidos na fonte. Nunca editar. | Só se forem pequenos e a licença permitir |
| `interim/`   | Saídas intermediárias (limpeza, filtragem de menções a Cuba).   | Não (regeráveis) |
| `processed/` | Conjuntos finais usados nas análises e figuras.                 | Sim |

Arquivos acima de ~50 MB não devem ir para o Git. Para eles, use Git LFS ou um repositório de dados (Zenodo, OSF, Harvard Dataverse) e registre o DOI e o link abaixo.

## Procedência (preencher para cada fonte)

| Campo | Valor |
|-------|-------|
| Nome da fonte | |
| Instituição | |
| URL | |
| Data de acesso | |
| Cobertura (Congressos / anos) | |
| Formato original | |
| Licença / termos de uso | |
| Arquivo(s) em `raw/` | |

## Dicionário de dados (preencher para cada arquivo em `processed/`)

**Arquivo:** `processed/<nome>.csv`

| Coluna | Tipo | Descrição | Exemplo |
|--------|------|-----------|---------|
| | | | |

## Licença dos dados derivados

Os conjuntos de dados produzidos por este projeto (`interim/`, `processed/`) são disponibilizados sob a licença
[Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/).
Os dados de terceiros mantêm as licenças originais.
