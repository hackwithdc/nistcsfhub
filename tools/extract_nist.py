"""Turn the official NIST CSWP 29 PDF into structured pages for the "Read the CSF 2.0" reader.

Keeps NIST's page breaks, printed page numbers, headings, paragraphs, bullets (two levels),
bold / italic / small caps / superscripts, links, the footnote, figure captions and the two tables.
Run once after the PDF changes:  pip install pymupdf && python3 tools/extract_nist.py
Writes content/nist-doc.json. The words themselves are never edited.
"""
import html
import json
import re
from pathlib import Path

import pymupdf

ROOT = Path(__file__).resolve().parent.parent
PDF = ROOT / "assets" / "nist-csf-2.0.pdf"
OUT = ROOT / "content" / "nist-doc.json"

HEAD_Y, FOOT_Y = 62, 735          # running header above, page number below
BULLETS = {"•", "o", "", "▪"}


def span_style(s, base):
    f = s["font"]
    bold = bool(s["flags"] & 16) or "Bold" in f
    italic = bool(s["flags"] & 2) or "Italic" in f
    sup = bool(s["flags"] & 1)
    small = (not sup) and s["size"] < base * 0.86 and s["text"].strip() != ""
    return bold, italic, sup, small


def runs_to_html(runs):
    """runs: list of (text, (bold, italic, sup, small), href)."""
    out, cur, buf = [], None, ""

    def flush():
        nonlocal buf
        if not buf:
            return
        (b, i, sup, sm), href = cur
        t = html.escape(buf, quote=False)
        if sm:
            t = f'<small class="sc">{t}</small>'
        if sup:
            t = f"<sup>{t}</sup>"
        if i:
            t = f"<i>{t}</i>"
        if b:
            t = f"<b>{t}</b>"
        if href:
            t = f'<a href="{html.escape(href)}" target="_blank" rel="noopener">{t}</a>'
        out.append(t)
        buf = ""

    for text, st, href in runs:
        key = (st, href)
        if text.strip() == "" and cur is not None:
            buf += text            # spaces keep the current style
            continue
        if key != cur:
            flush()
            cur = key
        buf += text
    flush()
    h = "".join(out)
    h = re.sub(r"\s+", " ", h).strip()
    for tag in ("b", "i"):         # move edge spaces out of tags
        h = re.sub(rf"<{tag}>\s+", f" <{tag}>", h)
        h = re.sub(rf"\s+</{tag}>", f"</{tag}> ", h)
    return re.sub(r"\s+", " ", h).strip()


def line_runs(line, base, links):
    runs = []
    for s in line["spans"]:
        t = s["text"]
        if not t:
            continue
        x0, y0, x1, y1 = s["bbox"]
        cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
        href = next((l["uri"] for l in links if l.get("uri") and l["from"].x0 - 1 <= cx <= l["from"].x1 + 1 and l["from"].y0 - 1 <= cy <= l["from"].y1 + 1), None)
        runs.append((t, span_style(s, base), href))
    return runs


def plain(line):
    return "".join(s["text"] for s in line["spans"])


def table_cells(page, cell_bbox, links):
    """A table cell as a list of paragraph HTML strings (NIST puts a small gap between them)."""
    if not cell_bbox:
        return []
    r = pymupdf.Rect(cell_bbox)
    d = page.get_text("dict", clip=r)
    lines = [l for b in d["blocks"] if b["type"] == 0 for l in b["lines"] if plain(l).strip()]
    lines.sort(key=lambda l: (round(l["bbox"][1]), l["bbox"][0]))
    paras, cur, prev_y = [], [], None
    for l in lines:
        y = l["bbox"][1]
        if prev_y is not None and y - prev_y > 14:
            paras.append(cur)
            cur = []
        if cur:
            last_txt = cur[-1][0].rstrip() if cur[-1] else ""
            cur.append((" ", (False, False, False, False), None) if not last_txt.endswith("-") else ("", (False, False, False, False), None))
        cur.extend(line_runs(l, 10, links))
        prev_y = y
    if cur:
        paras.append(cur)
    return [joined_html(p) for p in paras]


