"""Generate page images and reading references from the Spanish PY4E edition."""
import base64
import json
import re
import sys
import unicodedata
from pathlib import Path

import fitz

BOOK = 'pythonlearn.pdf'
PATTERN = r'(<script id="data" type="application/json">)(.*?)(</script>)'
# PDF page numbers, including front matter. Each range contains the
# reading for one lesson. For extensions, choose prerequisite sections.
READINGS = [
    (17,23),(19,23),(33,37),(37,46),(107,110,137,138),(125,128),(45,50),(71,78),
    (57,66),(202,208),(83,89),(108,111,113),(25,27,51,52),(57,59,200),(93,102),(149,157),
    (163,166),(163,169),(74,77),(183,184),(213,217),(61,66),(26,28,119,120),(20,23),
    (108,110,76,77),(126,128,113,87),(51,52,75,76),(108,110,76,77),(72,77),(76,77,108),
    (108,110,72,76),(108,110,76,77),
]
EXTENSIONS = {11,18,21,22,23,24,27,28,29,30,31}
# Each entry identifies a verified PDF page and the text to underline.
EXTRA_ONLY = {11, 18, 21, 22, 23, 29, 30, 31}
OVERRIDES = {
    0: {1: (32, 'type('), 2: (60, 'int('), 4: (32, 'type('), 5: (37, 'concatenaci'), 7: (37, 'concatenaci')},
    2: {0: (31, 'type('), 5: (36, 'precedencia'), 6: (35, 'divisi')},
    3: {1: (37, 'multiplica'), 2: (46, 'operadores lógicos'), 5: (81, 'cadena'), 6: (46, 'operadores lógicos'), 7: (46, 'not')},
    4: {0: (108, 'corchete'), 4: (108, 'corchete')},
    6: {2: None, 6: None},
    7: {6: (109, 'range(')},
    8: {1: None, 4: None, 6: (66, 'None'), 7: None},
    9: {1: (205, '__init__'), 2: (206, 'self')},
    10: {0: (88, 'find'), 1: (113, 'split'), 2: (114, 'join'), 3: (87, 'strip'), 5: (88, 'find'), 6: (113, 'split'), 7: (114, 'join')},
    12: {2: None, 7: (119, 'IndexError')},
    13: {2: None, 7: None},
    14: {0: (38, 'input('), 3: None, 5: None, 7: (102, 'write')},
    15: {6: None, 7: (160, 'finditer')},
    16: {3: None, 5: None},
    17: {2: None, 3: None, 5: None},
    19: {1: None, 2: (184, 'json.loads'), 5: None, 6: None},
    20: {2: None, 6: None, 7: None},
}
STOP = set('cual cuales que como donde para una los las del con por hay entre python produce ocurre devuelve puedes tiene este esta valor usando solo ejemplo debe espera resultado codigo'.split())

def words(text):
    plain = unicodedata.normalize('NFKD', text.lower())
    return {w for w in re.findall('[a-z]{3,}', plain) if w not in STOP}

def candidates(book, numbers):
    for number in numbers:
        page = book[number - 1]
        for block in page.get_text('dict')['blocks']:
            lines = [line for line in block.get('lines',[]) if 45 < line['bbox'][1] < page.rect.height - 42]
            if not lines:
                continue
            text = ' '.join(span['text'] for line in lines for span in line['spans'])
            if len(text.strip()) < 23:
                continue
            yield number, page.rect, lines, words(text), text

def encode(value):
    return json.dumps(value, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')

def main():
    source = sys.argv[1]
    if Path(source).resolve() != Path(BOOK).resolve():
        Path(BOOK).write_bytes(Path(source).read_bytes())
    book = fitz.open(BOOK)
    assert len(book) == 262, 'Review references for this PDF edition'
    html = Path('index.html').read_text()
    course = json.loads(re.search(PATTERN, html, re.S)[2])
    highlights = {}
    extensions = []
    for i, reading in enumerate(READINGS):
        if i in EXTRA_ONLY:
            for row in course['bank'][i]:
                row[0] = None
            course['lessons'][i][1] = None
            extensions.append(i)
            continue
        pages = range(reading[0], reading[1]+1) if len(reading)==2 else reading
        blocks = list(candidates(book, pages))
        for j, row in enumerate(course['bank'][i]):
            _, title, question, _, _, explanation = row[:6]
            overrides = OVERRIDES.get(i, {})
            if j in overrides and overrides[j] is None:
                row[0] = None
                continue
            anchor = None
            eligible = blocks
            if j in overrides:
                number, anchor = overrides[j]
                eligible = [b for b in candidates(book,[number]) if anchor.casefold() in b[-1].casefold()]
                if not eligible:
                    print(f'No se encontró {anchor!r} en la página {number}: {title}')
                    row[0] = None
                    continue
            terms = words(question+' '+explanation)
            title_terms = words(title)
            page, size, lines, _, _ = max(eligible, key=lambda x: (
                3*len(x[3]&title_terms)+2*len(x[3]&terms)
                + len(x[3]&words(course['lessons'][i][0])) - .05*len(x[3])
            ))
            row[0] = page
            best = max(range(len(lines)), key=lambda j: len(words(
                ' '.join(s['text'] for s in lines[j]['spans'])) & (terms|title_terms)))
            if anchor:
                best = next((j for j,line in enumerate(lines) if anchor.casefold() in
                    ''.join(span['text'] for span in line['spans']).casefold()), best)
            highlights[f'{page}|{title}'] = [
                [round(x0/size.width*100,3), round(y1/size.height*100,3),
                 round((x1-x0)/size.width*100,3), .25]
                for x0,y0,x1,y1 in (line['bbox'] for line in lines[max(0,best-1):best+2])
            ]
        course['lessons'][i][1] = next((row[0] for row in [course['bank'][i][3], *course['bank'][i]] if row[0]), None)
        if i in EXTENSIONS:
            extensions.append(i)
    course.update(highlights=highlights, bookPages=len(book), extensions=extensions)
    Path('index.html').write_text(re.sub(PATTERN,lambda m:m[1]+encode(course)+m[3],html,flags=re.S))
    pages = []
    for i, page in enumerate(book):
        pix = page.get_pixmap(matrix=fitz.Matrix(1.7,1.7),colorspace=fitz.csGRAY,alpha=False)
        pages.append('data:image/jpeg;base64,'+base64.b64encode(pix.pil_tobytes(format='JPEG',quality=78)).decode())
        if len(pages)==7 or i==len(book)-1:
            Path(f'lectura-{i//7+1:02}.json').write_text(encode(pages))
            pages.clear()

if __name__ == '__main__':
    main()
