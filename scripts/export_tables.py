#!/usr/bin/env python3
"""Exporta os dados do site (docs/data/*.json) para tabelas CSV abertas.

Lê:
    docs/data/analysis.json   resultados agregados da análise
    docs/data/extra.json      bandeira, macro-temas, coocorrência e dicionários
    docs/data/explorer.json   amostra de passagens com texto (explorador do site)

Escreve:
    data/processed/*.csv      uma tabela por análise (formato longo ou largo)
    data/processed/*.json     cópia dos dois JSON de resultados
    data/lexicon/lexicon.csv  todas as expressões regulares usadas
    data/passages/sample_passages.csv

Só usa a biblioteca padrão do Python (3.9 ou mais recente).
Uso, a partir da raiz do repositório:
    python3 scripts/export_tables.py
"""
from __future__ import annotations

import csv
import json
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "docs" / "data"
PROC = ROOT / "data" / "processed"
LEX = ROOT / "data" / "lexicon"
PAS = ROOT / "data" / "passages"


def write(path: Path, header: list[str], rows) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    rows = list(rows)
    with path.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f, lineterminator="\n")
        w.writerow(header)
        w.writerows(rows)
    print(f"{path.relative_to(ROOT)}: {len(rows)} linhas")


def wide(per_era: dict, keys: list[str], era_order: list[str]):
    for e in era_order:
        if e in per_era:
            yield [e, per_era[e].get("n", "")] + [per_era[e].get(k, "") for k in keys]


