# G7 audit results: NM NY NC ND OH (verified 2026-12-28)

All quotes below are verbatim from pages/PDFs fetched 2026-12-28. Downloaded copies are in
/private/tmp/claude-501/s/098953881586/scratchpad/audit/dl-g7/.

Note: someone overwrote the shared `audit/h2t.py` helper while this ran. I used my own copy at
/private/tmp/claude-501/s/098953881586/scratchpad/g7tools/h2t.py. Other agents may want to check their output too.

---

## NEW YORK: CHANGE NEEDED (top priority)

### New system status
- The new system is LIVE and called **"Unemployment Services"**.
  - https://dol.ny.gov/unemployment : "System Now Available. The Department of Labor has launched an upgrade of the unemployment insurance system. Customers should log in using their existing username and password to file or certify for all payments due to them."
  - Sitewide banner (every dol.ny.gov page): "NYSDOL is aware of recent cyberattacks on unemployment insurance systems across the country. New York's system remains secure and available for customers. File or certify for all payments due to you."
- No launch date is printed on the pages I fetched. Indirect evidence: the help page lists fixes "Resolved Nov. 15", "Nov. 16" and "Nov. 20". I could not find a press release with the exact go-live date, so do NOT print a specific launch date.
- Login: https://labor.ny.gov/signin (200, redirects to apps.labor.ny.gov/IndividualReg/). https://dol.ny.gov/services/ui/claim/online : "If you have applied previously, login... New users will need to create an Unemployment Services account... set up your MultiFactor Authentication (MFA)... From the home screen, select the upper left-hand menu, select 'File New Unemployment Insurance Claim'". It also says: "Note: You must complete your claim by 11:59 PM on Sunday of the week you started filing your claim."

### filingUrl
- https://dol.ny.gov/how-do-i-file returns 200 but **redirects to https://dol.ny.gov/services/ui/pfg/certify** (the "Certifying Your Claim Weekly" page). That is the weekly-certification page, not the filing page.
- **Change filingUrl to https://dol.ny.gov/services/ui** (200; "File a Claim" in nav; Quick Links "Log In / File for Unemployment Insurance / Certify Weekly"). A deeper alternative is https://dol.ny.gov/services/ui/claim ("Step 2: Submit Your Unemployment Insurance Claim ... Online (Fastest) ... By Phone").

### filingPhone 1-888-209-8124: OK
- https://dol.ny.gov/services/ui/call : "Telephone Claims Center. Call 888-209-8124 ... 24/7 Services - Call anytime to use our automated telephone services to: File a claim, Check the status of your claim, Hear your payment history, NY.gov password reset, Multifactor authentication (MFA) reset". Reps are available "Monday – Thursday 8 a.m. - 5 p.m." On Fridays the center "focuses on processing claims and is not available to help you with specific questions about your claim".
- https://dol.ny.gov/services/ui/pfg/certify : "Call 888-209-8124 anytime, any day of the week and navigate to the certification menu."
- New (help page): "Calls will come from 888-209-8124, and we recommend adding this number to your contacts."

