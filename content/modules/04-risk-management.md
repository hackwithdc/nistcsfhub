---
id: 04
title: Risk Management
level: foundations
minutes: 30
summary: Knowing a risk exists is not enough. Risk management is the continuous cycle of finding, assessing, treating and monitoring risk against what the organization is willing to accept.
---
:::mindmap Risk management at a glance
Risk management
  Frame
    Objectives and constraints
    Risk appetite and tolerance
  Identify
    Assets, threats, vulnerabilities
  Assess
    Qualitative: likelihood × impact (1–5)
    Quantitative: SLE × ARO = ALE
  Respond
    Mitigate
    Transfer
    Avoid
    Accept
  Monitor
    Risk register
    KRIs and reviews
:::

:::sheet
### The cycle
**Frame → Identify → Assess → Respond → Monitor**, then round again. It never ends because threats, systems and the business keep changing.

### Appetite vs tolerance
- **Appetite**: how much risk the organization is willing to take overall ("low appetite for data breaches").
- **Tolerance**: the acceptable variation around a specific objective ("up to 4 hours of downtime").

### The four responses (negative risk)
Mitigate · Transfer · Avoid · Accept. Positive risk (opportunity) can be exploited, shared, enhanced or accepted.

### The numbers
- **SLE** (single loss expectancy) = asset value × exposure factor
- **ARO** (annual rate of occurrence) = expected times per year
- **ALE** (annual loss expectancy) = SLE × ARO
- A control is worth it if it cuts ALE by more than it costs per year.

### Risk register columns
ID · description · owner · likelihood · impact · score · response · due date · status · residual score
:::

## The risk management cycle
@learn The steps of risk management (frame, identify, assess, respond, monitor) and why they repeat.
@why The CSF's Functions and the Profile steps both follow this cycle. Once you know it, the CSF becomes easy to navigate.
@nist 5 | managing those risks must be a continuous process
@nist 17 | SP 80037
@intro Knowing a risk exists isn't enough; you have to manage it. This lesson shows the five-step cycle that every risk process, and the CSF itself, follows.
@relate The CSF Preface says managing cybersecurity risk "must be a continuous process", and Section 5.2 says the CSF can be integrated with NIST's Risk Management Framework (SP 800-37). The cycle also lines up with the Profile steps in Section 3: scope and gather (frame), create (identify and assess), analyze gaps and plan (respond), implement and update (monitor).

### The five steps

:::cycle Risk management never stops
Frame | Set objectives, constraints and risk appetite
Identify | Find assets, threats and weaknesses
Assess | Rate likelihood and impact
Respond | Mitigate, transfer, avoid or accept
Monitor | Track changes and whether responses work
:::

?? Which step of the cycle sets the risk appetite?
+ Frame
- Assess
- Monitor
=> Framing sets the context: objectives, constraints and how much risk is acceptable.

### What each step asks

:::key
**[[risk management]]** is the continuous process of identifying, assessing, responding to and monitoring risks so they stay within what the organization is willing to accept.
:::

1. **Frame**: set the context. What are our objectives, constraints and risk appetite?
2. **Identify**: what could go wrong? Assets, threats, vulnerabilities.
3. **Assess**: how likely is it and how bad would it be?
4. **Respond**: what will we do about it?
5. **Monitor**: is it changing? Are our responses working?

?? ABC buys cyber insurance for ransomware. Which step of the cycle is this?
- Identify
+ Respond
- Frame
=> Choosing what to do about a risk (here, transferring part of it) is the respond step.

?? Why is the cycle drawn as a loop and not a line?
- Because it looks nicer
+ Because threats, systems and the business keep changing, so risks must be revisited
- Because NIST requires exactly one cycle per year
=> Monitoring feeds back into framing and identifying. Risk management never finishes.

:::note
This cycle mirrors NIST's own Risk Management Framework thinking (SP 800-37, SP 800-30). CSF 2.0 Section 5.2 says the CSF can be integrated with those programmes.
:::

## Risk appetite and risk tolerance
@learn The difference between appetite (how much risk overall) and tolerance (acceptable variation).
@why GV.RM-02 asks for both to be set and communicated. Interviewers love this question.
@nist GV.RM-02
@nist 15 | risk appetite and tolerance
@intro These two words sound alike and confuse almost everyone at first. This lesson starts with your own money, then moves to a company step by step, with a simple picture at the end.
@relate GV.RM-02 says "Risk appetite and risk tolerance statements are established, communicated, and maintained." Section 5 of the CSF adds that understanding appetite and tolerance "as outlined in GOVERN" is what lets an organization prioritize its cybersecurity activities. Your Target Profile should reflect them.

