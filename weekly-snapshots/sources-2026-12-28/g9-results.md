# G9 audit: SD TN TX UT VT (fetched 2026-12-28)

Raw fetched copies: /private/tmp/claude-501/s/098953881586/scratchpad/audit/dl-g9/
TWC (Texas) blocks curl with an AWS WAF challenge (HTTP 202, empty body); TX pages were fetched with headless Google Chrome (--dump-dom), which loaded them normally.

---

## SD (South Dakota): CHANGE NEEDED

| Field | Site | Verified | Source |
|---|---|---|---|
| maxWeeklyBenefit | 553 | **575**, effective July 5, 2026 | https://dlr.sd.gov/ra/individuals/wage_requirements.aspx : "Effective July 5, 2026, South Dakota Reemployment Assistance weekly benefit amounts range between $28 and $575 per week." |
| Next reset | | Annually in July (max set from state average weekly wage). Nothing changes Jan 1 2027. | same page: "up to a maximum weekly benefit amount determined by the state's average weekly wage" |
| maxWeeks | 26 | 26 OK (variable: 1/3 of base wages, capped at 26x WBA) | same page: "The maximum amount payable in your benefit year is one-third your total base period wages, but not more than 26 times your weekly benefit." |
| waitingWeek | true | true OK | https://dlr.sd.gov/ra/individuals/file_claim.aspx : "the first weekly request for payment you file will be used as your non-paid waiting week. Everyone serves one waiting week per benefit year." |
| filingUrl | file_claim.aspx | 200, agency's own file-a-claim page. OK | (curl status 200, no redirect) |
| filingPhone | 1-605-626-2452 | This is the **Customer Service** line. The filing line is **605.626.3179** (Claims Call Center). | file_claim.aspx: "To file by telephone, contact the Claims Call Center at 605.626.3179, Monday through Friday, 8 a.m. to 4:20 p.m. (Central Time)... Please direct any questions to our Customer Service Center at 605.626.2452" |
| minEarnings $728 | | OK (but incomplete) | wage_requirements.aspx: "Your wages in the highest quarter of your base period must be at least $728. Also, your wages in the other three quarters of your base period must be at least 20 times your weekly benefit." |

Content errors:
1. FAQ "South Dakota pays up to $553 per week." Change to $575 (effective July 5, 2026).
2. FAQ "File at dlr.sd.gov or call 1-605-626-2452." The filing line is 605-626-3179. 2452 is Customer Service for questions. Suggest: "call the Claims Call Center at 1-605-626-3179 (questions: 1-605-626-2452)". Decide whether filingPhone should be 3179 or keep 2452 as the general claimant line. 3179 is the line the agency gives for filing.
3. **SDWORKS is wrong.** commonMistakes "Skipping SDWORKS registration, SD DLR blocks payments until your profile is active", tip "Register on SDWORKS the same day... DLR blocks benefits until your SDWORKS profile is complete", and eligibility "You register on SDWORKS, required for benefits". The agency says in-state claimants are registered automatically. https://dlr.sd.gov/ra/individuals/register_for_work.aspx : "South Dakota claimants are automatically registered with the state's online employment database, SDWORKS, at the time your claim is filed." Claimant handbook (https://dlr.sd.gov/ra/publications/ra-claimant-handbook.pdf): "In-state claimants are automatically registered with SDWORKS when their claim is filed." Rewrite: in-state registration is automatic, and out-of-state residents must register with their own state's workforce agency within 14 days.
4. Eligibility should add the other-quarters rule (other three quarters at least 20x WBA). Optional.
5. handbookUrl pam247.pdf still loads (200, titled "Claimant Handbook, A Guide to Reemployment Assistance Benefits"), but the agency now links /ra/publications/ra-claimant-handbook.pdf, which is a different file. Suggest switching to https://dlr.sd.gov/ra/publications/ra-claimant-handbook.pdf. The tip "Read PAM247" should then say "the RA Claimant Handbook". The agency also renamed UI to "Reemployment Assistance".

---

## TN (Tennessee): OK on core figures (minor content fixes)

| Field | Site | Verified | Source |
|---|---|---|---|
| maxWeeklyBenefit | 325 | 325 OK | https://www.tn.gov/workforce/unemployment/apply-for-benefits.html : "Eligible claims may receive up to $325 per week in benefit payments." |
| 2027 | | No announced change found on TN DOL. | |
| maxWeeks | 12 | 12 OK (indexed to the unemployment rate) | same page: "Qualified applicants are only eligible for a maximum of 12 weeks of unemployment insurance in a year if the state average unemployment rate is at or below 5.5%." TN's rate is 3.4-3.6% all of 2026 (BLS LAUS series LASST470000000000003, api.bls.gov, Nov 2026 = 3.5), so 12 weeks will continue into early 2027. |
| waitingWeek | true | true, **but it is paid back** after 4 consecutive eligible weeks | https://www.tn.gov/workforce/unemployment/apply-for-benefits-redirect-2/what-to-expect-after-you-file.html : "the first week you certified for will serve as a waiting week. This Agency does not pay you for this week unless you certify for, and are eligible for four consecutive weeks. On the fourth consecutive week, you will receive a double payment" |
| filingUrl | https://www.jobs4tn.gov/ | Redirects to https://www.tn.gov/jobs4tn (200), an official landing page with "Log into Unemployment Claimant e-Services / File for Unemployment". Works. The direct claimant portal is https://jobs4tnui.tn.gov/claimant/ (linked from that page). OK, optional swap. | |
| filingPhone | 1-844-224-5818 | OK | https://www.tn.gov/workforce/contact/unemployment.html : "Call (844) 224-5818 (Option 1 for assistance with your unemployment claim..." |
| minEarnings $780.01 | | OK | https://www.tn.gov/workforce/unemployment/apply-for-benefits-redirect-2/do-i-qualify.html : "You must have earned an average of $780.01 in each of 2 quarters of a time frame called the Base Period, and the wages outside of the highest quarter are greater than or equal to the lesser of either $900 or 6 times the weekly benefit amount. The total base period wages must be more than forty (40) times the weekly benefit amount." |

Content fixes:
1. Eligibility bullet "You serve a one-week unpaid waiting period before paid benefits begin" is incomplete. TN pays the waiting week as a double payment on the 4th consecutive eligible week. Suggest: "Your first week is a waiting week; it is paid with your 4th consecutive eligible week."
2. **handbookUrl is broken.** https://www.jobs4tn.gov/admin/gsipub/htmlarea/uploads/UIBenefitRightsInformation.pdf redirects to the tn.gov/jobs4tn HTML landing page, not a PDF. I did not find a replacement handbook URL. Flag it or remove it.
3. The FAQ "may increase up to 20 weeks if rate above 5.5%" is consistent with the agency's 5.5% trigger. I did not verify the 20-week ceiling against the statute in this pass.

---

## TX (Texas): CHANGE NEEDED

| Field | Site | Verified | Source |
|---|---|---|---|
| maxWeeklyBenefit | 605 | **619**, effective October 4, 2026 | https://www.twc.texas.gov/programs/unemployment-benefits/eligibility-benefit-amounts : "Your WBA will be between $76 and $619 (minimum and maximum weekly benefit amounts in Texas)" and the history table: "October 4, 2026 $76 $619 / October 5, 2025 $75 $605" |
| Next reset | | Each October. Nothing changes Jan 1 2027. | same table |
| maxWeeks | 26 | 26 OK (variable) | same page: "Your MBA is 26 times your weekly benefit amount or 27 percent of all your wages in the base period, whichever is less." |
| waitingWeek | true | true, **but it is paid later** | https://www.twc.texas.gov/services/apply-benefits : "TWC cannot pay you for the first week of your claim, also known as the waiting week, until you return to full-time work or exhaust your benefits. If you return to full-time work before exhausting your benefits, you must inform TWC to receive payment for that first week." |
| filingUrl | /services/apply-benefits | Loads in a real browser (curl gets 202 from the WAF bot challenge). Still TWC's claimant apply page. OK | |
| filingPhone | 1-800-939-6631 | OK | apply-benefits: "If you cannot apply online, call a Tele-Center at 800-939-6631 during regular business hours." |
| minEarnings | 37x WBA, 2 quarters | OK | eligibility-benefit-amounts: "You have wages in more than one of the four base period calendar quarters. Your total base period wages are at least 37 times your weekly benefit amount." |

