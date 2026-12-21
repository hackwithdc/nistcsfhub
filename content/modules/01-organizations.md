---
id: 01
title: Understanding Organizations
level: foundations
minutes: 25
summary: Before you can protect an organization, you need to know what one is, what it wants, who cares about it and how decisions move through it.
---
:::mindmap How an organization works
Organization
  Purpose
    Mission: why it exists
    Vision: where it is going
    Objectives: measurable targets
  Stakeholders
    Internal: board, executives, staff
    External: customers, regulators, investors, suppliers
  Structure
    Roles and reporting lines
    Departments: IT, finance, HR, legal, operations
  How work gets done
    Processes: repeatable steps
    Policies: the rules
    Controls: checks that keep it on track
  Resources
    People, money, technology, data, time
  Constraints
    Laws and contracts
    Budget and skills
:::

:::sheet
### In one sentence
An organization is people and resources organized to reach objectives. Security exists to protect those objectives, not for its own sake.

### Remember these five
- **Mission → objectives → processes → assets.** Protect assets because processes need them, and processes exist to hit objectives.
- **Stakeholders** each want something different: customers want trust, regulators want compliance, investors want stability.
- **Reporting lines** decide who can approve risk. A CISO who reports to the CIO may struggle to criticize IT.
- **Policies** say *what* must happen. **Procedures** say *how*. **Controls** check it *did*.
- **Constraints** (money, law, skills) shape every security decision.

### How this shows up in the CSF
GOVERN's Organizational Context Category (GV.OC) asks you to understand mission, stakeholders, legal requirements and dependencies before anything else.

### Exam / interview trap
"Security should protect everything equally." Wrong. Security protects what matters most to the **mission**.
:::

## What is an organization?
@learn What an organization is, and why security people need to understand the business before the technology.
@why Every CSF outcome is judged against the organization's mission. If you can't describe the business, you can't say which risks matter.
@nist 5 | designed to help organizations of all sizes and sectors
@nist 7 | regardless of the maturity level

A business may start with one person doing everything: selling, buying, keeping the books, fixing the laptop. As it grows, the work needs more time, more specialist knowledge and more coordination than one person has. So the work is split between people and teams.

:::key
An **organization** is a group of people who work together, using shared resources, responsibilities and processes, to achieve common objectives.
:::

Most organizations end up with some version of these teams:

| Team | What it is mainly responsible for |
| --- | --- |
| Management | Direction, decisions and coordination |
| Finance | Money: budgets, payments, reporting |
| HR | People: hiring, training, conduct, leaving |
| IT | Technology the business runs on |
| Operations | Delivering the product or service day to day |
| Security | Protecting information, systems and people |

:::note
A small business does not need a separate department for every job. One person can wear several hats, or a job can be outsourced to a supplier. The *responsibility* still exists even when there is no department for it.
:::

?? Why does a growing company split work into teams instead of leaving one person in charge of everything?
- Because laws require at least six departments
+ Because the work needs more time, specialist knowledge and coordination than one person can give
- Because teams are cheaper than one person
=> As work grows it becomes more complex. Splitting it lets people specialise, but it also creates the need for coordination, which is where governance comes in later.

## Objectives: why the organization exists
@learn How mission, vision and objectives connect, and how they steer security priorities.
@why GOVERN starts here: GV.OC-01 asks that the mission is understood and informs cybersecurity risk management.
@nist GV.OC-01
@nist 8 | The GOVERN Function provides outcomes to inform what an organization may do

:::stack From purpose to daily work (top steers bottom)
Mission | Why ABC Technologies exists: safe digital payments for small shops
Vision | Where it wants to be: the most trusted payments provider in India
Strategic objectives | 99.9% uptime, 2x customers in 3 years, zero major breaches
Departmental goals | IT: patch critical bugs in 7 days. Sales: 500 new merchants
Daily tasks | Run backups, review access, answer tickets
:::

An organization does things (activities) for a reason (purpose) to reach results (objectives).

| Word | Meaning | ABC Technologies example |
| --- | --- | --- |
| Activity | What the organization does | Runs an online store and payment portal |
| Purpose | Why it does it | To serve customers and earn revenue |
| Objective | The result it wants | Grow revenue, keep customer trust, protect customer data, keep services available |

:::key
Cybersecurity is never the goal on its own. It exists to protect the organization's **objectives**. This is the first idea in [[GOVERN]]: GV.OC-01 says the mission must be understood and must inform cybersecurity risk management.
:::

:::example ABC Technologies
Throughout nistcsfhub we follow one made-up company, **ABC Technologies**, a mid-sized software company with an online payment portal, about 200 staff, a cloud hosting provider and customers who trust it with their data. Every concept is shown on this same company so you can see how the pieces connect.
:::

?? Which of these is an objective rather than an activity?
- Running a payment portal
+ Keeping customer trust
- Hiring developers
=> Activities are what you do. Objectives are the results you are trying to reach. Keeping customer trust is a result.

## Stakeholders: who cares what happens
@learn Who the internal and external stakeholders are, and what each expects from security.
@why Stakeholder expectations decide what 'good enough' means. The CSF asks you to know them explicitly.
@nist GV.OC-02
@nist 15 | With an understanding of stakeholder expectations

:::mindmap Who cares about ABC Technologies' security, and why
Stakeholders
  Inside
    Board | wants risk kept within appetite
    CEO and executives | want growth without surprises
    Employees | want clear rules and working tools
  Outside
    Customers | want their money and data safe
    Regulators (RBI, CERT-In) | want rules followed and incidents reported
    Investors | want stable returns, no scandal
    Suppliers and cloud host | want clear contracts and shared duties