def joined_html(runs):
    # strip the trailing spaces PDF lines carry before a hyphen join
    fixed = []
    for i, (t, st, h) in enumerate(runs):
        if t == "" and fixed:
            pt, pst, ph = fixed[-1]
            fixed[-1] = (pt.rstrip(), pst, ph)
            continue
        fixed.append((t, st, h))
    return runs_to_html(fixed)


def clean_table(page, t, links, pno):
    rows = [[table_cells(page, c, links) if c else [] for c in row.cells] for row in t.rows]
    keep = [j for j in range(len(rows[0])) if any(r[j] for r in rows)]
    rows = [[r[j] for j in keep] for r in rows]
    if pno == 20:   # Table 1: a Function cell spans its Categories
        out, owner = [], None
        for r in rows:
            r = [{"p": c} for c in r]
            if not r[0]["p"] and owner is not None:
                owner["rs"] = owner.get("rs", 1) + 1
                r[0] = None
            else:
                owner = r[0]
            out.append(r)
        return out
    return [[{"p": c} for c in r] for r in rows]


def page_blocks(page, pno, labels_by_pdf):
    d = page.get_text("dict")
    links = page.get_links()
    tables = []
    if any(plain(l).strip().startswith("Table ") for b in d["blocks"] if b["type"] == 0 for l in b["lines"]):
        tables = page.find_tables().tables
    elif pno in (29, 30):
        tables = page.find_tables().tables
    tboxes = [pymupdf.Rect(t.bbox) for t in tables]

    lines = []
    for b in d["blocks"]:
        if b["type"] != 0:
            continue
        for l in b["lines"]:
            txt = plain(l)
            if not txt.strip():
                continue
            x0, y0, x1, y1 = l["bbox"]
            if y0 < HEAD_Y or y0 > FOOT_Y:
                continue
            if any(tb.contains(pymupdf.Point((x0 + x1) / 2, (y0 + y1) / 2)) for tb in tboxes):
                continue
            lines.append(l)
    for t in tables:
        lines.append({"table": t, "bbox": t.bbox, "spans": []})
    lines.sort(key=lambda l: (round(l["bbox"][1] / 2), l["bbox"][0]))

    blocks, cur = [], None
    prev_y = None

    def body_size(l):
        sizes = [s["size"] for s in l["spans"] if s["text"].strip()]
        return max(sizes) if sizes else 12

    def flush():
        nonlocal cur
        if cur:
            cur["html"] = joined_html(cur.pop("runs"))
            blocks.append(cur)
        cur = None

    for l in lines:
        if "table" in l:
            flush()
            blocks.append({"t": "table", "rows": clean_table(page, l["table"], links, pno)})
            prev_y = l["bbox"][3]
            continue
        txt = plain(l).strip()
        x0, y0 = l["bbox"][0], l["bbox"][1]
        base = body_size(l)
        spans = [s for s in l["spans"] if s["text"].strip()]
        all_bold = spans and all((s["flags"] & 16) or "Bold" in s["font"] for s in spans)
        gap = (y0 - prev_y) if prev_y is not None else 99
        same_line = prev_y is not None and abs(y0 - prev_y) < 3
        prev_y = y0
        if same_line and cur:
            cur["runs"].extend(line_runs(l, base, links))
            continue

        if re.match(r"^Table \d+\.", txt):
            flush()
            blocks.append({"t": "cap", "html": joined_html(line_runs(l, base, links))})
            continue
        # table of contents and list of figures: title ...... page
        m = re.match(r"^(.*?)\s*\.{4,}\s*(\S+)\s*$", txt)
        if m:
            flush()
            tgt = labels_by_pdf.get(m.group(2))
            blocks.append({"t": "toc", "lv": 0 if x0 < 78 else 1, "bold": bool(all_bold), "title": m.group(1).strip(), "label": m.group(2), "pdf": tgt})
            continue
        if re.match(r"^Fig\. \d\.", txt):
            flush()
            n = int(txt[5])
            blocks.append({"t": "fig", "n": n, "html": joined_html(line_runs(l, base, links))})
            continue
        # footnote at the bottom of the page
        if base <= 8.5 and y0 > 600:
            flush()
            r = line_runs(l, 8, links)
            r = [(t, (st[0], st[1], True if (i == 0 and t.strip().isdigit()) else st[2], False), h) for i, (t, st, h) in enumerate(r)]
            blocks.append({"t": "fn", "html": joined_html(r)})
            continue
        first = spans[0]["text"].strip() if spans else ""
        is_bullet = first in BULLETS and len(spans) > 1
        numbered = re.match(r"^\d+\.\s", txt) and x0 > 80
        if all_bold and base >= 11 and not is_bullet:
            flush()
            lv = 3 if re.match(r"^\d+\.\d+\.", txt) else 2
            blocks.append({"t": "h", "lv": lv, "html": html.escape(re.sub(r"\s+", " ", txt))})
            continue
        if all_bold and base < 11 and not is_bullet:
            flush()
            blocks.append({"t": "term", "html": html.escape(re.sub(r"\s+", " ", txt))})
            continue
        if is_bullet or numbered:
            flush()
            r = line_runs(l, base, links)
            marker = first if is_bullet else re.match(r"^(\d+\.)", txt).group(1)
            if is_bullet:
                # drop the marker span and the space after it
                drop = 0
                while drop < len(r) and r[drop][0].strip() in BULLETS | {""}:
                    drop += 1
                r = r[drop:]
            else:
                t0, st0, h0 = r[0]
                r[0] = (t0.replace(marker, "", 1).lstrip(), st0, h0)
            lv = 2 if marker == "o" else 1
            cur = {"t": "li", "lv": lv, "mk": "•" if marker == "•" else ("o" if marker == "o" else marker), "x": x0, "runs": r}
            continue
        if cur and cur["t"] == "li" and x0 > cur["x"] + 6 and gap < 18:
            prev = cur["runs"][-1][0].rstrip() if cur["runs"] else ""
            cur["runs"].append(("" if prev.endswith("-") and not prev.endswith(" -") else " ", (False, False, False, False), None))
            cur["runs"].extend(line_runs(l, base, links))
            continue
        kind = "box" if 76 <= x0 <= 86 else "p"
        if cur and cur["t"] == kind and gap < 18 and abs(x0 - cur["x"]) < 4:
            prev = cur["runs"][-1][0].rstrip() if cur["runs"] else ""
            cur["runs"].append(("" if prev.endswith("-") and not prev.endswith(" -") else " ", (False, False, False, False), None))
            cur["runs"].extend(line_runs(l, base, links))
            continue
        flush()
        cur = {"t": kind, "x": x0, "size": round(base), "runs": line_runs(l, base, links)}
    flush()
    for b in blocks:
        if b["t"] == "li":
            b["in"] = max(0, round((b["x"] - 72) / 18))
        b.pop("x", None)
        if b.get("size") == 12:
            b.pop("size")
    return blocks


def main():
    doc = pymupdf.open(PDF)
    labels = {}
    for i, page in enumerate(doc):
        foot = [plain(l).strip() for b in page.get_text("dict")["blocks"] if b["type"] == 0 for l in b["lines"]
                if l["bbox"][1] > FOOT_Y and plain(l).strip()]
        labels[i + 1] = foot[0] if foot else ""
    by_label = {v: k for k, v in labels.items() if v}
    pages = []
    for i, page in enumerate(doc):
        pages.append({"pdf": i + 1, "label": labels[i + 1], "blocks": page_blocks(page, i + 1, by_label)})
    OUT.write_text(json.dumps(pages, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"wrote {OUT.relative_to(ROOT)}: {len(pages)} pages, {sum(len(p['blocks']) for p in pages)} blocks")


if __name__ == "__main__":
    main()