### First, an everyday example

Forget companies for a minute. Think about your own money.

:::example Your savings
**Your appetite (the big rule):** "I am happy to take *some* risk with my long-term savings to grow them. But I take *almost no* risk with my emergency money."

**Your tolerance (the exact limits):** "If my mutual fund falls by up to 10%, that's OK, I'll wait. If it falls by more than 10%, I stop and rethink. My emergency money stays in the bank: losing even ₹1 is not OK."
:::

See the difference?

- **Appetite** is your general attitude: *how much risk do I want to take, and on what?* It's words, not exact numbers.
- **Tolerance** is the exact line you won't cross: *how far can things go before I act?* It's usually a number.

:::key
Memory trick: **Appetite = how hungry you are for risk. Tolerance = how far you can stretch before it hurts.**
:::

?? "I'm OK with a little risk to grow my savings" is an example of...
+ Risk appetite
- Risk tolerance
=> It's a general attitude in words, with no exact limit.

?? "If my investment drops more than 10%, I will sell" is an example of...
- Risk appetite
+ Risk tolerance
=> It's an exact, measurable line that triggers action.

### Risk appetite in a business

Now the same idea for an organization. **Risk appetite** is the amount and type of risk an organization is willing to take to reach its goals. The board and senior leaders decide it.

An organization doesn't have one appetite for everything. It has a different appetite for different kinds of risk:

| Kind of risk | ABC's appetite | Why |
| --- | --- | --- |
| Launching new features quickly | **High** | Speed wins customers |
| Trying new marketing tools | **Medium** | Some failures are fine |
| Customer card and personal data exposure | **Very low** | A leak hurts customers, breaks the law and destroys trust |
| Payment portal being down | **Low** | Shops can't take payments |

?? Who usually decides an organization's risk appetite?
+ The board and senior leaders
- Any employee
- The firewall vendor
=> Appetite is a governance decision, which is why it sits in GOVERN.

### Risk tolerance: turning appetite into numbers

"Very low appetite for downtime" is a good start, but an engineer can't measure "very low". So each appetite is turned into **tolerances**: exact limits that people can measure and check.

| ABC's appetite (words) | ABC's tolerance (numbers) |
| --- | --- |
| Very low appetite for customer data exposure | Zero confirmed customer records exposed. Any suspected exposure goes to the CEO within 1 hour |
| Low appetite for payment portal downtime | No more than 4 hours of downtime a year, and no single outage longer than 30 minutes |
| Low appetite for unpatched systems | Critical security patches applied within 7 days |
| Medium appetite for supplier risk | New critical suppliers checked before signing; others within 90 days |

?? ABC's tolerance for critical patches is 7 days. A critical patch has waited 12 days. What should happen?
- Nothing, 12 days is close enough
+ It is outside tolerance, so it must be reported and acted on
- Change the tolerance to 14 days so it fits
=> Crossing a tolerance is the signal to escalate and fix. Quietly moving the line defeats the purpose.

### Picture it as zones

:::stack Where is the risk right now?
Red: outside tolerance | Stop. Escalate to leaders and act now
Amber: near the limit | Allowed, but watch closely and plan a fix
Green: inside appetite | Normal. Carry on and keep monitoring
:::

Every time ABC measures something, such as patch time, downtime or exposed records, it checks which zone it's in. Green is fine. Amber is a warning. Red means the risk is bigger than leaders agreed to accept.

?? A measurement is in the red zone. What does that mean?
+ The risk is bigger than leaders agreed to accept, so it must be escalated
- Everything is fine
- The tolerance was wrong and should be deleted
=> Red means outside tolerance: time to tell leaders and act.

### Where the CSF uses them

The CSF puts appetite and tolerance inside GOVERN, in the Risk Management Strategy Category:

:::nist 21
GV.RM-02: ==Risk appetite and risk tolerance statements== are established, communicated, and maintained
:::

That means three things: **write them down** (established), **tell people** (communicated), and **keep them up to date** (maintained).

Section 5 explains why they matter:

:::nist 15
With an understanding of stakeholder expectations and ==risk appetite and tolerance== (as outlined in GOVERN), an organization can ==prioritize cybersecurity activities== to make informed decisions about cybersecurity expenditures and actions.
:::