Content fixes:
1. FAQ "Texas pays up to $605 per week". Change to $619 (claims effective on or after Oct 4, 2026).
2. FAQ "Texas has a waiting week, the first payable week of your claim is held back and not paid." Inaccurate. TWC pays it after you exhaust benefits, or after you return to full-time work and request it ("Request Your Waiting Week" in UBS, or Tele-Serv 800-558-8321 Option 2 then Option 4). Reword.
3. Eligibility bullet "...totaling at least 37 times your weekly benefit amount **and at least $2,500**". The $2,500 floor does not appear on TWC's eligibility page. UNVERIFIED, so remove it unless it is sourced to statute.
4. **Live outage notice (time-sensitive):** TWC's site banner (fetched 2026-12-28): "We are performing emergency maintenance on several business systems... Right now, these systems are down: Employer Benefit Services (EBS), Unemployment Benefits Services (UBS)... You can still check your claim, check a payment status, or request a payment by phone. Call Tele-Serv at 800-558-8321. Deadline extensions: We are giving extra time to employers and claimants who have had a deadline since December 4." This may justify a temporary notice on the TX page. Content decision for Patrick.
5. The WorkInTexas "blocks benefits" claims in tips and commonMistakes were not verified. TWC's ongoing-eligibility page only says "Register for work in the state where you reside". Not flagged as wrong, but the "blocks benefits until profile active" wording is unsourced.
6. TX handbookUrl not checked (WAF).

---

## UT (Utah): CHANGE NEEDED (phone), plus a Jan 1 2027 reset pending

| Field | Site | Verified | Source |
|---|---|---|---|
| maxWeeklyBenefit | 806 | 806 OK **through Dec 31, 2026 only** | https://jobs.utah.gov/ui/UIShared/PDFs/BenefitCalculation.pdf (header "BENEFIT SCHEDULE January 2026", Last-Modified 15 Sep 2026): "Maximum weekly benefit amount (WBA) $806 ... EFFECTIVE JANUARY 1, 2026 to DECEMBER 31, 2026" |
| 2027 | | **UNVERIFIED.** Utah resets each **January 1** (not July). I found no 2027 schedule published on jobs.utah.gov as of 2026-12-28. Re-check in early January. | same PDF effective-date line |
| maxWeeks | 26 | 26 OK (10-26 variable) | same PDF: "a minimum of 10 weeks and a maximum of 26 weeks of regular benefits" |
| waitingWeek | true | true OK | https://jobs.utah.gov/ui/FAQ.html : "The first eligible week of your claim is a non-payable waiting week." |
| filingUrl | jobs.utah.gov/ui/home/ | 200, agency UI home with "File New or Reopen Claim". OK | |
| filingPhone | 1-801-526-9235 | **Wrong.** The number does not appear on any fetched Utah DWS page. The claimant line is **801-526-4400** (CARE Team). Toll-free outside the Salt Lake area: 888-848-0688. | https://jobs.utah.gov/ui/home/ : "The only method to apply for Utah Unemployment benefits... is through this official state website or by calling the Claims Assistance and Re-Employment Team at 801-526-4400." Claimant Guide (https://jobs.utah.gov/ui/jobseeker/ClaimantGuide.pdf, 08/2026): "Salt Lake and South Davis Counties 801-526-4400 ... Balance of State or Out of State 888-848-0688" |
| minEarnings $5,500 | | OK for 2026 claims | BenefitCalculation.pdf: "TO QUALIFY MONETARILY, you must have earned at least $5,500 during ... 'base period.' ... Your total base period earnings must be equal to 1½ times the highest amount of wages paid to you" |

