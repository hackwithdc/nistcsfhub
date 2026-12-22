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
@learn What risk means, and why it exists before anything goes wrong.
@why The CSF is a risk management framework. Every outcome exists to manage cybersecurity risk.
@nist 2 | provides guidance to industry, government agencies, and other organizations to manage cybersecurity risks
@intro Everything in the CSF is about managing cybersecurity risk, so this is the most important word in the course. This lesson defines it and shows why risk exists before anything goes wrong.
@relate The very first sentence of the CSF's abstract says it provides guidance "to manage cybersecurity risks". Every Function, Category and outcome exists to understand, reduce or respond to risk. When you read an outcome, ask: which risk does this help manage?

### The definition

:::key
**[[risk]]** is the possibility that an uncertain event affects the achievement of organizational objectives.
:::

?? What are the three ingredients of the definition of risk?
+ Possibility, uncertainty and an effect on objectives
- A hacker, a computer and a firewall
- A policy, a procedure and a control
=> Risk is something that may happen, that you can't be sure about, and that would affect what the organization is trying to achieve.

### Risk exists before anything goes wrong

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
@learn The difference between a risk (could happen) and an incident (did happen), and which Functions handle each.
@why It explains the shape of the CSF: GOVERN, IDENTIFY and PROTECT manage risk; DETECT, RESPOND and RECOVER deal with incidents.
@nist 10 | Actions that support GOVERN, IDENTIFY, PROTECT, and DETECT should all happen continuously
@intro A risk is something that could happen; an incident is something that did. Keeping them apart helps you understand how the six CSF Functions divide the work.
@relate NIST says actions for GOVERN, IDENTIFY, PROTECT and DETECT "should all happen continuously", while RESPOND and RECOVER "should be ready at all times and should happen when cybersecurity incidents occur". In other words: the first four manage risk all the time, the last two handle incidents when risk turns real.

### Could happen vs did happen

| Situation | What it is |
| --- | --- |
| Attackers *might* access the database | A risk |
| Attackers *did* access the database | A security [[incident]] |
| ABC contains the attack and restores service | Incident response and recovery |

?? Attackers *did* get into ABC's database yesterday. Is that a risk or an incident?
- A risk
+ An incident
=> It actually happened, so it is an incident. Before it happened, it was a risk.

### How this splits the CSF Functions

This maps straight onto the CSF: GOVERN and IDENTIFY deal with understanding risk, PROTECT reduces it, DETECT spots when it turns into an event, RESPOND and RECOVER deal with the incident.

?? Which two Functions are mainly about dealing with an incident after it happens?
- GOVERN and IDENTIFY
- PROTECT and DETECT
+ RESPOND and RECOVER
=> RESPOND acts on the incident and RECOVER restores operations. The others manage risk continuously.

## The building blocks
@learn The parts of every risk: asset, threat, vulnerability, likelihood and impact.
@why ID.RA in the CSF asks for exactly these, one by one: vulnerabilities, threats, likelihood, impact.
@nist ID.RA-01
@nist ID.RA-03
@nist ID.RA-04
@intro Every risk is made of the same parts. Once you can name them, you can describe any risk in one clear sentence.
@relate ID.RA (Risk Assessment) asks for these parts one by one: vulnerabilities identified (ID.RA-01), threats identified (ID.RA-03), likelihood and impact understood (ID.RA-04), then all of them used to prioritize (ID.RA-05). Your assets come from ID.AM (Asset Management).

### How a risk becomes damage

:::flow How a risk becomes damage
Threat | Ransomware gang looking for easy targets
exploits a Vulnerability | VPN server missing a 6-month-old patch
to reach an Asset | Customer payment database
causing Impact | Outage, ₹ losses, fines, lost trust
:::

?? In the flow, what does the threat need in order to cause harm?
- A firewall
+ A vulnerability to exploit
- An auditor
=> A threat needs a weakness, the vulnerability, to reach an asset and cause impact.

### The five words, defined

| Term | Meaning | Example |
| --- | --- | --- |
| [[asset]] | Anything of value to the organization | Customer database, payment portal, staff, reputation |
| [[threat]] | Something that could cause harm | Criminal hackers, a flood, a careless insider |
| [[vulnerability]] | A weakness a threat could exploit | Unpatched server, weak passwords, no backups |
| [[likelihood]] | How probable it is that the threat exploits the weakness | High: the flaw is public and actively exploited |
| [[impact]] | How bad it would be if it happened | Severe: data leak, fines, lost customers |

