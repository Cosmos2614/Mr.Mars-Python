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
    Path(BOOK).write_bytes(Path(source).read_bytes())
    book = fitz.open(BOOK)
    assert len(book) == 262, 'Review references for this PDF edition'
    html = Path('index.html').read_text()
    course = json.loads(re.search(PATTERN, html, re.S)[2])
    highlights = {}
    extensions = []
    for i, reading in enumerate(READINGS):
        pages = range(reading[0], reading[1]+1) if len(reading)==2 else reading
        blocks = list(candidates(book, pages))
        for row in course['bank'][i]:
            _, title, question, _, _, explanation = row
            terms = words(question+' '+explanation)
            title_terms = words(title)
            page, size, lines, _, _ = max(blocks, key=lambda x: (
                3*len(x[3]&title_terms)+2*len(x[3]&terms)
                + len(x[3]&words(course['lessons'][i][0])) - .05*len(x[3])
            ))
            row[0] = page
            best = max(range(len(lines)), key=lambda j: len(words(
                ' '.join(s['text'] for s in lines[j]['spans'])) & (terms|title_terms)))
            highlights[f'{page}|{title}'] = [
                [round(x0/size.width*100,3), round(y1/size.height*100,3),
                 round((x1-x0)/size.width*100,3), .25]
                for x0,y0,x1,y1 in (line['bbox'] for line in lines[max(0,best-1):best+2])
            ]
        course['lessons'][i][1] = course['bank'][i][3][0]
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
