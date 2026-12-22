---
id: 11
title: PROTECT (PR)
level: core
function: PR
minutes: 40
summary: The safeguards. Identity and access, training, data security, platform security and resilient infrastructure.
---
:::sheet
### What PROTECT is for
NIST: **safeguards to manage the organization's cybersecurity risks are used**. Most of the classic "security controls" live here.

### The 5 Categories, 22 outcomes
| ID | Category | Think of it as | # |
| --- | --- | --- | --- |
| PR.AA | Identity Management, Authentication, and Access Control | Right person, proven, with the right access | 6 |
| PR.AT | Awareness and Training | Staff and specialists know their part | 2 |
| PR.DS | Data Security | Protect data at rest, in transit, in use; back it up | 4 |
| PR.PS | Platform Security | Configure, patch, log and harden hardware and software | 6 |
| PR.IR | Technology Infrastructure Resilience | Segmented, protected, resilient, enough capacity | 4 |

### Evidence an auditor expects
Access reviews · MFA coverage report · training completion records · encryption settings · backup test results · patch compliance report · hardening baselines · network diagrams.
:::

## What PROTECT covers
@learn What PROTECT covers: identity, training, data, platforms and infrastructure.
@why Most technical security controls live in PROTECT, so it's where most audit evidence comes from.
@nist 9 | PROTECT (PR) — Safeguards
@intro PROTECT is where most security controls live: access, training, data protection, platforms and infrastructure. See the five Categories as layers before going into each.
@relate PROTECT is the third Function in Appendix A (PDF page 24). Section 2 says it secures assets "to prevent or lower the likelihood and impact of adverse cybersecurity events, as well as to increase the likelihood and impact of taking advantage of opportunities".

### Five layers of safeguards

:::stack PROTECT's five layers of safeguards
Identity and access (PR.AA) | Who gets in, proven and limited
People (PR.AT) | Awareness and specialist training
Data (PR.DS) | Encryption, integrity, backups
Platforms (PR.PS) | Configuration, patching, logging, secure software
Infrastructure (PR.IR) | Segmentation, resilience, capacity
:::

?? Security awareness training for staff belongs to which PROTECT Category?
- PR.AA
+ PR.AT Awareness and Training
- PR.PS
=> PR.AT covers both general awareness and specialized role training.

### What NIST says PROTECT covers

NIST: "Once assets and risks are identified and prioritized, PROTECT supports the ability to secure those assets to prevent or lower the likelihood and impact of adverse cybersecurity events". It covers "identity management, authentication, and access control; awareness and training; data security; platform security ... and the resilience of technology infrastructure."

?? What does PROTECT do, in NIST's words?
+ Secures assets to prevent or lower the likelihood and impact of adverse events
- Finds attacks after they happen
- Restores systems after an incident
=> Finding attacks is DETECT; restoring is RECOVER.

### How it connects

:::key
Module 05 (CIA triad, least privilege, MFA, backups, defence in depth) is the background for this Function.
:::

?? Logging is often thought of as detection. Which PROTECT Subcategory makes sure logs exist in the first place?
- DE.CM-09
+ PR.PS-04
- RS.AN-07
=> PR.PS-04: "Log records are generated and made available for continuous monitoring." DETECT then uses them.