In simple words: once you know how much risk is OK, you know **what to fix first and how much to spend**. Your Target Profile should match your appetite: a very low appetite for data exposure means high-priority targets for outcomes like PR.DS-01 (data at rest is protected).

?? What three things does GV.RM-02 ask for?
+ Appetite and tolerance statements are established, communicated and maintained
- Buy insurance, hire staff, install firewalls
- Appetite only, tolerance is optional
=> Write them down, tell people, keep them up to date.

?? Why do appetite and tolerance help an organization prioritize?
+ They show which risks are too big and must be fixed first
- They list every product to buy
- They replace the risk register
=> Section 5: they let you make informed decisions about spending and actions.

## Assessing risk: likelihood × impact
@learn How to score a risk using likelihood and impact on a 5×5 scale.
@why ID.RA-04 and ID.RA-05 ask you to understand likelihood and impact and to prioritize responses using them.
@nist ID.RA-04
@nist ID.RA-05
@intro To compare risks you need to score them. This lesson shows the 5×5 matrix, the heat map, and the difference between qualitative and quantitative assessment.
@relate ID.RA-04 asks that potential impacts and likelihoods are identified and recorded, and ID.RA-05 asks that threats, vulnerabilities, likelihoods and impacts are used to understand inherent risk and prioritize responses. GV.RM-06 asks for one standard method across the organization, which is exactly what a shared matrix gives you.

### Reading a heat map

:::heatmap ABC Technologies' top risks on a 5×5 heat map
x: Likelihood (1 rare → 5 almost certain)
y: Impact (1 minor → 5 severe)
Ransomware @ 4,5
Phishing @ 5,3
Cloud outage @ 2,4
Insider leak @ 2,5
Laptop theft @ 3,2
Website defacement @ 2,2
:::

?? On the heat map, which ABC risk is in the highest band?
+ Ransomware (likelihood 4, impact 5 = 20)
- Phishing (5 × 3 = 15)
- Laptop theft (3 × 2 = 6)
=> 4 × 5 = 20 falls in the critical band. Phishing is more likely but less severe.

### The risk matrix

A common way to assess risk is to rate likelihood and impact (for example 1 to 5 each) and combine them on a [[risk matrix]].

| | Low impact | Medium impact | High impact |
| --- | --- | --- | --- |
| **High likelihood** | Medium | High | Critical |
| **Medium likelihood** | Low | Medium | High |
| **Low likelihood** | Low | Low | Medium |

?? In the simple matrix, what is a risk with high likelihood and low impact rated?
- Critical
+ Medium
- Low
=> High likelihood on its own doesn't make a risk critical; impact matters too.

### Qualitative or quantitative

- **Qualitative** assessment uses words (low, medium, high). Quick and easy to discuss.
- **Quantitative** assessment uses numbers and money (expected loss per year). More precise, needs good data.

?? ABC rates risks as low, medium or high in a workshop. Which kind of assessment is this?
+ Qualitative
- Quantitative
=> Words instead of numbers or money mean qualitative.

?? Why does GV.RM-06 ask for one standardized method?
- To make assessments slower
+ So risks from different teams can be compared and prioritized fairly
- Because NIST sells a scoring tool
=> If every team scores differently, you can't rank risks across the organization.

:::key
Whatever method you choose, use it consistently. GV.RM-06: "A standardized method for calculating, documenting, categorizing, and prioritizing cybersecurity risks is established and communicated."
:::

## Responding to risk
@learn The four ways to respond to a risk: mitigate, transfer, avoid, accept.
@why ID.RA-06 asks that responses are chosen, prioritized and tracked. Choosing the wrong response wastes money.
@nist ID.RA-06
@nist 9 | Actions to reduce cybersecurity risk might benefit an organization in other ways
@intro Once a risk is scored, someone has to decide what to do. There are only four basic choices, and this lesson shows when each one fits.
@relate Section 5 of the CSF lists the responses directly: mitigating, transferring, avoiding or accepting negative risks, and realizing, sharing, enhancing or accepting positive ones. ID.RA-06 asks that responses are chosen, prioritized, planned, tracked and communicated, and GV.RM-07 brings opportunities into the discussion.

### Four ways to handle a negative risk

:::mindmap Choosing a risk response
Risk above appetite?
  Mitigate | reduce likelihood or impact
    MFA, patching, backups
  Transfer | share the impact
    Cyber insurance, contracts
  Avoid | stop the activity
    Don't store card numbers
  Accept | live with it, on record
    Owner signs, review date set
:::

CSF 2.0 Section 5 lists the ways an organization can handle risk. For **negative** risks:

