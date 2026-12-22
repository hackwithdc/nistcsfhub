---
id: 14
title: RECOVER (RC)
level: core
function: RC
minutes: 20
summary: Restoring assets and operations after an incident, and communicating about it.
---
:::sheet
### What RECOVER is for
NIST: **assets and operations affected by a cybersecurity incident are restored**.

### The 2 Categories, 8 outcomes
| ID | Category | Think of it as | # |
| --- | --- | --- | --- |
| RC.RP | Incident Recovery Plan Execution | Restore in priority order, verify backups, confirm "normal" | 6 |
| RC.CO | Incident Recovery Communication | Tell people about progress, publicly when needed | 2 |

### Evidence an auditor expects
Recovery plan with priorities · RTO and RPO targets · backup integrity checks · restore test results · end-of-incident sign-off · public statements.

### Key terms
**RTO** = how fast you must be back. **RPO** = how much data you can afford to lose (measured in time).
:::

## What RECOVER covers
@learn What RECOVER covers: running the recovery plan and communicating.
@why Recovery is a business capability. The Maersk case study shows why.
@nist 9 | RECOVER (RC) — Assets and operations
@intro RECOVER brings the organization back to normal after an incident, safely and in the right order, and keeps people informed while it happens.
@relate RECOVER is the last Function in Appendix A (PDF page 28). Section 2 says it "supports the timely restoration of normal operations to reduce the effects of cybersecurity incidents and enable appropriate communication during recovery efforts".

### Recovering step by step

:::flow Recovering from an incident
Start the plan (RC.RP-01) | Once triggered by RESPOND
Prioritize | Restore what the mission needs first
Verify backups | Check integrity before restoring
Restore and check | Confirm systems are clean and working
Declare the end | Document and close the incident
Communicate (RC.CO) | Tell stakeholders and the public what happened
:::

?? When is the recovery plan started?
- Before any incident, every morning
+ Once it is triggered from the incident response process
- Only after the lessons-learned meeting
=> RC.RP-01: the recovery portion of the plan is executed once initiated from the response process.

### What NIST says, and why it's more than backups

NIST: "RECOVER supports the timely restoration of normal operations to reduce the effects of cybersecurity incidents and enable appropriate communication during recovery efforts."

:::note
Recovery is not only "restore from backup". It includes choosing what to restore first (RC.RP-02), verifying backups are clean (RC.RP-03), confirming restored systems are trustworthy (RC.RP-05), formally ending the recovery (RC.RP-06) and telling people what is happening (RC.CO).
:::

?? Why verify a backup before restoring from it?
- To make restoration faster
+ Because the backup may itself be corrupted or contain the attacker's malware
- It is only needed for paper records
=> RC.RP-03 exists because restoring a compromised backup restarts the incident.
