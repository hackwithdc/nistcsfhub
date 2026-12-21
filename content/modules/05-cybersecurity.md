---
id: 05
title: Cybersecurity Fundamentals
level: foundations
minutes: 30
summary: The core ideas the CSF assumes you already know: the CIA triad, identity and access, defence in depth, the incident lifecycle and the vocabulary of attacks.
---
:::mindmap Cybersecurity fundamentals at a glance
Cybersecurity
  CIA triad
    Confidentiality | only the right people see it
    Integrity | it is accurate and unaltered
    Availability | it works when needed
  Data states
    At rest, in transit, in use
  Identity and access
    Identify, authenticate, authorize, account (IAAA)
    MFA, least privilege
  Threats
    Phishing, ransomware, DDoS, insiders, supply chain
  Controls
    Preventive, detective, corrective
    Administrative, technical, physical
  Defence in depth
    Many layers, no single point of failure
  Incidents
    Prepare → detect → contain → recover → learn
  Resilience
    Backups: 3-2-1, tested restores
:::

:::sheet
### The CIA triad, with an attack against each
| Goal | Broken by | Protected by |
| --- | --- | --- |
| Confidentiality | Data leak, eavesdropping | Encryption, access control |
| Integrity | Tampering, fraud | Hashes, signatures, change control |
| Availability | Ransomware, DDoS, outage | Backups, redundancy, DDoS protection |

### Access in four words
**Identify** (who are you?) → **Authenticate** (prove it) → **Authorize** (what may you do?) → **Account** (log what you did).

### Controls: two ways to classify
- By **purpose**: preventive (stop it), detective (spot it), corrective (fix it). Also deterrent and compensating.
- By **type**: administrative (policy, training), technical (MFA, firewall), physical (locks, guards).

### Backups: 3-2-1
3 copies, on 2 kinds of media, 1 off-site (ideally offline or immutable). An untested backup is a hope, not a control.

### Where it lands in the CSF
PROTECT (PR) holds most safeguards. DETECT (DE), RESPOND (RS) and RECOVER (RC) cover the incident lifecycle.
:::

## The CIA triad
@learn Confidentiality, integrity and availability: the three goals every security control serves.
@why The CSF itself refers to the confidentiality, integrity and availability of data, for example in PR.DS.
@nist PR.DS-01
@nist 18 | loss of the confidentiality, integrity, and availability of individuals

:::venn The CIA triad: security is the overlap
Confidentiality | only authorized people can read it
Integrity | nobody can change it without being noticed
Availability | it is there when people need it
= Secure
:::

Almost every security goal protects one of three properties of information:

| Property | Meaning | If it fails at ABC |
| --- | --- | --- |
| [[confidentiality]] | Only authorized people can see it | Customer data leaks online |
| [[integrity]] | It is accurate and has not been changed without authorization | An attacker changes bank details on invoices |
| [[availability]] | It is there when needed | The payment portal is down for a day |

:::key
The CSF uses this language directly. PR.DS-01, PR.DS-02 and PR.DS-10 protect "the confidentiality, integrity, and availability" of data at rest, in transit and in use.
:::

?? Ransomware encrypts ABC's file server so staff cannot open files. Which property is most directly hit?
- Confidentiality
- Integrity
+ Availability
=> The data still exists but cannot be used. Modern ransomware often also steals data, which hits confidentiality too.

## Data states
@learn How data at rest, in transit and in use need different protection.
@why PR.DS has one outcome for each data state, so this maps one-to-one.
@nist PR.DS-01
@nist PR.DS-02
@nist PR.DS-10

:::flow Data moves through three states, each needing its own protection
At rest | Stored on disks, databases, backups → disk and database encryption, access control
In transit | Moving over networks → TLS, VPN, secure email
In use | Being processed in memory → access control, endpoint protection, screen locks
:::

| State | Meaning | Typical protection |
| --- | --- | --- |
| At rest | Stored on disk, in a database, on backup | Encryption, access control |
| In transit | Moving across a network | TLS, VPN |
| In use | Being processed in memory | Access control, isolation, confidential computing |

## Identity, authentication and access
@learn How identity, authentication, authorization and accounting work together.
@why PR.AA is one of the most audited Categories. Stolen credentials cause a large share of breaches.
@nist PR.AA-01
@nist PR.AA-03
@nist PR.AA-05

:::flow IAAA: from login to audit trail
Identify | "I am priya@abc.in"
Authenticate | Password + phone prompt (MFA) proves it
Authorize | Role "Support" may read tickets, not payouts
Account | Every action is logged with her name and time
:::

| Term | Meaning |
| --- | --- |
| Identification | Claiming who you are (a username) |
| [[authentication]] | Proving it (password, token, fingerprint) |
| Authorization | What you are allowed to do once proven |
| [[MFA]] | Using two or more different factors: something you know, have or are |
| [[least privilege]] | Give only the access needed to do the job |

This is the PR.AA Category: "Access to physical and logical assets is limited to authorized users, services, and hardware". PR.AA-05 names least privilege and separation of duties.

?? A finance clerk has admin rights on every server "just in case". Which principle is broken?
+ Least privilege
- Availability
- Non-repudiation
=> Access should match the job. Extra rights increase the damage a mistake or a stolen account can do.

