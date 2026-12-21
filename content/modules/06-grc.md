---
id: 06
title: GRC Fundamentals
level: foundations
minutes: 25
summary: Governance, Risk and Compliance working as one system, and where frameworks like the NIST CSF fit next to standards, regulations and audits.
---

## What GRC means

| Letter | Question it answers |
| --- | --- |
| **G**overnance | Who sets direction, decides and is accountable? |
| **R**isk | What could stop us reaching our objectives, and what do we do about it? |
| **C**ompliance | Are we meeting the laws, regulations, contracts and internal policies that apply to us? |

:::key
**[[GRC]]** is an integrated approach that aligns governance, risk management and compliance so the organization reaches its objectives, deals with uncertainty and acts with integrity. The point of the "integrated" part: one set of policies, one view of risk, one body of evidence, instead of three teams doing the same work three ways.
:::

## Compliance is not the same as security

Compliance shows you meet a defined requirement. Security is about actually managing risk. You can be compliant and still be breached, and you can be secure in ways no regulation asks for. Good GRC uses compliance as a floor, and risk to decide what more is needed.

?? An organization passes its annual audit and is breached a month later. What does this show?
- The audit was certainly fraudulent
+ Compliance with requirements does not guarantee security
- Breaches cannot happen to compliant companies
=> Audits check specific requirements at a point in time. Risk changes continuously.

## Frameworks, standards, regulations, policies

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

Many organizations organize GRC roles in three lines:

| Line | Who | Role |
| --- | --- | --- |
| First line | Business and IT teams | Own and manage risk day to day |
| Second line | Risk, compliance, security governance | Set frameworks, advise, monitor the first line |
| Third line | Internal audit | Independent assurance to the board |

## Evidence: the language of GRC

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

You now have the foundations: organizations, governance, risk, risk management, cybersecurity and GRC. Next you learn the CSF's own vocabulary, then read the document itself, then go deep into each Function.
