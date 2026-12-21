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


def md_to_html(md, checks):
    lines = md.strip("\n").split("\n")
    out, i = [], 0
    while i < len(lines):
        line = lines[i]
        s = line.strip()
        if not s:
            i += 1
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
    for chunk in re.split(r"^## ", m.group(2), flags=re.M)[1:]:
        title, _, body = chunk.partition("\n")
        checks = []
        lessons.append({"title": title.strip(), "html": md_to_html(body, checks), "checks": checks})
    return {
        "id": meta["id"], "title": meta["title"], "level": meta["level"],
        "minutes": int(meta.get("minutes", 20)), "summary": meta.get("summary", ""),
        "function": meta.get("function"), "lessons": lessons,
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
        lessons.append({"title": f"{cat['id']} · {cat['name']}", "html": body, "checks": [check], "cat": cat["id"]})
    return lessons


def main():
    rng = random.Random(29)  # stable output between builds
    core = load("csf-core.json")
    notes = load("core-notes.json")
    glossary = load("glossary.json")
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
        modules.append(mod)

    names = {g["term"].lower() for g in glossary}
    for g in glossary:
        names.update(a.lower() for a in g.get("aka", []))
    for mod in modules:
        for les in mod["lessons"]:
            for term in [html.unescape(x) for x in re.findall(r'data-term="([^"]+)"', les["html"])]:
                if term.lower() not in names:
                    problems.append(f"module {mod['id']}: [[{term}]] is not in glossary.json")

    data = {
        "core": core,
        "guide": guide,
        "modules": modules,
        "glossary": glossary,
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
