"""Extract the existing CC BY-NC-SA book for the responsive reading view."""
import json
from pathlib import Path
import unicodedata

import fitz


def extract(page):
    blocks = []
    for block in page.get_text("dict", flags=fitz.TEXTFLAGS_TEXT, sort=True)["blocks"]:
        lines = []
        is_code = True
        left = min(span["origin"][0] for line in block["lines"] for span in line["spans"])
        for line in block["lines"]:
            spans = line["spans"]
            if line["bbox"][1] < page.rect.height * .05:
                continue  # Running title and printed folio.
            content = "".join(span["text"] for span in spans).rstrip()
            if not content.strip():
                continue
            mono = all(span["flags"] & 8 or "Mono" in span["font"] for span in spans)
            is_code &= mono
            if mono:
                spaces = round((spans[0]["origin"][0] - left) / (spans[0]["size"] * .525))
                content = " " * spaces + content.lstrip(" ")
            else:
                content = unicodedata.normalize("NFKC", content)
            y = round(line["bbox"][3] * 100 / page.rect.height, 2)
            x = round(line["bbox"][0] * 100 / page.rect.width, 2)
            right = round(line["bbox"][2] * 100 / page.rect.width, 2)
            lines.append([content, y, x, right])
        if lines:
            blocks.append([is_code, lines])
    return blocks


with fitz.open("pythonlearn.pdf") as book:
    Path("libro-texto.json").write_text(
        json.dumps([extract(page) for page in book], ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )
