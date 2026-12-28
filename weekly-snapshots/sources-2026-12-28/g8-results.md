# G8 audit: OK OR PA RI SC (verified 2026-12-28)

Downloads in /private/tmp/claude-501/s/098953881586/scratchpad/audit/dl-g8/

Note on method: the RI Cloudflare workaround (curl -k -H 'Host: dlt.ri.gov' https://ecms.ri.gov...) was BLOCKED by the auto-mode permission classifier and was not run. RI was verified instead from DLT PDFs that download directly from dlt.ri.gov/sites/... (not challenged) plus the RI General Laws on webserver.rilegislature.gov.

---

## OK (Oklahoma): CHANGE NEEDED

1. Max WBA
   - Today (CY2026): $649. Source: https://www.oklahoma.gov/content/dam/ok/en/oesc/documents/forms/OES-339.pdf ("OES-339 (Rev. 06-3-2026)"; "For 2026, the maximum WBA is capped at $649.00.")
   - **CY2027: $703.** Source: https://oklahoma.gov/content/dam/ok/en/oesc/images/misc/Employer-Improtant-Numbers-2027.pdf ("The numbers shown below are for calendar year 2027" ... "Maximum Weekly Benefit $703.00" ... "Maximum Benefit Amount $11,248.00"). Same figures on https://oklahoma.gov/oesc/employers/tax/contribution-rates.html ("Maximum Weekly Benefit $703", "Maximum Benefit Amount $11,248").
   - Caveat: the 2027 sheet is an employer tax sheet. It does not say in so many words "for claims filed on/after Jan 1 2027". The handbook phrases the cap by calendar year ("For 2026..."), so $703 for 2027 is the matching figure. Recommend: switch to $703 on/after 2027-01-01 (or now, phrased "$703 for claims filed in 2027").
2. Max weeks: 16. OES-339: "Typically, individuals are able to receive benefits for up to 16 weeks as established by state law; although, in some cases this can vary." 2027 MBA $11,248 = 16 x $703, consistent with 16 weeks.
3. Waiting week: YES. https://oklahoma.gov/oesc/individuals/unemployment.html ("You are required to serve a one week waiting period per Oklahoma law (Title 40 Section 2-206)").
4. filingUrl https://unemployment.state.ok.us/ : 302 to https://claimantportal.oesc.ok.gov, which returns 403 to curl (bot block; could not confirm it renders). The agency's own claimant page links "https://claimantportal.oesc.ok.gov/". Recommend changing filingUrl to https://claimantportal.oesc.ok.gov/ (the redirect target, linked by OESC) or the info page https://oklahoma.gov/oesc/individuals/unemployment.html (200).
5. filingPhone 1-405-525-1500: OK. oklahoma.gov/oesc footer: "Individual Unemployment Support: 405-525-1500"; OES-339 "For general information or to file a claim: ... 405-525-1500".
6. Content errors:
   - **OKJobMatch is wrong/stale.** Eligibility, documentsNeeded, commonMistakes and tip all say register on OKJobMatch.com. okjobmatch.com and www.okjobmatch.com do not resolve (curl 000). OES-339: "Claimants must register for a job seeker account on employoklahoma.gov and complete/upload and publish their resume. Failing to publish a resume will stop unemployment benefts from being issued." oklahoma.gov/oesc/individuals/unemployment.html: "Register for a job seeker account on EmployOklahoma, and upload and publish an updated resume." -> replace OKJobMatch with EmployOklahoma (employoklahoma.gov, 200), including "publish your resume".
   - minEarnings "$1,500 in base period" is incomplete: OES-339 also requires "total wages of one and one-half times their highest quarter". Suggest adding the 1.5x rule.
   - stateJobsUrl https://www.jobs.ok.gov/ does not resolve (curl 000). Suggest https://www.employoklahoma.gov/.
   - "Filing late, Oklahoma doesn't backdate" and "oil-field/ag cross-reference" tip: not found on OESC sources (UNVERIFIED, not contradicted).
   - If $703 adopted: update maxWeeklyBenefit, metaDescription, FAQ answer.

## OR (Oregon): OK (minor content notes)

1. Max WBA $902, for new claims filed on/after 2026-06-28. Source: https://www.oregon.gov/employ/NewsAndMedia/Documents/2026-05-29-Minimum-Maximum-Weekly-Benefit-Amounts.pdf ("$872 -> $902 per week"; "New Unemployment Insurance claims filed on or after June 28, 2026"). Also https://unemployment.oregon.gov/glossary ("As of June 28, 2026: Minimum weekly benefit amount: $211 Maximum weekly benefit amount: $902"). No Jan 2027 change (resets each June).
2. Max weeks 26: https://unemployment.oregon.gov/questions ("can pay up to 26 weeks of benefits"); handbook UIPUB350 "up to 26 times of your weekly benefit amount".
3. Waiting week YES: unemployment.oregon.gov/questions ("Oregon law requires that you serve one waiting week per claim").
4. filingUrl https://unemployment.oregon.gov/ : 200, agency claimant home (links Frances Online). OK.
5. filingPhone 877-345-3484: UIPUB350 ("Toll free: 877-345-3484 or 877-File-4-UI"). OK.
6. Content notes:
   - minEarnings "$1,000 in base period" incomplete. /questions: "You've been paid at least $1,000 in subject wages in your base year, and your total base year wages are at least one and a half times the wages paid in the highest calendar quarter ... OR you've worked at least 500 hours". Suggest adding the 1.5x test and 500-hour alternative.
   - iMatchSkills: handbook says register "within 14 days of filing your claim"; /file-a-claim says "you may be required to register". Site's "blocks payments" phrasing is stronger than the source; soften to "required within 14 days".
   - Tip "Oregon migrated from the old UI Pub system" is garbled (UI Pub 350 is the handbook's form number, not a system). Suggest rewording.

## PA (Pennsylvania): CHANGE NEEDED (content), figures OK

1. Max WBR $605 for CY2026: 56 Pa.B. 448, Doc. 26-88, https://www.pacodeandbulletin.gov/Display/pabull?file=/secure/pabulletin/data/vol56/56-3/88.html ("the maximum weekly benefit rate for calendar year 2026 will remain at $605"; table "$15,388 or more $605"; Part C minimum "$2,718").
   - Solvency reduction 3.2%: https://www.pa.gov/agencies/dli/resources/for-employers-and-educators/how-to-file/uc-tax/computation-of-rates ("the solvency measure rates in effect for calendar years 2023 through 2027 are as follows ... [no outstanding UC debt] Benefit reduction $72,000,000 3.2%"). $605 x 0.968 = $585.64, so ~$585 paid. UCP-1 (REV 11-26) confirms reduction exists, pct on Notice of Financial Determination.
   - CY2027: NO notice published yet. Scanned Pa.B. vol. 56 issues 56-50 (Dec 12), 56-51 (Dec 19), 56-52 (Dec 26) indexes: no UC benefit-rate notice. UNVERIFIED for 2027; expect publication mid-Jan 2027 (re-check vol. 57). Under 43 P.S. 804(e)(2)(iv)(C) as quoted in the 2026 notice, $605 holds unless the 7/1/2026 trigger percentage reached 250% (inference, not confirmed).
2. Max weeks: 18 to 26 by credit weeks. https://www.pa.gov/agencies/dli/resources/for-claimants-workers/benefits-information/benefit-guide ("you must have at least 18 credit weeks ... your MBA may not exceed 26 times your WBR"). "Up to 26" OK.
3. Waiting week YES: UCP-1 REV 11-26 ("The first week of your claim is considered a waiting week").
4. filingUrl pa.gov/services/dli/apply-for-unemployment-compensation-benefits: 200. OK.
5. filingPhone 888-313-7284: UCP-1 REV 11-26 cover and throughout. OK.
6. Content errors:
   - **Biweekly certification is WRONG.** UCP-1 (REV 11-26), https://www.pa.gov/content/dam/copapwp-pagov/en/dli/documents/uc/ucp-forms/ucp-1.pdf: "Your weekly claim must be filed during the week (Sunday through Saturday) immediately following the week you were unemployed. Weekly claims must be completed by 11:59 PM on Saturday ... you will continue to file weekly claims every week". Fix: howToFile "File biweekly certifications" -> "File weekly claims"; commonMistakes "Forgetting Pennsylvania uses biweekly certification, not weekly" -> remove/replace (e.g. "Missing the Saturday 11:59 PM weekly-claim deadline"); tip "Certify every two weeks" -> "File your weekly claim every week".
   - **FAQ "up to $605 per week with dependents" is wrong.** $605 is the max WBR before dependents; Benefit Guide: "an additional $5 weekly for a dependent spouse plus $3 weekly for one dependent child ... cannot exceed $8 per week". Suggest: "The maximum weekly benefit rate is $605, but a 3.2% solvency reduction means about $585 is the most actually paid (plus up to $8/week dependency allowance)."
   - CareerLink: UCP-1 says register "within 30 days" with Keystone ID + resume; site's "blocks payments until registered... same day" is stronger than source. Soften.
   - minEarnings "$116 per week for 18 credit weeks": $2,718, 18 credit weeks, 37% outside HQ all confirmed (Pa.B. table, Benefit Guide). The $116 credit-week figure was NOT found on the pages fetched: UNVERIFIED.
   - howToFile "Visit uc.pa.gov": UCP-1 points to benefits.uc.pa.gov; minor.

## RI (Rhode Island): CHANGE NEEDED (waiting week)

1. Max WBA $777 base / $971 with five dependents, effective 2026-07-01. Source: https://dlt.ri.gov/sites/g/files/xkgbur571/files/2026-06/7.1.26%20UI%20%26%20TDI%20Quick%20Reference.pdf ("2026 UI AND TDI QUICK REFERENCE (Effective July 1, 2026)"; UI column "MAX. WEEKLY BENEFIT AMOUNT $777 per week"; "WITH MAX. 5 DEPENDENTS $971 per week"; dependents "Greater of $15 or 5% of weekly benefit rate (up to 5 deps.)"). No Jan 2027 change (resets July).
2. Max weeks 26: same PDF ("MAXIMUM DURATION 26 weeks").
3. **Waiting week: YES (site says false; WRONG).**
   - Statute: https://webserver.rilegislature.gov/Statutes/TITLE28/28-44/28-44-14.htm, R.I. Gen. Laws 28-44-14 "Waiting period": "the waiting period of any individual shall be either: (1) Seven (7) consecutive days, commencing with the Sunday of the week in which the claimant filed a claim..." and "(c) Benefits shall be payable ... only for those weeks ... that occur subsequent to one waiting period". Last amended P.L. 2009 (the no-wait-through-June-30-2009 clause has expired). Only exception: natural disaster/state of emergency.
   - DLT Quick Reference (above), UI column: "WAITING PERIOD 7 days - beginning on a Sunday". The "No waiting period as of 7/1/12" text is in the TDI/TCI column, and the TDI waiting-period statute 28-41-12 was "Repealed by P.L. 2012, ch. 33, 3, effective July 1, 2012" (https://webserver.rilegislature.gov/Statutes/TITLE28/28-41/28-41-12.htm). The 2012 elimination was TDI, not UI. (Search lead also shows DLT UI FAQ describing a 7-day unpaid waiting period, could not fetch it: Cloudflare 403.)
   - Fix: waitingWeek -> true; metaDescription "no waiting week" -> "1-week wait"; commonMistakes "Rhode Island has no waiting week, so file the day you separate" -> drop the no-wait clause; tip "No waiting week, file immediately" / "pays from your first eligible week" -> rewrite. Also the repo CLAUDE.md line "RI eliminated its in 2012" is wrong (that was TDI) and the July 2026 waitingWeek audit memory listing RI as a no-wait state should be corrected.
4. filingUrl https://dlt.ri.gov/individuals/unemployment-insurance: 403 to curl and WebFetch (Cloudflare challenge). UNVERIFIED whether it renders in a browser (likely does). UI Guide says file "online at bit.ly/DLTUI"; claimant portal https://beta.uionline.dlt.ri.gov/ returns 200 (seen as search lead, fetched 200).
5. **filingPhone 1-401-243-9100: UNVERIFIED / likely wrong.** Both fetched DLT PDFs give (401) 415-6772 for claims: Quick Reference "BENEFIT APPLICATIONS Call (401) 415-6772 to file."; UIGuide.pdf (https://dlt.ri.gov/sites/g/files/xkgbur571/files/documents/pdf/ui/UIGuide.pdf) "whether you file online at bit.ly/DLTUI or over the phone at (401) 415-6772". 243-9100 not found on any fetched DLT source. Recommend 1-401-415-6772.
6. minEarnings ($19,200 / $3,200 / 1.5x / $6,400): matches Quick Reference exactly. OK.

## SC (South Carolina): OK

1. Max WBA $350: https://dew.sc.gov/individuals/how-unemployment-insurance-works/weekly-benefit-amount ("ranges from a minimum of $42 a week to a maximum of $350 a week"). Claimant Handbook (As of 9.3.2025) https://dew.sc.gov/sites/dew/files/Documents/ClaimantHandbook_Asof9.3.2025.pdf: "a maximum amount set by DEW, which is currently $350." No 2027 change found on DEW pages.
2. Max weeks: up to 20. WBA page: "The maximum benefit amount includes up to 20 weeks of benefits." Handbook: MBA is lesser of "Twenty (20) times your weekly benefit amount, or One-third (1/3rd) of your total base period wages" (so some claimants get fewer than 20 effective weeks; not rate-tiered).
3. Waiting week YES: Handbook "The first week of your claim is considered a waiting week."
4. filingUrl https://dew.sc.gov/individuals/applying-benefits: 200, claimant page ("Initial claims are filed online through the MyBenefits portal"). OK.
5. filingPhone 1-866-831-1724: same page ("call our toll-free number 1-866-831-1724 | Relay 711"). OK.
6. Content notes: minEarnings "$4,455" incomplete; Handbook also requires "at least $1,092 in your highest earning quarter" and work in at least two quarters, and total >= 1.5x HQ. Suggest adding. Work search: "two weekly job searches in SCWOS" confirmed on applying-benefits page. Handbook URL dew.sc.gov/claimant-handbook 200.
