---
id: 15
title: Organizational Profiles
level: applying
minutes: 35
summary: Turn the Core into your organization's own picture: where you are, where you need to be, and a plan to close the gap.
---
:::mindmap Organizational Profiles at a glance
Organizational Profile
  Current Profile
    Outcomes you achieve today
  Target Profile
    Outcomes you need, with priorities
  Community Profile
    A shared baseline for a sector or threat
  Five steps
    Scope, gather, create, analyze gaps, implement
  Outputs
    Gap analysis
    Action plan / POA&M
:::

:::sheet
### In one sentence
A Profile is the Core tailored to **you**: the Current Profile is today, the Target Profile is where you need to be, and the gap between them becomes your plan.

### The five steps
1. Scope · 2. Gather information · 3. Create Current and Target · 4. Analyze gaps and plan · 5. Implement and update

### Tips
- You don't have to use all 106 outcomes. Scope it, and add priorities.
- A Target should reflect risk appetite and Tier, not perfection.
- Community Profiles (for example for a sector) can be a starting Target.
- Re-do the Profile after big changes: new systems, mergers, incidents.
:::

## Current, Target and Community Profiles
@learn The three kinds of Profile and how they relate.
@why A Profile is the CSF's main working tool. GRC analysts spend a lot of time building them.
@nist 11 | 1. A Current Profile specifies
@nist 11 | 2. A Target Profile specifies
@nist 31 | CSF Community Profile
@intro A Profile is how an organization actually uses the CSF. This lesson explains the three kinds of Profile and how they connect, before you learn the steps to build one.
@relate Section 3.1 (PDF page 11) defines Current and Target Profiles, and Community Profiles as published baselines. This is where the abstract Core becomes "your" CSF: the outcomes you choose, how well you achieve them, and what you need next.

### From today to the target

:::flow From today to the target
Community Profile (optional) | Sector baseline, e.g. for manufacturing or a ransomware threat
Current Profile | Which outcomes ABC achieves today, and how well
Target Profile | Which outcomes ABC needs, with priorities
Gap | Target minus Current
Action plan | Who fixes what, by when
:::

?? What is the "gap" in a Profile?
+ The difference between the Target Profile and the Current Profile
- The time between two audits
- Outcomes NIST forgot to include
=> Closing the gap is what the action plan is for.

### NIST's definitions

From Section 3.1 of CSF 2.0:

| Profile | What it says |
| --- | --- |
| [[Current Profile]] | "specifies the Core outcomes that an organization is currently achieving (or attempting to achieve) and characterizes how or to what extent each outcome is being achieved" |
| [[Target Profile]] | "specifies the desired outcomes that an organization has selected and prioritized for achieving its cybersecurity risk management objectives" and considers anticipated changes such as new requirements, technology and threat trends |
| [[Community Profile]] | "a baseline of CSF outcomes that is created and published to address shared interests and goals among a number of organizations", for a sector, technology, threat type or use case |

Every Organizational Profile includes one or both of Current and Target.

?? A hospital association publishes a set of CSF outcomes recommended for all its member hospitals. This is a...
- Current Profile
+ Community Profile
- Tier
=> It is a shared baseline for a sector. A member hospital can use it as the basis for its own Target Profile.

## The five steps
@learn NIST's five steps for creating and using a Profile.
@why Following NIST's own steps makes your work defensible in audits and interviews.
@nist 12 | 1. Scope the Organizational Profile
@nist 12 | 4. Analyze the gaps
@intro NIST gives five steps for creating and using a Profile. This lesson walks through each one and shows what you produce at each step.
@relate These are the five steps in Fig. 3 of Section 3.1 (PDF page 12). They form a loop: once the action plan is implemented, the Profile is updated and the cycle starts again.

### The Profile cycle

:::cycle Creating and using a Profile
Scope | What the Profile covers
Gather | Policies, risks, BIA, tools
Create | Current and Target Profiles
Analyze gaps | Build an action plan
Implement and update | Then repeat
:::

?? Why is the Profile process drawn as a cycle?
- Because each step is optional
+ Because after implementing the plan you update the Profile and repeat
- Because NIST requires it every month
=> Risks, systems and threats change, so the Profile is never "finished".

:::figure 3
NIST's official picture of the five steps. The arrow at the bottom says "Repeat...".
:::

### The five steps in detail

1. **Scope** the Profile: the whole organization, or for example just the financial systems, or just ransomware.
2. **Gather** information: policies, risk priorities, enterprise risk profiles, business impact analysis registers, standards followed, practices, tools and work roles.
3. **Create** the Profile: decide what to record for each outcome, document it, and consider the risk implications of the Current Profile when setting the Target.
4. **Analyze gaps** and create an **action plan**, for example a risk register, risk detail report or a Plan of Action and Milestones ([[POA&M]]).
5. **Implement** the plan and **update** the Profile. Repeat as often as needed.

?? A business impact analysis register is used in which step?
- Scope
+ Gather information
- Implement
=> Step 2 gathers policies, risk priorities, BIA registers, tools and work roles.

### Profiles as a communication tool

:::key
A Profile is a communication tool too. A Current Profile can show partners and customers your capabilities. A Target Profile can tell suppliers what you expect from them.
:::

?? How can a Target Profile help with suppliers?
+ It can tell suppliers what outcomes you expect from them
- It replaces supplier contracts
- It has nothing to do with suppliers
=> Profiles communicate expectations, which links to GV.SC.

?? In which step do you produce a POA&M?
- Scope
- Gather
+ Analyze gaps and create an action plan
=> Step 4 compares Current and Target and turns the differences into a prioritized plan.

## Practise: build a Profile
@learn How to use the Profile builder to practise.
@why Doing it once by hand makes the concept stick.
@nist 12 | 3. Create the Organizational Profile
@intro Reading about Profiles only gets you so far. This lesson tells you what the Profile builder records and how to read its results.
@relate This practises step 3 ("Create the Organizational Profile") and step 4 ("Analyze the gaps") from Section 3.1. NIST leaves the scoring method to you; the builder's 0 to 3 scale is one common choice.

### What you record for each outcome

Open the **Profile Builder** (top menu). For each Subcategory you can record:

- **Current** state: 0 Not achieved, 1 Partially, 2 Largely, 3 Fully achieved
- **Target** state on the same scale
- **Priority**: High, Medium, Low
- **Notes / evidence**

The builder then shows the gap per Function and Category, a prioritized gap list (your draft action plan) and lets you export everything as CSV or JSON.

?? In the builder, Current = 1 and Target = 3 for PR.AA-03. What does that tell you?
+ There is a gap: MFA is partly done, but the target is full achievement
- Nothing, because both numbers are positive
- The outcome is already fully achieved
=> A gap of 2 on a high-priority outcome goes near the top of the action plan.

### A note on scoring

:::note
The 0–3 scale is a nistcsfhub practice convention. NIST does not prescribe a scoring scale for Profiles; organizations choose what information each Profile includes (step 3).
:::

?? Does NIST prescribe a 0 to 3 scoring scale for Profiles?
- Yes, it is mandatory
+ No, organizations decide what information each Profile includes
=> Many organizations use their own scales or simple yes/partial/no.

