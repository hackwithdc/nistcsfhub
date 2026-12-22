---
id: 20
title: "Capstone: Profile ABC Technologies"
level: applying
minutes: 60
summary: Put it all together. Scope, assess, set targets, find gaps and write an action plan for ABC Technologies using the Profile Builder.
---
:::mindmap Capstone: ABC Technologies Profile
Capstone project
  Scope
    Payments platform, cloud-hosted
  Gather
    Policies, risk register, BIA, interviews
  Current Profile
    Rate each outcome today
  Target Profile
    Set priorities using risk and Tier
  Gaps and plan
    POA&M with owners and dates
  Present
    One-page summary for the board
:::

:::sheet
### Deliverables
1. Scope statement · 2. Current Profile · 3. Target Profile · 4. Gap list, ranked by risk · 5. Action plan (POA&M) · 6. A one-slide board summary

### Quality checklist
- Every gap has an **owner**, a **date** and a **reason** tied to risk.
- Targets are realistic for budget and Tier.
- Top 5 gaps are explained in business language, in ₹ where possible.
:::

## The brief
@learn The capstone task: build a Profile for ABC Technologies.
@why It combines everything you've learned into one piece of portfolio work.
@nist 11 | The steps shown in Fig. 3
@intro This capstone puts everything together. You'll build a real Profile for ABC Technologies and present it to the CEO, the same way a GRC analyst would.
@relate The capstone follows the five steps of Fig. 3 in Section 3.1 (PDF page 12): scope, gather, create, analyze gaps, implement. You use the Core outcomes from Appendix A as the rows of your Profile.

### The capstone in five moves

:::flow The capstone in five moves
Scope | ABC's payments platform and its cloud hosting
Gather | Read policies, risk register, interview owners
Profile | Current and Target in the Profile builder
Gaps and plan | Rank by risk, write a POA&M
Present | One page for the board
:::

?? Which step of the capstone produces the POA&M?
- Scope
- Profile
+ Gaps and plan
=> The POA&M is the action plan that closes the gaps.

### The situation at ABC

You are the new GRC analyst at **ABC Technologies**. The CEO asks: "Where are we on cybersecurity, where should we be in 12 months, and what do we do first?"

What you know:

- 200 staff, one product: an online payment portal for small shops.
- Hosted on one cloud provider. A payment gateway processes cards.
- MFA is on for email but not for the legacy admin panel.
- Backups run nightly but have never been test-restored.
- There is a security policy from 2022 that nobody has reviewed.
- No supplier inventory exists. Contracts have no security clauses.
- Logs are collected but nobody looks at them unless there is a problem.
- There is no written incident response plan.

?? "Logs are collected but nobody looks at them." Which Function is weakest here?
- RECOVER
+ DETECT, because collected logs are not monitored or analyzed
- GOVERN
=> PR.PS-04 (logs exist) may be achieved, but DE.CM and DE.AE are not.

## Step 1 and 2: scope and gather
@learn How to scope the Profile and gather information.
@why Bad scope is the main reason Profiles fail.
@nist 12 | 1. Scope the Organizational Profile
@nist 12 | 2. Gather the information needed
@intro Before you rate anything, decide what the Profile covers and collect the facts. A clear scope stops the work from becoming endless.
@relate These are steps 1 ("Scope the Organizational Profile") and 2 ("Gather the information needed") of Section 3.1. NIST lists policies, risk priorities, BIA registers and tools as typical inputs.

### Writing your scope

Scope: **the payment platform and everything that supports it.** Write your scope and assumptions in the notes panel.

?? Why limit the scope to the payment platform?
+ It holds the most critical risk and keeps the first Profile manageable
- Because NIST forbids organization-wide Profiles
- Because other systems don't matter at all
=> You can widen the scope in a later cycle.

## Step 3: create the Current and Target Profile
@learn How to rate the Current state and set Targets.
@why This is where your risk judgement shows.
@nist 12 | 3. Create the Organizational Profile
@intro Now rate ABC's outcomes. For each one, decide how well it is achieved today and where it should be in 12 months.
@relate This is step 3 of Section 3.1, "Create the Organizational Profile". The outcomes you rate are Subcategories from Appendix A; the panel shows NIST's exact wording for each one.

### Rating the outcomes

Open the **Profile Builder**, pick "ABC Technologies capstone" and rate at least these Subcategories using the facts above: GV.PO-02, GV.SC-04, GV.SC-05, ID.AM-04, PR.AA-03, PR.DS-11, PR.PS-04, DE.CM-01, ID.IM-04, RS.MA-01, RC.RP-03.

?? Based on the facts, what is a fair Current rating for PR.DS-11 (backups created, protected, maintained, and tested)?
- 3 Fully achieved, backups run nightly
+ 1 Partially achieved, because backups exist but are not tested
- Not applicable
=> "Tested" is part of the outcome. Untested backups only partly achieve it.

## Step 4: gaps and action plan
@learn How to turn gaps into a prioritized action plan.
@why Leadership funds action plans, not gap lists.
@nist 12 | 4. Analyze the gaps
@intro With Current and Target set, the gaps show what to fix. This lesson turns them into a prioritized plan with owners and dates.
@relate This is step 4 of Section 3.1, "Analyze the gaps between the Current and Target Profiles and create an action plan". NIST suggests forms such as a risk register or a POA&M.

### From gaps to a POA&M

Look at the Gaps view. Sort by priority and gap size. Write a short action plan: for each top gap, an owner, an action and a date. This is your POA&M.

?? Which gap should probably be near the top for ABC?
+ No MFA on the legacy admin panel (PR.AA-03)
- The office printer has no asset tag
- The policy font is outdated
=> An internet-facing admin panel without MFA is a high-likelihood, high-impact path to the crown jewels.

## Step 5: present it
@learn How to present the Profile to leadership.
@why GRC work only matters if decision makers understand it.
@nist 12 | 5. Implement the action plan
@nist 15 | 5.1. Improving Risk Management Communication
@intro The last step is communication. A great Profile is useless if leadership can't understand it in two minutes.
@relate Step 5 of Section 3.1 is "Implement the action plan and update the Profile". Section 5.1 explains how managers communicate Profiles and action plans to executives, which is what your one-pager does.

### The one-page summary

Export the Profile as CSV and write a one-page summary for the CEO in plain business language: top 3 risks, what you propose, what it costs, what risk remains. That is GRC work.

?? What should the CEO summary focus on?
+ Top risks, what you propose, what it costs and what risk remains, in business language
- A list of all 106 Subcategory IDs
- Technical details of every log source
=> Executives need priorities and decisions, not raw data.

:::key
Congratulations. If you completed every module and this capstone, you have gone from "what is an organization?" to building and presenting a CSF 2.0 Organizational Profile.
:::