| Response | Meaning | ABC example |
| --- | --- | --- |
| Mitigate | Reduce likelihood or impact with controls | Add MFA to the admin portal |
| Transfer | Shift some of the impact to another party | Buy cyber insurance; contract terms with the hosting provider |
| Avoid | Stop the activity that creates the risk | Stop storing full card numbers at all |
| Accept | Knowingly live with it, within tolerance | Accept the risk of a low-value internal wiki outage |

?? ABC buys cyber insurance against ransomware losses. Which response is this?
- Avoid
+ Transfer
- Accept
=> Insurance shifts part of the financial impact to the insurer. The operational and reputational impact stays with ABC.

### Positive risks and a worked example

For **positive** risks (opportunities), the CSF lists realizing, sharing, enhancing or accepting them. GV.RM-07 asks for strategic opportunities to be part of cyber risk discussions.

?? ABC decides to stop storing customer card numbers and use a payment provider's tokens instead. Which response is this?
- Accept
+ Avoid (and partly transfer)
- Ignore
=> ABC removes the activity that created the risk. Some responsibility also moves to the payment provider.

## Putting numbers on risk: SLE, ARO and ALE
@learn How to put a money figure on a risk, and use it to justify spending.
@why Executives think in money. NIST's ERM guidance (the IR 8286 series) is about expressing cyber risk in business terms.
@nist 17 | IR 8286A, Identifying and Estimating Cybersecurity Risk
@intro Executives think in money. This lesson shows how to turn a risk into an expected yearly loss and use it to justify (or reject) spending.
@relate The CSF doesn't prescribe a formula, but GV.RM-06 asks for a standard method of calculating and prioritizing risk, and Section 5.2 points to NIST's IR 8286 series for expressing cyber risk in enterprise (business) terms. SLE, ARO and ALE are the classic way to do that.

### From one incident to a yearly cost

:::flow From one incident to a yearly cost
Asset value (AV) | Payment server worth ₹50,00,000 to the business
× Exposure factor (EF) | One outage destroys 20% of that value
= SLE | ₹10,00,000 lost per incident
× ARO | Expected 0.5 times a year (once in 2 years)
= ALE | ₹5,00,000 per year: spend less than this on the fix
:::

?? In the flow, what does the exposure factor (EF) describe?
- How often the event happens
+ How much of the asset's value one event destroys
- The yearly cost
=> EF is the percentage lost in one event. Frequency is ARO.

### The formulas

Executives understand money. Quantitative risk analysis converts a risk into an expected yearly loss.

| Term | Meaning | Formula |
| --- | --- | --- |
| Asset value (AV) | What the asset is worth to you | |
| Exposure factor (EF) | Percentage of the value lost in one event | |
| Single loss expectancy (SLE) | Loss from one event | SLE = AV × EF |
| Annualized rate of occurrence (ARO) | How many times a year you expect it | |
| Annualized loss expectancy (ALE) | Expected loss per year | ALE = SLE × ARO |

?? What is the formula for single loss expectancy?
+ SLE = asset value × exposure factor
- SLE = ALE × ARO
- SLE = asset value ÷ ARO
=> SLE is the loss from one event: asset value times the share of it you lose.

### A business case in rupees

:::example ABC Technologies
A day of payment-portal outage costs ABC about ₹20 lakh in lost sales, refunds and support (SLE = ₹20 lakh). History and threat data suggest about 2 such outages a year (ARO = 2). ALE = ₹40 lakh a year.

A resilience upgrade costing ₹15 lakh a year is expected to cut outages to 0.5 a year: new ALE = ₹10 lakh. Annual benefit = ₹40 lakh − ₹10 lakh − ₹15 lakh = **₹15 lakh**. That is a business case a CFO can approve.
:::

?? SLE is ₹5 lakh and the event is expected once every 4 years. What is the ALE?
- ₹20 lakh
+ ₹1.25 lakh
- ₹5 lakh
=> ARO = 1/4 = 0.25. ALE = 5 × 0.25 = ₹1.25 lakh per year.

:::note
Real numbers are uncertain, so many teams use ranges (best case, likely, worst case) rather than one figure. The value is in the conversation it forces, not decimal precision.
:::

