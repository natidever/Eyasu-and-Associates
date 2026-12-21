---
title: "Navigating AI Profiling Under Ethiopia's Personal Data Protection Proclamation"
instrument: "Proclamation No. 1321/2024"
date: 2026-09-30
author: "Yididya Nigatu"
practiceArea: "Technology & Data Protection Law"
readingMinutes: 9
summary: "Businesses now use AI and automated tools for recruitment screening, customer scoring, fraud prevention, marketing and employee monitoring. Ethiopia’s Personal Data Protection Proclamation No. 1321/2024 is the governing framework."
---

## 1. Introduction

Businesses now use AI and automated tools for recruitment screening, customer scoring, fraud prevention, marketing and employee monitoring. The legal question is no longer whether a company uses an “AI system.” It is what personal data the system processes, why it processes that data, what effect the outcome has on individuals, and whether the processing complies with the law.

Ethiopia’s Personal Data Protection Proclamation No. 1321/2024 is the governing framework. It applies to processing by automated means and to processing of data held in a filing system (Article 3(1)). It expressly regulates profiling and automated decision-making, and it also requires registration of controllers and processors, security measures, impact assessments for high-risk processing, privacy by design and mechanisms for handling data-subject rights. The Ethiopian Communications Authority (ECA) is the regulator (Article 2(36)). Its powers include keeping the register of controllers and processors, investigating complaints, issuing enforcement orders and imposing administrative fines (Article 5).

## 2. Definition & Scope of the Subject Matter

Personal data: Personal data is any information relating to an identified or identifiable natural person, whether directly or indirectly, including a name, identification number, location data or online identifier (Article 2(2)).

Sensitive personal data: Article 2(5) treats several categories as sensitive: racial or ethnic origin; genetic or biometric data; physical or mental health; political opinions; membership of a professional association; religious beliefs; the commission or alleged commission of an offence and any related proceedings; communications data, including content and metadata; and any other category the Authority determines from time to time. Biometric data includes facial images, fingerprints and iris scans (Article 2(6)). Processing sensitive data is prohibited unless a specific exception in Article 9 applies.

Profiling: Article 2(8) defines profiling as any form of automated processing of personal data that uses the data to evaluate personal aspects of an individual, in particular to analyse or predict that person’s performance at work, economic situation, health, preferences, interests, reliability, behavior, location or movements. A company does not need to call its system “AI” for these rules to apply. If an automated system evaluates or predicts characteristics of a person, it can fall within the profiling rules.

### Who is Covered?

The Proclamation applies to a controller or processor that is established in Ethiopia and processes data in the context of that establishment. It also applies to one that is not established in Ethiopia but uses equipment in Ethiopia for processing, other than for mere transit, and has a representative established in Ethiopia (Article 3(2)). It covers private and public institutions, including federal and regional bodies and the city administrations of Addis Ababa and Dire Dawa (Article 3(3)).

It does not apply to processing by an individual in the course of purely personal or household activity, to need-to-know exchanges of information between government agencies, to cases where its application is restricted, or to data that originates abroad and merely transits Ethiopia (Article 3(4)). Banks, insurers, employers, hospitals, retailers, telecommunications businesses, schools, NGOs and many other organizations can therefore fall within the framework. The issue is not limited to technology companies. Foreign cloud and AI service providers may fall within the Proclamation’s territorial scope where the conditions in Article 3(2) are satisfied. A foreign vendor is caught only if it uses equipment in Ethiopia (other than for mere transit) and has a representative established in Ethiopia. Even where the vendor falls outside the law, the Ethiopian company using it remains responsible for the processing done on its behalf (Articles 16 and 52).

## 3. Regulatory Impact

For businesses, Proclamation No. 1321/2024 transforms standard software into a significant point of legal exposure. Deploying automated tools blindly creates severe liabilities across five major fronts:

- **AI Training and Purpose Limitation:** Under Articles 6, 7 and 8, burying consent in general terms and conditions is not enough. Where consent is the legal basis, it must be requested separately, and it must be free, informed, specific and clear, with an active step by the person (Article 8). Existing personal data can be reused to train AI only if the new purpose is compatible with the original one, or a fresh lawful basis such as new consent applies (Articles 6(2), 7 and 13(2)). Data collected before the law took effect is covered too (Article 68). Companies need professional data audits to avoid using unlawful datasets.
- **Biometric Data and Automated Profiling:** Article 31(3) strictly bans basing automated profiling or evaluations on sensitive data. Because Article 2(6) classifies facial images and fingerprints as sensitive biometric data, AI-driven facial recognition or biometric systems require particular scrutiny because biometric data is sensitive personal data and its processing is prohibited unless an exception under Article 9 applies. Clients need legal screening to safely restructure biometric hardware workflows.
- **Requirements for High-Risk Automated Processing:** If the assessment shows high risk, Article 48(2) requires the company to consult the Authority before going ahead, and the Authority can prohibit processing that does not comply (Article 48(3)). Where an automated system is likely to pose a high risk to data subjects’ rights and freedoms, Article 47 requires a Data Protection Impact Assessment before processing begins. Businesses require specialized advisors to draft these complex regulatory impact assessments.
- **Breach Notification and Processor Obligations:** While a foreign cloud provider may operate under a relaxed timeline, Article 43(1) gives local data controllers a strict 72-hour window to report data breaches to the Authority. Under Article 16, local companies remain responsible (Articles 16 and 52) if their third-party software contracts fail to bind vendors to equivalent security standards. Corporate clients need custom Data Processing Addendums (DPAs) to bridge the gap between foreign SaaS terms and local law.
- **Local Storage and Cross-Border Transfers:** Article 22(1) explicitly mandates that personal data collected locally must be stored on physical servers inside Ethiopia. Because standard global CRM, HR, and cloud software suites distribute data across international server networks, businesses using international cloud infrastructure must assess whether their architecture satisfies both Article 22 local storage and Articles 18–20 cross-border transfer requirements. Navigating this tension requires expert legal counsel to evaluate software procurement and transfer mechanisms.

