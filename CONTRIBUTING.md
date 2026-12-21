# Contributing to nistcsfhub

Thanks for helping other beginners learn the CSF. Everything you need to edit lives in `content/`.

## Ground rules

1. **Check the source.** Anything presented as NIST's words must match [NIST CSWP 29](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf) exactly. Cite the section (for example "Section 3.1" or "GV.RM-02").
2. **Label our own material.** Explanations and examples are ours, not NIST's. Never present them as Implementation Examples.
3. **Write for beginners.** Short sentences, one idea at a time, an ABC Technologies example where it helps.

## Module format

Each module is one Markdown file in `content/modules/`, named `NN-slug.md`:

```markdown
---
id: 04
title: Risk Management
level: foundations          # foundations | essentials | core | applying
minutes: 30
summary: One sentence shown on the module card.
function: GV                # only for Core modules: GV ID PR DE RS RC
---

## Lesson title

Normal paragraphs, **bold**, *italic*, [links](https://example.org), tables and lists.
Link a glossary term with [[risk appetite]]. Core IDs like GV.RM-02 become links automatically.

:::key
A highlighted key idea.
:::

:::example ABC Technologies
A worked example.
:::

:::note
A side note.
:::

?? The question?
- A wrong option
+ The correct option
- Another wrong option
=> Why the correct answer is correct.
```

Every `## heading` starts a new lesson. Core modules (`function:` set) also get one lesson per Category generated from `csf-core.json` and `core-notes.json`.

## Other content

- `glossary.json`: `{"term", "aka": [], "def", "source": "nist" | "nist-core" | "np", "module"}`. Every `[[term]]` must exist here.
- `core-notes.json`: plain-language note, ABC scenario and evidence ideas for each Category.
- `news.json`: newest first, each with a link to NIST's own announcement.

## Before you open a pull request

```bash
python3 tools/build.py --check
```

It rebuilds `assets/data.js` and fails on problems such as an unknown glossary term, a question without a correct answer, or a CSF Core that no longer has 6/22/106 items. Commit the rebuilt `assets/data.js` with your change; the GitHub check fails if it is out of date.
