<p align="center">
  <a href="https://hackwithdc.github.io/nistcsfhub/"><img src="assets/banner.svg" alt="nistcsfhub: learn the NIST Cybersecurity Framework 2.0 by doing" width="100%"></a>
</p>

<p align="center">
  <a href="https://hackwithdc.github.io/nistcsfhub/"><img alt="Start learning" src="https://img.shields.io/badge/start-learning-00e5ff?style=for-the-badge"></a>
  <a href="https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf"><img alt="Official CSF 2.0 PDF" src="https://img.shields.io/badge/official-CSF%202.0%20PDF-111111?style=for-the-badge"></a>
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-555555?style=for-the-badge"></a>
</p>

---

## What is nistcsfhub?

**nistcsfhub** is a free, interactive way to learn the **NIST Cybersecurity Framework (CSF) 2.0**.

The CSF is short, but it is dense and written for people who already know what governance, risk management and GRC are. Most beginners open the PDF, hit words like *risk tolerance*, *Organizational Profile* or *GV.SC-07*, and stall. nistcsfhub fixes that by teaching the prerequisites first, then walking through the official document, then making you **use** it.

| | |
|---|---|
| 🧱 **Fundamentals first** | 6 prerequisite modules: organizations, governance, risk, risk management, cybersecurity, GRC |
| 📖 **The document, explained** | CSF terminology and a guided, section-by-section reading of NIST CSWP 29 |
| 🔍 **Real incidents** | Equifax, Target, Colonial Pipeline, SolarWinds, Maersk and CrowdStrike mapped to the CSF outcomes that failed |
| 💼 **Interview ready** | GRC interview questions with model answers and a scenario method |
| 🎯 **The whole Core** | All 6 Functions, 22 Categories and 106 Subcategories, word for word from NIST. Every Subcategory explained in plain words, with the question an auditor would ask and the evidence to look for |
| 🛠️ **Practical tools** | Profile builder with gap analysis and CSV export, Tier check, Core explorer with search and progress |
| 🧠 **Remember it** | Spaced-repetition flashcards, 66+ inline questions, module quizzes and Core ID drills |
| 📝 **Your notebook** | Notes next to every lesson, exportable as Markdown; glossary with hover definitions |
| 📰 **Stay current** | CSF news and history, and links to every official NIST document and tool |

Every concept is shown on one made-up company, **ABC Technologies**, so you can see how the pieces connect.

## The learning path

| Level | Modules |
|---|---|
| **1 · Foundations** | 01 Understanding Organizations · 02 Governance Fundamentals · 03 Risk Fundamentals · 04 Risk Management · 05 Cybersecurity Fundamentals · 06 GRC Fundamentals |
| **2 · CSF essentials** | 07 NIST CSF 2.0 Terminology · 08 NIST CSF 2.0 Document Study |
| **3 · The CSF Core** | 09 GOVERN · 10 IDENTIFY · 11 PROTECT · 12 DETECT · 13 RESPOND · 14 RECOVER |
| **4 · Applying the CSF** | 15 Organizational Profiles · 16 CSF Tiers · 17 Online Resources and Integration · 18 Real Incidents Through the CSF Lens · 19 GRC Interview and Exam Prep · 20 Capstone: Profile ABC Technologies |
| 📍 **Where you are, what and why** | Every lesson opens with its place in the course and in the NIST document, what you'll learn and why it matters |
| 📘 **The official text beside every concept** | Exact NIST passages at the end of each lesson, an in-app page reader, and the official PDF opened at the right page |
| 🎧 **Podcast** | "CSF in 10 minutes" and "Breach Through the CSF" episodes with show notes and transcripts, read aloud until recordings are added |
| 🧠 **Mind maps and diagrams** | An interactive CSF wheel, a mind map and one-page summary for every module, and 60 flows, cycles, layers and heat maps inside the lessons |
| 🎮 **Mindful games** | Zen sort, memory match and incident-flow mini games, one click from the floating button |
| 📈 **Progress tracker** | Completion ring, study calendar, clickable Core heatmap, quiz bests and badges |
| 🔎 **Search everything** | `Ctrl K` searches lessons, all 106 outcomes, Categories and the glossary |

## Accuracy

- The CSF Core text (Appendix A), the Tier statements (Appendix B) and the 12 glossary definitions (Appendix C) are **quoted from the official document**, [NIST CSWP 29](https://doi.org/10.6028/NIST.CSWP.29) (February 26, 2024). The build checks that the Core still has exactly 6 Functions, 22 Categories and 106 Subcategories.
- Lessons, plain-language explanations and the ABC Technologies scenarios are **our own teaching material**, and are labelled that way on the site. They are not NIST's Implementation Examples; for those, use the [CSF 2.0 Reference Tool](https://csrc.nist.gov/projects/cybersecurity-framework/filters#/csf/filters).
- **AI helped write this.** AI (Claude) helped write the lessons, explanations and examples on this site. They were checked against the official NIST document, but they have not yet been reviewed by a GRC expert. If anything here differs from NIST's own text, trust NIST.
- Facts about real incidents in the case studies link to their sources (government reports, regulator filings, company statements).
- nistcsfhub is not affiliated with or endorsed by NIST.

Found a mistake? [Open an issue](https://github.com/hackwithdc/nistcsfhub/issues).

## Your data

There are no accounts and no tracking. Progress, notes, flashcard history and Profiles are saved in your browser's local storage. Use **Notes → Back up all progress** to keep a copy or move it to another device.

## How it's built

A plain static site, like its sister project [newsploit](https://github.com/hackwithdc/newsploit). No framework, no build step for visitors.

```
content/modules/*.md     the 20 modules, in simple Markdown (see CONTRIBUTING.md)
content/csf-core.json    CSF 2.0 Core, parsed from the official PDF
content/core-notes.json  plain-language notes, ABC scenario and evidence ideas per Category
content/subcategory-guide/  plain meaning, auditor question and evidence for all 106 Subcategories
content/glossary.json    definitions (NIST ones marked "source": "nist")
content/tiers.json       Appendix B Tier statements
content/news.json        CSF news items
content/resources.json   official documents and tools
tools/build.py           turns content/ into assets/data.js and validates it
assets/app.js            the app: router, lessons, Core explorer, Profile builder, flashcards, quizzes
index.html               the single page that loads it all
```

Run it locally:

```bash
python3 tools/build.py          # rebuild assets/data.js after editing content/
python3 -m http.server 8000     # then open http://localhost:8000
```

Publish with GitHub Pages: **Settings → Pages → Deploy from a branch → main / (root)**.

## Contributing

New explanations, better examples, more questions, translations and fixes are all welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## About

Created by **[hackwithdc](https://github.com/hackwithdc)**, a GRC learner who hit the same wall reading the CSF and built the course they wished existed.

## License

Code: [MIT](LICENSE). Lesson text written for nistcsfhub: [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). Text quoted from NIST CSWP 29 is a U.S. government work; see [NIST's copyright statement](https://www.nist.gov/oism/copyrights).

<sub>Nothing here is legal or professional advice.</sub>

The official NIST CSWP 29 PDF in `assets/nist-csf-2.0.pdf` is a U.S. Government work published by NIST, included unchanged for study; see https://doi.org/10.6028/NIST.CSWP.29.
