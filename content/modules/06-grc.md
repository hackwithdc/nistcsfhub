---
id: 06
title: GRC Fundamentals
level: foundations
minutes: 25
summary: Governance, Risk and Compliance working as one system, and where frameworks like the NIST CSF fit next to standards, regulations and audits.
---
:::mindmap GRC at a glance
GRC
  Governance
    Direction, roles, policy, oversight
  Risk
    Identify, assess, respond, monitor
  Compliance
    Laws, regulations, contracts, standards
  Tools
    Frameworks: NIST CSF, ISO 27001, CIS Controls
    Policies, standards, procedures
  Three lines
    1st: business and IT own risk
    2nd: risk and compliance oversee
    3rd: internal audit assures
  Evidence
    Documents, records, logs, screenshots
:::

:::sheet
### In one sentence
GRC is one system: **governance** sets direction, **risk** management decides where to spend effort, **compliance** proves you meet external and internal rules.

### Compliance ≠ security
You can pass an audit and still be breached: Target was certified PCI DSS compliant in September 2013, weeks before its breach ([US Senate report](https://www.commerce.senate.gov/services/files/24d3c229-4f2f-405d-b8db-a3a67f183883)). Compliance is a minimum; risk drives real security.

### The document hierarchy
| Type | Mandatory? | Example |
| --- | --- | --- |
| Regulation / law | Yes, by law | DPDP Act 2023, RBI directions |
| Standard | If you adopt or contract to it | ISO/IEC 27001, PCI DSS |
| Framework | Voluntary guidance | NIST CSF 2.0 |
| Policy | Yes, internally | ABC Access Control Policy |
| Procedure | Yes, how-to | Joiner-mover-leaver steps |

### Evidence
If it isn't written down, it didn't happen. Good evidence is **dated, specific, attributable and complete**.
:::

## What GRC means
@learn What governance, risk and compliance mean together, and how the CSF fits.
@why GRC roles use the CSF as a common language between executives, managers and practitioners.
@nist 7 | Communicate: Provide a common language
@intro GRC is the job family this course prepares you for. This lesson explains what each letter does and why they work best as one system.
@relate The CSF is a natural GRC tool. Section 1 says it helps organizations "understand, assess, prioritize, and communicate" cybersecurity risk and provides "a common language". GOVERN covers the G, IDENTIFY's risk assessment and GV.RM cover the R, and GV.OC-03 (legal, regulatory and contractual requirements) covers the C.

### Three disciplines, one system

:::venn GRC: three disciplines, one system
Governance | direction and accountability
Risk | what could go wrong and what to do
Compliance | meeting rules and proving it
= GRC
:::

?? In the diagram, what sits where all three circles overlap?
- Compliance
+ GRC, the integrated approach
- Risk
=> GRC is the overlap: one joined-up view of direction, risk and rules.

### What each letter asks

| Letter | Question it answers |
| --- | --- |
| **G**overnance | Who sets direction, decides and is accountable? |
| **R**isk | What could stop us reaching our objectives, and what do we do about it? |
| **C**ompliance | Are we meeting the laws, regulations, contracts and internal policies that apply to us? |

?? "Are we meeting the laws and contracts that apply to us?" is the question of which letter?
- G
- R
+ C
=> Compliance is about meeting external and internal requirements, and proving it.

### Why "integrated" matters

:::key
**[[GRC]]** is an integrated approach that aligns governance, risk management and compliance so the organization reaches its objectives, deals with uncertainty and acts with integrity. The point of the "integrated" part: one set of policies, one view of risk, one body of evidence, instead of three teams doing the same work three ways.
:::

?? What is the main benefit of integrating governance, risk and compliance?
- More separate reports for the board
+ One set of policies, one view of risk and one body of evidence instead of duplicated work
- Fewer people need to know about risk
=> Integration removes duplication and gives leadership one consistent picture.

## Compliance is not the same as security
@learn Why passing an audit is not the same as being secure.
@why The CSF is voluntary and risk-based, which is a different mindset from checklist compliance.
@nist GV.OC-03
@nist 7 | The CSF should be used in conjunction with other resources
@intro Passing an audit feels like being secure, but it isn't the same thing. This lesson explains the difference and how good GRC uses both.
@relate GV.OC-03 asks that legal, regulatory and contractual requirements are understood and managed, which is compliance. But the rest of the Core is risk-based: NIST says the CSF "should be used in conjunction with other resources" to manage risk. Compliance is the floor; your Target Profile decides what more you need.

### Compliance as a floor, risk as the guide

Compliance shows you meet a defined requirement. Security is about actually managing risk. You can be compliant and still be breached, and you can be secure in ways no regulation asks for. Good GRC uses compliance as a floor, and risk to decide what more is needed.

| | Compliance | Security (risk-based) |
| --- | --- | --- |
| Question | Do we meet the requirement? | Is our risk within appetite? |
| Driven by | Laws, contracts, standards | Threats, assets, objectives |
| Timing | Point in time (the audit) | Continuous |
| Proof | Audit report, certificate | Metrics, tests, incident history |

?? Which question is a risk-based security question rather than a compliance question?
- Do we have a signed access control policy?
+ Is our ransomware risk within the tolerance the board set?
- Did we pass the PCI DSS audit?
=> It asks about actual risk against appetite. The others check whether a requirement is met.

?? An organization passes its annual audit and is breached a month later. What does this show?
- The audit was certainly fraudulent
+ Compliance with requirements does not guarantee security
- Breaches cannot happen to compliant companies
=> Audits check specific requirements at a point in time. Risk changes continuously.

## Frameworks, standards, regulations, policies
@learn The difference between laws, standards, frameworks and internal policies.
@why CSF Informative References map the CSF to standards such as ISO/IEC 27001 and SP 800-53. You need this vocabulary to use them.
@nist 14 | Informative References are mappings
@intro Laws, standards, frameworks, catalogues and policies are all "rules", but they work very differently. This lesson sorts them out and shows where the CSF fits.
@relate Section 4 of the CSF explains Informative References: "mappings that indicate relationships between the Core and various standards, guidelines, regulations, and other content". That is how one CSF outcome links to ISO 27001 clauses or SP 800-53 controls, so this vocabulary is what lets you use them.

### From outside rules to daily steps

:::stack From outside rules to daily steps
Laws and regulations | Must follow: DPDP Act, RBI, CERT-In directions
Standards and frameworks | Chosen or contracted: ISO 27001, PCI DSS, NIST CSF
Internal policies | ABC's own rules, approved by leadership
Standards and procedures | How each policy is carried out, step by step
Evidence | Records that prove it happened
:::

?? Which layer in the diagram is mandatory by law?
+ Laws and regulations, such as the DPDP Act
- Standards and frameworks
- Internal procedures
=> Laws are enforced by authorities. Standards and frameworks are chosen or contracted.

### Six kinds of "rules"

| Type | What it is | Examples |
| --- | --- | --- |
| Law / regulation | Mandatory, enforced by an authority | GDPR, India's DPDP Act 2023, HIPAA |
| Contract | Mandatory because you signed it | PCI DSS via your card processor, customer security clauses |
| Standard | Detailed requirements, often certifiable | ISO/IEC 27001, PCI DSS |
| Framework | Structured guidance you adapt | **NIST CSF 2.0**, COBIT |
| Control catalog | A library of specific controls | NIST SP 800-53, CIS Controls |
| Internal policy | Your own rules | ABC's Acceptable Use Policy |

?? NIST SP 800-53 is best described as...
- A law
+ A control catalogue
- An internal policy
=> It is a library of specific controls. The CSF describes outcomes; SP 800-53 is one place to find controls that achieve them.

### Where the CSF fits

:::key
The NIST CSF is **voluntary guidance** that describes outcomes. It "does not prescribe how outcomes should be achieved" (CSF 2.0 Abstract). It is commonly used to organize everything else: you map your laws, standards and controls to CSF outcomes through [[Informative Reference]]s.
:::

?? Which statement about NIST CSF 2.0 is correct?
- It is a certification you can be audited against like ISO 27001
+ It describes outcomes and leaves the choice of controls to the organization
- It applies only to US federal agencies
=> The CSF is outcome-based and voluntary, and is designed for organizations of any size, sector or country.

## The three lines model
@learn How the first, second and third lines split risk ownership, oversight and assurance.
@why It shows who in an organization would own, monitor and audit each CSF outcome.
@nist GV.RR-02
@nist GV.OV-01
@intro Who owns risk, who checks it and who gives independent assurance? The three lines model is the standard answer.
@relate GV.RR-02 asks that roles, responsibilities and authorities are established, communicated, understood and enforced, and GV.OV asks for oversight of results. The three lines model is a common way to organize exactly those roles for every CSF outcome: someone owns it, someone monitors it, someone audits it.

### The model in one picture

:::stack The three lines model
Governing body (board) | Accountable to stakeholders; oversees everything below
Third line: internal audit | Independent assurance that lines 1 and 2 work
Second line: risk, compliance, security governance | Sets frameworks, advises, monitors
First line: business and IT teams | Own and manage risk every day
:::

?? Which line gives the board independent assurance?
- First line
- Second line
+ Third line, internal audit
=> Internal audit is independent of the teams it checks, which is what makes its assurance valuable.

### Who sits in each line

Many organizations organize GRC roles in three lines:

| Line | Who | Role |
| --- | --- | --- |
| First line | Business and IT teams | Own and manage risk day to day |
| Second line | Risk, compliance, security governance | Set frameworks, advise, monitor the first line |
| Third line | Internal audit | Independent assurance to the board |

?? ABC's IT team runs the quarterly access reviews. Which line are they?
+ First line
- Second line
- Third line
=> They own and operate the control day to day.

?? ABC's GRC team writes the access review standard and checks that IT follows it. Which line?
- First line
+ Second line
- Third line
=> The second line sets frameworks, advises and monitors the first line.

## Evidence: the language of GRC
@learn What counts as good evidence and why GRC runs on it.
@why For every CSF outcome you will be asked to prove it. Evidence is how.
@nist 12 | 3. Create the Organizational Profile
@intro In GRC, if it isn't evidenced, it didn't happen. This lesson shows what good evidence looks like for a CSF outcome.
@relate When you create a Profile, Section 3.1 says to "determine what types of information the Profile should include" and document it. In practice that information is evidence. Each Core lesson in this course lists the evidence an auditor would ask for, outcome by outcome.

### What counts as evidence

GRC runs on evidence. A policy, a configuration screenshot, a training record, a log, a risk register entry, a test report. When you study a CSF Subcategory, always ask: **"What evidence would show this outcome is achieved?"** That habit is what turns reading the CSF into doing GRC.

?? Which piece of evidence is strongest?
- "We always do access reviews," said by the IT manager
+ A dated access review report with the reviewer's sign-off and tickets for removed accounts
- A plan to start access reviews next year
=> Good evidence is dated, specific, attributable and complete. A verbal claim or a plan proves nothing yet.

### One outcome, three pieces of evidence

:::example ABC Technologies
Outcome GV.PO-01: "Policy for managing cybersecurity risks is established based on organizational context, cybersecurity strategy, and priorities and is communicated and enforced." Evidence could be: an approved Information Security Policy signed by the CEO, an intranet page with read-acknowledgements from staff, and disciplinary records showing the policy is enforced.
:::

?? Which is the best evidence that PR.AT-01 (staff awareness and training) is achieved?
- A slide deck saved on a shared drive
+ Training completion records plus phishing simulation results over time
- An email saying "please do your training"
=> The deck proves content exists; completion and behaviour data show the outcome.

## Where you go from here
@learn How the foundations connect to the CSF modules ahead.
@why You now have the vocabulary the CSF assumes. From here on we read NIST's own text.
@nist 6 | 1. Cybersecurity Framework (CSF) Overview
@intro You've finished the foundations. This short lesson shows how they connect to the CSF modules ahead.
@relate From module 07 on, you read NIST's own words. Section 1 of the CSF opens with the three components (Core, Profiles, Tiers). Everything you learned so far is the background that section assumes.

### Your foundations, and what comes next

You now have the foundations: organizations, governance, risk, risk management, cybersecurity and GRC. Next you learn the CSF's own vocabulary, then read the document itself, then go deep into each Function.

| You learned | You'll use it in |
| --- | --- |
| Organizations and objectives | GV.OC, and scoping Profiles (module 15) |
| Governance | The GOVERN Function (module 09) |
| Risk and risk management | IDENTIFY's ID.RA (module 10), GV.RM, Tiers (module 16) |
| Cybersecurity basics | PROTECT, DETECT, RESPOND, RECOVER (modules 11–14) |
| GRC and evidence | Every Core lesson, case studies and the capstone |

?? Which module will use what you learned about risk appetite and tolerance most directly?
+ GOVERN (GV.RM)
- RECOVER (RC.CO)
- Online resources
=> GV.RM-02 asks for risk appetite and tolerance statements.
