---
id: 08
title: NIST CSF 2.0 Document Study
level: essentials
minutes: 40
summary: A guided, section-by-section reading of NIST CSWP 29. Keep the official PDF open next to this module and read along.
---
:::mindmap NIST CSWP 29 (CSF 2.0): the document's structure
CSF 2.0 document
  Front matter
    Audience: every organization, any size or sector
  1 · Overview
    What the CSF is and is not
  2 · The Core
    6 Functions, 22 Categories, 106 Subcategories
  3 · Profiles and Tiers
    Current, Target, Community Profiles
    Tiers 1–4
  4 · Online resources
    Informative References, Implementation Examples, QSGs
  5 · Integration
    ERM, privacy, supply chain, workforce
  Appendices
    A: the Core
    B: Tiers
    C: Glossary
:::

:::sheet
### How to read it (in this order)
1. Section 1 for the why. 2. Appendix A next to Section 2 for the Core. 3. Section 3 for Profiles and Tiers. 4. Section 5 to see how it connects to enterprise risk. 5. Appendix C whenever a term stops you.

### What changed from 1.1 to 2.0
- New **GOVERN** Function, placed at the centre.
- Scope widened from "critical infrastructure" to **all organizations**.
- More on **supply chain** risk (GV.SC).
- Online **Implementation Examples** and **Quick-Start Guides** added.
- Categories reorganized: 23 → 22, and 108 → 106 Subcategories.

### Read it like an analyst
For every Subcategory ask: *What does "done" look like here? Who owns it? What evidence would prove it?*
:::

## How to read the document
@learn A reading route through the official document, section by section.
@why Reading the source text makes you credible in interviews and audits. This lesson tells you where to start.
@nist 7 | The remainder of this document is structured as follows

:::flow A reading route through CSWP 29
Section 1 | Why the CSF exists and who it's for (15 min)
Section 2 + Appendix A | The Core, Function by Function (the longest part)
Section 3 + Appendix B | Profiles and Tiers
Section 4 | Where the online resources live
Section 5 | How it plugs into ERM and other risk programmes
Appendix C | Look up terms whenever you're stuck
:::

The official document is **NIST CSWP 29, The NIST Cybersecurity Framework (CSF) 2.0**, published **February 26, 2024**. It is short: 5 sections and 3 appendices. Read it in this order:

1. Abstract, Audience, Preface (10 minutes)
2. Section 1 Overview and Section 2 Core (20 minutes)
3. Section 3 Profiles and Tiers (15 minutes)
4. Sections 4 and 5 (15 minutes)
5. Appendix A, one Function per sitting (use the Core modules here)
6. Appendices B and C (10 minutes)

:::note
For each section, write down in your notes: (1) one sentence summary in your own words, (2) one new term, (3) one question. The notes panel on the right saves these in your browser.
:::

## Front matter: who it is for and what changed
@learn Who the CSF is written for and what the front matter tells you.
@why The audience statement shows the CSF is for anyone managing cyber risk, not just security teams.
@nist 2 | Individuals responsible for developing and leading cybersecurity programs are the primary audience
@nist 2 | Before version 2.0

- **Abstract**: the CSF "offers a taxonomy of high-level cybersecurity outcomes that can be used by any organization — regardless of its size, sector, or maturity". It "does not prescribe how outcomes should be achieved."
- **Audience**: mainly people who build and lead cybersecurity programmes, but also executives, boards, lawyers, HR, auditors, risk managers and policy makers.
- **Note to Readers**: before 2.0 the CSF was called the "Framework for Improving Critical Infrastructure Cybersecurity". That title is dropped, because 2.0 is for everyone.
- **Preface**: highlights what is new: emphasis on **governance** and **supply chains**, Quick Start Guides for smaller organizations, and online Implementation Examples and Informative References.

?? What was the CSF called before version 2.0?
- The Cyber Risk Management Standard
+ Framework for Improving Critical Infrastructure Cybersecurity
- NIST SP 800-53
=> The old title reflected its critical-infrastructure origins. CSF 2.0 is explicitly for all organizations.

