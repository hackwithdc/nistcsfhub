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
@intro Before you can protect an organization you need a clear picture of what one is: people, teams and resources working towards shared goals. This lesson builds that picture.
@relate The CSF is written for "organizations of all sizes and sectors". Every outcome in it, from GV.OC-01 (know your mission) to RC.RP-01 (run your recovery plan), assumes you know how the organization is put together and who does what. This lesson gives you that mental model.

### Why work gets split into teams

A business may start with one person doing everything: selling, buying, keeping the books, fixing the laptop. As it grows, the work needs more time, more specialist knowledge and more coordination than one person has. So the work is split between people and teams.

:::key
An **organization** is a group of people who work together, using shared resources, responsibilities and processes, to achieve common objectives.
:::

?? What is the best short definition of an organization?
- A building where a company keeps its computers
+ People working together, with shared resources and processes, towards common objectives
- Any group of employees who report to the same manager
=> The definition has three parts: people, shared resources and processes, and common objectives. Security protects all three.

### The usual teams, and where security fits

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

?? ABC Technologies outsources its payroll to another company. Who is still responsible for making sure payroll data is protected?
- Nobody, because there is no payroll department any more
+ ABC, because the responsibility still exists even when the work is outsourced
- Only the outsourcing company
=> Outsourcing moves the work, not the responsibility. CSF 2.0 handles this in GV.SC (supply chain risk management).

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
@intro Organizations exist to achieve something. This lesson connects mission, objectives and daily activities, and shows why security decisions always start from objectives.
@relate This is the very first outcome in the CSF Core: GV.OC-01 says the organizational mission is understood and informs cybersecurity risk management. When you later rate a Profile or rank a risk, the question "which objective does this protect?" is what decides priority.

### From mission to daily tasks

:::stack From purpose to daily work (top steers bottom)
Mission | Why ABC Technologies exists: safe digital payments for small shops
Vision | Where it wants to be: the most trusted payments provider in India
Strategic objectives | 99.9% uptime, 2x customers in 3 years, zero major breaches
Departmental goals | IT: patch critical bugs in 7 days. Sales: 500 new merchants
Daily tasks | Run backups, review access, answer tickets
:::

?? In the ABC Technologies chain, which item steers all the others?
- Daily tasks such as backups
- Departmental goals
+ The mission
=> The mission sits at the top. Vision, objectives, goals and daily tasks all flow down from it.

### Activities, purpose and objectives

An organization does things (activities) for a reason (purpose) to reach results (objectives).

| Word | Meaning | ABC Technologies example |
| --- | --- | --- |
| Activity | What the organization does | Runs an online store and payment portal |
| Purpose | Why it does it | To serve customers and earn revenue |
| Objective | The result it wants | Grow revenue, keep customer trust, protect customer data, keep services available |

:::key
Cybersecurity is never the goal on its own. It exists to protect the organization's **objectives**. This is the first idea in [[GOVERN]]: GV.OC-01 says the mission must be understood and must inform cybersecurity risk management.
:::

?? Which of these is an objective rather than an activity?
- Running a payment portal
+ Keeping customer trust
- Hiring developers
=> Activities are what you do. Objectives are the results you are trying to reach. Keeping customer trust is a result.

### Meet ABC Technologies, our running example

:::example ABC Technologies
Throughout nistcsfhub we follow one made-up company, **ABC Technologies**, a mid-sized software company with an online payment portal, about 200 staff, a cloud hosting provider and customers who trust it with their data. Every concept is shown on this same company so you can see how the pieces connect.
:::

?? Why does the course use the same company, ABC Technologies, in every module?
- Because the CSF only applies to software companies
+ So you can see how concepts connect when they are applied to one organization
- Because NIST uses ABC Technologies in the official document
=> ABC is a made-up company used only by this course. Seeing one organization throughout makes the links between topics visible.

## Stakeholders: who cares what happens
@learn Who the internal and external stakeholders are, and what each expects from security.
@why Stakeholder expectations decide what 'good enough' means. The CSF asks you to know them explicitly.
@nist GV.OC-02
@nist 15 | With an understanding of stakeholder expectations
@intro Many people care about what an organization does, and each wants something different from its security. This lesson shows who they are and why their expectations matter.
@relate GV.OC-02 asks that internal and external stakeholders are understood and their needs and expectations are considered. Section 5 of the CSF also talks about communicating cybersecurity risk to stakeholders. In practice this lesson becomes a stakeholder list in your Organizational Profile.

### Who the stakeholders are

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

?? Which of these is an internal stakeholder of ABC Technologies?
- The RBI
+ ABC's board of directors
- A customer using the payment portal
=> The board sits inside the organization. Regulators and customers are external.

