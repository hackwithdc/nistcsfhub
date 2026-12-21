#!/usr/bin/env python3
"""Build nistcsfhub's data bundle.

Reads everything in content/ and writes assets/data.js, which the site loads.
No third-party packages needed. Run from the repo root:

    python3 tools/build.py          # build
    python3 tools/build.py --check  # build and fail on any content problem
"""
import html
import json
import random
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"
OUT = ROOT / "assets" / "data.js"
problems = []


def load(name):
    return json.loads((CONTENT / name).read_text(encoding="utf-8"))


# ---------------------------------------------------------------- markdown
def inline(text):
    t = html.escape(text, quote=False)
    t = re.sub(r"`([^`]+)`", r"<code>\1</code>", t)
    t = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t)
    t = re.sub(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])", r"<em>\1</em>", t)
    t = re.sub(r"\[\[(.+?)\]\]", lambda m: f'<a class="gl" data-term="{m.group(1)}">{m.group(1)}</a>', t)
    t = re.sub(r"\[([^\]]+)\]\((https?://[^)\s]+)\)", r'<a href="\2" target="_blank" rel="noopener">\1</a>', t)
    # Core identifiers become links into the Core Explorer
    t = re.sub(r"(?<![\w/#.-])((?:GV|ID|PR|DE|RS|RC)\.[A-Z]{2}(?:-\d\d)?)(?![\w-])",
               r'<a class="cid" href="#/core/\1">\1</a>', t)
    return t


# ---------------------------------------------------------------- diagrams
# Fenced blocks in module Markdown:
#   :::mindmap Title   indented tree (2 spaces per level), first line = root
#   :::flow Title      one step per line: "Label | detail"
#   :::cycle Title     same, drawn as a loop
#   :::stack Title     same, drawn as layers (first line on top)
#   :::venn Title      2-3 lines "Label | detail", optional "= centre label"
#   :::heatmap Title   "x: label", "y: label", then "Item @ likelihood,impact"
DIAGRAMS = ("mindmap", "flow", "cycle", "stack", "venn", "heatmap")
PAL = ["#4da3ff", "#a77bff", "#ff9f43", "#2ee6a8", "#ff4d6d", "#f2c14e"]


def esc(t):
    return html.escape(t, quote=True)


def split_ld(line):
    label, _, detail = line.partition("|")
    return label.strip(), detail.strip()


def wrap(text, width):
    words, lines, cur = text.split(), [], ""
    for w in words:
        if cur and len(cur) + 1 + len(w) > width:
            lines.append(cur)
            cur = w
        else:
            cur = (cur + " " + w).strip()
    if cur:
        lines.append(cur)
    return lines


def svg_text(x, y, text, width, size=13, weight=600, fill="var(--ink)", lh=None):
    lines = wrap(text, width)
    lh = lh or size + 3
    y0 = y - (len(lines) - 1) * lh / 2
    spans = "".join(f'<tspan x="{x:.1f}" y="{y0 + k * lh:.1f}">{esc(l)}</tspan>' for k, l in enumerate(lines))
    return f'<text text-anchor="middle" dominant-baseline="middle" font-size="{size}" font-weight="{weight}" fill="{fill}">{spans}</text>'


def legend(items, ordered=True):
    tag = "ol" if ordered else "ul"
    rows = "".join(f"<li><b>{inline(l)}</b>{' · ' + inline(d) if d else ''}</li>" for l, d in items if l)
    return f'<{tag} class="dg-legend">{rows}</{tag}>'


