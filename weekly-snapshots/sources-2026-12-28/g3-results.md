# Group 3 audit: HI ID IL IN IA (fetched 2026-12-28)

All quotes below are verbatim from pages/PDFs fetched today. Raw downloads: /private/tmp/claude-501/s/098953881586/scratchpad/audit/dl-g3/

---

## HI (Hawaii): CHANGE NEEDED

| Field | Site | Primary-source finding | Verdict |
|---|---|---|---|
| maxWeeklyBenefit | 868 | $868 for 2026; **$905 for calendar year 2027** | CHANGE on/after Jan 1 2027: 868 -> 905 |
| maxWeeks | 26 | 26 | OK |
| waitingWeek | true | yes | OK |
| filingUrl | https://huiclaims.hawaii.gov/ | HTTP 200, title "Department of Labor and Industrial Relations / Unemployment Insurance / Claims" | OK |
| filingPhone | 1-808-762-5751 | Every DLIR source lists **(808) 762-5752** (plus toll-free (833) 901-2272). 762-5751 appears nowhere I fetched; a labor.hawaii.gov/ui site search for "5751" returned nothing relevant | **CHANGE: 1-808-762-5751 -> 1-808-762-5752** |

Sources:
- https://labor.hawaii.gov/ui/tax-rate-schedule-and-weekly-benefit-amount/ (reached from ?p=3684): "Calendar Year 2027 2026 2025 ... Maximum Weekly Benefit Amount $905 $868 $835 $796 ..."
- Claimant handbook https://labor.hawaii.gov/ui/files/2026/01/DLIR-UI-Claimant-Handbook-Rev1.26-with-BABEL.pdf: "The maximum weekly benefit amount in the State of Hawaii is $868 for 2026. This amount is set by law and changes each year." Also: "Everyone who applies for UI benefits must go through a waiting week". Also: "UI Call Center: (808) 762-5752 or (833) 901-2272"
- FAQ https://labor.hawaii.gov/ui/faq/: "you can receive benefits for up to 26 weeks." "Everyone must serve a waiting week". "UI Call Center: (808) 762-5752 or (833) 901-2272"
- UI home https://labor.hawaii.gov/ui/: "CONTACT UI Call Center: (808) 762-5752 or (833) 901-2272"

states.ts text issues:
1. FAQ "Hawaii pays up to $868 per week for 2026" and metaDescription "$868/week": update to $905 for 2027 claims (benefit years starting 2027).
2. filingPhone appears in FAQ "call 1-808-762-5751": change to 1-808-762-5752.
3. minEarnings / eligibility: OK. FAQ: "You must have been paid wages in at least two quarters of your base period, and You must have been paid at least 26 times your weekly benefit amount."
4. HireNet (tip "DLIR holds benefit payments until your HireNet Hawaii profile is complete", commonMistake "Skipping HireNet Hawaii registration", documentsNeeded item): **flag, source conflict.** The Rev 1/26 handbook says: "Mandatory job search registration ... Hawaii's residents will be automatically registered for work with HireNet Hawaii". The FAQ says in one place "Hawaii residents are automatically registered for work with HireNet Hawaii" and in another "You must register for work with the State Workforce Development Division (WDD) within seven calendar days after applying for benefits. To register for work, you must post your resume online at https://www.hirenethawaii.com". I found no DLIR statement that payments are *held* until the profile is complete. Recommend softening: "Hawaii residents are registered with HireNet Hawaii automatically; DLIR's FAQ also tells claimants to post a resume there within 7 days of filing." Needs Patrick's call.
5. "pays from the Sunday of your file week": OK. FAQ: "Your claim starts on the Sunday of the week you file it."

---

## ID (Idaho): OK for today; 2027 max UNVERIFIED (not yet published)

| Field | Site | Finding | Verdict |
|---|---|---|---|
| maxWeeklyBenefit | 624 | $624 for claims filed from the first full week of Jan 2026 until the first full week of Jan 2027 | OK today. **2027 figure UNVERIFIED** (no 2027 order published as of 12/28) |
| maxWeeks | 26 | Statute: 10 to 26 weeks, set by the wage ratio and state unemployment rate | OK as the statutory ceiling (see note) |
| waitingWeek | true | yes | OK |
| filingUrl | https://www.labor.idaho.gov/unemployment-benefits/ | HTTP 200; IDOL UI hub with Claimant Portal links (www2.labor.idaho.gov/ClaimantPortal/Login) | OK |
| filingPhone | 1-208-332-8942 | listed as UI claimant line | OK |

