<a href="https://hackwithdc.github.io/nistcsfhub/"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/hero-dark.png"><img src="assets/readme/hero-light.png" alt="nistcsfhub: learn NIST CSF 2.0 from zero. My personal learning library, free for you to use too." width="100%"></picture></a>

<p align="center">
  <a href="https://hackwithdc.github.io/nistcsfhub/"><img alt="Start learning" src="assets/readme/btn-start.svg" height="46"></a>
  <a href="https://hackwithdc.github.io/nistcsfhub/#/csf"><img alt="Read the CSF 2.0" src="assets/readme/btn-read.svg" height="46"></a>
  <a href="https://hackwithdc.github.io/nistcsfhub/#/howto"><img alt="How to use this course" src="assets/readme/btn-howto.svg" height="46"></a>
</p>

**This is my personal learning library, and you can use it for yourself.** I am studying the NIST Cybersecurity Framework (CSF) 2.0. When I opened the official PDF, I kept hitting words I didn't really understand. So I learned the basics first, then turned my notes into this course.

It is free, in simple English, and needs no account. Learn from it, share it, or [make your own copy](#use-it-for-yourself).

## See it

<table>
<tr>
<td width="50%" valign="top">
<a href="https://hackwithdc.github.io/nistcsfhub/#/learn"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/lesson-dark.png"><img src="assets/readme/lesson-light.png" alt="A lesson called Risk vs incident, with an introduction and an objective" width="100%"></picture></a>
<h3><a href="https://hackwithdc.github.io/nistcsfhub/#/learn">Short lessons</a></h3>
<p>20 modules, from “what is an organization?” to a full practice project. Each topic has a few questions to check yourself.</p>
</td>
<td width="50%" valign="top">
<a href="https://hackwithdc.github.io/nistcsfhub/#/csf"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/document-dark.png"><img src="assets/readme/document-light.png" alt="Section 1 of the NIST CSF 2.0 document with hard words underlined" width="100%"></picture></a>
<h3><a href="https://hackwithdc.github.io/nistcsfhub/#/csf">The official text</a></h3>
<p>The whole CSF 2.0 in NIST's own words. Click an underlined word for a simple meaning.</p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://hackwithdc.github.io/nistcsfhub/#/core"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/core-dark.png"><img src="assets/readme/core-light.png" alt="The GOVERN Function with its Categories" width="100%"></picture></a>
<h3><a href="https://hackwithdc.github.io/nistcsfhub/#/core">Core explorer</a></h3>
<p>All 106 outcomes in plain words, with the question an auditor would ask and the evidence to look for.</p>
</td>
<td width="50%" valign="top">
<a href="https://hackwithdc.github.io/nistcsfhub/#/interview"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/interview-dark.png"><img src="assets/readme/interview-light.png" alt="An interview question with a clear first line to say" width="100%"></picture></a>
<h3><a href="https://hackwithdc.github.io/nistcsfhub/#/interview">Interview practice</a></h3>
<p>Answers of about one minute that you can say in your own words, with likely follow-up questions.</p>
</td>
</tr>
</table>

You will also find a [Profile builder](https://hackwithdc.github.io/nistcsfhub/#/profile), [flashcards](https://hackwithdc.github.io/nistcsfhub/#/cards), a [Level 1 practice test](https://hackwithdc.github.io/nistcsfhub/#/test/1), a [desk task](https://hackwithdc.github.io/nistcsfhub/#/desk) with real GRC work, [mind maps](https://hackwithdc.github.io/nistcsfhub/#/maps) and a [glossary](https://hackwithdc.github.io/nistcsfhub/#/glossary).

## The learning path

| Level | What you learn |
|---|---|
| **1. Foundations** | Organizations, governance, risk, risk management, cybersecurity and GRC |
| **2. CSF essentials** | The words the CSF uses, then a guided reading of the document |
| **3. The CSF Core** | GOVERN, IDENTIFY, PROTECT, DETECT, RESPOND and RECOVER |
| **4. Applying the CSF** | Profiles, Tiers, real incidents, interview prep and a final project |

New to GRC? Start at Level 1 and go in order. Most examples use one made-up company, ABC Technologies, so you can see how the parts connect.

## Use it for yourself

- **Learn on the site.** Your progress and notes stay in your own browser. There is no tracking. To move them to another device, use Backup on the [My progress](https://hackwithdc.github.io/nistcsfhub/#/progress) page.
- **Make your own copy.** Fork this repo, change the lessons and add your own notes.
- **Share it.** The code is [MIT](LICENSE). The lesson text is [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/): share or change it for non-commercial use, and give credit with a link to nistcsfhub.

<details>
<summary>Run it on your computer</summary>

You need Python 3. There is nothing else to install.

```bash
git clone https://github.com/hackwithdc/nistcsfhub.git
cd nistcsfhub
python3 -m http.server 8000     # then open http://localhost:8000
```

After you change a file in `content/`, run `python3 tools/build.py` to rebuild the site.

</details>

<details>
<summary>What is in each folder</summary>

```
content/modules/            the 20 modules, in simple Markdown
content/csf-core.json       the CSF 2.0 Core, from the official PDF
content/subcategory-guide/  plain meaning, auditor question and evidence for each outcome
content/                    also the glossary, tests, interview questions and Tiers
tools/build.py              turns content/ into the site and checks it
assets/                     the app, styles and images
learn/, core/               plain pages of the same content, made by the build
```

[CONTRIBUTING.md](CONTRIBUTING.md) explains the lesson format.

</details>

## Can you trust it?

- **The official text is exact.** The Core, the Tiers and NIST's definitions are quoted from [NIST CSWP 29](https://doi.org/10.6028/NIST.CSWP.29) (February 26, 2024). The build checks that all 6 Functions, 22 Categories and 106 Subcategories are there.
- **The explanations are not NIST's.** AI (Claude) helped write the lessons and examples. They were checked against the official document, but no GRC expert has reviewed them yet. If something differs from NIST, trust NIST.
- **The case studies link to their sources**, such as government reports and company statements.

Found a mistake? [Open an issue](https://github.com/hackwithdc/nistcsfhub/issues).

## About

Made by **Diya Chaudhary** ([hackwithdc](https://github.com/hackwithdc)), an eJPT-certified Python programmer and aspiring penetration tester, now studying GRC. Say hello on [LinkedIn](https://www.linkedin.com/in/diya-chaudhary/) or [Instagram](https://www.instagram.com/hackwithdc/).

Sister project: [newsploit](https://github.com/hackwithdc/newsploit), a daily cyber security newspaper that explains the GRC lesson in the news.

<sub>nistcsfhub is not affiliated with or endorsed by NIST. Text and figures from NIST CSWP 29, and the PDF in this repo, are U.S. government works; see [NIST's copyright statement](https://www.nist.gov/oism/copyrights). Nothing here is legal or professional advice.</sub>