:::

A [[stakeholder]] is any person, group or organization that can affect, be affected by, or believes it is affected by the organization's decisions or activities.

| Internal stakeholders | External stakeholders |
| --- | --- |
| Board of directors, executives, employees, department managers | Customers, suppliers, regulators, investors, partners, the public |

Stakeholders can be affected **directly** (a customer's card details leak) or **indirectly** (an investor loses money because the share price falls after the leak).

:::key
A cybersecurity incident is not just a technical problem. It can hit people, operations, money, legal duties and reputation at the same time. That is why CSF 2.0 asks organizations to understand stakeholder needs (GV.OC-02) and legal, regulatory and contractual requirements (GV.OC-03).
:::

?? ABC's payment portal is breached. A bank that processes ABC's payments starts asking questions. What kind of stakeholder is the bank?
- Internal, directly affected
+ External, and it may be directly or indirectly affected
- Not a stakeholder because it was not breached
=> The bank sits outside ABC, so it is external. A stakeholder does not need to suffer harm directly to be affected.

## Structure, roles and reporting lines
@learn How roles and reporting lines decide who can make security decisions.
@why If nobody owns a risk, nobody fixes it. CSF 2.0 makes roles and authority an outcome of their own (GV.RR).
@nist GV.RR-01
@nist GV.RR-02

Organizations arrange people in a hierarchy so it is clear who decides what and who reports to whom.

| Term | Meaning |
| --- | --- |
| Hierarchy | Levels of authority and reporting |
| Reporting relationship | Who an employee reports to |
| [[authority]] | Permission or power to make decisions |
| [[responsibility]] | Duty to perform an assigned task |
| [[accountability]] | Obligation to explain and answer for decisions and outcomes |
| [[delegation]] | Giving authority or a task to someone else, within limits |
| [[escalation]] | Taking an issue to a higher authority when it needs a bigger decision |

:::example ABC Technologies
The CEO approves a ₹10 lakh cybersecurity budget and delegates purchasing authority to the CISO. The CISO can now buy tools within that limit. If a purchased product fails, the CISO is **responsible** for the decision, but the CEO is still **accountable** for the overall cybersecurity direction. Delegating authority does not delegate away accountability.
:::

?? The CEO delegates the security budget to the CISO. Does the CEO stop being accountable for cybersecurity?
- Yes, accountability moves with the budget
+ No, the CEO stays accountable for overall direction even after delegating
- Only if the board agrees
=> You can delegate authority and tasks, but senior leaders remain answerable for the result. CSF 2.0 makes this explicit in GV.RR-01: leadership is responsible and accountable for cybersecurity risk.

## Processes, policies and controls
@learn The difference between a policy, a procedure and a control, and how they link up.
@why Auditors test controls against policies. Knowing the chain lets you read any audit finding.
@nist GV.PO-01
@nist 5 | Suggestions for how specific outcomes may be achieved

:::flow How a rule becomes reality
Policy | "Access must be reviewed every quarter" (the what)
Standard | Which systems, which roles, which tool (the specifics)
Procedure | Step-by-step: export users, managers confirm, remove leavers (the how)
Control | The quarterly review actually happens
Evidence | Signed review report, tickets for removed accounts (the proof)
:::

A **process** is a defined set of steps people follow to complete an activity. Without processes, each person decides their own way, and results become random.

| Term | What it is | Example |
| --- | --- | --- |
| [[policy]] | What the organization expects or requires | "All new software must pass a security review before purchase" |
| Process | The steps to follow | Request → security review → finance approval → purchase |
| [[control]] | A measure that makes sure requirements are followed or risks are managed | Purchase system blocks payment until the security review is recorded |
| [[segregation of duties]] | Splitting a task so no single person controls it end to end | One person requests, another approves, a third pays |
| Monitoring | Ongoing checks by management | Monthly review of purchase records |
| [[audit]] | Independent, systematic examination of evidence | Internal audit tests whether reviews really happened |

Controls come in three broad kinds:

- **Preventive**: stop the problem happening (approval before payment, MFA).
- **Detective**: notice the problem when it happens (log review, alerts).
- **Corrective**: fix it afterwards (restore from backup, retrain staff).

?? A security reviewer approves new software without actually reviewing it. Was the process followed?
- Yes, the approval box was ticked
+ No, the step exists to manage risk and it was skipped in substance
- It depends on the software price
=> A process is only effective if each step does its job. Ticking a box without doing the work is a control failure, and an audit should find it.

## Resources and constraints
@learn Which resources and limits (money, people, law, time) shape security decisions.
@why The CSF is not a checklist to do everything. You prioritize within constraints, which is exactly what Profiles are for.
@nist GV.OC-03
@nist GV.RR-03

**Resources** are what the organization has to work with: people, money, time, technology, information, reputation. **Constraints** limit choices: budget, deadlines, skills, laws, contracts, legacy systems.

A resource becomes a constraint when it runs short. A ₹10 lakh budget is a resource, until three teams all want it.

:::key
When the ideal security measure is not possible yet, organizations use a [[compensating control]]: an alternative measure that reduces the risk in the meantime. Choosing between options under constraints is a governance decision, which is the next module.
:::

?? ABC cannot afford a full monitoring platform this year. It turns on detailed logging and a weekly manual log review instead. What is this?
- Risk avoidance
+ A compensating control
- A policy exception with no risk impact
=> It is an alternative measure that reduces risk while the preferred one is not feasible.
