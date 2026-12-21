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

:::cycle Risk management never stops
Frame | Set objectives, constraints and risk appetite
Identify | Find assets, threats and weaknesses
Assess | Rate likelihood and impact
Respond | Mitigate, transfer, avoid or accept
Monitor | Track changes and whether responses work
:::

:::key
**[[risk management]]** is the continuous process of identifying, assessing, responding to and monitoring risks so they stay within what the organization is willing to accept.
:::

1. **Frame**: set the context. What are our objectives, constraints and risk appetite?
2. **Identify**: what could go wrong? Assets, threats, vulnerabilities.
3. **Assess**: how likely is it and how bad would it be?
4. **Respond**: what will we do about it?
5. **Monitor**: is it changing? Are our responses working?

:::note
This cycle mirrors NIST's own Risk Management Framework thinking (SP 800-37, SP 800-30). CSF 2.0 Section 5.2 says the CSF can be integrated with those programmes.
:::

## Risk appetite and risk tolerance
@learn The difference between appetite (how much risk overall) and tolerance (acceptable variation).
@why GV.RM-02 asks for both to be set and communicated. Interviewers love this question.
@nist GV.RM-02
@nist 15 | risk appetite and tolerance

| Term | Meaning | ABC example |
| --- | --- | --- |
| [[risk appetite]] | The broad amount and type of risk an organization is willing to pursue or retain to meet its objectives | "We accept moderate risk to launch products quickly, but we have very low appetite for customer data exposure" |
| [[risk tolerance]] | The acceptable variation around a specific objective, often measurable | "The payment portal may be down no more than 4 hours a year" |

CSF 2.0 asks for both to be written down: GV.RM-02 says "Risk appetite and risk tolerance statements are established, communicated, and maintained."

?? "No more than 4 hours of payment portal downtime per year" is best described as...
- Risk appetite
+ Risk tolerance
- Inherent risk
=> It is a specific, measurable limit around one objective, which is what tolerance means.

## Assessing risk: likelihood × impact
@learn How to score a risk using likelihood and impact on a 5×5 scale.
@why ID.RA-04 and ID.RA-05 ask you to understand likelihood and impact and to prioritize responses using them.
@nist ID.RA-04
@nist ID.RA-05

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

A common way to assess risk is to rate likelihood and impact (for example 1 to 5 each) and combine them on a [[risk matrix]].

| | Low impact | Medium impact | High impact |
| --- | --- | --- | --- |
| **High likelihood** | Medium | High | Critical |
| **Medium likelihood** | Low | Medium | High |
| **Low likelihood** | Low | Low | Medium |

- **Qualitative** assessment uses words (low, medium, high). Quick and easy to discuss.
- **Quantitative** assessment uses numbers and money (expected loss per year). More precise, needs good data.

:::key
Whatever method you choose, use it consistently. GV.RM-06: "A standardized method for calculating, documenting, categorizing, and prioritizing cybersecurity risks is established and communicated."
:::

## Responding to risk
@learn The four ways to respond to a risk: mitigate, transfer, avoid, accept.
@why ID.RA-06 asks that responses are chosen, prioritized and tracked. Choosing the wrong response wastes money.
@nist ID.RA-06
@nist 9 | Actions to reduce cybersecurity risk might benefit an organization in other ways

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

:::flow From one incident to a yearly cost
Asset value (AV) | Payment server worth ₹50,00,000 to the business
× Exposure factor (EF) | One outage destroys 20% of that value
= SLE | ₹10,00,000 lost per incident
× ARO | Expected 0.5 times a year (once in 2 years)
= ALE | ₹5,00,000 per year: spend less than this on the fix
:::

Executives understand money. Quantitative risk analysis converts a risk into an expected yearly loss.

| Term | Meaning | Formula |
| --- | --- | --- |
| Asset value (AV) | What the asset is worth to you | |
| Exposure factor (EF) | Percentage of the value lost in one event | |
| Single loss expectancy (SLE) | Loss from one event | SLE = AV × EF |
| Annualized rate of occurrence (ARO) | How many times a year you expect it | |
| Annualized loss expectancy (ALE) | Expected loss per year | ALE = SLE × ARO |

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

| Misconception | Reality |
| --- | --- |
| "We accepted the risk" means we ignored it | Acceptance is a documented decision by someone with authority, within tolerance, with a review date |
| The risk register is an audit document | It is a management tool used to decide and track actions |
| High likelihood always means high priority | Priority depends on likelihood **and** impact, against appetite and tolerance |
| Transferring risk with insurance removes it | You transfer some financial impact; reputational and operational impact stay with you |
| Risk assessment is done once a year | Risk changes continuously; reassess when threats, systems or the business change |

## The risk register
@learn What a risk register is, its columns, and how it is used.
@why The CSF names the risk register as an action-plan format in Profile step 4.
@nist 12 | 4. Analyze the gaps between the Current and Target Profiles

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

Risks change as threats, technology and the business change. CSF 2.0's Preface puts it plainly: managing cybersecurity risk "must be a continuous process". That is why ID.IM (Improvement) and GV.OV (Oversight) exist.