## Common misconceptions
@learn The beginner mistakes about risk that interviewers and auditors spot quickly.
@why Avoiding these keeps your answers precise, which is most of what GRC work is.
@nist 8 | These outcomes are not a checklist of actions to perform
@intro Beginners make the same mistakes about risk again and again. This lesson lists them so you can avoid them in audits and interviews.
@relate Many of these mistakes come from treating the CSF as a checklist. NIST says its outcomes "are not a checklist of actions to perform". Each misconception here breaks a specific outcome: for example ignoring risk breaks ID.RA-06 (responses chosen and tracked) and annual-only assessment breaks the continuous approach in ID.IM.

### Five mistakes and the reality

| Misconception | Reality |
| --- | --- |
| "We accepted the risk" means we ignored it | Acceptance is a documented decision by someone with authority, within tolerance, with a review date |
| The risk register is an audit document | It is a management tool used to decide and track actions |
| High likelihood always means high priority | Priority depends on likelihood **and** impact, against appetite and tolerance |
| Transferring risk with insurance removes it | You transfer some financial impact; reputational and operational impact stay with you |
| Risk assessment is done once a year | Risk changes continuously; reassess when threats, systems or the business change |

?? "We bought cyber insurance, so the ransomware risk is gone." What's wrong with this?
- Nothing, insurance removes the risk
+ Insurance transfers some financial impact; operational and reputational harm remain
- Insurance is illegal for ransomware
=> Transfer shares the financial impact. ABC would still be offline and still lose trust.

?? Which is a proper risk acceptance?
- The team decided to ignore it
+ A named executive with authority accepted it in writing, within tolerance, with a review date
- The auditor didn't ask about it
=> Acceptance is a documented, owned and reviewed decision, not silence.

## The risk register
@learn What a risk register is, its columns, and how it is used.
@why The CSF names the risk register as an action-plan format in Profile step 4.
@nist 12 | 4. Analyze the gaps between the Current and Target Profiles
@intro The risk register is the main working document of risk management. This lesson shows what goes in it and why each column matters.
@relate Section 3.1 of the CSF (Profile step 4) names a risk register as one way to record the prioritized action plan that closes gaps between your Current and Target Profiles. ID.RA-06 asks that responses are tracked, which is what the status and review columns do.

### What a register row contains

A [[risk register]] is the living list of an organization's risks. Each row usually records:

| Field | Example |
| --- | --- |
| Risk ID and description | R-012: Customer data exposed through unpatched web server |
| Asset | Customer database |
| Likelihood / Impact / Rating | 4 / 5 / Critical |
| Owner | Head of IT |
| Response | Mitigate: patch within 14 days, add WAF |
| Residual rating | Medium |
| Status and review date | In progress, review 30 June |

?? In the example row, what is the residual rating?
- Critical
+ Medium
- Not recorded
=> The inherent rating is critical (4 × 5). After the planned patching and WAF, the expected residual rating is medium.

### How the CSF uses it

CSF 2.0 names the risk register as one way to track the action plan that closes gaps between your Current and Target Profiles (Section 3.1, step 4).

?? Why does each risk in a register need a named owner?
+ So someone is accountable for tracking and treating it
- Because auditors like long tables
- So the risk can be deleted later
=> Without an owner, risks drift. Ownership is accountability in practice.

## Continuous, not one-off
@learn Why risk management is never 'done'.
@why CSF 2.0 builds improvement into the Core (ID.IM) and says Profiles should be repeated.
@nist ID.IM-01
@nist 12 | Given the importance of continual improvement
@intro Risk management is never "done". This short lesson explains why, and which CSF outcomes keep it going.
@relate The CSF Preface: managing cybersecurity risks "must be a continuous process". ID.IM (Improvement) asks that improvements are identified from evaluations, tests, exercises and incidents, and Section 3.1 says you can repeat the Profile steps as often as needed.

### Why risk management never stops

Risks change as threats, technology and the business change. CSF 2.0's Preface puts it plainly: managing cybersecurity risk "must be a continuous process". That is why ID.IM (Improvement) and GV.OV (Oversight) exist.

| Trigger | Why it should restart the cycle | ABC example |
| --- | --- | --- |
| New system or supplier | New assets and new weaknesses | ABC moves payments to a new cloud region |
| New threat | Likelihood changes | A ransomware gang starts targeting Indian fintechs |
| An incident or near miss | Shows a control didn't work | A phishing email got through and was reported |
| Business change | Objectives and appetite change | ABC launches lending, which brings new regulation |

?? A ransomware group starts targeting payment companies in India. What should ABC do with its risk register?
- Nothing until the annual review
+ Reassess the likelihood of ransomware now and update the register
- Delete the ransomware risk because it is already listed
=> A new threat changes likelihood. Continuous risk management means updating when things change.