### Directly and indirectly affected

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
@intro Every organization needs to know who decides what and who answers for results. This lesson explains authority, responsibility, accountability and delegation.
@relate GOVERN has a whole Category for this: GV.RR, Roles, Responsibilities, and Authorities. GV.RR-01 makes leadership accountable for cybersecurity risk, and GV.RR-02 asks that roles and authorities are established, communicated and enforced.

### The vocabulary of roles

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

?? What is the difference between responsibility and accountability?
- They mean the same thing
+ Responsibility is doing the task; accountability is answering for the result
- Accountability is doing the task; responsibility is answering for it
=> Many people can be responsible for parts of the work. One person should be accountable for the outcome.

?? An analyst finds a serious risk that is above their authority to accept. What should they do?
- Accept it anyway to save time
+ Escalate it to someone with the authority to decide
- Ignore it until the next audit
=> Escalation takes an issue to someone who has the authority to make the decision.

### Delegation does not remove accountability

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
@intro Rules only matter if they turn into repeatable steps and checks. This lesson shows how a policy becomes a process, a control and, finally, evidence.
@relate GV.PO-01 asks for a cybersecurity policy based on context, strategy and priorities, and GV.PO-02 asks that it is reviewed and updated. The rest of the Core describes outcomes; controls are how you achieve them, and evidence is how you prove it.

### From policy to evidence

:::flow How a rule becomes reality
Policy | "Access must be reviewed every quarter" (the what)
Standard | Which systems, which roles, which tool (the specifics)
Procedure | Step-by-step: export users, managers confirm, remove leavers (the how)
Control | The quarterly review actually happens
Evidence | Signed review report, tickets for removed accounts (the proof)
:::

?? In the flow above, what is the difference between a policy and a procedure?
- There is none
+ A policy says what must happen; a procedure says how to do it step by step
- A procedure is approved by the board; a policy is not
=> Policy = what. Procedure = how. Control = it actually happens. Evidence = proof.

### Processes and the words around them

A **process** is a defined set of steps people follow to complete an activity. Without processes, each person decides their own way, and results become random.

| Term | What it is | Example |
| --- | --- | --- |
| [[policy]] | What the organization expects or requires | "All new software must pass a security review before purchase" |
| Process | The steps to follow | Request → security review → finance approval → purchase |
| [[control]] | A measure that makes sure requirements are followed or risks are managed | Purchase system blocks payment until the security review is recorded |
| [[segregation of duties]] | Splitting a task so no single person controls it end to end | One person requests, another approves, a third pays |
| Monitoring | Ongoing checks by management | Monthly review of purchase records |
| [[audit]] | Independent, systematic examination of evidence | Internal audit tests whether reviews really happened |

?? One person requests a supplier payment and a different person approves it. Which principle is this?
- Least privilege
+ Segregation of duties
- Escalation
=> Splitting a task so no single person controls it end to end is segregation of duties.

### Preventive, detective and corrective controls

Controls come in three broad kinds:

- **Preventive**: stop the problem happening (approval before payment, MFA).
- **Detective**: notice the problem when it happens (log review, alerts).
- **Corrective**: fix it afterwards (restore from backup, retrain staff).

?? Restoring files from a backup after ransomware is which kind of control?
- Preventive
- Detective
+ Corrective
=> It fixes the problem after it happened. MFA would be preventive and log alerts detective.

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
@intro No organization can do everything at once. This lesson explains resources, constraints, and what to do when the ideal control isn't possible yet.
@relate The CSF is deliberately not a checklist. Its Profiles exist so you can prioritize outcomes within real budgets and skills, and GV.RR-03 asks that adequate resources are allocated in line with risk strategy. A compensating control is a common way to reach an outcome when the usual route is blocked.

### Resources and constraints

**Resources** are what the organization has to work with: people, money, time, technology, information, reputation. **Constraints** limit choices: budget, deadlines, skills, laws, contracts, legacy systems.

?? Which of these is a constraint rather than a resource?
- ABC's skilled security staff
+ A law that forbids storing card numbers
- ABC's good reputation
=> Laws, budgets, deadlines and legacy systems limit choices, so they are constraints.

### When the ideal control isn't possible

A resource becomes a constraint when it runs short. A ₹10 lakh budget is a resource, until three teams all want it.

:::key
When the ideal security measure is not possible yet, organizations use a [[compensating control]]: an alternative measure that reduces the risk in the meantime. Choosing between options under constraints is a governance decision, which is the next module.
:::

?? ABC cannot afford a full monitoring platform this year. It turns on detailed logging and a weekly manual log review instead. What is this?
- Risk avoidance
+ A compensating control
- A policy exception with no risk impact
=> It is an alternative measure that reduces risk while the preferred one is not feasible.
