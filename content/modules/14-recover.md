---
id: 14
title: RECOVER (RC)
level: core
function: RC
minutes: 20
summary: Restoring assets and operations after an incident, and communicating about it.
---

## What RECOVER covers

NIST: "RECOVER supports the timely restoration of normal operations to reduce the effects of cybersecurity incidents and enable appropriate communication during recovery efforts."

:::note
Recovery is not only "restore from backup". It includes choosing what to restore first (RC.RP-02), verifying backups are clean (RC.RP-03), confirming restored systems are trustworthy (RC.RP-05), formally ending the recovery (RC.RP-06) and telling people what is happening (RC.CO).
:::

?? Why verify a backup before restoring from it?
- To make restoration faster
+ Because the backup may itself be corrupted or contain the attacker's malware
- It is only needed for paper records
=> RC.RP-03 exists because restoring a compromised backup restarts the incident.