Sources:
- AO 683 https://www.labor.idaho.gov/wp-content/uploads/2024/12/AO.683.pdf (dated Nov. 6, 2025): "the maximum weekly benefit amount for new unemployment insurance claims filed in the first full week of January 2026 and filed thereafter until the first full week of January 2027 shall be $624.00."
- The 2027 order would be the next AO after 690. The IDOL WordPress media API (all uploads since 2026-09-01, plus searches for AO 691-693) turned up no 2027 max-WBA order. The laws page https://www.labor.idaho.gov/laws-and-guidance/unemployment-insurance/ still lists AO.674 (2025) as the max-WBA order and AO.690 as the latest. Last year's order was dated Nov 6, so this one is late. Re-check in the first week of January.
- Idaho Code 72-1367 https://legislature.idaho.gov/statutesrules/idstat/Title72/T72CH13/SECT72-1367/: "The maximum weekly benefit amount shall be fifty-five percent (55%) of the state average weekly wage" and "a minimum of ten (10) weeks to a maximum of twenty-six (26) weeks depending on the unemployment rate". Minimum qualifying wages: "fifty percent (50%) of the product of the state minimum wage ... multiplied by five hundred twenty (520) hours, rounded to the lowest multiple of twenty-six". At $7.25 that is $1,872, which matches AO 648 ("$1,872.00 in at least one calendar quarter"). Idaho's minimum wage is unchanged, so $1,872 holds for 2027.
- Monetary eligibility https://www.labor.idaho.gov/unemployment-benefits/monetary-eligibility/: "You have been paid at least $1,872 in wages in one of those quarters." "You may be eligible to collect between 10 and 26 weeks"
- Contact https://www.labor.idaho.gov/contact/: "Unemployment insurance (UI) claimants ... Phone: 208-332-8942"
- Q&A https://www.labor.idaho.gov/unemployment-benefits/questions-answers/: "You must file your waiting week to certify your claim the first Sunday after you open your claim."

states.ts text issues:
1. FAQ "Idaho pays up to $624 per week for claims filed in 2026": wording is accurate (the date scope is stated), but it goes stale once the 2027 order takes effect around Jan 3 2027. Hold until the 2027 AO is posted.
2. Note: IDOL's own "UI facts" PDF https://www.labor.idaho.gov/wp-content/uploads/2026/07/UI-facts.pdf says "between 10 (minimum) and 20 weeks (maximum)" and "up to 60% of the state's average wage". Both contradict the statute (26 weeks, 55%). The site's 10-26 matches the statute, so no change. The 20 is probably the current-rate cap at Idaho's low unemployment rate. Under the table, "2.9% or Lower" caps at 20 and "3% to 3.9%" at 21. So 26 weeks is the legal ceiling, not something a claimant can get today. Optional wording tweak: "10-26 weeks by law; at current unemployment rates the cap is about 20-21".

---

## IL (Illinois): OK for today; 2027 dollar max UNVERIFIED; key legal finding

| Field | Site | Finding | Verdict |
|---|---|---|---|
| maxWeeklyBenefit | 628 | $628 individual / $748 w/ spouse / $859 w/ child for benefit years beginning on/after 1/1/2026 | OK today. **2027 dollar figure UNVERIFIED** (IDES hasn't posted a 2027 table yet) |
| maxWeeks | 26 | 26 (the planned 2027 cut to 23 was postponed) | OK |
| waitingWeek | true | yes | OK |
| filingUrl | https://ides.illinois.gov/unemployment/file-a-claim.html | HTTP 200, "File an Unemployment Claim" | OK |
| filingPhone | 1-800-244-5631 | "Claimant Services Center (800) 244-5631" | OK |

Sources:
- IDES Table BEN 548 https://ides.illinois.gov/content/dam/soi/en/web/ides/ides_forms_and_publications/CLI110L.pdf: "(Applies only to benefit years and weeks of unemployment beginning on or after 1/1/2026.) Minimum Qualifying Wages: In Base Period = $1600 ... Outside High Quarter = $440 ... SAWW $1,334.81 ... Maximum WBA Individual $628.00 ... w/ Spouse $748.00 ... w/ Child $859.00". This is still the 2026 table (BEN 548 dated 11/2025).
- **Legal finding:** the compiled statute 820 ILCS 405/401 (https://www.ilga.gov/Documents/legislation/ilcs/documents/082004050K401.htm) still reads "With respect to any benefit year beginning on or after January 1, 2027 and before January 1, 2028, 'maximum weekly benefit amount' ... means 40.6% of the statewide average weekly wage". **That text is superseded.** Public Act 104-0839 (SB 807), https://ilga.gov/Legislation/PublicActs/PrinterFriendly/104-0839, strikes 2027/2028 and inserts 2029/2030 (underlined [+] / struck [-] in the official markup): "on or after January 1, [+2029+] [-2027-] and before January 1, [+2030+] [-2028-] ... [+40.8%+] [-40.6%-]". For Sec. 403 duration: "[+24+] [-23-] times the individual's weekly benefit amount". Effective date: "This Act takes effect January 1, 2027." **So 2027 stays on the 47% formula and 26 weeks.** Do NOT publish a 2027 cut if an aggregator reports one from the stale compiled text.
- Waiting week, handbook https://ides.illinois.gov/unemployment/resources/unemployment-insurance-benefit-handbook/ui-benefit-handbook----eligibility.html: "You have served one 'waiting week.' The 'waiting week' is a qualifying period required by law. Benefits are not paid for this week."
- Phone https://ides.illinois.gov/about/contact-ides.html: "Claimant Services Center (800) 244-5631 Unemployment insurance or ILogin questions"

states.ts text issues:
1. FAQ "$628 ... $748 ... $859" has no year attached. It goes stale on 1/1/2027 when IDES posts the 2027 BEN 548 table. That table uses the new SAWW, so the max will likely go up, not down. Re-check CLI110L in early January.
2. minEarnings $1,600 / $440: OK per BEN 548 (2026). These are statutory fixed amounts, but re-check them on the 2027 table.
3. Tip "Illinois adds $120-$231 per week" (= 748-628 and 859-628) is misleading. Those are the most the top-up can be for a claimant at the maximum. Per BEN 548, allowances start at $15 (spouse) and $26 (child) for low earners. Suggest: "adds up to $120 (spouse) or $231 (child) a week at the maximum rate".

---

## IN (Indiana): OK, one minEarnings precision fix

| Field | Site | Finding | Verdict |
|---|---|---|---|
| maxWeeklyBenefit | 390 | $390, fixed in statute; 2026 SEA 162 rewrote the section and kept $390 | OK (no reset scheduled) |
| maxWeeks | 26 | up to 26 weeks (MBA = lesser of 26x WBA or 28% of base wages) | OK |
| waitingWeek | true | yes | OK |
| filingUrl | https://www.in.gov/dwd/indiana-unemployment/file/ | HTTP 200, "File for Unemployment" | OK |
| filingPhone | 1-800-891-6499 | "Call DWD toll-free at 1-800-891-6499" | OK |

Sources:
- Claimant Handbook https://www.in.gov/dwd/files/Claimant_Handbook.pdf (PDF modified 2025-07-01): "should not exceed $390.00". "You may draw regular unemployment insurance benefits for up to 26 weeks". "A one week waiting period will occur after you file your initial claim." "Call DWD toll-free at 1-800-891-6499." Also: "your total base period wages must be equal to at least one and one-half (1.5) multiplied by your wages in the highest quarter of your base period. Your total base period wages must also total at least $4,200.00, with at least $2,500.00 of those wages earned in the last six (6) months of the base period."
- SEA 162 (2026), https://iga.in.gov/pdf-documents/124/2026/senate/bills/SB0162/SB0162.06.ENRH.pdf, IC 22-4-12-2 [EFFECTIVE JULY 1, 2026]: "the maximum weekly benefit amount may not exceed three hundred ninety dollars ($390)." IC 22-4-12-4: "shall not exceed twenty-six (26) times the individual's weekly benefit, or twenty-eight percent (28%) of the individual's wage credits". Caveat: this is the enrolled version, and I did not confirm the governor's signature from a primary source. The $390 holds either way, because both old and new text say $390.

states.ts text issues:
1. **minEarnings / eligibility / FAQ "at least $4,200 in your base period with wages in the last two quarters"**: incomplete. The rule requires **at least $2,500 of that earned in the last two quarters** of the base period, **and** total base wages of at least **1.5 times the high quarter**. Suggested text: "You must have earned at least $4,200 in your base period, with at least $2,500 of it in the last two quarters of the base period, and total base period wages of at least 1.5 times your highest quarter."
2. "Unemployment.IN.gov" (howToFile/FAQ/meta): it resolves and redirects to https://www.in.gov/dwd/indiana-unemployment/ (HTTP 200). OK.

---

## IA (Iowa): OK; one optional caveat

| Field | Site | Finding | Verdict |
|---|---|---|---|
| maxWeeklyBenefit | 790 | $790 (4+ dependents), $644 (0 dependents), for claims effective 7/5/2026 or later. Next reset is the first Sunday of July 2027 (outside the 6-month window; none announced) | OK |
| maxWeeks | 16 | 16x WBA; 26 if the last employer permanently closed | OK (see note) |
| waitingWeek | false | no waiting week (you are paid for week 1; no waiting-week provision in Iowa Code ch. 96) | OK |
| filingUrl | https://workforce.iowa.gov/unemployment/initial-claim | HTTP 200, "Apply for Unemployment Benefits / Iowa Workforce Development" | OK |
| filingPhone | 1-866-239-0843 | "Contact Customer Service at 866-239-0843" | OK |

Sources:
- IWD announcement https://workforce.iowa.gov/announcement/2026-06-30/iowans-unemployment-benefits-increase-starting-july-5: "the maximum weekly benefit for unemployed Iowans will increase to $790 in Fiscal Year 2027 ... apply to new claims with an effective date of July 5, 2026, or later". Table: "0 ... $ 644.00 ... 4 or more 65 $ 790.00"
- Handbook, Monetary Eligibility https://workforce.iowa.gov/unemployment/resources/unemployment-insurance-claimant-handbook/monetary-eligibility: "Effective 7/5/26 have wages of at least $2,210 in one quarter and at least $1,110 in a different quarter". "The maximum benefit amount (MBA) is 16 times your weekly benefit amount (WBA) or one-third of your total base period wages, whichever is less. If your last employer permanently closed, your MBA may increase to 26 times the WBA or half your total base period wages". "they can only be added within 10 days of filing your initial claim. A spouse may count as a dependent if they earned $120 or less". "The minimum and maximum WBAs and MBAs change each year for new claims filed after the first Sunday in July."
- Steps & Responsibilities https://workforce.iowa.gov/unemployment/resources/unemployment-insurance-claimant-handbook/steps-responsibilities: "You must file your initial claim online or at an IowaWORKS Center during the first week you want to get paid." The week-by-week table shows week 1 claimed on the first weekly certification.
- Iowa Code ch. 96 https://www.legis.iowa.gov/docs/code/96.pdf: "sixteen times the individual's ..." appears; the word "waiting" appears nowhere in the chapter.
- Note: the handbook's Steps page has a stale/inconsistent line, "Effective 7/6/25 have wages of at least $2,070 ... $1,030". The Monetary Eligibility page says $2,140/$1,070 for 7/6/25. That conflict is in the agency's own text and only affects the expired FY26 figures; the site uses the 7/5/26 values ($2,210/$1,110), which both pages agree on.

states.ts text issues:
1. Optional accuracy improvement: the FAQ "Iowa provides benefits for up to 16 weeks", the tip "Plan for a 16-week runway", and the commonMistake "Iowa's max duration is just 16 weeks" leave out the business-closing exception (up to 26 weeks if the last employer permanently closed). Relevant to laid-off readers. Suggest adding: "(up to 26 weeks if your employer permanently closed)".
2. Everything else (dependents within 10 days, $120 spouse rule, $644/$790) verified.
