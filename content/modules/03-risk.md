---
id: 03
title: Risk Fundamentals
level: foundations
minutes: 25
summary: Risk is the possibility that uncertainty affects your objectives. Learn the building blocks every GRC conversation uses: threat, vulnerability, likelihood, impact.
---
:::mindmap The building blocks of risk
Risk
  Asset | what you value
    Data, systems, people, reputation
  Threat | what could cause harm
    Attackers, insiders, outages, disasters
  Vulnerability | the weakness
    Unpatched software, weak passwords, no backups
  Likelihood | how probable
  Impact | how bad
    Money, operations, legal, reputation
  Control | what reduces it
    Never to zero: residual risk remains
:::

:::sheet
### The formula
**Risk = a threat exploiting a vulnerability in an asset, weighted by likelihood × impact.**

### Five lines to remember
- A **threat** without a **vulnerability** cannot hurt you. A vulnerability with no **threat** is low risk.
- **Inherent risk** is before controls. **Residual risk** is what remains after them.
- Risk exists **before** anything goes wrong. An **incident** is risk that came true.
- Controls reduce likelihood (MFA) or impact (backups). They never make risk zero.
- Cyber risk is business risk: it hurts revenue, operations, legal standing and trust.

### Quick test
Unpatched server (vulnerability) + ransomware gang (threat) + payment database (asset) = high risk. Patch it and the residual risk drops.
:::

## What is risk?

:::key
**[[risk]]** is the possibility that an uncertain event affects the achievement of organizational objectives.
:::

Risk does not mean something bad has already happened. It means it **could** happen, and if it did, it would matter to what the organization is trying to achieve.

| Element | Meaning | ABC Technologies example |
| --- | --- | --- |
| Possibility | It may happen, but it is not certain | The payment portal may go down |
| Uncertainty | You cannot know for sure what will happen | No one can guarantee 100% uptime |
| Objectives | What is at stake | Revenue and customer trust |

?? ABC's customer database has never been breached. Is there a risk?
+ Yes, because a breach is possible and would affect objectives
- No, risk only exists after an incident
- Only if an attacker is attacking right now
=> Risk exists before an incident. If it only existed afterwards, there would be nothing to manage.

## Risk vs incident

| Situation | What it is |
| --- | --- |
| Attackers *might* access the database | A risk |
| Attackers *did* access the database | A security [[incident]] |
| ABC contains the attack and restores service | Incident response and recovery |

This maps straight onto the CSF: GOVERN and IDENTIFY deal with understanding risk, PROTECT reduces it, DETECT spots when it turns into an event, RESPOND and RECOVER deal with the incident.

## The building blocks

:::flow How a risk becomes damage
Threat | Ransomware gang looking for easy targets
exploits a Vulnerability | VPN server missing a 6-month-old patch
to reach an Asset | Customer payment database
causing Impact | Outage, ₹ losses, fines, lost trust
:::

| Term | Meaning | Example |
| --- | --- | --- |
| [[asset]] | Anything of value to the organization | Customer database, payment portal, staff, reputation |
| [[threat]] | Something that could cause harm | Criminal hackers, a flood, a careless insider |
| [[vulnerability]] | A weakness a threat could exploit | Unpatched server, weak passwords, no backups |
| [[likelihood]] | How probable it is that the threat exploits the weakness | High: the flaw is public and actively exploited |
| [[impact]] | How bad it would be if it happened | Severe: data leak, fines, lost customers |

:::key
A simple way to remember it: **risk is about a threat exploiting a vulnerability in an asset, judged by likelihood and impact.** CSF 2.0 says the same thing in ID.RA-05: "Threats, vulnerabilities, likelihoods, and impacts are used to understand inherent risk and inform risk response prioritization."
:::

?? An unpatched web server is a...
- Threat
+ Vulnerability
- Impact
=> It is a weakness. The threat is whoever or whatever could exploit it.

?? A ransomware gang targeting companies in your sector is a...
+ Threat
- Vulnerability
- Control
=> A threat is the source of potential harm.

## Controls reduce risk, they do not remove it

:::stack Inherent risk shrinks to residual risk, never to zero
Inherent risk | Before any controls: high
After patching | Fewer ways in
After MFA | Stolen passwords are not enough
After tested backups | Even if hit, recover in hours
Residual risk | What is left: accept it, or add more controls
:::

ABC adds MFA, access restrictions and security monitoring. These make unauthorized access harder and may reduce likelihood or impact. But attackers find new methods, people make mistakes, controls fail, and new threats appear.

| Term | Meaning |
| --- | --- |
| [[inherent risk]] | Risk before you consider your controls |
| [[residual risk]] | Risk left over after your controls |

:::note
No system is risk-free. The goal of risk management is not to guarantee nothing bad happens. It is to understand uncertainty and make informed decisions that protect objectives.
:::

?? After ABC implements MFA, does the risk of account takeover disappear?
- Yes, MFA stops all account takeover
+ No, it is reduced; some residual risk remains
- Risk increases because of MFA
=> Controls lower likelihood or impact. What remains is residual risk, which leadership must judge against its risk tolerance.

## Risk is not only a cyber problem

Risk can hit financial, operational, legal, reputational, supply chain, privacy and safety objectives. That is why CSF 2.0 says cybersecurity risk should be managed **alongside** other enterprise risks (GV.RM-03), and why a cyber incident is a business problem.

?? Which statement is correct?
- Risk is only a cybersecurity problem
+ Cyber risks can affect financial, operational, reputational and legal objectives
- Reputational risk is unrelated to cybersecurity
=> A single breach can cause financial loss, legal action and reputational damage at once.