def mindmap_html(lines, collapse_from=99):
    nodes = []  # (depth, text)
    for raw in lines:
        if not raw.strip():
            continue
        depth = (len(raw) - len(raw.lstrip(" "))) // 2
        nodes.append((depth, re.sub(r"^- ", "", raw.strip())))
    if not nodes:
        problems.append("empty mindmap")
        return ""
    pos = [0]

    def build(depth, branch):
        items = []
        while pos[0] < len(nodes) and nodes[pos[0]][0] == depth:
            _, text = nodes[pos[0]]
            pos[0] += 1
            b = branch if branch is not None else len(items) % len(PAL)
            kids = build(depth + 1, b) if pos[0] < len(nodes) and nodes[pos[0]][0] > depth else ""
            cls = "mm-n" + (" has" if kids else "") + (" shut" if kids and depth >= collapse_from else "")
            label, _, detail = text.partition(" | ")
            shown = f"<b>{inline(label)}</b><small>{inline(detail)}</small>" if detail else inline(label)
            items.append(f'<li style="--b:{PAL[b]}"><span class="{cls}" tabindex="{0 if kids else -1}">{shown}</span>{kids}</li>')
        return f'<ul>{"".join(items)}</ul>' if items else ""

    root_depth, root = nodes[0]
    pos[0] = 1
    kids = build(root_depth + 1, None)
    return f'<div class="mm"><div class="mm-root">{inline(root)}</div>{kids}</div>'


def diagram(kind, title, lines):
    body = [l for l in lines if l.strip()]
    cap = f"<figcaption><span>{ {'mindmap':'🧠 Mind map','flow':'➜ Flow','cycle':'⟳ Cycle','stack':'▤ Layers','venn':'◎ Overlap','heatmap':'▦ Heat map'}[kind]}</span>{inline(title)}</figcaption>"
    tools = '<div class="dg-tools"><button type="button" class="dg-x" data-a="open">Expand all</button><button type="button" class="dg-x" data-a="shut">Collapse</button></div>' if kind == "mindmap" else ""
    if kind == "mindmap":
        inner = mindmap_html(lines, collapse_from=1 if len(body) > 28 else 99)
    elif kind == "flow":
        items = [split_ld(l) for l in body]
        inner = '<ol class="dflow">' + "".join(
            f'<li style="--b:{PAL[k % len(PAL)]}"><i>{k + 1}</i><b>{inline(l)}</b>{f"<span>{inline(d)}</span>" if d else ""}</li>'
            for k, (l, d) in enumerate(items)) + "</ol>"
    elif kind == "cycle":
        items = [split_ld(l) for l in body]
        n, W, R = len(items), 440, 150
        import math
        cx = cy = W / 2
        parts = [f'<circle cx="{cx}" cy="{cy}" r="{R}" fill="none" stroke="var(--soft)" stroke-width="2" stroke-dasharray="4 6"/>']
        for k in range(n):  # arrowheads between nodes, on the ring
            a = -math.pi / 2 + (k + 0.5) * 2 * math.pi / n
            x, y = cx + R * math.cos(a), cy + R * math.sin(a)
            deg = math.degrees(a) + 90
            parts.append(f'<path d="M-6,-6 L6,0 L-6,6 z" fill="var(--hot)" transform="translate({x:.1f},{y:.1f}) rotate({deg - 90:.1f})"/>')
        for k, (l, d) in enumerate(items):
            a = -math.pi / 2 + k * 2 * math.pi / n
            x, y = cx + R * math.cos(a), cy + R * math.sin(a)
            col = PAL[k % len(PAL)]
            parts.append(f'<g><rect x="{x - 62:.1f}" y="{y - 26:.1f}" width="124" height="52" rx="12" fill="var(--panel2)" stroke="{col}" stroke-width="2"/>'
                         f'<text x="{x - 52:.1f}" y="{y - 14:.1f}" font-size="10" font-weight="700" fill="{col}">{k + 1}</text>'
                         + svg_text(x, y + 2, l, 15, 12.5) + "</g>")
        parts.append(svg_text(cx, cy, title, 16, 14, 700, "var(--hot)"))
        inner = f'<svg class="dsvg" viewBox="0 0 {W} {W}" role="img" aria-label="{esc(title)}">{"".join(parts)}</svg>' + legend(items)
    elif kind == "stack":
        items = [split_ld(l) for l in body]
        n = len(items)
        inner = '<div class="dstack">' + "".join(
            f'<div style="--w:{55 + 45 * k / max(1, n - 1):.0f}%;--b:{PAL[k % len(PAL)]}"><b>{inline(l)}</b>{f"<span>{inline(d)}</span>" if d else ""}</div>'
            for k, (l, d) in enumerate(items)) + "</div>"
    elif kind == "venn":
        centre = next((l.strip()[1:].strip() for l in body if l.strip().startswith("=")), "")
        items = [split_ld(l) for l in body if not l.strip().startswith("=")]
        pts = [(170, 150), (270, 150), (220, 235)] if len(items) == 3 else [(175, 170), (265, 170)]
        lab = [(140, 125), (300, 125), (220, 290)] if len(items) == 3 else [(125, 170), (315, 170)]
        parts = []
        for k, ((l, d), (x, y)) in enumerate(zip(items, pts)):
            parts.append(f'<circle cx="{x}" cy="{y}" r="105" fill="{PAL[k]}" fill-opacity=".16" stroke="{PAL[k]}" stroke-width="2"/>')
        for k, ((l, d), (x, y)) in enumerate(zip(items, lab)):
            parts.append(svg_text(x, y, l, 12, 14, 700, PAL[k]))
        if centre:
            cy = 180 if len(items) == 3 else 170
            parts.append(svg_text(220, cy, centre, 10, 13, 800, "var(--ink)"))
        inner = f'<svg class="dsvg" viewBox="{'0 0 440 350' if len(items) == 3 else '0 50 440 240'}" role="img" aria-label="{esc(title)}">{"".join(parts)}</svg>' + legend(items, False)
    elif kind == "heatmap":
        xl, yl, marks = "Likelihood", "Impact", {}
        for l in body:
            s = l.strip()
            if s.startswith("x:"):
                xl = s[2:].strip()
            elif s.startswith("y:"):
                yl = s[2:].strip()
            elif "@" in s:
                name, _, xy = s.rpartition("@")
                a, b = (int(v) for v in xy.split(","))
                marks.setdefault((a, b), []).append(name.strip())
        cells = []
        for imp in range(5, 0, -1):
            for lik in range(1, 6):
                sc = lik * imp
                lvl = "lo" if sc <= 4 else "md" if sc <= 9 else "hi" if sc <= 16 else "cr"
                chips = "".join(f"<em>{inline(t)}</em>" for t in marks.get((lik, imp), []))
                cells.append(f'<div class="hc {lvl}"><small>{sc}</small>{chips}</div>')
        inner = (f'<div class="dheat"><div class="hy">{inline(yl)} →</div><div class="hgrid">{"".join(cells)}</div>'
                 f'<div class="hx">{inline(xl)} →</div></div>'
                 '<p class="fine dg-key"><span class="k lo"></span>Low 1–4 <span class="k md"></span>Medium 5–9 <span class="k hi"></span>High 10–16 <span class="k cr"></span>Critical 20–25</p>')
    return f'<figure class="dg dg-{kind}">{cap}{tools}{inner}</figure>'


