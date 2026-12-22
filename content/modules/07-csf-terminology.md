---
id: 07
title: NIST CSF 2.0 Terminology
level: essentials
minutes: 25
summary: The words the CSF uses, defined the way NIST defines them in Appendix C, and decoded into plain language.
---
:::mindmap The CSF 2.0 vocabulary
NIST CSF 2.0
  Core
    6 Functions
    22 Categories
    106 Subcategories (outcomes)
  Profiles
    Current Profile
    Target Profile
    Community Profile
    Organizational Profile template
  Tiers
    1 Partial
    2 Risk Informed
    3 Repeatable
    4 Adaptive
  Online resources
    Informative References
    Implementation Examples
    Quick-Start Guides
:::

:::sheet
### The three components
**Core** (what outcomes to aim for) · **Profiles** (where you are and where you want to be) · **Tiers** (how rigorous your risk governance and management are).

### The six Functions
| ID | Function | In five words |
| --- | --- | --- |
| GV | GOVERN | Strategy, roles, policy, oversight |
| ID | IDENTIFY | Know assets, risks, improvements |
| PR | PROTECT | Safeguards to prevent harm |
| DE | DETECT | Find attacks and compromises |
| RS | RESPOND | Act on detected incidents |
| RC | RECOVER | Restore assets and operations |

### Reading an ID
**PR.AA-05** = Function PR (PROTECT) · Category AA (Identity Management, Authentication, and Access Control) · Subcategory 05.

### Words people mix up
- Subcategories are **outcomes**, not controls. They say *what*, not *how*.
- Tiers are **not** maturity levels you must climb; pick the Tier that fits your risk.
- Informative References map the CSF to other standards (like ISO 27001 or SP 800-53).
:::

## The three components
@learn The CSF's three components: Core, Profiles and Tiers.
@why Everything else in the CSF hangs off these three. Get them right and the document makes sense.
@nist 6 | CSF Core, the nucleus of the CSF
@nist 6 | CSF Organizational Profiles, which are
@nist 6 | CSF Tiers, which can be applied
@intro From here on you are learning the CSF's own vocabulary. Start with the three building blocks the whole framework is made of.
@relate This is the first thing Section 1 of the CSF tells you: the framework "includes the following components": the CSF Core, CSF Organizational Profiles and CSF Tiers. Every later section of the document explains one of them.

### How the three fit together

:::flow The three CSF components work together
Core | A list of outcomes (Functions → Categories → Subcategories)
Profiles | Use the Core to describe your Current and Target state
Tiers | Describe how rigorous your risk practices are, to set the Target realistically
:::

?? Which component would you use to describe where your organization is today and where it wants to be?
- The Core
+ An Organizational Profile
- A Tier
=> Profiles describe current and target posture in terms of Core outcomes.

### NIST's words and plain words

CSF 2.0 has three main components (Section 1):

| Component | NIST's description | In plain words |
| --- | --- | --- |
| [[CSF Core]] | "A taxonomy of high-level cybersecurity outcomes that can help any organization manage its cybersecurity risks." | The big list of things a well-run organization achieves |
| [[Organizational Profile]] | "A mechanism for describing an organization's current and/or target cybersecurity posture in terms of the CSF Core's outcomes." | Your scorecard: where you are and where you want to be |
| [[Tier]] | "A characterization of the rigor of an organization's cybersecurity risk governance and management practices." | How rigorous and formal your risk practices are, from 1 to 4 |

?? In plain words, what is the CSF Core?
+ The big list of cybersecurity outcomes, organized into Functions, Categories and Subcategories
- A list of products to buy
- A certification exam
=> NIST calls it "a taxonomy of high-level cybersecurity outcomes".

## The Core hierarchy: Function → Category → Subcategory
@learn How the Core is structured, and how to read an identifier like PR.AA-05.
@why You will use these IDs constantly: in Profiles, audits, risk registers and interviews.
@nist 8 | a set of cybersecurity outcomes arranged by Function, then Category, and finally Subcategory
@nist 10 | Each Function is named after a verb
@intro The Core is organized like folders inside folders. Once you can read an identifier like PR.AA-05, you can find your way around the whole framework.
@relate Section 2 describes the Core as outcomes "arranged by Function, then Category, and finally Subcategory", and Appendix A lists all of them. Every Profile, gap analysis and audit finding refers to outcomes by these identifiers.

### One branch of the Core