## What changed from CSF 1.1 to 2.0
@learn The main differences between CSF 1.1 and 2.0.
@why Many organizations still use 1.1 mappings. Knowing what changed is a common interview question.
@nist 5 | CSF 2.0 contains new features that highlight the importance of governance and supply chains
@nist 20 | Subcategories that were relocated

:::mindmap CSF 1.1 → 2.0: the big changes
CSF 2.0 changes
  GOVERN added
    Strategy, roles, policy, oversight moved here
    Supply chain risk management (GV.SC)
  Scope
    All organizations, not just critical infrastructure
  Core reshaped
    23 → 22 Categories
    108 → 106 Subcategories
  New online resources
    Implementation Examples
    Quick-Start Guides
    CSF 2.0 Reference Tool
:::

Many courses, job descriptions and older company documents still use CSF 1.1 (2018). Knowing the differences makes you sound current in interviews and helps you read older material.

| | CSF 1.1 (2018) | CSF 2.0 (2024) |
| --- | --- | --- |
| Title | Framework for Improving Critical Infrastructure Cybersecurity | The NIST Cybersecurity Framework (CSF) 2.0 |
| Audience | Written for critical infrastructure (others could use it) | Explicitly all organizations, any size, sector or country |
| Functions | 5: Identify, Protect, Detect, Respond, Recover | 6: **Govern** added at the centre |
| Categories / Subcategories | 23 / 108 | 22 / 106 |
| Governance | Spread across Identify (for example ID.GV, ID.RM, ID.BE) | Pulled together and expanded in GOVERN (GV.OC, GV.RM, GV.RR, GV.PO, GV.OV, GV.SC) |
| Supply chain | One Category, ID.SC | Expanded to GV.SC with 10 Subcategories |
| Improvement | Mostly in Respond and Recover ("Improvements") | ID.IM, covering improvement across all Functions |
| Profiles | "Profiles" | Organizational Profiles (Current, Target) plus Community Profiles and templates |
| Tiers | Described for risk management overall | Explicitly cover both risk **governance** and risk **management** |
| Supporting material | Informative References in the document | Online Informative References, Implementation Examples, Quick-Start Guides, Reference Tool |

:::key
The numbering gaps in 2.0 (for example ID.AM-06 and PR.DS-03 to PR.DS-09 do not exist) are the footprints of 1.1 Subcategories that moved or merged. NIST says so in Appendix A.
:::

?? An interviewer asks: "What is the biggest change in CSF 2.0?" What is the strongest short answer?
- It added a seventh Function called Comply
+ It added GOVERN, making governance, risk strategy and supply chain risk management central, and widened the audience to all organizations
- It removed the Tiers
=> GOVERN is the headline change. Mentioning the wider audience and supply chain shows you understand why it changed.

## Section 1: Overview
@learn What Section 1 says the CSF is, and the four things it helps you do.
@why Section 1 is the best summary of the whole framework.
@nist 6 | This document is version 2.0
@nist 6 | Understand and Assess

Key points:

- Three components: **Core**, **Organizational Profiles**, **Tiers**.
- Supported by online resources: Informative References, Implementation Examples, Quick Start Guides, Community Profiles and Profile templates.
- The CSF helps you **understand and assess**, **prioritize**, and **communicate**.
- It is voluntary, but can also be adopted "through governmental policies and mandates", and is not country-specific.
- It should be used with other frameworks and standards, not instead of them.

## Section 2: The Core
@learn How Section 2 introduces the Core and the Functions wheel.
@why Section 2 explains why the Functions should run at the same time, not one after another.
@nist 8 | 2. Introduction to the CSF Core
@nist 10 | The Functions should be addressed concurrently

- The Core is outcomes arranged Function → Category → Subcategory (Fig. 1).
- "These outcomes are not a checklist of actions to perform."
- The order and size of Functions "does not imply the sequence or importance of achieving them."
- Fig. 2 shows the wheel with GOVERN in the middle.
- GOVERN, IDENTIFY, PROTECT and DETECT should happen **continuously**. RESPOND and RECOVER should be **ready at all times** and happen when incidents occur.
- The Core applies to all ICT: IT, IoT, OT, cloud, mobile and AI.

