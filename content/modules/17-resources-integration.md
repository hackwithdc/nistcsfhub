---
id: 17
title: Online Resources and Integration
level: applying
minutes: 25
summary: Informative References, Implementation Examples and Quick-Start Guides, and how the CSF connects to ERM, privacy, supply chain and AI risk.
---
:::mindmap The CSF and its supporting resources
CSF 2.0
  Online resources
    Informative References | map to SP 800-53, ISO 27001, CIS Controls
    Implementation Examples | concrete ways to achieve outcomes
    Quick-Start Guides | short guides for specific audiences
    Reference Tool | browse and export the Core
  Integration
    Enterprise risk management (ERM)
    Privacy Framework
    SP 800-37 Risk Management Framework
    Workforce (NICE Framework)
    Supply chain (SP 800-161)
:::

:::sheet
### In one sentence
The CSF says **what** to achieve. The online resources help with **how**, and Section 5 shows how cyber risk feeds into enterprise risk.

### The cyber → ERM loop
Cyber risk registers roll up into the enterprise risk register, so the board sees cyber risk next to financial, legal and operational risk.

### Remember
Informative References are mappings, not requirements. Implementation Examples are illustrations, not a checklist.
:::

## The CSF portfolio
@learn The online resources that make up the CSF portfolio.
@why Informative References and Implementation Examples are what you open when someone asks how to achieve an outcome.
@nist 14 | Informative References are mappings
@nist 14 | Implementation Examples provide notional examples
@intro The CSF document says what to achieve. The "how" lives in a set of online resources NIST calls the CSF portfolio. This lesson explains which one to use when.
@relate Section 4 (PDF page 14) describes the online resources, and the Preface calls the CSF plus its supplementary resources a "CSF portfolio". They live online because they "can be updated more frequently" than the document.

### What the portfolio is

The Preface calls the CSF plus its supplementary resources a "CSF portfolio". The document is updated rarely, for stability. The online resources are updated more often and offered in machine-readable formats.

?? Why are Informative References and Implementation Examples kept online, not in the PDF?
+ So they can be updated more often than the document
- Because they are secret
- Because they are only for US agencies
=> The document stays stable; the resources evolve.

### Which resource to use

| Resource | Use it when you want to... |
| --- | --- |
| [[Informative Reference]] | ...map a CSF outcome to a standard or control (for example SP 800-53, ISO/IEC 27001, CIS Controls) |
| [[Implementation Example]] | ...see concrete, action-oriented ideas for achieving a Subcategory |
| [[Quick Start Guide]] | ...get a short, audience-specific starting point (small business, profiles, ERM, supply chain and more) |
| CSF 2.0 Reference Tool | ...browse and export the Core, Implementation Examples and Informative References |

Links to all of these are on the **Docs** page.

?? You need to show which ISO/IEC 27001 controls relate to PR.DS-01. What do you look for?
+ An Informative Reference
- A Quick-Start Guide
- A Tier description
=> Informative References map CSF outcomes to other standards.

### Our examples versus NIST's

:::note
nistcsfhub's ABC Technologies scenarios are our own practice illustrations. They are **not** NIST's Implementation Examples. Always check the official ones in the CSF 2.0 Reference Tool.
:::

?? Are the ABC Technologies scenarios on this site official NIST Implementation Examples?
- Yes
+ No, they are practice illustrations written for this site
=> Official examples are in NIST's CSF 2.0 Reference Tool.

## Integrating with enterprise risk management (ERM)
@learn How cyber risk rolls up into enterprise risk management.
@why Boards manage risk as a whole. Cyber risk has to fit into that picture to get attention and money.
@nist 16 | 5.2. Improving Integration with Other Risk Management Programs
@nist 17 | 8286, Integrating Cybersecurity and Enterprise Risk Management
@intro Boards don't read CSF Profiles; they read enterprise risk registers. This lesson shows how cyber risk travels up to the board and how direction comes back down.
@relate Section 5.2 (PDF page 16) explains integration with ERM and names the IR 8286 series and SP 800-221. This connects back to GOVERN: GV.RM-03 says cybersecurity risk management activities are included in enterprise risk management processes.

### How cyber risk reaches the board

:::flow How cyber risk reaches the board
System and team risk registers | Detailed cyber risks with owners
Cybersecurity risk register | Aggregated, scored, de-duplicated
Enterprise risk register | Cyber next to financial, legal, operational risk
Board and executives | Decide appetite, funding and priorities
Back down as direction | Updated priorities flow into GOVERN
:::

?? In the flow, what comes back down from the board?
- Raw log data
+ Direction: appetite, funding and priorities that flow into GOVERN
- Nothing
=> It's a loop: risk goes up, direction comes down.

### NIST resources for ERM

Executives think in enterprise risk. CSF 2.0 helps translate cybersecurity language into that general risk language. NIST resources named in Section 5.2 include the ERM Quick-Start Guide, IR 8286 and 8286A–D, SP 800-221 and SP 800-221A.

?? What does integrating cyber risk into ERM let executives do?
+ Compare cyber risk with financial, legal and operational risk in one view
- Ignore cyber risk
- Skip the risk register
=> Common risk language lets the board prioritize across all risk types.

## Integrating with other risk programmes
@learn How the CSF connects to privacy, supply chain and emerging technology risk.
@why Real organizations run several risk programmes at once. The CSF is meant to plug into them.
@nist 17 | Privacy risks: While cybersecurity and privacy are independent disciplines
@nist 18 | Supply chain risks
@nist 19 | Risks from emerging technologies
@intro Cybersecurity isn't the only risk programme. This lesson maps the CSF to privacy, supply chain, AI and other NIST frameworks.
@relate Section 5.2 (PDF pages 16 to 19) names the NIST resources for each programme, and Fig. 6 shows how cybersecurity and privacy risks overlap.

### Programmes and their NIST resources

| Programme | NIST resource named in CSF 2.0 |
| --- | --- |
| Cybersecurity risk management and assessment | SP 800-37 (RMF), SP 800-30, SP 800-53 |
| Privacy | NIST Privacy Framework, PRAM |
| Supply chain | SP 800-161r1 (C-SCRM) and the GV.SC Category |
| Emerging technology (AI) | NIST AI RMF |

?? Which CSF 2.0 Category links cybersecurity outcomes with supply chain risk management?
+ GV.SC
- ID.AM
- RS.CO
=> Section 5.2 names GV.SC as the connection between pure cybersecurity outcomes and C-SCRM.

### Cybersecurity versus privacy

:::figure 6
The overlap in the middle is a "cybersecurity-related privacy event", such as a breach of personal data.
:::

:::key
Cybersecurity and privacy overlap but are not the same (Fig. 6). A data breach is both. But privacy problems can also arise from data processing that has nothing to do with a security incident.
:::

?? An app collects more personal data than it needs, but nothing is breached. Is this a cybersecurity incident?
- Yes, always
+ No, it is a privacy risk that arises from data processing, not a security incident
=> Fig. 6: privacy risks can arise without any cybersecurity incident.