:::mindmap Reading one branch of the Core
PROTECT (PR)
  PR.AA · Identity Management, Authentication, and Access Control
    PR.AA-01 · identities and credentials are managed
    PR.AA-03 · users, services and hardware are authenticated
    PR.AA-05 · access permissions are defined, managed and enforced
  PR.DS · Data Security
    PR.DS-01 · data at rest is protected
    PR.DS-02 · data in transit is protected
  PR.PS · Platform Security
:::

?? In the mind map, PR.DS-01 sits under which Category?
- PR.AA
+ PR.DS, Data Security
- PR.PS
=> The Category code is the middle part of the identifier.

:::figure 1
NIST's own picture of the same idea: Functions on the left, then Categories, then Subcategories.
:::

### Three levels and their counts

| Level | Count in CSF 2.0 | Example |
| --- | --- | --- |
| [[Function]] | 6 | GOVERN (GV) |
| [[Category]] | 22 | Organizational Context (GV.OC) |
| [[Subcategory]] | 106 | GV.OC-01: The organizational mission is understood and informs cybersecurity risk management |

?? How many Subcategories does the CSF 2.0 Core contain?
- 22
- 6
+ 106
=> 6 Functions, 22 Categories, 106 Subcategories.

### Reading an identifier

:::key
How to read an identifier: **GV.OC-01** = Function **GV** (Govern) . Category **OC** (Organizational Context) - Subcategory **01**. Numbers have gaps on purpose: NIST says "gaps in numbering indicate CSF 1.1 Subcategories that were relocated in CSF 2.0."
:::

?? In the identifier PR.AA-05, what does "AA" stand for?
- Asset Audit
+ Identity Management, Authentication, and Access Control
- Awareness and Assessment
=> PR.AA is the first Category of PROTECT. Use the Core Explorer to look up any code.

?? How many Functions does CSF 2.0 have?
- 5
+ 6
- 22
=> GOVERN, IDENTIFY, PROTECT, DETECT, RESPOND, RECOVER. GOVERN is new in 2.0; CSF 1.1 had five.

## The six Functions in one line each
@learn The six Functions in NIST's own one-line definitions.
@why These six lines are the most quoted words in the CSF. Know them by heart.
@nist 8 | The CSF Core Functions — GOVERN, IDENTIFY, PROTECT, DETECT, RESPOND, and RECOVER
@nist 10 | The Functions should be addressed concurrently
@intro Six short sentences define the whole CSF. This lesson gives you NIST's exact wording and the most important fact about how the Functions relate.
@relate These are NIST's Function definitions from Section 2 and Appendix A. Figure 2 in the document shows them as a wheel with GOVERN at the centre, and NIST says "the Functions should be addressed concurrently", not one after another.

### The wheel

:::cycle Five Functions around GOVERN, in the CSF's order
IDENTIFY | Understand current risks
PROTECT | Safeguards to manage risk
DETECT | Find possible attacks
RESPOND | Act on incidents
RECOVER | Restore operations
:::

?? Why is GOVERN not on the outer ring of the cycle?
- Because it was removed in 2.0
+ Because it sits in the centre and informs how the other five are carried out
- Because it only matters after an incident
=> NIST places GOVERN in the middle of the wheel.

:::figure 2
NIST's official wheel. GOVERN is the inner ring; the other five Functions surround it.
:::

### NIST's definitions

These lines are NIST's own Function definitions from Appendix A:

| Function | Definition |
| --- | --- |
| GOVERN (GV) | The organization's cybersecurity risk management strategy, expectations, and policy are established, communicated, and monitored |
| IDENTIFY (ID) | The organization's current cybersecurity risks are understood |
| PROTECT (PR) | Safeguards to manage the organization's cybersecurity risks are used |
| DETECT (DE) | Possible cybersecurity attacks and compromises are found and analyzed |
| RESPOND (RS) | Actions regarding a detected cybersecurity incident are taken |
| RECOVER (RC) | Assets and operations affected by a cybersecurity incident are restored |

?? "Possible cybersecurity attacks and compromises are found and analyzed" defines which Function?
- IDENTIFY
+ DETECT
- RESPOND
=> That is DETECT. IDENTIFY is about understanding current risks.

### All at once, not in order

:::note
NIST draws the Functions as a wheel with GOVERN in the centre, "because it informs how an organization will implement the other five Functions." The order does not mean a sequence: "The Functions should be addressed concurrently."
:::

?? According to NIST, should an organization finish IDENTIFY before starting PROTECT?
- Yes, the Functions are sequential steps
+ No, the Functions should be addressed concurrently
=> GOVERN, IDENTIFY, PROTECT and DETECT run continuously; RESPOND and RECOVER must always be ready.