?? According to Section 2, which Functions help *prevent and prepare for* incidents?
+ GOVERN, IDENTIFY and PROTECT
- DETECT, RESPOND and RECOVER
- Only PROTECT
=> "GOVERN, IDENTIFY, and PROTECT outcomes help prevent and prepare for incidents, while GOVERN, DETECT, RESPOND, and RECOVER outcomes help discover and manage incidents." Notice GOVERN is in both.

## Section 3: Profiles and Tiers
@learn What Section 3 says about Profiles and Tiers.
@why This section is the practical part: it tells you how to use the CSF.
@nist 11 | 3.1. CSF Profiles
@nist 12 | 3.2. CSF Tiers

**Profiles (3.1).** Five steps to create and use an Organizational Profile (Fig. 3):

1. Scope the Organizational Profile
2. Gather the information needed
3. Create the Organizational Profile
4. Analyze the gaps between Current and Target, and create an action plan
5. Implement the action plan, and update the Profile

**Tiers (3.2).** Four Tiers, Partial → Risk Informed → Repeatable → Adaptive, describing "a progression from informal, ad hoc responses to approaches that are agile, risk-informed, and continuously improving." Tiers "should complement an organization's cybersecurity risk management methodology rather than replace it."

You will practise both in the Profile Builder and Tier check tools.

## Section 4: Online resources
@learn What Section 4 says about Informative References, Implementation Examples and Quick-Start Guides.
@why These resources turn outcomes into actions.
@nist 14 | Implementation Examples provide notional examples

- **Informative References**: mappings to standards, guidelines, regulations. Some are narrower than a Subcategory (one SP 800-53 control), some broader.
- **Implementation Examples**: "notional examples of concise, action-oriented steps". Verbs include share, document, develop, perform, monitor, analyze, assess and exercise. They are not a required baseline.
- **Quick-Start Guides**: short guides for specific audiences and topics.

These live online so they can be updated more often than the document itself.

## Section 5: Communication and integration
@learn How Section 5 links the CSF to executives, ERM, privacy and supply chain risk.
@why This is where cyber risk meets business risk, which is the core of GRC work.
@nist 15 | 5.1. Improving Risk Management Communication
@nist 16 | 5.2. Improving Integration with Other Risk Management Programs

- Ways to handle risk: **mitigate, transfer, avoid, accept** negative risks; **realize, share, enhance, accept** positive risks.
- **5.1** Fig. 5: information flows between **executives** (priorities, risk appetite), **managers** (Profiles, action plans) and **practitioners** (implementation, KPIs and KRIs).
- **5.2** Integration with ERM (NIST IR 8286 series, SP 800-221), RMF (SP 800-37, SP 800-30, SP 800-53), privacy (NIST Privacy Framework), supply chain (SP 800-161r1) and emerging technology such as AI (AI RMF).

?? In Fig. 5, who mainly provides key performance and key risk indicators upward?
- Executives
- Regulators
+ Practitioners
=> Practitioners implement controls and measure results, and report KPIs and KRIs to managers and executives.

## Appendices
@learn What each appendix contains and when to use it.
@why Appendix A (the Core) is the part you will use every day.
@nist 20 | Appendix A. CSF Core
@nist 31 | Appendix C. Glossary

- **Appendix A**: the CSF Core. Table 1 lists all 22 Categories. Explore it in the Core Explorer, and study one Function per sitting with the GOVERN to RECOVER modules.
- **Appendix B**: a "notional illustration" of the Tiers, split into Cybersecurity Risk **Governance** and Cybersecurity Risk **Management**.
- **Appendix C**: the glossary. All 12 terms are in the nistcsfhub Glossary, marked as NIST definitions.

:::key
After this module you have read the whole CSF 2.0 document. Everything from here is going deeper: one Function at a time, then applying it with Profiles and Tiers.
:::