def md_to_html(md, checks):
    lines = md.strip("\n").split("\n")
    out, i = [], 0
    while i < len(lines):
        line = lines[i]
        s = line.strip()
        if not s:
            i += 1
            continue
        m = re.match(r"^:::(" + "|".join(DIAGRAMS) + r")\s*(.*)$", s)
        if m:
            body = []
            i += 1
            while i < len(lines) and lines[i].strip() != ":::":
                body.append(lines[i].rstrip())
                i += 1
            i += 1
            out.append(diagram(m.group(1), m.group(2).strip(), body))
            continue
        m = re.match(r"^:::(key|note|example)\s*(.*)$", s)
        if m:
            kind, label = m.group(1), m.group(2).strip()
            body = []
            i += 1
            while i < len(lines) and lines[i].strip() != ":::":
                body.append(lines[i])
                i += 1
            i += 1
            title = {"key": "Key idea", "note": "Note", "example": "Example"}[kind]
            if label:
                title += ": " + label
            out.append(f'<aside class="call {kind}"><b>{html.escape(title)}</b>{md_to_html(chr(10).join(body), checks)}</aside>')
            continue
        if s.startswith("?? "):
            q = {"q": s[3:].strip(), "options": [], "answer": None, "why": ""}
            i += 1
            while i < len(lines) and lines[i].strip():
                l = lines[i].strip()
                if l.startswith("+ ") or l.startswith("- "):
                    if l.startswith("+ "):
                        q["answer"] = len(q["options"])
                    q["options"].append(l[2:].strip())
                elif l.startswith("=> "):
                    q["why"] = l[3:].strip()
                i += 1
            if q["answer"] is None or len(q["options"]) < 2:
                problems.append(f"check without a correct answer: {q['q']}")
            checks.append(q)
            out.append(f'<div class="check" data-i="{len(checks) - 1}"></div>')
            continue
        m = re.match(r"^(#{3,4})\s+(.*)$", s)
        if m:
            lvl = len(m.group(1))
            out.append(f"<h{lvl}>{inline(m.group(2))}</h{lvl}>")
            i += 1
            continue
        if s.startswith("|"):
            rows = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                cells = [c.strip() for c in lines[i].strip().strip("|").split("|")]
                if not all(re.fullmatch(r":?-{3,}:?", c) for c in cells):
                    rows.append(cells)
                i += 1
            head, body = rows[0], rows[1:]
            t = '<div class="tbl"><table><thead><tr>' + "".join(f"<th>{inline(c)}</th>" for c in head) + "</tr></thead><tbody>"
            t += "".join("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in r) + "</tr>" for r in body)
            out.append(t + "</tbody></table></div>")
            continue
        if re.match(r"^(- |\d+\. )", s):
            ordered = bool(re.match(r"^\d+\. ", s))
            items = []
            while i < len(lines) and re.match(r"^(- |\d+\. )", lines[i].strip()):
                items.append(re.sub(r"^(- |\d+\. )", "", lines[i].strip()))
                i += 1
            tag = "ol" if ordered else "ul"
            out.append(f"<{tag}>" + "".join(f"<li>{inline(x)}</li>" for x in items) + f"</{tag}>")
            continue
        if s.startswith("> "):
            buf = []
            while i < len(lines) and lines[i].strip().startswith(">"):
                buf.append(lines[i].strip()[1:].strip())
                i += 1
            out.append(f"<blockquote>{inline(' '.join(buf))}</blockquote>")
            continue
        buf = []
        while i < len(lines) and lines[i].strip() and not re.match(r"^(\||- |\d+\. |#{3,4} |:::|\?\? |> )", lines[i].strip()):
            buf.append(lines[i].strip())
            i += 1
        out.append(f"<p>{inline(' '.join(buf))}</p>")
    return "".join(out)



# ---------------------------------------------------------------- official NIST text
NIST = json.loads((CONTENT / "nist-text.json").read_text(encoding="utf-8"))
DOC_KEYS = [("Preface", "Preface"), ("1.", "1"), ("2.", "2"), ("3.", "3"), ("4.", "4"), ("5.", "5"),
            ("Appendix A", "A"), ("Appendix B", "B"), ("Appendix C", "C")]
HEAD_RE = re.compile(r"^(Preface|Abstract|[1-5]\.(\d\.)? [A-Z][^.]{3,80}|Appendix [A-C]\. [A-Za-z ]+|(GOVERN|IDENTIFY|PROTECT|DETECT|RESPOND|RECOVER) \([A-Z]{2}\))")
SECTIONS = {}  # (page, para) -> (section path, strip key)
_path = ["Front matter"]
for _pg in NIST:
    for _i, _para in enumerate(_pg["paras"]):
        _h = HEAD_RE.match(_para)
        if _h and len(_para) < 120 or (_h and _h.group(3)):
            title = _h.group(0) if _h.group(3) else _para
            if re.match(r"^[1-5]\.\d\.", title):
                _path = [_path[0], title]
            elif _h.group(3):
                _path = [_path[0], title]
            else:
                _path = [title]
        key = next((k for pre, k in DOC_KEYS if _path[0].startswith(pre)), "Preface")
        SECTIONS[(_pg["page"], _i)] = (" › ".join(_path), key)


def norm(t):
    return t.replace("’", "'").replace("‘", "'").replace("“", '"').replace("”", '"')


def nist_ref(ref, core_text):
    ref = ref.strip()
    if "|" in ref:
        page, _, phrase = ref.partition("|")
        page, phrase = int(page.strip()), phrase.strip()
        pg = next((x for x in NIST if x["page"] == page), None)
        for i, para in enumerate(pg["paras"] if pg else []):
            if norm(phrase) in norm(para):
                sec, key = SECTIONS[(page, i)]
                return {"page": page, "para": i, "text": para, "hl": phrase, "sec": sec, "key": key}
        problems.append(f"NIST phrase not found on page {page}: {phrase}")
        return None
    if ref in core_text:
        for pg in NIST:
            for i, para in enumerate(pg["paras"]):
                if pg["page"] >= 20 and ((ref + ":") if "-" in ref else f"({ref}):") in para:
                    sec, key = SECTIONS[(pg["page"], i)]
                    return {"page": pg["page"], "para": i, "text": f"{ref}: {core_text[ref]}", "hl": "", "sec": sec, "key": key, "core": ref}
    problems.append(f"NIST reference not found: {ref}")
    return None


CORE_TEXT = {}
for _f in json.loads((CONTENT / "csf-core.json").read_text(encoding="utf-8")):
    for _c in _f["categories"]:
        CORE_TEXT[_c["id"]] = f"{_c['name']}: {_c['desc']}"
        for _s in _c["subcategories"]:
            CORE_TEXT[_s["id"]] = _s["text"]


def lesson_meta(body):
    meta = {"learn": "", "why": "", "nist": []}
    lines = body.split("\n")
    k = 0
    while k < len(lines) and (not lines[k].strip() or lines[k].startswith("@")):
        l = lines[k].strip()
        if l.startswith("@learn "):
            meta["learn"] = inline(l[7:])
        elif l.startswith("@why "):
            meta["why"] = inline(l[5:])
        elif l.startswith("@nist "):
            r = nist_ref(l[6:], CORE_TEXT)
            if r:
                meta["nist"].append(r)
        k += 1
    return meta, "\n".join(lines[k:])


def parse_module(path):
    text = path.read_text(encoding="utf-8")
    m = re.match(r"^---\n(.*?)\n---\n(.*)$", text, re.S)
    if not m:
        problems.append(f"{path.name}: missing front matter")
        return None
    meta = {}
    for line in m.group(1).split("\n"):
        k, _, v = line.partition(":")
        meta[k.strip()] = v.strip().strip('"')
    lessons = []
    chunks = re.split(r"^## ", m.group(2), flags=re.M)
    pre, sheet = chunks[0], ""
    sm = re.search(r"^:::sheet\s*\n(.*?)^:::\s*$", pre, re.S | re.M)
    if sm:
        sheet = sm.group(1)
        pre = pre[:sm.start()] + pre[sm.end():]
    map_html = md_to_html(pre, []) if pre.strip() else ""
    terms = sorted(set(t.lower() for t in re.findall(r"\[\[(.+?)\]\]", m.group(2))))
    for chunk in chunks[1:]:
        title, _, body = chunk.partition("\n")
        checks = []
        lm, body = lesson_meta(body)
        if not lm["learn"]:
            problems.append(f"{path.name}: lesson '{title.strip()}' has no @learn line")
        lessons.append({"title": title.strip(), "html": md_to_html(body, checks), "checks": checks, **lm})
    return {
        "id": meta["id"], "title": meta["title"], "level": meta["level"],
        "minutes": int(meta.get("minutes", 20)), "summary": meta.get("summary", ""),
        "function": meta.get("function"), "lessons": lessons,
        "map": map_html, "sheet": md_to_html(sheet, []) if sheet.strip() else "", "terms": terms,
    }


# ---------------------------------------------------------------- core
def core_lessons(fn, core, notes, guide, rng):
    all_subs = [(c["id"], s) for f in core for c in f["categories"] for s in c["subcategories"]]
    lessons = []
    for cat in fn["categories"]:
        n = notes.get(cat["id"])
        if not n:
            problems.append(f"core-notes.json has no entry for {cat['id']}")
            n = {"plain": "", "scenario": "", "evidence": []}
        rows = "".join(
            f'<div class="scard" id="g-{s["id"]}"><div class="scard-h"><a class="cid" href="#/core/{s["id"]}">{s["id"]}</a>'
            f'<span class="nist-t">{html.escape(s["text"])}</span></div>'
            + (f'<p><b>In plain words:</b> {inline(guide[s["id"]][0])}</p>'
               f'<p><b>Ask:</b> <em>{inline(guide[s["id"]][1])}</em></p>'
               f'<p><b>Evidence:</b> {"; ".join(inline(e) for e in guide[s["id"]][2])}</p>' if s["id"] in guide else "")
            + '</div>'
            for s in cat["subcategories"])
        body = (
            f'<blockquote class="nist"><span class="src">NIST CSF 2.0 · Appendix A</span>'
            f'<b>{html.escape(cat["name"])} ({cat["id"]})</b>: {html.escape(cat["desc"])}</blockquote>'
            f'<h3>In simple words</h3><p>{inline(n["plain"])}</p>'
            f'<h3>The {len(cat["subcategories"])} outcomes, one by one</h3>'
            f'<p class="fine">Bold line = official NIST text. "In plain words", "Ask" (the question an auditor or assessor would ask) and "Evidence" are nistcsfhub study notes.</p>'
            f'<div class="scards">{rows}</div>'
            f'<aside class="call example"><b>Example: ABC Technologies</b><p>{inline(n["scenario"])}</p></aside>'
            f'<h3>Evidence you could look for</h3><ul>' + "".join(f"<li>{inline(e)}</li>" for e in n["evidence"]) + "</ul>"
            f'<p class="fine">The explanation, scenario and evidence ideas are nistcsfhub practice material, not NIST text. '
            f'See NIST\'s official Implementation Examples in the CSF 2.0 Reference Tool.</p>'
        )
        right = rng.choice(cat["subcategories"])
        wrong = rng.sample([s for cid, s in all_subs if cid != cat["id"]], 2)
        opts = [right] + wrong
        rng.shuffle(opts)
        check = {
            "q": f"Which outcome belongs to {cat['name']} ({cat['id']})?",
            "options": [o["text"] for o in opts],
            "answer": opts.index(right),
            "why": f"{right['id']}: {right['text']}.",
        }
        body += '<div class="check" data-i="0"></div>'
        plain0 = re.split(r"(?<=[.!?])\s", n["plain"])[0] if n["plain"] else ""
        lessons.append({"title": f"{cat['id']} · {cat['name']}", "html": body, "checks": [check], "cat": cat["id"],
                        "learn": inline(f"What {cat['name']} ({cat['id']}) asks an organization to achieve, all {len(cat['subcategories'])} outcomes one by one, and what an auditor would check for each."),
                        "why": inline(f"It is one of the {len(fn['categories'])} Categories of {fn['name'].upper()}. {plain0}"),
                        "nist": [r for r in [nist_ref(cat["id"], CORE_TEXT)] + [nist_ref(x["id"], CORE_TEXT) for x in cat["subcategories"][:2]] if r]})
    return lessons


def main():
    rng = random.Random(29)  # stable output between builds
    core = load("csf-core.json")
    notes = load("core-notes.json")
    glossary = load("glossary.json")
    plus = load("glossary-plus.json")
    for g in glossary:
        if g["term"] in plus:
            g.update({k: plus[g["term"]][k] for k in ("plain", "example", "why", "confuse")})
        else:
            problems.append(f"glossary-plus.json has no study notes for '{g['term']}'")
    guide = {}
    for gp in sorted((CONTENT / "subcategory-guide").glob("*.json")):
        guide.update(json.loads(gp.read_text(encoding="utf-8")))

    n_cat = sum(len(f["categories"]) for f in core)
    n_sub = sum(len(c["subcategories"]) for f in core for c in f["categories"])
    if (len(core), n_cat, n_sub) != (6, 22, 106):
        problems.append(f"CSF Core counts are {len(core)}/{n_cat}/{n_sub}, expected 6/22/106")

    all_ids = {x["id"] for f in core for c in f["categories"] for x in c["subcategories"]}
    for missing in sorted(all_ids - set(guide)):
        problems.append(f"subcategory-guide has no entry for {missing}")
    for extra in sorted(set(guide) - all_ids):
        problems.append(f"subcategory-guide has unknown id {extra}")

    modules = []
    for p in sorted((CONTENT / "modules").glob("*.md")):
        mod = parse_module(p)
        if not mod:
            continue
        if mod["function"]:
            fn = next(f for f in core if f["id"] == mod["function"])
            mod["lessons"] += core_lessons(fn, core, notes, guide, rng)
            if not mod["map"]:
                tree = [f"{fn['name']} ({fn['id']})"]
                for cat in fn["categories"]:
                    tree.append(f"  {cat['id']} · {cat['name']}")
                    for sub in cat["subcategories"]:
                        g = guide.get(sub["id"], [sub["text"]])[0]
                        tree.append(f"    {sub['id']}: " + re.split(r"(?<=[.!?])\s", g)[0])
                mod["map"] = diagram("mindmap", f"{fn['name'].upper()} at a glance: Categories, then outcomes in plain words", tree)
        modules.append(mod)

    names = {g["term"].lower() for g in glossary}
    for g in glossary:
        names.update(a.lower() for a in g.get("aka", []))
    for mod in modules:
        for les in mod["lessons"]:
            for term in [html.unescape(x) for x in re.findall(r'data-term="([^"]+)"', les["html"])]:
                if term.lower() not in names:
                    problems.append(f"module {mod['id']}: [[{term}]] is not in glossary.json")

    pod = load("podcast.json")
    for ep in pod["episodes"]:
        ep["notes_html"] = md_to_html(ep.get("notes", ""), []) if ep.get("notes") else ""
        ep["transcript_html"] = md_to_html(ep.get("transcript", ""), []) if ep.get("transcript") else ""
        ep["nist"] = [r for r in (nist_ref(x, CORE_TEXT) for x in ep.get("nist", [])) if r]
        for ref in ep.get("lessons", []):
            mid, _, li = ref.partition("/")
            m = next((x for x in modules if x["id"] == mid), None)
            if not m or not li.isdigit() or int(li) >= len(m["lessons"]):
                problems.append(f"podcast {ep['id']}: lesson {ref} does not exist")
        if ep["series"] not in {x["id"] for x in pod["series"]}:
            problems.append(f"podcast {ep['id']}: unknown series {ep['series']}")
    data = {
        "core": core,
        "guide": guide,
        "modules": modules,
        "glossary": glossary,
        "nist": NIST,
        "podcast": pod,
        "tiers": load("tiers.json")["tiers"],
        "resources": load("resources.json"),
        "news": load("news.json"),
        "timeline": load("timeline.json"),
    }
    OUT.write_text("/* generated by tools/build.py from content/. Do not edit by hand. */\nwindow.NP_DATA=" +
                   json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    checks = sum(len(l["checks"]) for m in modules for l in m["lessons"])
    lessons = sum(len(m["lessons"]) for m in modules)
    print(f"built {OUT.relative_to(ROOT)}: {len(modules)} modules, {lessons} lessons, {checks} questions, "
          f"{len(glossary)} glossary terms, {n_sub} subcategories")
    for p in problems:
        print("PROBLEM:", p)
    if problems and "--check" in sys.argv:
        sys.exit(1)


if __name__ == "__main__":
    main()
