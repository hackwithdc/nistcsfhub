---
id: 13
title: RESPOND (RS)
level: core
function: RS
minutes: 25
summary: Taking action on a detected incident: manage it, analyze it, communicate about it and contain it.
---
:::sheet
### What RESPOND is for
NIST: **actions regarding a detected cybersecurity incident are taken**.

### The 4 Categories, 13 outcomes
| ID | Category | Think of it as | # |
| --- | --- | --- | --- |
| RS.MA | Incident Management | Run the plan: triage, prioritize, escalate | 5 |
| RS.AN | Incident Analysis | Find root cause, preserve evidence, record actions | 4 |
| RS.CO | Incident Response Reporting and Communication | Tell stakeholders, regulators and partners | 2 |
| RS.MI | Incident Mitigation | Contain and eradicate | 2 |

### Evidence an auditor expects
Incident response plan · incident tickets with timelines · forensic chain-of-custody records · regulator notifications (CERT-In expects reports within 6 hours) · post-incident reviews.
:::

## What RESPOND covers
@learn What RESPOND covers: managing, analysing, communicating and mitigating incidents.
@why How you respond in the first hours decides how bad an incident gets.
@nist 9 | RESPOND (RS) — Actions regarding
@intro Once an incident is declared, RESPOND takes over: manage it, analyze it, communicate about it and contain it. Follow one incident through the whole Function.
@relate RESPOND is the fifth Function in Appendix A (PDF page 27). Section 2 says it "supports the ability to contain the effects of cybersecurity incidents", covering "incident management, analysis, mitigation, reporting, and communication".

### One incident through RESPOND

:::flow One incident through RESPOND
Manage (RS.MA) | Execute the plan, triage, categorize, escalate
Analyze (RS.AN) | Root cause, evidence preserved, magnitude estimated
Communicate (RS.CO) | Notify stakeholders and authorities
Mitigate (RS.MI) | Contain, then eradicate
Hand to RECOVER | Restore operations
:::

?? What is the first RESPOND step after an incident is declared?
+ Execute the incident response plan (RS.MA-01)
- Restore from backup
- Write the lessons-learned report
=> RS.MA-01 starts the response. Restoring is RECOVER.

### What NIST says RESPOND covers

NIST: "RESPOND supports the ability to contain the effects of cybersecurity incidents. Outcomes within this Function cover incident management, analysis, mitigation, reporting, and communication."

?? Telling regulators about a breach falls under which RESPOND Category?
- RS.MA
+ RS.CO Incident Response Reporting and Communication
- RS.MI
=> RS.CO-02 covers notifying internal and external stakeholders.

### Worked example: ABC Technologies

:::example ABC Technologies
At 02:10 an alert shows mass downloads from the customer database (DE.CM). The analyst confirms it and declares an incident (DE.AE-08). The incident response plan is executed (RS.MA-01), the incident is triaged, categorized and escalated (RS.MA-02 to 04), evidence is preserved (RS.AN-06, 07), the compromised account is disabled (RS.MI-01), regulators and customers are notified as required (RS.CO-02).
:::

?? Disabling a compromised account to stop further damage is an example of...
+ RS.MI-01 Incidents are contained
- RS.MI-02 Incidents are eradicated
- RC.RP-05 Restored assets are verified
=> Containment stops the spread. Eradication removes the cause, for example the attacker's malware and persistence.
