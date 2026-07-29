#!/usr/bin/env python3
"""Converte os .ttf da Rawline para .woff2 (web) em public/fonts/rawline/.

A Rawline é OFL (SIL Open Font License) — self-host permitido, preservando o
texto do OFL (public/fonts/rawline/OFL.txt).

Os .ttf de origem NÃO são versionados no repo (apenas os .woff2 servidos). Para
regenerar, aponte SRC para um diretório com os 18 .ttf da Rawline do gov.br
(rawline-100..900 e -100i..900i):

    python3 scripts/convert-fonts.py /caminho/para/rawline-ttf

Sem argumento, usa ./assets/fonts/rawline-ttf se existir.
"""
import sys
from pathlib import Path
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "fonts" / "rawline"


def main() -> int:
    src = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "assets/fonts/rawline-ttf"
    if not src.is_dir():
        print(f"[convert-fonts] diretório de origem não encontrado: {src}")
        return 1

    ttfs = sorted(src.glob("*.ttf"))
    if not ttfs:
        print(f"[convert-fonts] nenhum .ttf em {src}")
        return 1

    OUT.mkdir(parents=True, exist_ok=True)
    for ttf in ttfs:
        font = TTFont(ttf)
        font.flavor = "woff2"
        dest = OUT / (ttf.stem + ".woff2")
        font.save(dest)
        print(f"[convert-fonts] {ttf.name} -> {dest.relative_to(ROOT)}")

    print(f"[convert-fonts] OK: {len(ttfs)} fontes em {OUT.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
