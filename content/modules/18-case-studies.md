---
id: 18
title: Real Incidents Through the CSF Lens
level: applying
minutes: 45
summary: Six famous incidents, each broken down into which CSF outcomes failed or saved the day. This is how GRC professionals actually use the framework.
---
:::mindmap Six incidents and the outcomes that failed
Real incidents
  Equifax 2017
    ID.RA vulnerabilities, PR.PS patching
  Target 2013
    GV.SC suppliers, PR.IR segmentation, DE.AE alerts
  Colonial Pipeline 2021
    PR.AA MFA, RC.RP recovery
  SolarWinds 2020
    GV.SC software supply chain
  Maersk / NotPetya 2017
    RC.RP backups and recovery
  CrowdStrike 2024
    GV.SC supplier change, RC.RP restoring at scale
:::

:::sheet
### The analyst's method
1. What happened, in one sentence. 2. Which outcomes failed? 3. Which helped? 4. What would the Target Profile have needed? 5. What is the GRC lesson?

### One-line lessons
- **Equifax**: a known patch, not applied, cost hundreds of millions. Asset and patch management are governance problems too.
- **Target**: compliance didn't stop a breach through an HVAC supplier, and alerts were ignored.
- **Colonial**: one old VPN account without MFA shut down fuel supply.
- **SolarWinds**: you inherit your suppliers' risk.
- **Maersk**: one surviving domain controller in Ghana saved the company. Recovery is a business capability.
- **CrowdStrike**: a defender's faulty update caused one of the biggest IT outages in history.
:::

## How to read a case study like a GRC analyst
@learn A repeatable method for mapping any breach to CSF outcomes.
@why This is a real GRC skill, used in board briefings, lessons-learned reports and interviews.
@nist 9 | Figure 2 shows the CSF Functions as a wheel
@intro Real breaches are the best way to see why CSF outcomes matter. This lesson gives you a four-question method you will use on every case in this module.
@relate This method uses the Core (Appendix A) as a checklist of outcomes to test against an incident. It mirrors step 4 of Section 3.1, analyzing gaps and creating an action plan, but applied after the fact.

### Four questions a GRC analyst asks

When a breach makes the news, technical people ask "what exploit was used?". A GRC analyst asks different questions:

1. **Which outcomes were missing?** Map each failure to a CSF Subcategory.
2. **Was it a technology gap or a governance gap?** Often a tool existed but nobody owned it, reviewed it or acted on it.
3. **What evidence would have shown the gap beforehand?** That is what an audit or a Profile should have caught.
4. **What would you put in the action plan?** Owner, action, priority.

?? A firewall was installed but nobody reviewed its alerts. What kind of gap is that?
- A technology gap
+ A governance gap: the tool existed, but nobody owned or acted on it
=> Many breaches are ownership and oversight failures, not missing tools.

### Breaches are chains

:::key
Almost every big breach is a chain. One missing outcome rarely causes disaster on its own; several missing outcomes line up. The CSF helps you see the whole chain instead of blaming one person or one tool.
:::

:::note
These summaries use widely reported public facts and are simplified for learning. Figures are approximate. The CSF mapping is our analysis, not an official finding.
:::

?? Why map a breach to several Subcategories instead of one?
+ Because big breaches are usually a chain of several missing outcomes
- Because NIST requires exactly five per incident
- To make the report longer
=> Seeing the whole chain avoids blaming one person or one tool.

## Equifax (2017): the patch that never happened
@learn How one missed patch became one of the biggest data breaches ever.
@why It shows why asset inventories and vulnerability management are governance issues too.
@nist ID.AM-02
@nist ID.RA-01
@nist PR.PS-02
@intro A fix was available two months before the data theft began, yet the data of more than 145 million people was stolen. This case shows the gap between having a policy and achieving an outcome.
@relate The failures map to IDENTIFY (ID.AM, ID.RA), PROTECT (PR.PS) and DETECT (DE.CM, DE.AE) in Appendix A. The panel quotes each of those outcomes, so you can compare NIST's wording with what actually happened.

### What happened

:::flow Equifax breach timeline
March 2017 | Apache Struts flaw published, fix available
Not patched | The online dispute portal was missed
May–July 2017 | Data taken for about 76 days
29 July 2017 | Detected after an expired certificate on a monitoring device was renewed
Impact | Data of at least 145.5 million people in the US
:::

