# Group 1 audit: AL AK AZ AR CA (fetched 2026-12-28)

Downloads/extracted text: /private/tmp/claude-501/s/098953881586/scratchpad/audit/dl-g1/

---

## AL Alabama

**Verdict: CHANGE NEEDED (maxWeeks 26 -> 14). maxWeeklyBenefit, waitingWeek, URL, phone are OK.**

1. Max WBA: $275. No 2027 change found on ADOL.
   - https://adol.alabama.gov/fcat/claims-and-benefits/ : "Benefits per week range from a minimum of $45 to a maximum of $275 (effective January 1, 2020)"
   - https://labor.alabama.gov/docs/guides/uc_brr.pdf (created 2026-02-11): "Benefits range from a minimum of $45 to a maximum of $275"
2. Max weeks: **NOT 26.** The duration depends on the unemployment rate. It is 14 to 20 weeks, plus up to 5 training weeks.
   - https://adol.alabama.gov/fcat/claims-and-benefits/ : "Generally, you will qualify for a set number of full benefit weeks ranging from 14-20 weeks. The maximum amount allowable for the benefit year is based on the unemployment rate."
   - uc_brr.pdf: "If you filed your claim on or after January 1, 2020, you may qualify for an additional five (5) weeks of benefits if you're participating in approved training."
   - Current rate: BLS LAUS API, series LASST010000000000003. Alabama Nov 2026 = 3.6 (P), Oct = 3.5, Sep = 3.5. That puts Alabama at the bottom of the range, so 14 weeks applies.
   - Caveat: I could not fetch the statute text (Code of Ala. 25-4-74), because the alaleg.gov page is JS-rendered. The exact rate-to-week tiers are therefore confirmed only by ADOL's "14-20 weeks" statement, not by the statute. Recommendation: set maxWeeks to 14 and write the copy as "14 weeks at current unemployment rates (up to 20 if the rate rises), plus up to 5 weeks in approved training."
   - Text to update: the FAQ "up to 26 weeks", the metaDescription "26 weeks", and the eligibility and FAQ copy.
3. Waiting week: YES. FAQ page: "the waiting week was moved from the 14th payable week to the 1st payable week for all new claims effective on or after August 1, 2012."
4. filingUrl https://adol.alabama.gov/claimants/ returns HTTP 200 and is the ADOL claimant page. It links to the portal https://uiclaimantportal.labor.alabama.gov/. OK.
5. Phone 1-866-234-5382: OK. The claimants page says: "file your claim online at https://uiclaimantportal.labor.alabama.gov/ or call 1-866-234-5382 (select option 2)".
6. Other text:
   - **UNVERIFIED: the $1,157.01 two-quarter threshold** (minEarnings, eligibility, FAQ). Neither ADOL handbook nor the FAQ states a dollar figure. The handbook only says "The average earnings of your two highest base period quarters must be equal to at least the minimum amount specified by law" and "Your total base period wages must equal or exceed 1½ times your high quarter earnings." The 1.5x total-wages rule is missing from the site.
   - Internal inconsistency: eligibility[1] says "$1,157.01 in **each** of your two highest" quarters. minEarnings and the FAQ say "averaging". ADOL says "average".
   - UNVERIFIED: the FAQ "1/26th of your highest quarter earnings" formula is not stated on any ADOL page I fetched.

---

## AK Alaska

**Verdict: CHANGE NEEDED for 2027. Max WBA goes from $370 to $470 for new claims filed on or after Sunday, Jan 3, 2027. The rest is OK.**

1. Max WBA: $370 today, **$470 from Jan 3, 2027.**
   - https://labor.alaska.gov/unemployment/ (alert): "Beginning January 3, 2027, the maximum weekly benefit amount (WBA) will increase from $370 to $470 per week. The dependent allowance (DA) will increase from $24 to $72 per child per week, for up to three children. These updated amounts apply only to new UI claims filed on or after Sunday, January 3, 2027."
   - https://labor.alaska.gov/unemployment/ui-general-info.htm still says "The maximum weekly benefit amount in Alaska is $370. The minimum weekly benefit amount is $56." That is correct until Jan 2.
   - Background (lead only, not a source): news reports name HB 302 (2026 session). The DOLWD alert above is the primary confirmation.
   - Update: maxWeeklyBenefit 470 effective for claims filed 2027-01-03 or later, plus the FAQ "$370" and the metaDescription "$370/week". Ideally the copy also mentions the dependent allowance ($72 per child, up to 3).
2. Max weeks: 26 (range 16-26, based on wages). ui-general-info.htm: "The duration of benefits is 16 to 26 weeks depending on the amount and distribution of wages paid in the base period." OK.
3. Waiting week: YES. ui-general-info.htm: "The first eligible week of your claim is called a waiting week. You do not receive payment for this week".
4. filingUrl https://my.alaska.gov/ returns HTTP 403 to curl and WebFetch. The body is a DataDome bot-challenge page ("Please enable JS and disable any ad blocker"), so the site is bot-blocked, not dead. DOLWD's own "File for UI benefits here" link points to https://my.alaska.gov/PrerequisiteProcess?pubid=bif. Optional: switch to that deep link, or to https://labor.alaska.gov/unemployment/ (HTTP 200) as the info page.
5. Phone (907) 269-4700: OK. It is the Anchorage UI Claim Center at https://labor.alaska.gov/unemployment/call-centers.htm: "Anchorage UI Claim Center ... Phone: (907) 269-4700". The "1-907-" format is unusual but the number is right.
6. Other text: the $2,500 minimum is confirmed at https://labor.alaska.gov/unemployment/faq.htm: "You must have a total gross income of $2,500 earned over two calendar quarters of the base period." OK. The DOLWD alert does not say whether the 2027 law changes the $2,500 threshold, so watch faq.htm after Jan 3.

---

## AZ Arizona

**Verdict: CHANGE NEEDED (maxWeeks 26 -> 24, from the statute plus the current rate). Max WBA $320 and the waiting week are OK. filingUrl and phone are UNVERIFIED because des.az.gov is Cloudflare-blocked. The minimum-earnings figure goes stale on Jan 1, 2027.**

1. Max WBA: $320. No change in the current statute.
   - https://www.azleg.gov/ars/23/00779.htm : "From and after June 30, 2022, this amount is more than $320, the weekly benefit amount shall be $320." and "1/25 of the person's total wages ... in which such total wages were highest" (confirms the FAQ formula).
2. Max weeks: the statute makes it **24 when the prior-quarter rate is below 5%**.
   - https://www.azleg.gov/ars/23/00780.htm : "1. Twenty-six times the individual's weekly benefit amount if the unemployment rate in the prior calendar quarter is five percent or more. 2. Twenty-four times the individual's weekly benefit amount if the unemployment rate in the prior calendar quarter is less than five percent."
   - Rate: BLS LAUS API, series LASST040000000000003. Arizona seasonally adjusted: Jul 4.9, Aug 4.9, Sep 4.9 (Q3 2026 average 4.9%), Oct 4.9, Nov 4.9 (P). Below 5%, so 24 weeks applies.
   - Caveats: the statute uses the rate "as published by the office of economic opportunity". oeo.az.gov is Cloudflare-blocked, so I used BLS LAUS, which is the same series. The rate sits right at the threshold, so a Q4 average of 5.0% or more would flip new claims back to 26 weeks once Q4 is published. Recheck in Feb 2027. I could not confirm what DES currently tells claimants because des.az.gov is blocked.
   - Update: maxWeeks 24, plus the FAQ "up to 26 weeks" and the metaDescription "26 weeks". Suggested copy: "24 weeks while Arizona's unemployment rate is under 5% (26 if 5% or higher)."
3. Waiting week: YES. https://www.azleg.gov/ars/23/00771.htm A.5: "Has been unemployed for a waiting period of one week."
4. filingUrl https://des.az.gov/services/employment/unemployment-individual returns HTTP 403 (Cloudflare "Just a moment..." challenge) to curl and WebFetch. All of des.az.gov returns 403 to automated fetches, including the handbook PDF. **UNVERIFIED**, and probably fine in a real browser. Patrick should open it manually.
5. Phone 1-877-600-2722: **UNVERIFIED.** It could not be checked on des.az.gov because of the block.
6. Other text:
   - **Minimum earnings "approximately $5,909" goes stale on Jan 1, 2027.** The statute (23-771 A.6(a)) says "three hundred ninety times the minimum wage ... that is in effect when the individual files a claim." 390 x $15.15 (2026) = $5,908.50, which matches the current site text. Secondary sources (Bloomberg Tax and others) report the Industrial Commission of Arizona set **$15.65 effective Jan 1, 2027**. That would make the threshold 390 x 15.65 = **$6,103.50**. The $15.65 figure is UNVERIFIED to the primary source because azica.gov returns 403. Recommendation: confirm on azica.gov in a browser, then change "approximately $5,909" to "approximately $6,104" in minEarnings, eligibility and the FAQ for claims filed on or after Jan 1, 2027.
   - The work-search rule "4 contacts on 4 separate days" is confirmed by 23-771 A.4(b): "at least one job contact per day on four different days of the week." OK.
   - The minEarnings text leaves out the other half of the requirement: total base-period wages of at least 1.5x the high quarter (23-771 A.6(a)). That is a minor omission.

---

## AR Arkansas

**Verdict: CHANGE NEEDED (filingUrl redirect and agency rename, plus one unsupported tip). $451, 12 weeks, waiting week and phone are OK.**

1. Max WBA: $451, min $81. No 2027 change found.
   - https://reemployment.arkansas.gov/individual-faqs/ : "In Arkansas, the maximum weekly benefit amount is $451, and the minimum is $81."
   - https://reemployment.arkansas.gov/wp-content/uploads/2026/12/UI-Handbook-2026-Restyled-2.pdf (created 2026-11-12): "$451 per week ... The highest weekly amount of benefits paid in the state of Arkansas."
2. Max weeks: 12. Same handbook: "Up to 12 weeks of benefits is the most you could receive on one claim." Also https://reemployment.arkansas.gov/wp-content/uploads/2026/07/UI-Law-Changes-Effective-January-1-2024-.pdf : "Reduces the maximum weekly UI benefit duration from sixteen to twelve weeks." OK.
3. Waiting week: YES. FAQ: "the law requires that each individual serve a Valid Waiting Period for the first eligible week claimed. Although you do not get paid for this week".
4. filingUrl https://www.dws.arkansas.gov/unemployment/ returns HTTP 200 but **redirects to https://reemployment.arkansas.gov/** (generic home page). The agency is now the **"Arkansas Division of Reemployment"**. Change it to https://reemployment.arkansas.gov/unemployment-for-individuals/how-to/apply-for-unemployment-insurance/ (HTTP 200).
5. Phone 1-844-908-2178: OK. The handbook says "call the UI Hotline at 1-844-908-2178, Monday through Friday, 8:00 a.m.-4:00 p.m." and the site footer reads "Tel: 844-908-2178".
6. Other text:
   - The "35 times WBA" rule is consistent with the agency benefit table https://reemployment.arkansas.gov/wp-content/uploads/2026/07/DWS-ARK-500.1-Benefit-and-Earnings-Table-1_.pdf : WBA "$81.00" requires base-period earnings of "$2,835.00" (= 35 x 81). OK. The table is dated "EFFECTIVE JULY 1, 2012" and is still posted.
   - **Unsupported tip:** "Arkansas's monetary requirements changed for 2026, the handbook explains the new thresholds". Neither the Jan 2026 handbook (handbookUrl, still HTTP 200) nor the Nov 2026 restyled handbook describes any 2026 change to monetary thresholds. Remove the claim, or reword it to "Read the UI Handbook".
   - handbookUrl (dws.arkansas.gov ... UI-Handbook-2026-Final.pdf) still loads. A newer version is posted at reemployment.arkansas.gov/wp-content/uploads/2026/12/UI-Handbook-2026-Restyled-2.pdf. Suggest switching.
   - Agency name: the text says "Arkansas Division of Workforce Services" and "DWS". The agency now calls itself the "Arkansas Division of Reemployment" (handbook footer and site header).
   - Not on the site but worth knowing: the handbook says the benefit year starts on the first day of the calendar quarter in which you file (Ark. Code 11-10-203), and that the work search requirement is "at least five (5) qualifying work search activities per week". The commonMistakes line "Falling below the minimum work search contacts" could cite 5.

---

## CA California

**Verdict: OK for the core fields. One FAQ claim is unsupported.**

1. Max WBA: $450 (min $40). No 2027 increase found.
   - https://edd.ca.gov/unemployment/ : "You get from $40 to $450 each week".
   - https://edd.ca.gov/en/About_EDD/Quick_Statistics : "For the Month of October 2026 ... Minimum Weekly Benefit Amount $40 Maximum Weekly Benefit Amount $450".
2. Max weeks: 26. https://edd.ca.gov/siteassets/files/pdf_pub_ctr/de1275a.pdf : "The maximum award is 26 times the weekly benefit amount or one-half of the total base period wages, whichever is less". OK.
3. Waiting week: YES. https://edd.ca.gov/en/unemployment/eligibility/ : "You must serve a one-week unpaid waiting period on your claim before getting paid." OK.
4. filingUrl https://edd.ca.gov/unemployment/ redirects to https://edd.ca.gov/en/unemployment/ with HTTP 200, the EDD UI page. OK. The training extension URL also returns 200.
5. Phone 1-800-300-5616: OK. https://edd.ca.gov/en/about_edd/contact_edd/ : "English and Spanish : 1-800-300-5616".
6. Other text:
   - minEarnings is confirmed by https://edd.ca.gov/siteassets/files/pdf_pub_ctr/de8714ab.pdf : "$1,300 in the highest quarter of your Base Period." / "$900 in your highest quarter and total base period earnings of 1.25 times your high quarter earnings." OK.
   - **UNVERIFIED / likely inaccurate:** FAQ "Your weekly benefit amount is about 60-70% of your weekly earnings". No EDD page I fetched says this. EDD's table (https://edd.ca.gov/siteassets/files/pdf_pub_ctr/de1101bt5.pdf) pays the $450 max at a high quarter of "$11,674.01 and over". That is about $898/week, so roughly 50%. Suggest replacing it with "based on your highest-quarter earnings, from $40 to $450 (use EDD's calculator)".