### Weekly certification under the new system
- Window unchanged. https://dol.ny.gov/services/ui/pfg/certify : "If you wish to claim benefits for a week of unemployment, you have from Sunday at the end of that week through the next Saturday to do so." Payment: "it may take up to three business days after certification for payments to be received."
- Work search is now entered inside the certification: "you can now record your work search activities in the system when you certify each week ... You no longer need a separate log".
- Partial work is now reported as earnings, not hours: "When you are reporting work, you are now being asked to report your earnings instead of hours worked. This change is to comply with state law. In some cases, this new calculation may impact your benefit payment."
- Help page (https://dol.ny.gov/services/ui/help): "Starting December 16, 2026, the certification question, 'Were you able and available to work at least four days this week?' will become 'Were you available and able to work at least four days this week?'"

### Post-launch notices (https://dol.ny.gov/services/ui/help)
- ID.me is now required for new claims: "the federal Social Security Administration (SSA) has temporarily suspended the ability for all states, including New York, to verify your identity through the SSA federal database ... all individuals filing a new claim will now be directed to verify their identity through ID.me". It adds: "may cause temporary delays in processing new claims for any customer who does not complete the id.me process in a timely manner."
- Delays: "We know that some of our customers are already experiencing delays or certification issues following our recent system upgrade. Our technical teams are working to get payments back on track as quickly as possible."
- Known open issues include "Week not processed", "Waiting week not served" in error ("contacted customers on Dec. 23, 2026"), being bounced to the login screen, "system failure error", phone "Technical Difficulties", documents downloading as .json, and "Paid All Benefits Due" shown in error.
- Standing advice: "please continue to certify if you believe you are eligible for benefits. If your issue is stopping you from certifying, be sure to certify for any missed weeks once the issue is fixed. You will receive all benefits due to you once we resolve the issue(s) affecting your claim and you have certified for all available weeks."
- Payment timing: "When your account status on your home page is marked 'paid,' it means we sent the payment for processing ... Your bank or debit card provider usually needs three to five business days to post it."
- **Backdating:** none of the current pages I fetched says anything about backdating in the new system. Treat the old "you can backdate your claim in the upgraded system" claim as UNVERIFIED and remove it.

### Max weekly benefit $869: OK (no increase)
- Claimant Handbook, edition dated "October 2026" (English PDF linked from https://dol.ny.gov/services/ui/P800-doc, served from itswebny.widen.net/s/xdxht67pdh): "The maximum amount of benefits you can receive weekly in the state of New York is $869.00. The minimum weekly benefit rate in the state of New York is $140.00 per week." NY has published no increase.
- Max weeks 26: OK. Handbook: "You can collect up to 26 times your weekly benefit rate within your benefit year."
- Waiting week: YES. Handbook: "The first week of your claim is considered a waiting week. You must file a claim and meet all eligibility requirements during this week, but you will not be paid."

### handbookUrl: CHANGE NEEDED
- The old URL https://dol.ny.gov/system/files/documents/2026/01/ui-claimant-handbook_1-26.pdf now returns **HTTP 403**.
- **Replace with https://dol.ny.gov/services/ui/P800-doc** (200). It is NYSDOL's stable landing page and links to the October 2026 edition in 17 languages. The direct English link is https://itswebny.widen.net/s/xdxht67pdh/unemployment-insurance-claimant-handbook.

### minEarnings / eligibility: CHANGE NEEDED ($3,400 to $3,500)
- Handbook (Oct 2026): "You must have been paid at least $3,500 in one calendar quarter." and "The total wages paid to you must be at least 1.5 times the amount paid to you in your high quarter." It also requires pay in "at least 2 calendar quarters of your base period".
- The site says $3,400 in `minEarnings` and in eligibility bullet 2. Change both to $3,500.

### NY strings referencing the old system or the shutdown, with replacements
1. **FAQ "Why will my New York payments be delayed during the upgrade?"**: whole answer is stale ("The system stops accepting certifications at 5 PM on Monday November 2 ... Once the upgraded system is live, around November 11 to 14 ..."). **Replace** with something like: "New York's new Unemployment Services system is live. Some claimants are still seeing delays or certification errors, and NYSDOL says its teams are working to get payments back on track. Keep certifying every week you believe you are eligible. If an error blocks you, certify for the missed weeks once it is fixed. NYSDOL says you will receive all benefits due once the issue is resolved and you have certified for all available weeks. A 'paid' status means the payment was sent; banks usually take 3 to 5 business days to post it." Source: https://dol.ny.gov/services/ui/help.
2. **FAQ "What happens to my New York unemployment claim during the November 2026 system upgrade?"**: entirely stale (offline Nov 2, 9-12 days, deadline 5 PM Nov 2, backdate claim, Career Centers virtual Nov 3-27). **Delete it, or replace it** with "What changed in New York's new unemployment system?": log in at labor.ny.gov/signin with your existing username and password (MFA required); new claims must verify identity through ID.me; work search is now recorded inside the weekly certification; partial work is now reported as gross earnings, not hours; the phone line 888-209-8124 still files claims 24/7. Sources: https://dol.ny.gov/unemployment, https://dol.ny.gov/services/ui/help, https://dol.ny.gov/services/ui/pfg/certify.
3. **Tip #1 "File before 5 PM on Monday, November 2 2026 or you will wait: NY shuts its unemployment system down."**: stale. **Replace** with e.g. headline "New York's new Unemployment Services system is live, but expect ID.me and some glitches." Body: you log in with your existing NY.gov username and password, new claims go through ID.me identity verification, keep certifying weekly even if you hit an error, and check the NYSDOL help page for known issues. Sources: same as above.
4. **FAQ "Can I file for unemployment online in New York?"**: "File at dol.ny.gov or call 1-888-209-8124. You can file any day of the week." The phone part is OK. Optional: add "Finish the online claim by 11:59 PM Sunday of the week you start it" (https://dol.ny.gov/services/ui/claim/online).
5. **howToFile**: "Visit dol.ny.gov and select 'File a Claim'" / "Create an NY.gov account" / "Certify weekly through the online portal". This is roughly right. Suggested update: "Log in at labor.ny.gov/signin (create an Unemployment Services account and set up MFA if new)" / "Verify your identity through ID.me if prompted" / "From the menu choose 'File New Unemployment Insurance Claim'" / "Finish by 11:59 PM Sunday of that week" / "Certify weekly (Sunday to Saturday after each week) and record 3 work search activities in the certification".
6. **commonMistakes "Not filing during your designated day (NY assigns days based on the last name)"**, **tip "File on your assigned day to skip queues"**, and **metaDescription "NY assigns a filing day by last name to manage server load"**: none of the current NYSDOL pages or the Oct 2026 handbook mention filing days by last name. They say file online anytime, by phone 24/7, and certify within the Sunday-to-Saturday window. **UNSUPPORTED, so remove all three.** Suggested metaDescription: "New York: $869/week max, 26 weeks. 1-week unpaid wait. File in NY's new Unemployment Services system (labor.ny.gov/signin) the week you separate."
7. **commonMistakes "Missing the weekly certification on dol.ny.gov"**: OK in spirit. Could say "in Unemployment Services".
8. **Tip "Hit 3 work search activities each week"**: OK. Handbook: "During your weekly certification, you will be required to record at least three work search activities." Note the new exemptions on the help page (union hiring-hall members; seasonal workers with a return date within 8 weeks).
9. **FAQ "Is New York's maximum unemployment benefit going up?"**: $869 is confirmed by the Oct 2026 handbook. I did not re-verify the trust-fund numbers in that answer (0.06 AHCM, 1974, $7B loan). No change requested; the facts are outside this pass.

---

## NORTH CAROLINA: CHANGE NEEDED (max $450 is WRONG; it is $350)

- **Max weekly benefit: $350, not $450.**
  - Statute G.S. 96-14.2(a), https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_96/GS_96-14.2.html : "The weekly benefit amount may not exceed three hundred fifty dollars ($350.00)." History line ends "(2013-2, s. 5; 2013-224, s. 19; 2013-391, s. 4; 2020-97, s. 1.6A; 2021-5, s. 3; 2021-16, s. 2.1.)". No later amendment raised it.
  - DES, https://des.nc.gov/individuals/apply-unemployment (redirects to https://www.des.nc.gov/individuals/apply-ui, 200): "In North Carolina, you may get up to $350 a week in unemployment benefits for up to 12 weeks."
  - DES, https://www.des.nc.gov/individuals/weekly-requirements : "the most you can currently be paid in state unemployment benefits is $350 a week for up to 12 weeks."
  - The site changed 350 to 450 in commit 42c1297 (2026-04-07, "Major audit..."). That change was wrong. **Fix maxWeeklyBenefit 450 to 350**, plus FAQ "pays up to $450", metaDescription "$450/week max", and src/data/blog.ts line 146 "### 49. North Carolina, $450/week, 12 weeks".
  - No 2027 change is announced, and the cap is a fixed statutory dollar amount.
- **Max weeks: 12, still 12 for claims filed Jan 1 to Jun 30 2027 (derived).**
  - G.S. 96-14.3(a), https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_96/GS_96-14.3.html : "For the base period that begins January 1, the average of the seasonal adjusted unemployment rates for the State for the preceding months of July, August, and September applies." Table: "Less than or equal to 5.5% 12".
  - BLS LAUS API, series LASST370000000000003 (NC, seasonally adjusted), fetched today: July 2026 3.6, Aug 3.5, Sep 3.4. Average 3.5%, so 12 weeks. DES has not published a Jan 2027 statement that I found. This conclusion comes from the statute plus BLS data and is solid. The DES pages still say "up to 12 weeks".
- **Waiting week: YES.** G.S. 96-14.1: "An individual must serve a one-week waiting period for each claim filed, except no waiting period applies under this subsection to a claim for unemployment due directly to a disaster covered by a federal disaster declaration."
- **filingUrl**: 200, redirects to https://www.des.nc.gov/individuals/apply-ui. Still the DES claimant apply page. OK (optionally update to the final URL).
- **filingPhone 1-888-737-0259: OK.** https://www.des.nc.gov/am-i-eligible-unemployment : "You can also apply over the phone: 888-737-0259. Call this number if you need help with your claim."
- **minEarnings: OK.** G.S. 96-14.1: "(1) Employment. - The individual has been paid wages in at least two quarters of the individual's base period. (2) Wages. - The individual has been paid wages totaling at least six times the average we[ekly insured wage]..."
- Other strings:
  - Tip "Read the NC UI Benefits Guide ... it explains the partial-earnings deduction formula clearly." The handbookUrl (https://www.des.nc.gov/documents/guide-ui-benefits-english/open, 200 PDF) is now a short 2-page flyer ("How to file / Register to look for a job / File weekly") with no deduction formula. That tip is inaccurate, so remove or rewrite it. (The partial rule is in G.S. 96-14.2(b): wages over 20% of the WBA are deducted.)
  - Work search: DES says "you must reach out to at least three job contacts each week. You must record your work search activities in your MyNCUIBenefits account before you can file your weekly certification." The site does not state a number. Optional: add "3 job contacts per week".
  - The claimant portal is named MyNCUIBenefits (https://claims.ui.des.nc.gov/CSS/). The site says "des.nc.gov", which is fine.
  - "DES doesn't backdate beyond your file week": UNVERIFIED (not found on DES pages).
  - "ties Florida for the shortest": not checked (FL outside this group).

---

## NORTH DAKOTA: CHANGE NEEDED (max $786 to $800; handbook URL 404)

- **Max weekly benefit: $800** for the benefit schedule 7/5/2026 to 7/3/2027.
  - JSND Unemployment Benefit Chart, https://www.jobsnd.com/sites/default/files/documents/jsnd-documents/2026%20WBA%20Benefit%20Chart.pdf (linked from https://www.jobsnd.com/unemployment-individuals/resources-unemployment-individuals): header "Computation of Weekly Benefit Amount (WBA) -- Benefit Schedule 7/5/2026 - 7/3/2027". The highest row is "52,000.00 - 52,064.99 ... 800". The lowest WBA is 43.
  - The chart's top row has a closed range and no explicit "and over" line, but $800 is the highest WBA the schedule lists. The estimator page says "The maximum and the minimum benefit amounts are determined by law and are subject to change each July."
  - **Change maxWeeklyBenefit 786 to 800**, plus FAQ "pays up to $786" and metaDescription "$786/week max". Next change: July 2027.
- **Max weeks: 26, but it varies 12-26 by wage ratio.** Claimant Guide: "The total number of weeks you can receive benefits ranges from 12 to 26 weeks. This duration is calculated by dividing the total number of wages in your base period by your highest quarter." The chart gives a ratio of "1.50 - 2.29" for 12 weeks up to "3.20 or more" for 26. The site's "Up to 26 weeks" is OK; optionally add "12 to 26 depending on your wages".
- **Waiting week: YES.** Claimant Guide: "You will serve only one waiting week in your benefit year and you will never receive benefits for your waiting week."
- **filingUrl**: https://www.jobsnd.com/unemployment-individuals/file-claim, 200, the JSND file-a-claim page. OK.
- **filingPhone (701) 328-4995: OK.** File-claim page: "By telephone using our automated telephone system by calling (701) 328-4995". The page also says: "The UI ICE internet application and the automated phone system are unavailable daily from 10:00 pm to midnight Central Time due to maintenance."
- **handbookUrl: CHANGE NEEDED.** https://www.jobsnd.com/sites/www/files/documents/jsnd-documents/uiclaimantguidejsnd4003.pdf returns **404**. Replace with https://www.jobsnd.com/sites/default/files/documents/jsnd-documents/UI/uiclaimantguidejsnd4003_0824%202026%20(3).pdf (200 PDF, linked from https://www.jobsnd.com/unemployment-individuals). The "(1)" variant linked on the resources page returns 404. A more stable choice is to point at https://www.jobsnd.com/unemployment-individuals/resources-unemployment-individuals.
- **minEarnings: OK.** The chart's minimum ratio of 1.50 matches "1.5 times your highest quarter".
- Other strings:
  - "Filing late, North Dakota doesn't backdate beyond the Sunday of your file week": Guide says "Job Service cannot backdate your claim." and "Backdating a claim is not allowed." Simplify to "North Dakota does not backdate claims".
  - Register/profile tips: Guide says "You must register for work by completing at least one online resume at jobsnd.com within 10 days of [filing] ... Failure to have an active resume online will..." and "Your resume will expire after 90 days." Suggest "post a resume on jobsnd.com within 10 days and keep it active". The current "blocks benefits until your profile is complete / same day" overstates the rule.
  - Tip "North Dakota DLI may request specific shutdown or layoff paperwork": wrong agency. UI is run by Job Service North Dakota, not DLI. Change to "Job Service North Dakota".
  - New fact: ND uses ID.me for identity verification (resources page "ID.me Information").

---

## OHIO: CHANGE NEEDED (2027 maximums published; minEarnings $352 to $365; handbook URL dead)

- **2027 maximums published by ODJFS.** https://jfs.ohio.gov/unemployment-services/for-workers/resources/how-ui-benefits-are-calculated (200): "The 2027 maximums for each dependency classification are given in the following table:"
  - 0 dependents: $648 max WBA
  - 1-2 dependents: $786
  - 3+ dependents: $874
  - Same page: "If you file your application during 2027, you must have an average weekly wage of at least $365 before taxes or other deductions." Also: "You must have worked (full-time or part-time) at least 20 weeks during the base period".
  - Effective for applications filed during 2027. The ODJFS estimator https://uiben.jfs.ohio.gov/ uses quarters starting Sunday (the last 2026 period is "October 4, 2026 through January 2, 2027"), so 2027 rates should apply from Sunday Jan 3, 2027. That date is inferred from the estimator's period list, not stated outright.
- **Current 2026 values ($600 / $842 / $352): UNVERIFIED.** ODJFS replaced the page with 2027 figures, and the Wayback Machine was offline. I could not confirm 2026 from a primary source. The old dam.assets PDF (HowOhioUCBenefitsAreCalculated.pdf) is the 2023 edition ($561/$680/$757) and is stale. Since 2027 starts in 6 days, recommend moving straight to the 2027 figures and labeling them "for claims filed in 2027".
- **Recommended changes:** maxWeeklyBenefit 600 to 648. FAQ: "Ohio pays up to $648 per week for claims filed in 2027 ($786 with 1-2 dependents, $874 with 3 or more)." Tip "Claim your dependents": "$874/week ... above the $648 base". metaDescription: "$648/week base ($874 with dependents)". minEarnings and eligibility "$352" to "$365 (2027)".
- **Max weeks: 26.** ORC 4141.30 (codes.ohio.gov, effective March 28, 2017): total benefits "shall not exceed the lesser of ... twenty-six times the individual's weekly benefit amount ... or (2) an amount computed by taking the sum of twenty times the individual's [WBA plus ...]". The ODJFS eligibility page also refers to "26 weeks during your current benefit year". OK.
- **Waiting week: YES.** ORC 4141.29(B) (effective September 30, 2025): "eligible for benefits for unemployment occurring subsequent to a waiting period of one week and no benefits shall be payable during this required waiting period."
- **filingUrl** https://unemployment.ohio.gov/ returns 200 and redirects to https://jfs.ohio.gov/unemployment-services. That page has the "Unemployment Login for Workers" link (https://unemployment.cmt.ohio.gov/cmtview/). OK.
- **filingPhone 877-644-6562: OK.** How-calculated page: "For general support call: 877-OHIO-JOB 877-644-6562".
- **handbookUrl: CHANGE NEEDED.** https://www.odjfs.state.oh.us/forms/num/JFS22758/pdf/ returns 200 but only a notice: "An updated version of Internal Forms Central went live on September 1, 2026. Visit https://sf.ebs.jfs.ohio.gov/FormsCentral/". No document is served. JFS 55213 (Worker's Guide) is the same. The new Forms Central is a JS app, so I could not get a direct PDF link. Suggest pointing at https://jfs.ohio.gov/unemployment-services/for-workers/resources/how-ui-benefits-are-calculated, or at https://jfs.ohio.gov/unemployment-services/for-workers, until a stable guide link is found.
- Not verified: "ODJFS blocks benefits until OhioMeansJobs profile active", "Ohio doesn't backdate beyond your file week". Neither appears on the pages fetched, so they are UNVERIFIED.

---

## NEW MEXICO: UNVERIFIED (max) + CHANGE NEEDED (portal domain, backdating claim)

- **Max weekly benefit $598: UNVERIFIED.** I found no 2026 or 2027 figure on dws.nm.gov: the Unemployment page, UI-FAQs, 10-Things, federal-shutdown page, and news archive (Dec 2026, Jan 2026) all lack it. Search leads (aggregators and the DOL table) say $624 for 2026, but those are not sources. Git history shows $598 replaced $511 in commit 42c1297 with no primary citation. **Recommendation:** flag $598 as unconfirmed. Re-check in January 2027, since NM resets each year (statute NMSA 51-1-4, 53.5% of state AWW). NM does not seem to publish the figure on its public site; the claimant monetary determination may be the only primary statement. Do not switch to $624 on aggregator evidence.
- **Max weeks 26: OK.** https://www.dws.nm.gov/Unemployment-Insurance/UI-Information/Federal-Government-Shutdown-Information : "New Mexico will pay a maximum of 26 weeks of regular benefits."
- **Waiting week: YES.** Same page: "The first eligible week of any new claim is a 'waiting week.' You will not receive benefits for this week and it is not included in your weeks of payment."
- **filingUrl** https://www.dws.nm.gov/Unemployment returns 200; it is the DWS UI info page. OK.
- **filingPhone 1-877-664-6984: OK.** Same page: "over the phone at 1-877-664-6984 Monday–Friday, 8:00 a.m. to 4:30 p.m."
- **Portal domain changed: CHANGE NEEDED.** https://www.dws.nm.gov/Unemployment : "You may apply online through the Unemployment Insurance Tax and Claims System at www.jobs.dws.nm.gov". https://www.jobs.state.nm.us/ now redirects (200) to https://www.jobs.dws.nm.gov/vosnet/default.aspx. Replace every "jobs.state.nm.us" in howToFile, commonMistakes, FAQ, the 3 tips and the metaDescription with "jobs.dws.nm.gov" (the portal is "New Mexico Workforce Connection").
- **commonMistakes "Filing late, New Mexico doesn't backdate before your file week": WRONG/UNSUPPORTED.** UI-FAQs (https://www.dws.nm.gov/UI-FAQs): "When filling out my initial claim, I requested a backdate. It asked me to fill out a questionnaire..." That shows NM accepts backdate requests. Change to "Filing late; backdating requires a request and questionnaire and is not guaranteed", or remove.
- Work search: UI-FAQs says "a minimum requirement of verifying at least two work searches". The site gives no number; optional to add.
- Registration: 10-Things says "You must register for work services within 14 days of filing a claim". The site says "register on jobs.state.nm.us, required for benefits", which is OK but should use the new domain.
- minEarnings 53.5% of high-quarter AWW: consistent with the statute per search leads only. I did not fetch the statute, so treat it as UNVERIFIED but low risk.
