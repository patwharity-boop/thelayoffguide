# G2 audit: CO CT DE FL GA (fetched 2026-12-28)

All quotes are verbatim from pages/PDFs fetched today. Raw downloads in `/private/tmp/claude-501/s/098953881586/scratchpad/audit/dl-g2/`.

---

## CO (Colorado)

**Verdict: CHANGE NEEDED** — maxWeeklyBenefit 844 -> 884 (plus FAQ/meta/tip text fixes below).

1. **Max WBA: $884 now** (was $844 last benefit year). Effective date: CDLE says caps adjust "effective July 1 of each year for new claims"; it does not state a date for $884 on the pages I fetched, but $884 is the "currently" figure on the official estimator and CDLE FAQ. No announced change before July 1, 2027.
   - https://cdle.colorado.gov/unemployment/faqs : "The maximum benefit amount available is $884 per week."
   - https://uibestimator.coworkforce.com/ (linked from CDLE "Amount of Benefits" page): "this weekly benefit amount currently cannot exceed $804 per week" (formula 1, 60% of high-2-quarter avg) and "this weekly benefit amount currently cannot exceed $884 per week or be less than $25" (formula 2, 50% of annual avg). "(The maximum weekly benefit amount may be adjusted annually, effective July 1 of each year for new claims filed after that date.)"
   - Note: CDLE glossary https://cdle.colorado.gov/ui/claimants/ui-glossary-of-commonly-used-terms is stale: "The current maximum weekly benefit in Colorado is $844" (this is where $844 likely came from).
