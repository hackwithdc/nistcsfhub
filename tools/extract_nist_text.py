#!/usr/bin/env python3
"""One-off helper: turn the official NIST CSWP 29 PDF into content/nist-text.json.

Needs poppler's `pdftotext`. The site itself never runs this; the JSON is committed.

    python3 tools/extract_nist_text.py assets/nist-csf-2.0.pdf
"""
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
pdf = sys.argv[1] if len(sys.argv) > 1 else str(ROOT / "assets" / "nist-csf-2.0.pdf")
pages = int(re.search(r"Pages:\s+(\d+)", subprocess.run(["pdfinfo", pdf], capture_output=True, text=True).stdout).group(1))
HEAD = {"NIST CSWP 29", "February 26, 2024", "The NIST Cybersecurity Framework (CSF) 2.0"}
out = []
for n in range(1, pages + 1):
    raw = subprocess.run(["pdftotext", "-f", str(n), "-l", str(n), pdf, "-"], capture_output=True, text=True).stdout
    paras, cur, bullet = [], [], False
    for line in raw.replace("\f", "").split("\n"):
        s = line.strip()
        if s in HEAD:
            continue
        if s in ("•", "o", "▪"):
            if cur:
                paras.append(("• " if bullet else "") + " ".join(cur))
            cur, bullet = [], True
            continue
        if not s:
            if cur:
                paras.append(("• " if bullet else "") + " ".join(cur))
            cur, bullet = [], False
            continue
        heading = re.match(r"^(\d\.\d\.\s|[1-5]\.\s+(Cybersecurity Framework|Introduction|Improving)|Appendix [A-C]\.|Fig\. \d|Table \d|Preface$|Abstract$)", s)
        if (heading or re.match(r"^\d\.\s+[A-Z]", s)) and cur:
            paras.append(("• " if bullet else "") + " ".join(cur))
            cur, bullet = [], False
        cur.append(s)
        # a short line ending a sentence closes the paragraph; headings stand alone
        if heading or (len(s) < 70 and re.search(r"[.:]$", s)):
            paras.append(("• " if bullet else "") + " ".join(cur))
            cur, bullet = [], False
    if cur:
        paras.append(("• " if bullet else "") + " ".join(cur))
    paras = [re.sub(r"\s+", " ", re.sub(r"(\w)- (\w)", r"\1-\2", p)).strip() for p in paras]
    # Appendix A: one line per Category and per Subcategory
    split = []
    for p in paras:
        split += [x.strip() for x in re.split(r"\s+o\s+(?=[A-Z]{2}\.[A-Z]{2}-\d\d:)", p)]
    paras = [re.sub(r"([A-Z]{2}\.[A-Z]{2})- (\d\d)", r"\1-\2", p) for p in split]
    out.append({"page": n, "paras": [p for p in paras if p and not re.fullmatch(r"\d+", p)]})
(ROOT / "content" / "nist-text.json").write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
print(f"wrote {len(out)} pages")