Content fixes:
1. filingPhone and FAQ "call 1-801-526-9235": change to 1-801-526-4400 (optionally add toll-free 1-888-848-0688).
2. The $806 max and the $5,500 minimum are both on the 2026 schedule. Both may change for claims effective Jan 1, 2027. Schedule a re-check the first week of January.
3. "Filing late, Utah doesn't backdate beyond your file week" and "jobs.utah.gov registration, Utah DWS blocks benefits without it" were not specifically verified. The guide says "Failure to register within 10 working days of your application..." (line 575), so a registration requirement does exist.

---

## VT (Vermont): CHANGE NEEDED

| Field | Site | Verified | Source |
|---|---|---|---|
| maxWeeklyBenefit | 705 | **751** (current July 2026 to June 2027 cap year) | https://labor.vermont.gov/unemployment-insurance/ui-claimants/calculating-your-ui-benefits : "The current maximum weekly benefit amount is $751." and "The amount of weekly benefits is capped each year, for the period beginning July 1st through June 30th of the following year." The page does not state an exact effective date. Statute: 21 V.S.A. § 1338(f)(1), adjusted "on the first day of the first calendar week in July". |
| Next reset | | July 2027. Nothing changes Jan 1 2027. | |
| maxWeeks | 26 | 26 OK (variable) | calculating page: "Maximum duration will be 46% of the base period wages – OR – 26 times the WBA, which ever amount is LESS." |
| waitingWeek | true | **Likely FALSE. Strong primary evidence; Patrick should confirm.** | (a) https://labor.vermont.gov/unemployment-insurance/ui-claimants/establishing-unemployment-claim : "An unemployment insurance claim becomes effective when filed... Important Note : There is no hold back week." (b) Current 21 V.S.A. § 1343(a) (https://legislature.vermont.gov/statutes/section/21/017/01343, includes 2026 session) lists the eligibility conditions with "(4) [Repealed.]". This is the subdivision that formerly held the one-week waiting period (per a 2012 Justia copy surfaced in search; lead only, Justia blocked my direct fetch). (c) The current Claimant Handbook B-11 (02/2026), https://labor.vermont.gov/sites/labor/files/documents/Unemployment%20Insurance%20Claimant%20Handbook.pdf, has no mention of a waiting week anywhere. The July 2026 fix (commit b20dfdc) relied on "The first eligible week of any claim is a waiting period week for which you are not paid", which appears to come from the **2019** handbook (B-11Claimant handbook 2019.pdf). Caveat: § 1346(b) still has vestigial "waiting period credit" wording, and I could not pinpoint the act that repealed (a)(4). |
| filingUrl | /unemployment-insurance/ui-claimants | 200, agency's UI for Claimants page. OK. The direct filing portal is https://labor.ui.vermont.gov/UI/Claimant (per the initial-application page). | |
| filingPhone | 1-877-214-3330 | OK (initial claims line) | https://labor.vermont.gov/unemployment-insurance/contact-ui : "Establish Initial Claim: Online or by calling 1-877-214-3330" |
| minEarnings | /45 formula, 40% rule | OK | calculating page: "computed by dividing the total wages paid in the two highest quarters in the worker's base period by 45"; statute § 1338(d)(1)(B) 40% rule |

Content fixes:
1. maxWeeklyBenefit and FAQ "$705": change to $751.
2. If the waiting week is confirmed gone, rewrite these to state there is no unpaid waiting week: FAQ answer 1 ("The first eligible week of your claim is an unpaid waiting week..."), tip 1 ("Vermont has an unpaid waiting week, so file the day you separate..."), and commonMistakes 1. Keep the "file the day you separate" advice, since the agency says claims are effective when filed and cannot be backdated. Also set waitingWeek: false. This reverses the July 2026 audit, so Patrick should sign off.
3. Tip "VT DOL blocks benefits until your Vermont JobLink profile is active": the handbook says "Claimants are REQUIRED to register for work in the Department's Vermont JobLink system". Registration is required, but the "blocks benefits until active" mechanism is unsourced.
4. handbookUrl /document/unemployment-insurance-claimant-handbook loads (200) and links the 02/2026 PDF. OK.