## Profile words
@learn The words used for Profiles: Current, Target, Community, Organizational Profile template.
@why Profiles are how the CSF is actually used in practice.
@nist 11 | A CSF Organizational Profile describes
@nist 31 | CSF Community Profile
@intro Profiles are how the CSF is used in real life. This lesson defines the words you'll meet when building one.
@relate Section 1 calls Organizational Profiles "a mechanism for describing an organization's current and/or target cybersecurity posture in terms of the CSF Core's outcomes", and Section 3.1 explains how to build one. Appendix C defines Current, Target and Community Profiles. Module 15 shows how to build one step by step.

### Current, Target, Community

| Term | Meaning |
| --- | --- |
| [[Current Profile]] | The outcomes you are achieving (or trying to) now, and how well |
| [[Target Profile]] | The outcomes you have chosen and prioritized to reach |
| [[Community Profile]] | A published baseline for a sector, technology or threat that many organizations share; can be the starting point for your Target Profile |
| Gap analysis | Comparing Current and Target to see what is missing |

?? A trade association publishes a baseline of CSF outcomes for all fintech companies. What is it?
- A Current Profile
+ A Community Profile
- A Tier
=> It is shared by many organizations with a common interest, so it is a Community Profile.

?? What do you compare in a gap analysis?
+ The Current Profile with the Target Profile
- Two different Tiers
- The CSF with ISO 27001
=> The gap is what you need to do to get from Current to Target.

## Tier names
@learn The four Tier names and what they describe.
@why Tiers are often misread as maturity levels. NIST's own wording helps avoid that mistake.
@nist 12 | Tiers characterize the rigor
@nist 29 | Notional Illustration of the CSF Tiers
@intro The four Tiers describe how rigorous an organization's risk practices are. Learn the names now; module 16 explains them in depth.
@relate Section 3.2 says Tiers "characterize the rigor of an organization's cybersecurity risk governance and risk management practices", and Appendix B gives a notional description of each. They help you choose a realistic Target Profile.

### The four Tiers

:::stack The four Tiers (rigour of risk governance and management)
Tier 4 · Adaptive | Learns and adapts using lessons and predictive indicators
Tier 3 · Repeatable | Formal policy, organization-wide, regularly updated
Tier 2 · Risk Informed | Management approved, but not organization-wide
Tier 1 · Partial | Ad hoc, case by case, limited awareness
:::

?? Which Tier name describes practices that are formally approved as policy and applied organization-wide?
- Partial
- Risk Informed
+ Repeatable
=> Tier 3, Repeatable.

### Not a maturity race

| Tier | Name |
| --- | --- |
| 1 | Partial |
| 2 | Risk Informed |
| 3 | Repeatable |
| 4 | Adaptive |

?? Is Tier 4 a "maturity level" every organization must reach?
- Yes, Tier 4 is mandatory
+ No, NIST encourages higher Tiers when risk or mandates justify it and it is cost-effective
- Tiers were removed in CSF 2.0
=> Section 3.2: "Progression to higher Tiers is encouraged when risks or mandates are greater or when a cost-benefit analysis indicates a feasible and cost-effective reduction of negative cybersecurity risks."

## The online resources
@learn The online resources that support the CSF.
@why The CSF says what to achieve. These resources help with how.
@nist 14 | NIST and other organizations have produced a suite of online resources
@intro The CSF document is short on purpose; NIST publishes the "how" separately online. This lesson defines those resources.
@relate Section 4 describes the online resources: Informative References, Implementation Examples and Quick-Start Guides. NIST says they are online so they "can be updated more frequently" than the CSF document itself. Module 17 shows how to use them.

### Three kinds of online resource

| Term | NIST's glossary definition |
| --- | --- |
| [[Informative Reference]] | "A mapping that indicates a relationship between a CSF Core outcome and an existing standard, guideline, regulation, or other content." |
| [[Implementation Example]] | "A concise, action-oriented, notional illustration of a way to help achieve a CSF Core outcome." |
| [[Quick Start Guide]] | "A supplementary resource that gives brief, actionable guidance on specific CSF-related topics." |

?? "Require MFA for all remote access" listed next to PR.AA-03 on NIST's site is an example of...
- An Informative Reference
+ An Implementation Example
- A Tier
=> It is an action-oriented illustration of one way to achieve the outcome.

?? A table showing that PR.AA-03 relates to specific SP 800-53 controls is an example of...
+ An Informative Reference
- A Community Profile
- A Tier
=> Informative References map CSF outcomes to other standards and control catalogs.