## Common attacks, in one line each
@learn The common attacks you'll meet in case studies and risk registers.
@why You can't assess likelihood (ID.RA-03) without knowing what threats look like.
@nist ID.RA-03
@nist DE.CM-01

| Attack | What happens |
| --- | --- |
| [[phishing]] | A fake message tricks someone into clicking, paying or giving credentials |
| [[ransomware]] | Malware encrypts or steals data and demands payment |
| Credential stuffing | Leaked passwords from one site are tried on others |
| Exploiting a vulnerability | Attackers use a known flaw in unpatched software |
| Supply chain attack | Attackers compromise a supplier to reach its customers |
| Insider threat | Someone with legitimate access misuses it, on purpose or by accident |
| DDoS | Traffic floods a service until it is unavailable |

## Controls: two ways to classify them
@learn How to classify controls by purpose (preventive, detective, corrective) and by type (administrative, technical, physical).
@why The CSF's Functions line up with these purposes: PROTECT prevents, DETECT detects, RESPOND and RECOVER correct.
@nist 9 | PROTECT (PR) — Safeguards
@nist 9 | DETECT (DE) — Possible cybersecurity attacks

Every control can be described by **what kind** it is and **what it does**. Interviewers and exams love this grid.

| | Preventive | Detective | Corrective |
| --- | --- | --- | --- |
| **Administrative** (policies, procedures, people) | Acceptable use policy, background checks | Access reviews, audits | Disciplinary process, retraining |
| **Technical** (technology) | MFA, firewalls, encryption | SIEM alerts, IDS, file integrity monitoring | Restoring from backup, patching after an incident |
| **Physical** | Locks, badge readers, guards | CCTV, alarms | Fire suppression, replacing damaged equipment |

You will also meet **deterrent** (warning banners), **compensating** (an alternative when the ideal control is not possible) and **recovery** controls.

:::key
The CSF Functions line up roughly with control purpose: PROTECT is mostly preventive, DETECT is detective, RESPOND and RECOVER are corrective and recovery. GOVERN is mostly administrative controls.
:::

?? A CCTV camera recording a server room is which type of control?
- Technical preventive
+ Physical detective
- Administrative corrective
=> It is physical, and it helps you notice (detect) what happened. Only a visible camera might also deter.

## Defence in depth
@learn Why you layer controls so no single failure lets an attacker through.
@why CSF outcomes span people, platforms, networks and data so that you build layers by design.
@nist PR.IR-01
@nist PR.PS-01

:::stack Defence in depth: an attacker must beat every layer
Policies, training and governance | People know the rules and spot phishing
Perimeter | Firewall, email filtering, DDoS protection
Network | Segmentation, VPN, intrusion detection
Endpoint | Patching, EDR, disk encryption
Application | Secure code, MFA, input validation
Data | Encryption, backups, least privilege
:::

No single control is enough. Layer them so one failure does not mean total failure: awareness training, email filtering, MFA, patching, endpoint protection, logging and monitoring, backups, an incident plan. The CSF's six Functions are, in a sense, defence in depth for the whole organization.

## Events, incidents and the response lifecycle
@learn The difference between an event, an adverse event and an incident, and the response lifecycle.
@why DETECT, RESPOND and RECOVER follow this lifecycle closely.
@nist DE.AE-08
@nist RS.MA-01
@nist 9 | RECOVER (RC) — Assets and operations

:::cycle The incident response lifecycle
Prepare | Plans, tools, contacts, training
Detect and analyze | Spot it, confirm it, size it
Contain | Stop it spreading
Eradicate and recover | Remove the cause, restore service
Lessons learned | Fix the root cause, update plans
:::

| Term | Meaning |
| --- | --- |
| Event | Anything observable that happens (a login, an alert) |
| Adverse event | An event with a possible negative effect |
| [[incident]] | An occurrence that actually or potentially jeopardizes the CIA of information or systems, or violates policy |
| [[indicator of compromise]] | Evidence that a system may have been breached (strange IP, known malware hash) |

The response lifecycle (from NIST's incident response guidance) is roughly: **prepare → detect and analyze → contain, eradicate and recover → learn lessons**. In CSF 2.0 these map to DETECT (DE), RESPOND (RS) and RECOVER (RC), with preparation spread across GOVERN, IDENTIFY and PROTECT.

?? In CSF 2.0, the outcome "Incidents are declared when adverse events meet the defined incident criteria" belongs to which Function?
- RESPOND
+ DETECT
- RECOVER
=> It is DE.AE-08. Deciding that something *is* an incident is the end of detection and the trigger for response.

## Backups and resilience
@learn Why backups, tested restores and resilience are what save organizations in practice.
@why PR.DS-11 and RC.RP-03 are often the difference between a bad week and bankruptcy.
@nist PR.DS-11
@nist RC.RP-03

:::stack The 3-2-1 backup rule
3 copies | The live data plus two backups
2 different media | For example disk and cloud object storage
1 off-site | Offline or immutable, out of ransomware's reach
Tested restores | Practise restoring, and time it
:::

Backups are useless unless they are protected and tested. CSF 2.0 says it twice: PR.DS-11 "Backups of data are created, protected, maintained, and tested" and RC.RP-03 "The integrity of backups and other restoration assets is verified before using them for restoration."
