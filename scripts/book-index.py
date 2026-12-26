"""Refresh the chapter selector from the bookmarks of the bundled Spanish book."""
import json
import re
from pathlib import Path

import fitz


with fitz.open("pythonlearn.pdf") as book:
    bookmarks = book.get_toc()
    assert sum(depth == 1 for depth, _, _ in bookmarks) == 18
    assert bookmarks[-1][1] == "Detalles del Copyright"
    assert all(1 <= page <= book.page_count for _, _, page in bookmarks)

# The last two top-level bookmarks are acknowledgements and licence information.
appendix_page = next(page for depth, title, page in bookmarks if depth == 1 and title == "Colaboraciones")
chapters = []
for depth, title, page in bookmarks:
    if page >= appendix_page:
        break
    if depth == 1:
        chapters.append([title, page, []])
    else:
        chapters[-1][2].append([depth - 1, title, page])

path = Path("index.html")
encoded = json.dumps([appendix_page, chapters], ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
html, count = re.subn(
    r'(<script id="book-index" type="application/json">).*?(</script>)',
    lambda match: match[1] + encoded + match[2],
    path.read_text(encoding="utf-8"),
    flags=re.S,
)
assert count == 1
path.write_text(html, encoding="utf-8")