### Penalties and Enforcement

Under Article 60(2), where a violation is committed by an institution, involves sensitive data, or involves a minor's data, the administrative fine can reach 4% of total worldwide turnover of the preceding financial year. Article 64 also creates criminal offences in three tiers:

- Failing to notify a breach, failing to implement security measures after one, or processing contrary to the principles: 1 to 3 years' imprisonment, a fine of 60,000 to 100,000 birr, or both.
- Failing to erase data, honor an objection, restrict processing, or respect the right against automated decisions: 3 to 5 years' imprisonment and/or a fine of 100,000 to 200,000 birr.
- Re-identifying data, selling personal data, or making an unlawful cross-border transfer: 5 to 10 years' imprisonment and/or a fine of 200,000 to 600,000 birr.

## 4. Action Plan

Businesses deploying or planning to deploy AI and automated processing systems should execute the following five operational phases in sequence:

- **Phase 1:** Data Inventory & Algorithmic Mapping — Inventory all corporate data assets to flag sensitive categories and minors’ profiles. Map every active automated system to document downstream profiling or automated decision-making. Verify and document the specific lawful processing grounds under Articles 7, 8, and 9 for each mapped data flow. Note that Article 11(4) prohibits processing the data of anyone under 16 for marketing, profiling or merging of profiles.
- **Phase 2:** Algorithmic Testing & Oversight Protocols — Evaluate all systems against Article 31. People have the right not to be subject to solely automated decisions with legal or significant effects (unless a contract, a law or explicit consent applies), and automated evaluation of a person based on sensitive data is banned outright (Article 31(3)). Ensure sensitive datasets are excluded from automated scoring. Before deployment, execute a mandatory Data Protection Impact Assessment (DPIA) under Article 47 for high-risk operations, consulting the Authority where required by Article 48. Establish a formal 'Human-in-the-Loop' (HITL) protocol that designates internal staff with clear operational authority to review and override automated outputs under Article 31(1).
- **Phase 3:** Supply Chain & Data Sovereignty Governance — Audit all third-party cloud, SaaS, and AI vendors to enforce mandatory written contracts satisfying the Article 16 processor requirements. Ensure these agreements restrict sub-processing, prohibit unauthorized AI model training, and mandate strict data location controls. Validate all data flows against the Article 18–22 cross-border transfer frameworks, ensuring local storage mandates are met and prior regulatory approval is secured for exporting sensitive data.
- **Phase 4:** Regulatory Licensing & Administrative Compliance — File organizational processing profiles to secure mandatory controller or processor registration under Article 33, tracking the two-year renewal cycle. Formally appoint a Data Protection Officer (DPO) if triggered by the large-scale or public-sector metrics of Article 40. Maintain the processing registers and access logs required by Article 46 while deploying risk-appropriate security controls under Articles 17 and 42.
- **Phase 5:** Incident Readiness & Individual Rights Enforcement — Establish binding retention schedules and secure destruction rules under Articles 15 and 50. Code an incident response workflow engineered to meet the strict 72-hour regulatory and data-subject breach notification deadlines mandated by Articles 43 and 44. Build localized operational pathways for individuals to seamlessly exercise their statutory rights of access, rectification, erasure, objection, processing restriction, portability, and human review of automated decisions.

## 5. Strategic Recommendations

For corporate clients, personal-data compliance should be built into ordinary business decision-making and not treated as a standalone IT exercise. Legal, compliance, IT, information security, HR and the relevant business units should share responsibility, because many of the questions are legal and contractual.

Any new AI or automated system should pass through legal and compliance review before deployment, particularly where it evaluates individuals or contributes to decisions about employment, credit, access to services or other significant interests. Where a choice exists, businesses should prefer designs that avoid sensitive data in automated evaluation altogether, given Article 31(3).

Contracts with technology providers must include an explicit 'Model-Training Opt-Out Clause.' Ethiopian businesses must contractually prohibit foreign vendors from feeding local corporate or consumer datasets into global algorithmic models, as secondary processing for AI training may breach the purpose limitation rule in Article 6(2) unless it is compatible with the original purpose or covered by fresh consent.

Businesses should also keep documentary evidence of why data is collected, the legal basis, where it is stored, who receives it, how long it is retained and what safeguards apply, because a controller must be able to demonstrate that its processing complies with the Proclamation (Article 52).

Finally, they should monitor the regulations that the Council of Ministers and the directives that the ECA are empowered to issue under Article 69, along with any ECA guidance and implementation materials as the framework develops.

## 6. Conclusion

The Personal Data Protection Proclamation places personal-data processing within a defined regulatory framework, and it makes automated processing an area of particular concern. The legal question is not whether a company uses an application labelled “AI.” It is whether the company’s technology collects, analyses, profiles or makes decisions using personal data and, if so, whether that processing complies with the Proclamation.

The practical starting point is to identify the data, the purpose, the lawful basis, who processes it and the level of risk, and then to decide whether a decision affecting a person requires meaningful human involvement. Where sensitive data, children’s data, foreign providers or significant automated decisions are involved, the pre-processing duties (impact assessment, consultation and registration) and the penalties make it essential to address compliance before deployment, not after a complaint, breach or regulatory inquiry. Ultimately, Proclamation No. 1321/2024 makes compliance with personal-data requirements an important consideration when businesses deploy systems that process, profile or make decisions using personal data.