?? "If the payment database leaked we would face fines and lose customers" describes which building block?
- Likelihood
+ Impact
- Threat
=> It describes how bad the result would be, which is impact.

### Practise naming the parts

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
@learn Why controls lower risk but never make it zero, and what residual risk is.
@why Your Target Profile is about acceptable risk, not zero risk. Expecting zero risk is the most common beginner mistake.
@nist ID.RA-06
@nist 9 | PROTECT (PR) — Safeguards
@intro Controls make risk smaller, but they never make it zero. This lesson introduces inherent and residual risk.
@relate PROTECT is described by NIST as "safeguards to manage the organization's cybersecurity risks", meaning to manage, not eliminate. ID.RA-06 asks that risk responses are chosen and tracked; whatever risk remains is compared with the appetite and tolerance set in GV.RM-02.

### Layer by layer

:::stack Inherent risk shrinks to residual risk, never to zero
Inherent risk | Before any controls: high
After patching | Fewer ways in
After MFA | Stolen passwords are not enough
After tested backups | Even if hit, recover in hours
Residual risk | What is left: accept it, or add more controls
:::

?? In the layers diagram, what does "after tested backups" reduce most?
- Likelihood of being attacked
+ Impact, because ABC can recover in hours
- The number of attackers
=> Backups don't stop the attack; they limit how much damage it does.

### Inherent and residual risk

ABC adds MFA, access restrictions and security monitoring. These make unauthorized access harder and may reduce likelihood or impact. But attackers find new methods, people make mistakes, controls fail, and new threats appear.

| Term | Meaning |
| --- | --- |
| [[inherent risk]] | Risk before you consider your controls |
| [[residual risk]] | Risk left over after your controls |

:::note
No system is risk-free. The goal of risk management is not to guarantee nothing bad happens. It is to understand uncertainty and make informed decisions that protect objectives.
:::

?? An internet-facing database with no protection at all is an example of what?
+ High inherent risk
- Low residual risk
- An incident
=> Before any controls are counted, the risk is inherent. Nothing has happened yet, so it isn't an incident.

?? After ABC implements MFA, does the risk of account takeover disappear?
- Yes, MFA stops all account takeover
+ No, it is reduced; some residual risk remains
- Risk increases because of MFA
=> Controls lower likelihood or impact. What remains is residual risk, which leadership must judge against its risk tolerance.

## Risk is not only a cyber problem
@learn How cyber risk connects to financial, legal, operational and reputational risk.
@why CSF 2.0 says cyber risk should be managed alongside the organization's other risks.
@nist 5 | Ideally, the CSF will be used to address cybersecurity risks alongside other risks
@intro A cyber incident rarely stays "just IT". This lesson shows how one cyber event spreads into money, law, operations and reputation.
@relate The CSF Preface says it should ideally be used "to address cybersecurity risks alongside other risks of the enterprise, including those that are financial, privacy, supply chain, reputational, technological, or physical". GV.RM-03 asks that cyber risk is included in enterprise risk management. Module 17 covers this in depth.

### One incident, many kinds of harm

Risk can hit financial, operational, legal, reputational, supply chain, privacy and safety objectives. That is why CSF 2.0 says cybersecurity risk should be managed **alongside** other enterprise risks (GV.RM-03), and why a cyber incident is a business problem.

| Kind of risk | How a cyber incident causes it | ABC example |
| --- | --- | --- |
| Financial | Lost revenue, ransom, recovery costs | ₹ lost for every hour the portal is down |
| Operational | Services stop working | Shops can't take payments |
| Legal and regulatory | Fines, mandatory reporting, lawsuits | Reporting to CERT-In, DPDP Act penalties |
| Reputational | Loss of trust | Merchants move to a competitor |
| Supply chain | Partners are affected or blamed | The bank partner reviews the contract |

?? Merchants leave ABC after a breach because they no longer trust it. Which kind of risk is this?
- Operational
+ Reputational
- Physical
=> Loss of trust is reputational harm, even though the cause was a cyber incident.

?? Which statement is correct?
- Risk is only a cybersecurity problem
+ Cyber risks can affect financial, operational, reputational and legal objectives
- Reputational risk is unrelated to cybersecurity
=> A single breach can cause financial loss, legal action and reputational damage at once.