def main() -> None:
    A = json.loads((SITE / "analysis.json").read_text(encoding="utf-8"))
    X = json.loads((SITE / "extra.json").read_text(encoding="utf-8"))
    E = json.loads((SITE / "explorer.json").read_text(encoding="utf-8"))

    for name in ("analysis.json", "extra.json"):
        shutil.copyfile(SITE / name, PROC / name)

    eras = [e["key"] for e in A["eras"]]
    frames = list(A["frame_labels"])
    desig = list(A["desig_labels"])

    write(PROC / "eras.csv", ["era", "inicio", "fim", "etiqueta"],
          ([e["key"], e["start"], e["end"], e["label"]] for e in A["eras"]))

    write(PROC / "frame_labels.csv", ["enquadramento", "etiqueta"], A["frame_labels"].items())
    write(PROC / "designation_labels.csv", ["designacao", "etiqueta"], A["desig_labels"].items())

    s = A["series_summary"]
    write(PROC / "series_summary.csv",
          ["serie", "primeiro_ano", "ultimo_ano", "palavras", "passagens", "mencoes"],
          ([k, v["first"], v["last"], v["words"], v["passages"], v["mentions"]] for k, v in s.items()))

    write(PROC / "passage_classes.csv", ["classe", "passagens"], A["classes"].items())

    tl_cols = ["y", "words", "mentions", "all", "gtmo",
               "annals", "annals_n", "register", "register_n",
               "globe", "globe_n", "record", "record_n"]
    write(PROC / "attention_by_year.csv",
          ["ano", "palavras", "mencoes", "mencoes_por_milhao", "mencoes_guantanamo",
           "annals_por_milhao", "annals_mencoes", "register_por_milhao", "register_mencoes",
           "globe_por_milhao", "globe_mencoes", "record_por_milhao", "record_mencoes"],
          ([t.get(c, "") for c in tl_cols] for t in A["timeline"]))

    write(PROC / "attention_peaks.csv", ["ano", "mencoes_por_milhao", "mencoes"],
          ([p["y"], p["rate"], p["mentions"]] for p in A["peaks"]))

    write(PROC / "frames_by_era.csv", ["era", "passagens"] + frames,
          wide(A["frames_era"], frames, eras))
    write(PROC / "frames_by_5yr.csv", ["quinquenio_inicio", "passagens"] + frames,
          ([b["b"], b["n"]] + [b.get(k, "") for k in frames] for b in A["frames_bin"]))
    write(PROC / "designations_by_era.csv", ["era", "passagens"] + desig,
          wide(A["desig_era"], desig, eras))

    stance = [k for k in next(iter(A["stance_era"].values())) if k != "n"]
    write(PROC / "stance_by_era.csv", ["era", "passagens"] + stance,
          wide(A["stance_era"], stance, eras))

    def kw(src: dict, cols: list[str]):
        for e in eras:
            for i, r in enumerate(src.get(e, []), 1):
                yield [e, i] + [r.get(c, "") for c in cols]

    write(PROC / "keywords_vs_eras.csv", ["era", "posicao", "palavra", "g2", "ocorrencias"],
          kw(A["key_vs_eras"], ["w", "ll", "n"]))
    write(PROC / "keywords_vs_baseline.csv",
          ["era", "posicao", "palavra", "g2", "ocorrencias", "racio_vs_amostra"],
          kw(A["key_vs_bg"], ["w", "ll", "n", "ratio"]))
    write(PROC / "word_before_cuba.csv", ["era", "posicao", "palavra", "ocorrencias", "por_100_passagens"],
          kw(A["pre_cuba"], ["w", "n", "per100"]))
    write(PROC / "word_after_cuban.csv", ["era", "posicao", "palavra", "ocorrencias", "por_100_passagens"],
          kw(A["cuban_post"], ["w", "n", "per100"]))
    write(PROC / "speakers_by_era.csv", ["era", "posicao", "orador", "estado", "partido", "passagens"],
          kw(A["speakers_era"], ["name", "state", "party", "n"]))

    def party_rows():
        for e in eras:
            p = A["party_era"].get(e)
            if not p:
                continue
            for g in sorted(set(p.get("shares", {})) | set(p.get("seats", {}))):
                yield [e, p["n"], p["known"], g, p["shares"].get(g, ""), p.get("seats", {}).get(g, "")]

    write(PROC / "party_by_era.csv",
          ["era", "passagens", "passagens_com_partido", "partido",
           "pct_passagens_com_partido", "pct_lugares"], party_rows())

    def by_party(src: dict, keys: list[str]):
        for e in eras:
            for party, d in src.get(e, {}).items():
                yield [e, party, d.get("n", "")] + [d.get(k, "") for k in keys]

    write(PROC / "frames_by_party.csv", ["era", "partido", "passagens"] + frames,
          by_party(A["frames_party"], frames))
    write(PROC / "designations_by_party.csv", ["era", "partido", "passagens"] + desig,
          by_party(A["desig_party"], desig))

    def reg_rows():
        for e in eras:
            for feat, r in A["register"].get(e, {}).items():
                yield [e, feat, r.get("cuba", ""), r.get("bg", ""), r.get("ratio", "")]

    write(PROC / "register_by_era.csv",
          ["era", "traco", "por_1000_palavras_cuba", "por_1000_palavras_amostra", "racio"], reg_rows())

    order = X["macro"]["order"]
    write(PROC / "macro_themes_by_period.csv", ["periodo", "passagens"] + order,
          ([per, d.get("n", "")] + [d.get(k, "") for k in order] for per, d in X["macro"]["periods"].items()))

    cf = X["cooc"]["frames"]

    def cooc_rows():
        for per in ("1789–1958", "1959–2026"):
            P = X["cooc"][per]
            for i, j, c in P["pairs"]:
                yield [per, P["n"], cf[i], cf[j], c, round(c / P["n"] * 100, 2)]

    write(PROC / "frame_cooccurrence.csv",
          ["periodo", "passagens", "enquadramento_a", "enquadramento_b", "passagens_com_ambos", "pct"],
          cooc_rows())

    write(PROC / "flag_columns.csv", list(X["flag"]["cols"][0]),
          (list(c.values()) for c in X["flag"]["cols"]))

    L = X["lexicon"]

    def lex_rows():
        yield ["mencao", "core", L["core"]]
        for i, t in enumerate(L["towns"], 1):
            yield ["localidade_eua_excluida", f"town_{i}", t]
        for k, v in L["frames"].items():
            yield ["enquadramento", k, v]
        for k, v in L["desig"].items():
            yield ["designacao", k, v]
        for k, v in L["stance"].items():
            yield ["atitude", k, v]

    write(LEX / "lexicon.csv", ["familia", "chave", "expressao_regular"], lex_rows())

    write(PAS / "sample_passages.csv",
          ["id", "data", "serie", "era", "camara", "orador", "estado", "partido",
           "enquadramentos", "designacoes", "url_fonte", "texto"],
          ([r["id"], r["d"], r["s"], r["e"], r.get("ch", ""), r.get("sp", ""), r.get("st", ""),
            r.get("pa", ""), ";".join(r.get("f", [])), ";".join(r.get("g", [])),
            r.get("l", ""), r["x"]] for r in E))


if __name__ == "__main__":
    main()
