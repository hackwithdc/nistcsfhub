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
You can pass an audit and still be breached (Target was PCI DSS compliant). Compliance is a minimum; risk drives real security.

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

:::venn GRC: three disciplines, one system
Governance | direction and accountability
Risk | what could go wrong and what to do
Compliance | meeting rules and proving it
= GRC
:::

| Letter | Question it answers |
| --- | --- |
| **G**overnance | Who sets direction, decides and is accountable? |
| **R**isk | What could stop us reaching our objectives, and what do we do about it? |
| **C**ompliance | Are we meeting the laws, regulations, contracts and internal policies that apply to us? |

:::key
**[[GRC]]** is an integrated approach that aligns governance, risk management and compliance so the organization reaches its objectives, deals with uncertainty and acts with integrity. The point of the "integrated" part: one set of policies, one view of risk, one body of evidence, instead of three teams doing the same work three ways.
:::

## Compliance is not the same as security
@learn Why passing an audit is not the same as being secure.
@why The CSF is voluntary and risk-based, which is a different mindset from checklist compliance.
@nist GV.OC-03
@nist 7 | The CSF should be used in conjunction with other resources

Compliance shows you meet a defined requirement. Security is about actually managing risk. You can be compliant and still be breached, and you can be secure in ways no regulation asks for. Good GRC uses compliance as a floor, and risk to decide what more is needed.

?? An organization passes its annual audit and is breached a month later. What does this show?
- The audit was certainly fraudulent
+ Compliance with requirements does not guarantee security
- Breaches cannot happen to compliant companies
=> Audits check specific requirements at a point in time. Risk changes continuously.

## Frameworks, standards, regulations, policies
@learn The difference between laws, standards, frameworks and internal policies.
@why CSF Informative References map the CSF to standards such as ISO/IEC 27001 and SP 800-53. You need this vocabulary to use them.
@nist 14 | Informative References are mappings

:::stack From outside rules to daily steps
Laws and regulations | Must follow: DPDP Act, RBI, CERT-In directions
Standards and frameworks | Chosen or contracted: ISO 27001, PCI DSS, NIST CSF
Internal policies | ABC's own rules, approved by leadership
Standards and procedures | How each policy is carried out, step by step
Evidence | Records that prove it happened
:::

| Type | What it is | Examples |
| --- | --- | --- |
| Law / regulation | Mandatory, enforced by an authority | GDPR, India's DPDP Act 2023, HIPAA |
| Contract | Mandatory because you signed it | PCI DSS via your card processor, customer security clauses |
| Standard | Detailed requirements, often certifiable | ISO/IEC 27001, PCI DSS |
| Framework | Structured guidance you adapt | **NIST CSF 2.0**, COBIT |
| Control catalog | A library of specific controls | NIST SP 800-53, CIS Controls |
| Internal policy | Your own rules | ABC's Acceptable Use Policy |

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

:::stack The three lines model
Governing body (board) | Accountable to stakeholders; oversees everything below
Third line: internal audit | Independent assurance that lines 1 and 2 work
Second line: risk, compliance, security governance | Sets frameworks, advises, monitors
First line: business and IT teams | Own and manage risk every day
:::

Many organizations organize GRC roles in three lines:

| Line | Who | Role |
| --- | --- | --- |
| First line | Business and IT teams | Own and manage risk day to day |
| Second line | Risk, compliance, security governance | Set frameworks, advise, monitor the first line |
| Third line | Internal audit | Independent assurance to the board |

## Evidence: the language of GRC
@learn What counts as good evidence and why GRC runs on it.
@why For every CSF outcome you will be asked to prove it. Evidence is how.
@nist 12 | 3. Create the Organizational Profile

GRC runs on evidence. A policy, a configuration screenshot, a training record, a log, a risk register entry, a test report. When you study a CSF Subcategory, always ask: **"What evidence would show this outcome is achieved?"** That habit is what turns reading the CSF into doing GRC.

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

You now have the foundations: organizations, governance, risk, risk management, cybersecurity and GRC. Next you learn the CSF's own vocabulary, then read the document itself, then go deep into each Function.