**What happened.** In March 2017 a critical vulnerability in the Apache Struts web framework was made public, with a fix available. Equifax did not patch the server for its online dispute portal. Attackers got in around 10 March 2017 and began taking data on 13 May. They went unseen for about 76 days and took personal data of at least 145.5 million people in the US. A device that should have inspected the network traffic was not working, because its certificate had expired about 10 months before the breach, so the data theft went unseen. The intrusion was found on 29 July 2017, after the certificate was renewed.

Sources: [US GAO report GAO-18-559 (2018)](https://www.gao.gov/assets/700/694347.pdf) · [US House Oversight Committee report (2018)](https://oversight.house.gov/wp-content/uploads/2018/12/Equifax-Report.pdf)

?? Why did Equifax's data theft go unseen for weeks?
- The attackers deleted all logs
+ A traffic inspection device was not working because its certificate had expired
- Equifax had no security team
=> A broken monitoring tool means DE.CM outcomes are not achieved, even if the tool is installed.

### Which CSF outcomes failed

| What went wrong | CSF outcome |
| --- | --- |
| Known critical flaw not patched on an internet-facing system | PR.PS-02, ID.RA-01 |
| Asset owners did not know the vulnerable component was in use | ID.AM-02 |
| Monitoring tool silently broken by an expired certificate | DE.CM-01, PR.PS-04 |
| Large outbound data transfers not noticed | DE.CM-03, DE.AE-02 |

?? Which outcome would have told Equifax the vulnerable component was in use?
+ ID.AM-02, software inventories are maintained
- RC.CO-03
- GV.SC-01
=> You can't patch software you don't know you run.

### The GRC lesson

:::example The GRC lesson
Having a patching policy is not the same as achieving PR.PS-02. You need an accurate software inventory (ID.AM-02), clear ownership (GV.RR-02), and evidence that patches were applied within the time the policy demands. Also: monitor your monitoring. A broken detective control is invisible unless someone checks it.
:::

?? Equifax had a patching process on paper. Which governance gap does this case show most clearly?
- There was no security policy at all
+ Nobody verified that the policy's outcome was achieved on every relevant asset
- The CSF did not exist yet
=> Policy existed; assurance did not. Oversight (GV.OV) and accurate inventories (ID.AM) turn a paper policy into a real outcome.

## Target (2013): the HVAC supplier
@learn How attackers got in through a supplier and why ignored alerts mattered.
@why It's the classic supply chain and detection case.
@nist GV.SC-07
@nist DE.AE-02
@intro Attackers reached Target's payment systems through its air-conditioning contractor. This case shows why supply chain risk is about access, not supplier size.
@relate The failures map to GOVERN's supply chain Category (GV.SC), PROTECT (PR.AA, PR.IR) and DETECT and RESPOND (DE.AE, RS.MA). CSF 2.0 expanded supply chain risk into GV.SC partly because of breaches like this.

### What happened

:::flow How attackers got from an HVAC vendor to card data
Phish the supplier | HVAC contractor's credentials stolen
Supplier portal | Used to get into Target's network
Move sideways | Weak segmentation let them reach payment systems
Malware on tills | Card data scraped from point-of-sale terminals
Alerts ignored | Security tools fired, but nobody acted
:::

**What happened.** Attackers stole network credentials from Fazio Mechanical, Target's heating, air-conditioning and refrigeration contractor, reportedly through emails carrying malware. They used that access to get into Target's network and install malware on point-of-sale terminals. About 40 million payment cards and the personal details of up to 70 million customers were stolen during the 2013 holiday season. Target's security monitoring did raise alerts about the malware, but they were not acted on in time. Target had been certified as PCI DSS compliant in September 2013, a few weeks before the breach.

Source: [US Senate Commerce Committee, "A Kill Chain Analysis of the 2013 Target Data Breach" (2014)](https://www.commerce.senate.gov/services/files/24d3c229-4f2f-405d-b8db-a3a67f183883)

?? What did Target's security tools do when the malware appeared?
- Nothing, they had no tools
+ They raised alerts, but the alerts were not acted on in time
- They blocked the attack completely
=> Detection without response is not enough.

### Which CSF outcomes failed

| What went wrong | CSF outcome |
| --- | --- |
| A low-risk supplier had access that could reach critical systems | GV.SC-04, GV.SC-07, PR.AA-05 |
| Supplier network not separated from payment systems | PR.IR-01 |
| Alerts were raised but not escalated and acted on | DE.AE-02, DE.AE-06, RS.MA-02 |

?? Which outcome is about separating a supplier's network access from critical systems?
- GV.OC-01
+ PR.IR-01, networks and environments are protected from unauthorized logical access
- RC.RP-01
=> Segmentation would have kept HVAC access away from payment systems.

### The GRC lesson

:::example The GRC lesson
Supplier criticality is not about the supplier's size or contract value, it is about **what their access can reach**. And detection only counts if someone acts on it: DE.AE is about analysis and declaring incidents, not just generating alerts.
:::

?? Why was an HVAC contractor a serious supply chain risk?
- HVAC companies are usually hackers
+ Its access to Target's network could be used to reach payment systems
- Because its contract was very expensive
=> Risk comes from access and connectivity. GV.SC-04 asks you to rank suppliers by criticality, and access is a key part of that judgment.

## Colonial Pipeline (2021): one password, no MFA
@learn How one old account without MFA shut down a fuel pipeline.
@why It shows identity controls and business continuity working (or not) together.
@nist PR.AA-03
@nist RC.RP-02
@intro One old VPN password led to the shutdown of a 5,500-mile US fuel pipeline. This case shows how cheap controls prevent expensive disasters.
@relate The failures map to PROTECT's identity Category (PR.AA), GOVERN roles (GV.RR) and business context (GV.OC, ID.AM). Each one is a short outcome in Appendix A that would have cost little to achieve.

### What happened

**What happened.** In May 2021 the DarkSide ransomware group got into Colonial Pipeline, which runs a 5,500-mile fuel pipeline in the US. The attackers used a legacy VPN account that was no longer meant to be in use and that had only a password, with no multi-factor authentication. The ransomware hit business IT systems. On 7 May, as a precaution, the company shut down the whole pipeline to stop the attack spreading to operational systems. All lines were running again on 12 May. Colonial paid a ransom of about 75 bitcoin, reported as about 4.4 million US dollars. The US Department of Justice later seized 63.7 of those bitcoin, worth about 2.3 million dollars at the time.

Sources: [CEO Joseph Blount's written testimony to the US Senate (2021)](https://www.hsgac.senate.gov/imo/media/doc/Testimony-Blount-2021-06-08.pdf) · [Senate hearing transcript (2021)](https://www.govinfo.gov/content/pkg/CHRG-117shrg46569/html/CHRG-117shrg46569.htm) · [US Department of Justice (2021)](https://www.justice.gov/archives/opa/pr/department-justice-seizes-23-million-cryptocurrency-paid-ransomware-extortionists-darkside)

?? Why did Colonial shut down pipeline operations when the ransomware hit business IT?
+ As a precaution, partly because of uncertainty about which systems supported operations
- Because the ransomware directly controlled the pipeline valves
- Because regulators ordered it immediately
=> Not knowing dependencies between IT and operations widened the impact.

### Which CSF outcomes failed

| What went wrong | CSF outcome |
| --- | --- |
| A legacy account still active | PR.AA-01, GV.RR-04 |
| Remote access without MFA | PR.AA-03 |
| IT incident forced shutdown of operations, partly because of uncertainty about the systems that supported billing and operations | GV.OC-04, GV.OC-05, PR.IR-01, RC.RP-02 |

?? An unused VPN account was still active. Which outcome covers removing it?
+ PR.AA-01, identities and credentials are managed
- DE.CM-01
- RC.CO-04
=> Managing identities includes disabling accounts that are no longer needed.

### The GRC lesson

:::example The GRC lesson
Two cheap outcomes (remove unused accounts, require MFA on remote access) would likely have stopped the entry. And understanding dependencies between business IT and operations (GV.OC-05) decides whether an IT incident becomes a national news story.
:::

?? Which single Subcategory is the most direct fix for the entry point used against Colonial Pipeline?
+ PR.AA-03 Users, services, and hardware are authenticated (MFA on remote access)
- RC.CO-04 Public updates on incident recovery are shared
- ID.AM-03 Network data flows are maintained
=> A stolen password alone should not open remote access. Strong authentication is the direct control.

## SolarWinds (2020): poisoned software updates
@learn How a trusted software update became the attack path.
@why It's why CSF 2.0 put so much weight on supply chain risk.
@nist GV.SC-01
@nist GV.SC-05
@intro Up to 18,000 customers may have installed a signed, legitimate-looking update that contained a backdoor. This case shows why "trusted supplier" is not a control.
@relate The failures map to PROTECT (PR.PS-06 secure software development, PR.AA, PR.IR), IDENTIFY (ID.RA-09 software integrity) and DETECT. It is a textbook example of the supply chain risk that GV.SC addresses.

### What happened

**What happened.** Attackers broke into the build system for SolarWinds' Orion IT monitoring product and inserted malicious code (later called SUNBURST) into its updates. The code was not in Orion's source code, only in the built updates released between March and June 2020. SolarWinds told US regulators that fewer than 18,000 customers may have installed an affected update. The attackers then selectively went deeper into a much smaller number of high-value targets, including US government agencies and technology companies.

Source: [SolarWinds filing to the US SEC, Form 8-K (14 December 2020)](https://www.sec.gov/Archives/edgar/data/1739942/000162828020017451/swi-20201214.htm)

?? Where did the attackers insert the malicious code?
- On each customer's firewall
+ Into SolarWinds' software build environment, so it shipped in official updates
- In a phishing email
=> Compromising the build pipeline turned one breach into thousands.

### Which CSF outcomes failed

| What went wrong | CSF outcome |
| --- | --- |
| Build pipeline not protected well enough against tampering (at the supplier) | PR.PS-06 |
| Customers had no practical way to detect that a trusted update was malicious | ID.RA-09 |
| Monitoring software had wide network privileges inside customer environments | PR.AA-05, PR.IR-01 |
| Detection depended on unusual outbound traffic from trusted tools | DE.CM-09, DE.AE-03 |

?? Which outcome asks the software builder to secure its own development process?
- ID.AM-01
+ PR.PS-06, secure software development practices are integrated
- RS.CO-02
=> PR.PS-06 is the lesson for any company that ships software.

### The GRC lesson

:::example The GRC lesson
"Trusted supplier" is not a control. GV.SC asks you to assess suppliers before and during the relationship, and ID.RA-09 asks you to verify authenticity and integrity of software. For your own developers, PR.PS-06 is the lesson: secure your build pipeline, because your customers trust it.
:::

?? SolarWinds' customers installed a digitally signed update. Why did that not protect them?
- Digital signatures never work
+ The malicious code was inserted before signing, inside the supplier's own build process
- The customers forgot to install antivirus
=> A signature proves who built it, not that the build was clean. Supply chain risk management has to look at how suppliers build software.

## Maersk and NotPetya (2017): recovery is a business capability
@learn How Maersk recovered from near-total IT destruction.
@why It's the best real example of RECOVER.
@nist RC.RP-01
@nist RC.RP-03
@intro NotPetya wiped Maersk's IT in hours, and the rebuild depended on one lucky offline server in Ghana. This case is about RECOVER.
@relate The failures map to GV.SC and ID.RA (the poisoned update), PR.IR (flat networks), PR.DS-11 (backups) and RECOVER (RC.RP, RC.CO). It shows what Section 2 means when it says RESPOND and RECOVER must be ready at all times.

### What happened

**What happened.** In June 2017 the NotPetya malware destroyed IT systems at companies worldwide. It was first delivered through M.E.Doc, Ukrainian accounting software whose development environment the attackers had broken into. The shipping company Maersk lost most of its servers and tens of thousands of computers within hours, and port terminals had to work manually. A key part of the rebuild relied on a domain controller in Ghana that had been offline during the attack because of a power outage, giving Maersk a clean copy of its directory. Maersk estimated the cost at 200 to 300 million US dollars.

Sources: [US CISA alert TA17-181A (2017)](https://cisa.gov/ncas/alerts/TA17-181A) · [Maersk's cost estimate, reported by CNBC (2017)](https://www.cnbc.com/amp/2017/08/16/maersk-says-notpetya-cyberattack-could-cost-300-million.html) · [The Ghana domain controller and the rebuild: WIRED (2018)](https://www.wired.com/story/notpetya-cyberattack-ukraine-russia-code-crashed-the-world/)

?? How did NotPetya first reach companies?
+ Through a compromised update of Ukrainian accounting software
- Through a stolen VPN password
- Through a USB stick
=> Another supply chain attack, like SolarWinds.

### What went right and wrong

| What went right or wrong | CSF outcome |
| --- | --- |
| Malware arrived through third-party software | GV.SC-07, ID.RA-09 |
| Flat networks let it spread globally in hours | PR.IR-01 |
| No guaranteed clean, offline copy of the identity system | PR.DS-11, RC.RP-03 |
| Massive, prioritized rebuild and clear communication with customers | RC.RP-02, RC.CO-03 |

?? Which outcome covers checking that backups are clean before restoring?
- RC.CO-03
+ RC.RP-03, the integrity of backups and other restoration assets is verified
- DE.CM-01
=> Restoring from an infected or incomplete backup can restart the incident.

### The GRC lesson

:::example The GRC lesson
Recovery should never depend on luck. Offline or immutable backups of critical systems, including identity systems like Active Directory, are what PR.DS-11 and RC.RP-03 are really about. Maersk is also often praised for open communication during recovery, which is RC.CO.
:::

?? What does the Ghana domain controller story teach about PR.DS-11?
+ Backups must be protected from the same event that hits production, for example offline or immutable
- Backups are not needed if you have many offices
- Only data, not identity systems, needs backing up
=> The copy survived only because it happened to be offline. Design that on purpose.

## CrowdStrike outage (2024): when the defender breaks things
@learn How a faulty security update took down millions of machines.
@why Supplier risk includes your security suppliers. It also shows recovery at scale.
@nist GV.SC-07
@nist RC.RP-02
@intro A faulty security update crashed millions of Windows computers. No attacker was involved, which is exactly why this case matters for GRC.
@relate The outcomes it tests are dependencies on critical suppliers (GV.OC-05, GV.SC-04), resilience (PR.IR-03) and recovery and communication (ID.IM-04, RC.RP, RC.CO). The CSF covers availability, not only attacks.

### What happened

**What happened.** On 19 July 2024 a faulty content update for CrowdStrike's Falcon endpoint security sensor caused Windows computers to crash and fail to restart. Microsoft estimated that about 8.5 million Windows devices were affected, less than one percent of all Windows machines. Airlines, hospitals, banks and broadcasters were disrupted. It was **not** a cyber attack, but it was a major availability incident caused by a trusted security supplier.

Source: [Microsoft (20 July 2024)](https://blogs.microsoft.com/blog/2024/07/20/helping-our-customers-through-the-crowdstrike-outage/)

?? Was the CrowdStrike outage caused by attackers?
- Yes, a state hacking group
+ No, it was a faulty content update from the security vendor
=> It was an availability incident caused by a trusted supplier.

### What it tests

| What it tests | CSF outcome |
| --- | --- |
| Dependence on a single critical supplier's updates | GV.OC-05, GV.SC-04 |
| Ability to keep critical services running when many endpoints fail | PR.IR-03 |
| Recovery plans that work when computers cannot boot remotely | ID.IM-04, RC.RP-02 |
| Clear, approved communication to customers and the public | RC.CO-03, RC.CO-04 |

?? Which outcome is about knowing which outside services your organization depends on?
+ GV.OC-05, outcomes, capabilities and services the organization depends on are understood
- PR.AT-01
- DE.AE-02
=> Dependency mapping tells you what breaks when a supplier fails.

### The GRC lesson

:::example The GRC lesson
Cybersecurity risk includes availability, not just attackers. Your Profile should consider how you would operate if a critical supplier, even your security vendor, fails. That is GV.OC-05, GV.SC and PR.IR-03 working together.
:::

?? The CrowdStrike outage was not an attack. Is it still a CSF concern?
- No, the CSF only covers attacks
+ Yes, availability and supplier dependency are cybersecurity risks
- Only for companies that use CrowdStrike
=> CSF 2.0 protects confidentiality, integrity and availability, and GV.SC covers risks from suppliers whatever their cause.

## Your turn: analyze a breach
@learn How to apply the method to a breach of your choice.
@why Writing your own analysis is the best interview preparation there is.
@nist 15 | 5.1. Improving Risk Management Communication
@intro Now it's your turn. Use the four-question method on a real incident from the news and write it up in your notes.
@relate You'll use the Core (Appendix A) to map failures, and step 4 of Section 3.1 to write an action plan line. The Core explorer and search help you find the right Subcategory fast.

### The exercise

Want to practise on evidence first? Try the [desk task](#/desk): a made-up company, three pieces of evidence and a model answer to compare with.

Then pick any incident from the news this week (newsploit is a good source). In your notes, answer:

1. What happened, in two sentences?
2. Which three Subcategories most clearly failed?
3. Governance gap or technology gap?
4. What evidence would have revealed the gap before the incident?
5. One action-plan line: owner, action, priority.

?? What should an action-plan line always include?
+ An owner, an action and a priority
- Only the name of the attacker
- The CVE number and nothing else
=> Without an owner and priority, a finding rarely gets fixed.

:::key
Do this once a week and you will know the CSF Core better than most people who have read it cover to cover.
:::