2. **Max weeks: 26. OK.** Glossary: "Colorado provides up to 26 weeks of standard unemployment benefits." Estimator: "lesser of 26 times the weekly benefit amount..."
3. **Waiting week: YES. OK.** 7 CCR 1101-2 Reg. 2.8.6 (https://www.coloradosos.gov/CCR/GenerateRulePdf.do?ruleVersionId=11937&fileName=7%20CCR%201101-2, linked from cdle.colorado.gov/ui/policy-laws): "The Waiting Week. Any unemployed individual shall be eligible to receive benefits with respect to any week only if the division finds that the individual has been either totally or partially unemployed for a waiting period of one week."
4. **filingUrl** https://cdle.colorado.gov/unemployment -> 200, redirects to https://cdle.colorado.gov/ui/claimants (claimant page, "Login to MyUI+ Start a Claim"). OK (optionally update to the final URL).
5. **filingPhone 1-303-318-9000: OK.** https://cdle.colorado.gov/ui/claimants/claimant-guide : "Main Unemployment Customer Service Line Denver Metro: 303-318-9000 | Toll-Free: 1-800-388-5515".
6. **Content errors:**
   - FAQ "up to $844" and metaDescription "$844/week" -> $884. FAQ "60% of your average weekly wage" is half-right: CDLE describes two formulas (60% of high-2-quarter avg capped at $804; 50% of annual avg capped at $884) and says benefits are "approximately 55 percent of a person's average weekly wage" (FAQ).
   - "document at least 5 employer contacts per week" (eligibility, FAQ) and tip "Falling below 5 disqualifies the entire week" are NOT supported. CDLE https://cdle.colorado.gov/unemployment/claimant-guide/maintaining-your-ui-eligibility : "We recommend that you complete at least five work search activities per week." https://cdle.colorado.gov/eligibility-and-work-search-requirements : "We recommend that you complete at least 3-5 work-search activities per week." Reg 2.8.4 requires an active search "reasonably designed to result in prompt reemployment", no fixed count. Activities are not limited to employer contacts.
   - "register with your local Colorado Workforce Center": CDLE says "Register as a job seeker with Connecting Colorado within one week of filing your claim" (maintaining-your-ui-eligibility) / "register as a job seeker with ConnectingColorado.gov within seven days" (https://cdle.colorado.gov/ui/claimants).
   - minEarnings $2,500: OK (estimator: "You must have earned at least $2,500 in wages").

---

## CT (Connecticut)

**Verdict: OK on core figures; CHANGE NEEDED on content + URGENT outage notice.**

**URGENT:** ReEmployCT is offline after a cyberattack. https://portal.ct.gov/dol/knowledge-base/articles/reemployct-cyberattack-recovery (dated December 24, 2026): "The Connecticut Department of Labor shut down the ReEmployCT unemployment system on Sunday, December 13, 2026" ... "ReEmployCT is offline and not accepting new unemployment claims or weekly certifications for ongoing claims." "New unemployment filers ... are not able to file by phone at this time." "CTDOL ... will announce the new launch timeline." The site's "File the same week you separate... File 24/7 through ReEmployCT" is currently false; needs a banner/notice pointing to the recovery page.

1. **Max WBA $721: OK**, frozen through Oct 2028.
   - Conn. Gen. Stat. 31-231a(b)(4)(A), https://cga.ct.gov/2025/pub/chap_567.htm : "the maximum benefit rate shall not increase in the benefit years commencing on or after the first Sunday in October of 2024 and prior to the first Sunday in October of 2028."
   - CTDOL Employer's Guide (Apr 23 2026) https://portal.ct.gov/dol/-/media/dol/2022-new-design-system/about/divisions/unemployment-insurance-tax/updated-employer-guide-april-23-2026.pdf?rev=e419292e6d0046d1b1dd5c9845a90bca : "currently frozen at the maximum weekly benefit rate of $721 through October 2028."
   - (CTDOL 2023 press release and 2026 tax-rate notice URLs now 404.)
2. **Max weeks 26: OK.** https://portal.ct.gov/dolui/reemployct-claimantfaqs : "Generally, unemployed workers may collect up to 26 weeks of benefits."
3. **Waiting week: NO. OK.** Full text of chap. 567 (2025 pub) contains no "waiting" provision (searched 512k chars; zero hits). Benefits booklet describes claiming "your first week of benefits" with no waiting week.
4. **filingUrl** https://reemployct.dol.ct.gov/ -> **503** "ReEmployCT Scheduled Maintenance ... This site is temporarily unavailable" (cyberattack shutdown). Domain is still the official one (CTDOL links to https://reemployct.dol.ct.gov/accessct/faces/login/login_local.xhtml). Keep URL; add outage notice. Alternate official entry: https://www.filectui.com/ -> 200 -> https://portal.ct.gov/dol/unemployment-benefits.
5. **filingPhone 1-800-956-3294: OK.** https://portal.ct.gov/dol/unemployment-benefits : "Phone Numbers: (203) 941-6868 (860) 967-0493 (800) 956-3294".
6. **Content errors:**
   - "make at least 3 employer contacts per week" (eligibility + FAQ) is WRONG. https://portal.ct.gov/dol/unemployment-benefits/work-search : "You must complete at least three (3) work search activities every week. One (1) of these activities must be an employer contact."
   - minEarnings "$1,760" is the 2026 figure only. Booklet: "2026 $44 x 40 = $1760 ... By law, the amount is adjusted every year". 31-231a(b)(3) indexes the minimum to the ECI each Jan 1, so it changes for claims filed on/after Jan 1 2027. 2027 figure NOT yet published on any CT page I fetched: UNVERIFIED; re-check in January.
   - "CTDOL holds benefits until you register at your local AJC" / "Register with American Job Centers": UNVERIFIED (not found in booklet or work-search page).

---

## DE (Delaware)

**Verdict: CHANGE NEEDED** — waitingWeek true -> false (statute), plus minor content fixes. Max/weeks/phone/URL OK.

1. **Max WBA $450: OK** (statutory, no indexing). 19 Del. C. 3313(b), https://delcode.delaware.gov/title19/c033/sc02/index.html : "The amount shall not be less than $20 nor more than $450." Claimant FAQ https://labor.delaware.gov/divisions/unemployment-insurance/claimant-faqs/ : "The current range provided by the Delaware Unemployment Insurance Law is $20 to $450." No announced change.
2. **Max weeks 26: OK.** Same FAQ: "may not exceed 26 times your weekly benefit amount."
3. **Waiting week: statute says NO.**
   - Current 19 Del. C. 3315(5) (delcode, fetched today) reads only: "(5) No week shall be counted as a week of unemployment for the purposes of this paragraph: a. Unless it occurs within the benefit year ... b. [Repealed.] ..." No "waiting" text appears anywhere in ch. 33 subch. I or II.
   - The waiting week came from 79 Del. Laws c. 173 (HB 168, approved Aug 15 2013), https://legis.delaware.gov/SessionLaws/Chapter?id=16195 : "(5) For claims establishing a benefit year beginning January 1, 2014 and thereafter, the individual has served a waiting period of one week" and "Section 2. Section 1 of this Act shall sunset effective for claims establishing a benefit year beginning January 1, 2017 and thereafter."
   - The only later amendment to 3315 (84 Del. Laws c. 365, https://legis.delaware.gov/SessionLaws/Chapter?id=41996) does not touch (5). 2025 SB 26 synopsis describes a new 2-week wait only for labor-dispute claimants, implying no general wait.
   - The 2014 DUI "One Week Waiting Period FAQ" PDF (created Jan 7 2014) is obsolete. No current DUI page states either way. Recommend flipping to false; optional confirm call to (302) 761-8446. (Note: repo CLAUDE.md says "DE ... reinstated" its waiting week; the current code does not support that.)
4. **filingUrl** https://uics.delawareworks.com/ : curl from here gets 403 "Access is denied" (bot/IP filter); WebFetch loaded it: title "Internet Claims System - Welcome", offers "Start My Claim Now". DE DOL links to https://uics.delawareworks.com/Forms/Form_WL1 ("File a New or Reopened Claim Online"). OK.
5. **filingPhone 1-302-761-8446: OK.** https://labor.delaware.gov/divisions/unemployment-insurance/ : "Unemployment Insurance (Statewide) (302) 761-8446".
6. **Content errors:**
   - metaDescription "1-week wait" and any waiting-week language -> remove if flag flipped.
   - commonMistakes "Delaware does not backdate claims": overstated. FAQ: "UI will make a determination on your request to backdate your application ... You can also email uiclaims@delaware.gov to request backdating."
   - "DUI pauses claims after one skipped week": UNVERIFIED.
   - Eligibility list repeats the 36x rule twice (editorial dup, not a fact error). 36x and 1/46 confirmed: 3315(6)a "not less than 36 times the individual's weekly benefit amount"; FAQ "1/46th of your two highest calendar quarters".
   - Handbook PDF is dated Apr 2020 (still the one DE links).

---

## FL (Florida)

**Verdict: OK on core figures; CHANGE NEEDED on phone (recommend) and stale system/agency names.**

1. **Max WBA $275: OK.** Fla. Stat. 443.111(3) (2026 Florida Statutes), https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0400-0499/0443/Sections/0443.111.html : "but not less than $32 or more than $275." FloridaCommerce FAQ https://floridajobs.org/workforce-resources/reemployment-assistance/claimants/claimant-faq : "The maximum weekly benefit amount you can receive is $275." No change announced.
2. **Max weeks: 12 for 2026, and 12 for early-2027 claims.**
   - FAQ: "2025 and 2026 claim maximums: 12 weeks duration Maximum Benefit Amount (MBA): $3300".
   - 443.111(5)(a),(c): rate = "the average of the 3 months for the most recent third calendar year quarter of the seasonally adjusted statewide unemployment rates"; "Twelve weeks if this state's average unemployment rate is at or below 5 percent."
   - BLS LAUS https://www.bls.gov/eag/eag.fl.htm: Jul 2026 4.6, Aug 4.5, Sep 4.4 -> Q3 avg 4.5% <= 5% -> **12 weeks for 2027 claims** (computed from statute; FloridaCommerce has not yet posted a 2027 line).
3. **Waiting week: YES. OK.** FAQ: "Will I be paid for my waiting week? No. ... You will only need to serve one waiting week per benefit claim year."
4. **filingUrl** -> 200, same URL, FloridaCommerce claimant page. OK.
5. **filingPhone 1-800-204-2418: still valid but no longer the number FloridaCommerce's own pages show.** FloridaCommerce claimant pages list "1-833-FL-APPLY (1-833-352-7759)" (claimant-faq; https://floridajobs.org/workforce-resources/reemployment-assistance/claimants). 800-204-2418 appears on FL Dept of Revenue poster RT-83 rev "R. 10/26" (https://www.floridarevenue.com/forms_library/current/rt83.pdf): "Florida Department of Commerce (800) 204-2418". Recommend switching to 1-833-FL-APPLY (1-833-352-7759).
6. **Content errors:**
   - "CONNECT" / "connect.myflorida.com" and "DEO" are stale: the system is **Reconnect** (https://reconnect.commerce.fl.gov; connect.myflorida.com now redirects into the Reconnect login) and the agency is **FloridaCommerce**. Apply page: "Check for fact-finding requests and important messages on your Reconnect Dashboard."
   - Biweekly requests, 5 contacts, Employ Florida, $3,400 all confirmed: after-applying page "You are required to provide five work search contacts for every week of benefits you request. Report these contacts during your biweekly request"; FAQ "If you live in a county with a population less than 75,000, you only need to submit three job contacts each week" (site omits this exception); FAQ "$3,400 minimum gross earnings during base period. A minimum of two quarters"; apply page "Complete workforce registration through Employ Florida."
   - "shortest duration of any state" / "ties with North Carolina": UNVERIFIED (needs other states' data).
   - FAQ: "A Reemployment Assistance claim becomes effective the Sunday of the week you complete the application" — consistent with the site.

---

## GA (Georgia)

**Verdict: CHANGE NEEDED** — filingUrl, plus content fixes; waitingWeek UNVERIFIED.

1. **Max WBA $365: OK.** GDOL FAQ https://dol.georgia.gov/faqs-individuals/individuals-faqs-unemployment-insurance : "The minimum weekly benefit is $55 and the maximum is $365." Handbook (PDF mod. Jun 23 2026) https://dol.georgia.gov/document/unemployment-benefits/ui-claimant-handbook/download : "Maximum WBA: $365." No change announced.
2. **Max weeks: 14 for claims filed Jan-Jun 2027.** FAQ: "For claims filed from January 1 through June 30, Georgia's seasonal adjusted UI rate for the previous October will be used." Handbook chart: "Less than or equal to 4.5% 14 weeks". BLS LAUS https://www.bls.gov/eag/eag.ga.htm: Oct 2026 = 3.3% -> 14 weeks. OK.
3. **Waiting week: UNVERIFIED.** The June 2026 handbook's table of contents lists "Waiting Week 14", but page 14 has no waiting-week text (checked layout and raw extraction). No GDOL page fetched mentions it. GA rules (rules.sos.ga.gov 300-2-4) blocked/timed out; Justia blocked (and isn't primary anyway). Secondary sources disagree. Leave as-is and flag for a manual check.
4. **filingUrl** https://www.dol.state.ga.us/ -> 200 but it's a legacy meta-refresh "Forwarding to correct page" to http://dol.georgia.gov (the homepage, not a claimant page). **Change to https://dol.georgia.gov/file-unemployment-insurance-claim** (200, "File an Unemployment Insurance Claim").
   - Note: GDOL took UI offline after cyberattacks; https://dol.georgia.gov/blog-post/2026-12-21/unemployment-insurance-system-back-online : "Georgia's unemployment insurance system is back online following a thorough security review" (Dec 21 2026). ID.me now required: "claimants will be prompted in the MyUI Claimant Portal to verify their identity through ID.me."
5. **filingPhone 1-877-709-8185: OK.** Handbook: "Call Us 877.709.8185 for UI Customer Service".
6. **Content errors:**
   - "GDOL-required online career workshops" (commonMistakes) and tip "Complete the GDOL career workshops ... Skipping one disqualifies the week's payment": NOT FOUND on any GDOL page/handbook. The actual requirements per handbook: "at least 3 new verifiable work search activities on 3 or more days each week and submit a Weekly Work Search Record", and "you must register with WorkSource Georgia at WorkSourceGAPortal.com for Employment Services"; https://dol.georgia.gov/employment-services-registration : "Failure to register within 10 days of the first benefit payment could result in a denial of unemployment benefits." Replace the workshop claims.
   - Eligibility bullet "You serve a one-week unpaid waiting period" depends on item 3: UNVERIFIED.
   - minEarnings $1,134 / 1.5x / 2 quarters: OK (handbook: "Have earned at least $1,134 in your 2 highest quarters ... at least 1.5 times your highest quarter").
   - Site omits that the maximum is 14-26 weeks, varying with the rate, and that the minimum is 6 weeks (FAQ: "The minimum number of weeks payable is 6"). Worth a line in the duration FAQ.
