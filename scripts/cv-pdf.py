# second half of cv-pdf.mjs: tidies the text layer of a printed cv and makes its preview picture
#
# chrome writes the real letter next to many arabic letters in the page itself. some cv readers then put
# the letters in the wrong order. this moves that information into the fonts, where every reader looks for it.
# nothing that is drawn changes
import re
import shutil
import sys
import unicodedata
from collections import Counter, defaultdict
from pathlib import Path

import pymupdf
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
FONT_OR_LETTER = re.compile(
    rb"/(\w+) [\d.]+ Tf"
    rb"|/Span\s*<<\s*/ActualText\s*<([0-9A-Fa-f]+)>\s*>>\s*BDC\n(.*?)EMC\n"
    rb"|<([0-9A-Fa-f]+)> Tj",
    re.S,
)

FONT = re.compile(rb"/(\w+) [\d.]+ Tf")


def shapes(drawing):
    return b"".join(re.findall(rb"<([0-9A-Fa-f]+)> Tj", drawing)).decode().upper()


def text_of(code):
    return bytes.fromhex(code.decode()).removeprefix(b"\xfe\xff").decode("utf-16-be")


def read_map(cmap):
    found = {}
    for block in re.findall(r"beginbfchar\n(.*?)endbfchar", cmap, re.S):
        for shape, code in re.findall(r"<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>", block):
            found[shape.upper()] = code.upper()
    for block in re.findall(r"beginbfrange\n(.*?)endbfrange", cmap, re.S):
        for first, last, code in re.findall(r"<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>", block):
            for i in range(int(last, 16) - int(first, 16) + 1):
                found[f"{int(first, 16) + i:04X}"] = f"{int(code, 16) + i:0{len(code)}X}"
    return found


def write_map(cmap, found):
    rows = [f"<{shape}> <{code}>\n" for shape, code in sorted(found.items())]
    blocks = [rows[i : i + 100] for i in range(0, len(rows), 100)]
    body = "".join(f"{len(b)} beginbfchar\n{''.join(b)}endbfchar\n" for b in blocks)
    return cmap[: re.search(r"\d+ beginbf", cmap).start()] + body + cmap[cmap.rindex("endcmap") :]


def tidy(pdf):
    seen = defaultdict(lambda: defaultdict(Counter))
    fonts = {}
    for page in pdf:
        fonts |= {f[4]: f[0] for f in page.get_fonts(full=True)}
        font = None
        for m in FONT_OR_LETTER.finditer(page.read_contents()):
            if m[1]:
                font = m[1].decode()
            elif m[2]:
                if inside := FONT.search(m[3]):
                    font = inside[1].decode()
                if len(shapes(m[3])) == 4:
                    seen[font][shapes(m[3])][text_of(m[2])] += 1

    maps = {}
    for font, xref in fonts.items():
        kind, where = pdf.xref_get_key(xref, "ToUnicode")
        if kind != "xref":
            continue
        where = int(where.split()[0])
        cmap = pdf.xref_stream(where).decode("latin1")
        known = read_map(cmap)
        for shape, texts in seen[font].items():
            letter = texts.most_common(1)[0][0]
            before = bytes.fromhex(known.get(shape, "")).decode("utf-16-be")
            invisible = any(unicodedata.category(c).startswith("C") for c in letter)
            joined_shape = before != letter and unicodedata.normalize("NFKC", before) == letter
            if not invisible and (not before or joined_shape):
                known[shape] = letter.encode("utf-16-be").hex().upper()
        maps[font] = known
        pdf.update_stream(where, write_map(cmap, known).encode("latin1"))

    for page in pdf:
        font = None

        def keep_or_unwrap(m):
            nonlocal font
            if m[1]:
                font = m[1].decode()
            elif m[2]:
                if inside := FONT.search(m[3]):
                    font = inside[1].decode()
                shape = shapes(m[3])
                if len(shape) == 4 and maps.get(font, {}).get(shape) == text_of(m[2]).encode("utf-16-be").hex().upper():
                    return m[3]
            return m[0]

        text = FONT_OR_LETTER.sub(keep_or_unwrap, page.read_contents())
        first, *rest = page.get_contents()
        pdf.update_stream(first, text)
        for xref in rest:
            pdf.update_stream(xref, b"")


name, preview = sys.argv[1:]
path = ROOT / "public" / name
pdf = pymupdf.open(stream=path.read_bytes())
if name.endswith("-ar.pdf"):
    tidy(pdf)
    pdf.save(path, garbage=3, deflate=True)
if pdf.page_count != 2:
    sys.exit(f"{name} has {pdf.page_count} pages, it should be 2")

zoom = 2400 / pdf[0].rect.width
page = pdf[0].get_pixmap(matrix=pymupdf.Matrix(zoom, zoom))
picture = Image.frombytes("RGB", (page.width, page.height), page.samples).crop((0, 0, 2400, 1680))
picture.resize((1200, 840), Image.LANCZOS).save(ROOT / "public" / preview, quality=86, method=6)
if (ROOT / "out").exists():
    for made in (name, preview):
        shutil.copy(ROOT / "public" / made, ROOT / "out" / made)
print(name, "2 pages")
