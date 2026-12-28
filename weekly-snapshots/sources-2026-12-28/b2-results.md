# b2 results: GA HI IA ID IL (2026-12-28)

All sources fetched today; copies in audit2/dl-b2/.

## GEORGIA

Sources:
- GDOL UI Claimant Handbook (current), https://dol.georgia.gov/document/unemployment-benefits/ui-claimant-handbook/download
  - Glossary: "Claim Effective Date – The Sunday of the week in which your initial claim for benefits is filed."
  - p.31: "The benefit year is a 52-week period starting on the Sunday of the week you file a valid claim (regardless of the day it is actually filed)."
- GDOL Rule 300-2-4-.03(1)(a)2(ii), https://rules.sos.ga.gov/GAC/300-2-4 : "an individual may not request payment for any claim week ending before the date the initial benefit claim was filed."
- GDOL "Get Unemployment Assistance", https://dol.georgia.gov/node/2336 : "Claims are effective on the date they are filed and are not retroactive to the last day worked."
- GDOL FAQ, https://dol.georgia.gov/node/2326 : "Your claim is effective the Sunday prior to the claim filing date for claims filed on or after July 1, 2019."
- No backdate or good-cause late-filing provision appears anywhere in GDOL Rules subjects 300-2-1 through 300-2-9 (searched all for backdat/predat/antedat/waiting).

| Line | Verdict | Note |
|---|---|---|
| 775 | OK | Effective date is the Sunday of the file week; rule bars paying any week ending before the filing date; no backdate mechanism found. |
| 799 | OK | Same sources. |

