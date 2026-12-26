"""Extract the existing CC BY-NC-SA book for the responsive reading view."""
import json
from pathlib import Path

import fitz


def extract(page):
    blocks = []
    for block in page.get_text("dict", flags=fitz.TEXTFLAGS_TEXT, sort=True)["blocks"]:
        lines = []
        is_code = True
        left = block["bbox"][0]
        for line in block["lines"]:
            spans = line["spans"]
            content = "".join(span["text"] for span in spans).rstrip()
            if not content.strip():
                continue
            mono = all(span["flags"] & 8 for span in spans)
            is_code &= mono
            if mono:
                spaces = round((line["bbox"][0] - left) / (spans[0]["size"] * .6))
                content = " " * spaces + content
            y = round(line["bbox"][3] * 100 / page.rect.height, 2)
            lines.append([content, y])
        if lines:
            blocks.append([is_code, lines])
    return blocks


with fitz.open("pythonlearn.pdf") as book:
    Path("libro-texto.json").write_text(
        json.dumps([extract(page) for page in book], ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )
