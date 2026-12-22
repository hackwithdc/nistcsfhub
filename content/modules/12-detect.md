---
id: 12
title: DETECT (DE)
level: core
function: DE
minutes: 25
summary: Finding and analyzing possible attacks and compromises, from monitoring to declaring an incident.
---
:::sheet
### What DETECT is for
NIST: **possible cybersecurity attacks and compromises are found and analyzed**.

### The 2 Categories, 11 outcomes
| ID | Category | Think of it as | # |
| --- | --- | --- | --- |
| DE.CM | Continuous Monitoring | Watch networks, people, suppliers, devices for anomalies | 5 |
| DE.AE | Adverse Event Analysis | Correlate, understand impact, declare incidents | 6 |

### Evidence an auditor expects
Log source list in the SIEM · alert rules and tuning records · SOC runbooks · examples of triaged alerts · incident declaration criteria.

### Key idea
DETECT ends when an adverse event is **declared an incident** (DE.AE-08). From there RESPOND takes over.
:::

## What DETECT covers
@learn What DETECT covers: continuous monitoring and adverse event analysis.
@why Attackers often stay unnoticed for weeks. DETECT is about shrinking that time.
@nist 9 | DETECT (DE) — Possible cybersecurity attacks
@intro No protection is perfect, so you need to notice when something goes wrong. DETECT turns raw signals into a decision: is this an incident?
@relate DETECT is the fourth Function in Appendix A (PDF page 26). Section 2 says it "enables the timely discovery and analysis of anomalies, indicators of compromise, and other potentially adverse events".

### From signal to incident

:::flow From raw signal to declared incident
Monitor (DE.CM) | Networks, people, suppliers, devices and services are watched
Alert | Something looks unusual
Analyze (DE.AE) | Correlate sources, estimate impact and scope
Declare | It meets the incident criteria (DE.AE-08), hand over to RESPOND
:::

?? In the flow, what has to happen before an incident is declared?
- Systems are restored
+ The alert is analyzed against the incident criteria
- Regulators are notified
=> DE.AE analysis decides whether the event meets the criteria.

### What NIST says, and its two Categories

NIST: "DETECT enables the timely discovery and analysis of anomalies, indicators of compromise, and other potentially adverse events that may indicate that cybersecurity attacks and incidents are occurring."

Two Categories: **Continuous Monitoring** (watch) and **Adverse Event Analysis** (make sense of what you see, and decide when it is an incident).

?? Which DETECT Category is about watching networks, people and devices?
+ DE.CM Continuous Monitoring
- DE.AE Adverse Event Analysis
=> DE.AE makes sense of what DE.CM sees.

?? Which Subcategory is the hand-off from DETECT to RESPOND?
+ DE.AE-08 Incidents are declared when adverse events meet the defined incident criteria
- DE.CM-01 Networks are monitored
- RC.RP-01 The recovery plan is executed
=> Declaring an incident triggers RS.MA-01, executing the incident response plan.