### Extra: GA waiting week (site: waitingWeek true, "1-week wait", eligibility item "You serve a one-week unpaid waiting period")
Verdict: UNVERIFIED. I could not confirm it either way.
- Handbook: the "Waiting Week 14" heading is in the table of contents, but page 14 has no waiting-week text at all. It goes straight from WBA Calculation to Deductions. The worked example on p.17 ("request a weekly payment for your first week of benefits (ending on Saturday the 8th)") never mentions an unpaid week. Hawaii's handbook, by contrast, states the unpaid week explicitly.
- GDOL Rules chapter 300-2 (all 9 subjects on rules.sos.ga.gov): no waiting-week provision.
- GDOL FAQ (node/2326) and benefits page (node/2336): nothing about a waiting week.
- HB 1090 (2020, signed), https://gov.georgia.gov/document/2020-signed-legislation/hb-1090/download, rewrote 34-8-193(d) and (e). The text shown is about maximum benefits and earnings, with no waiting-week language. SB 447 (2011), which would have added one, is listed as dead (LegiScan, a lead only).
- Could not read the statute: Justia and FindLaw return Cloudflare challenges, and auto mode denied a bypass attempt (not pursued). USDOL sigpros/comparison PDFs return 403.
- Evidence leans toward "no waiting week": the empty handbook section, no rule, no FAQ mention, and a paid "first week" in the example. But that is absence of evidence, not a source.
- Recommendation: Patrick should open O.C.G.A. 34-8-193 and 34-8-195 on Justia in a normal browser (https://law.justia.com/codes/georgia/title-34/chapter-8/article-7/), or call GDOL at 877-709-8185, before the flag stays or flips. If nobody can confirm, the most cautious wording is to take "1-week wait" out of the metaDescription and drop the eligibility item "You serve a one-week unpaid waiting period before paid benefits begin" instead of asserting either answer. Also note: the handbook p.21 says WorkSource Georgia registration is due "within 10 days of your first UI benefit payment", so the GA metaDescription's "Register with WorkSource Georgia" is fine.

## HAWAII

Source: DLIR UI Claimant Handbook Rev 1/26, https://labor.hawaii.gov/ui/files/2026/01/DLIR-UI-Claimant-Handbook-Rev1.26-with-BABEL.pdf
- p.16 "Mandatory job search registration": "Hawaii's residents will be automatically registered for work with HireNet Hawaii, the WDD's online platform that offers various employment services to job seekers." Out-of-state claimants "must register for work and keep your registration active with the Employment Service or American Job Center in your local area." Union members: the union must submit Form UC-226 "within 7 days of your application."
- Nothing in the handbook says payments are held until a HireNet profile is complete.
- p.14: "When filing your biweekly claim, you must file for each week separately."
- Glossary: "Claim effective date – Your benefit year starts on the Sunday of the week when you file your first claim for benefits."

| Line | Verdict | Replacement |
|---|---|---|
| 817 metaDescription | CHANGE | "Hawaii: $868/week max, 26 weeks, 1-week wait. File at huiclaims.hawaii.gov the week you separate. Hawaii residents are registered with HireNet Hawaii automatically." |
| 874 tip | CHANGE | { headline: "Use HireNet Hawaii for your job search.", body: "DLIR registers Hawaii residents with HireNet Hawaii automatically when you file. If you live in another state, you must register with the job service where you live, and union members need their union to send Form UC-226 within 7 days of filing." } |

Other HireNet strings in the HI entry (not on the claims list, but asked for):
- Line 841 documentsNeeded "Hawaii unemployment registration with HireNet Hawaii": REMOVE the whole item. Registration is automatic, so it is not a document you need before filing.
- Line 847 commonMistakes "Skipping HireNet Hawaii registration, required for active claimants": CHANGE to "Ignoring your work search, Hawaii requires active job search every week you claim, and HireNet Hawaii registration is automatic so it does not count as a search". (Or REMOVE the item if you want it shorter.)
- Also: howToFile "File weekly certifications" should be "File biweekly claims, answering for each week separately" per handbook p.14.

## IDAHO

Sources:
- IDAPA 09.01.30.425 (current rules PDF), https://adminrules.idaho.gov/rules/current/09/090130.pdf
  - .425.03.a: "A claim filed via the Internet or an American Job Center is effective as of the Sunday of the week of the date shown on the date/time stamp."
  - .425.01: "When the Central Claims Office has determined that a claimant's attempt to file an initial claim was delayed due to problems with the Department's telephone or electronic filing system, the claim may be backdated if the claimant reported the access problem to the Central Claims Office within seven (7) days of the date the problem occurred."
- Claimant Guide Aug 2024, https://www.labor.idaho.gov/wp-content/uploads/2024/06/UI_Claimant-guide_Aug-2024.pdf, p.16-17: "Idaho law does not allow claims to be backdated."
- Idaho Labor Q&A, https://www.labor.idaho.gov/unemployment-benefits/questions-answers/ : "You may apply online using the Claimant Portal. We don't accept claims over the telephone."

| Line | Verdict | Replacement |
|---|---|---|
| 895 metaDescription | OK | The agency's own wording is "does not allow claims to be backdated"; the only exception is a narrow one for system failures. Fine for a meta. |
| 910 | OK | Online-only is confirmed by the Q&A; no backdating is confirmed by the guide. |
| 923 | OK | |
| 948 FAQ | CHANGE | "File the same week you separate from your employer. Your claim starts on the Sunday of the week you file, and Idaho does not backdate claims, so waiting even a few days can cost you a week of benefits. The only exception is if Idaho Labor's own filing system kept you from filing and you reported the problem within 7 days." |

## ILLINOIS

Sources:
- IDES Employment Service Registration Requirement FAQs, https://ides.illinois.gov/unemployment/insurance/employment-registration-requirement.html
  - "If you file a new claim and are subject to the registration requirement, unemployment insurance benefits will not be paid until your registration with IllinoisJobLink.com is complete."
  - "Your registration will be considered complete when you create or upload at least one résumé."
  - "If you are required to register and do not do so by the due date, you will not be eligible for unemployment insurance benefits for any week prior to the week in which you complete your registration."
  - "IDES will inform you if you fit into one of the narrow exceptions."
- IDES handbook, Certification, https://ides.illinois.gov/unemployment/resources/unemployment-insurance-benefit-handbook/ui-benefit-handbook----certification.html : "You must certify every two weeks for the weeks just ended."
- IDES handbook, When and Where to File: "Benefits are paid bi-weekly (every other week) for two calendar weeks of unemployment."
- Benefit Rights Information CLI100L: "You must certify every two weeks on your assigned day (Monday, Tuesday or Wednesday) or on open call days (Thursday or Friday)."

| Line | Verdict | Replacement |
|---|---|---|
| 993 | CHANGE (precision) | "Skipping IllinoisJobLink.com registration, IDES won't pay benefits until you upload a résumé there, and weeks before you finish can be lost if you miss the due date" |
| 1018 FAQ | OK | Biweekly is confirmed; "won't release payments until both steps are complete" matches "will not be paid until your registration with IllinoisJobLink.com is complete." (Optional: add "unless IDES tells you that you are exempt.") |
| 1023 tip | OK | Optional precision: "...until your IllinoisJobLink.com registration is complete, which means at least one résumé uploaded." |

## IOWA

Source: IWD UI Claimant Handbook 2026-2027 PDF, https://workforce.iowa.gov/media/2589/download?inline
- p.16: "Work registration will be considered valid when, at a minimum, the following is in your IowaWORKS account: Your SSN has been provided. An active résumé is created and accessible for employers." Also: "If your work registration is not active, you will receive a notice to update your résumé. Failure to do so may result in a denial of benefits."
- Later in the handbook: "Failure to register for work can result in denial of benefits."

| Line | Verdict | Replacement |
|---|---|---|
| 1141 | CHANGE (minor) | "Leaving your IowaWORKS registration incomplete, IWD only counts it once your Social Security number is entered and an active résumé is visible to employers, and failing to register can mean a denial of benefits" |

Supporting note: the IA handbook also says "The effective date of the claim will not be changed for applications that were filed late." That supports the IA howToFile line 1129.
