# b7 results: SC SD TN TX UT (verified 2026-12-28)

All quotes come from pages fetched today. Downloads are in audit2/dl-b7/.

## SOUTH CAROLINA

### Line 2847: CHANGE
Sources:
- SC DEW Claimant Handbook (as of 9.3.2025), https://dew.sc.gov/sites/dew/files/Documents/ClaimantHandbook_Asof9.3.2025.pdf, p.15: "You must register in SCWOS at jobs.scworks.org." and "our agency's system will release payment as long as you have certified your week and conducted your two work searches".
- Same handbook, p.14: "Failure to complete any of these actions can disqualify you from current or future benefits!"

Registration is required. DEW does not describe a payment block tied to the registration itself. Payment depends on certifying and doing two SCWOS work searches each week.
Replacement:
"Skipping SC Works Online Services registration, DEW only releases payment once you certify and complete your two weekly work searches in SCWOS"

### Line 2869: CHANGE
Sources:
- Handbook p.14: "When you finish filing the initial claim in Week 1, create an account in SCWOS. In Week 1, complete two work searches while logged into your SCWOS account."
- Handbook p.15, quoted above for line 2847.

The SCWOS account is clearly a separate step. "Blocks benefits until your SC Works profile is active" is not stated anywhere.
Replacement:
{ headline: "Register on SC Works Online Services.", body: "Create your SCWOS account at jobs.scworks.org right after you file. It is a separate account from MyBenefits, and DEW only releases each payment after you certify and log two work searches in SCWOS that week." }

### Extra item, SC minEarnings (line 2824) and eligibility (line 2827): CHANGE
Sources:
- https://dew.sc.gov/individuals/how-unemployment-insurance-works: "Have at least $1,092 in covered employment ... during the base period's* highest quarter. Have earned at least $4,455 from covered employment during the base period*. Have total base period* wages that are equal to, or exceed, 1.5 times the high quarter wages' total."
- Handbook p.10: "you must have worked in at least two of the quarters and earned at least $1,092 in your highest earning quarter."

minEarnings replacement:
"You must have earned at least $1,092 in your highest base period quarter and at least $4,455 in total base period wages, with wages in at least two quarters and total wages of at least 1.5 times your highest quarter."
Eligibility line 2827 replacement:
"You earned at least $1,092 in your highest base period quarter and at least $4,455 in total base period wages"

## SOUTH DAKOTA

### Line 2910: CHANGE
Sources:
- ARSD 47:06:04:11.01, https://sdlegislature.gov/api/Rules/47:06:04:11.01.html: "a claim filed on Monday through Saturday is effective on the Sunday preceding the date that the individual files the claim unless the claimant establishes good cause for an earlier effective date."
- SD DLR claimant handbook glossary, https://dlr.sd.gov/ra/publications/ra-claimant-handbook.pdf: "This date will always be the Sunday date of the week you applied".

An earlier effective date is allowed with good cause, so the current wording is wrong.
Replacement:
"Filing late, a South Dakota claim starts the Sunday of the week you file unless you can show good cause for an earlier date"

## TENNESSEE

### Line 2970: CHANGE
Sources:
- TN Rule 0800-09-01-.01, https://publications.tnsosfiles.com/rules/0800/0800-09/0800-09-01.20091229.pdf: "The Department shall consider a totally unemployed worker to have registered for work in any week for which the worker has filed a claim for benefits unless the worker refused or failed to report for a placement interview."
- https://www.tn.gov/workforce/unemployment/apply-for-benefits-redirect-2/what-to-expect-after-you-file.html: "Log in to your Jobs4TN.gov Unemployment Claimant e-Services account each week to complete your Weekly Certification – this is where you'll report your 4 work search activities completed the prior week."

The claim itself is filed on Jobs4TN, and the rule treats a filed claim as registering for work. No separate registration that "blocks" benefits is described. The real requirement is the weekly work search. Item 2969 already covers missed certifications.
Replacement:
"Logging fewer than 4 work search activities a week, Tennessee has you report 4 on every Jobs4TN weekly certification"

### Line 2990: CHANGE
Sources: the same TN rule and what-to-expect page. The page says questionnaires "will be sent to your Unemployment Claimant e-Services account immediately after filing" and "These must be completed by the due date specified on the questionnaire (i.e., within 7 days of filing)."
Replacement:
{ headline: "Answer Jobs4TN questionnaires within 7 days.", body: "Your Tennessee claim lives in your Jobs4TN.gov Unemployment Claimant e-Services account. Fact-finding questionnaires show up there right after you file and are due by the date shown, usually within 7 days of filing." }

### Extra item, TN waiting week (line 2951): CHANGE
Source: what-to-expect page (URL above): "This Agency does not pay you for this week unless you certify for, and are eligible for four consecutive weeks. On the fourth consecutive week, you will receive a double payment; it will be a combination of your waiting week and fourth week of benefits."
Replacement:
"You serve a one-week waiting week, which Tennessee pays back as a double payment once you are eligible for four consecutive weeks"
This is the only TN string that calls the waiting week unpaid. The TN FAQ and tips don't mention it.

### Note, TN minEarnings (line 2945): incomplete, not in scope
https://www.tn.gov/workforce/unemployment/apply-for-benefits-redirect-2/do-i-qualify.html also requires "the wages outside of the highest quarter are greater than or equal to the lesser of either $900 or 6 times the weekly benefit amount. The total base period wages must be more than forty (40) times the weekly benefit amount." Flag this for a later pass.

## TEXAS
TWC pages were fetched with headless Chrome. The handbook PDF was pulled through a Chrome DevTools session. The handbook is BI-99E/S 09/24.

TWC is also mid-outage. Banner on https://www.twc.texas.gov/services/apply-benefits: "We are performing emergency maintenance on several business systems... Right now, these systems are down: Employer Benefit Services (EBS), Unemployment Benefits Services (UBS)... You can still check your claim, check a payment status, or request a payment by phone. Call Tele-Serv at 800-558-8321. Deadline extensions: We are giving extra time to employers and claimants who have had a deadline since December 4... Starting December 10, we are mailing paper notices with deadlines to customers enrolled in electronic correspondence."

### Line 3013: CHANGE (minor)
Sources:
- https://www.twc.texas.gov/programs/unemployment-benefits/work-search-requirements: "To be eligible for benefits, you are required to: Register on WorkInTexas.com." and "You must register for work search on WorkInTexas.com within three business days of the date you applied for benefits... Completing your work search registration is a separate process from applying for unemployment benefits."

Registration is required, so the claim is supported. Adding the deadline makes it more useful.
Replacement:
"You register for work search on WorkInTexas.com within three business days of applying"

### Line 3061: CHANGE
Source: the same page. It says register within three business days, as a separate process, using your SSN. Nothing on the page says TWC "blocks benefits until your WorkInTexas profile is active".
Replacement:
{ headline: "Register on WorkInTexas.com within three business days.", body: "TWC requires work search registration on WorkInTexas.com within three business days of applying, and it is a separate step from your benefits application. Use your Social Security number so TWC can verify it." }
Related item outside my list: line 3032 says "TWC requires it before paying benefits". Same issue. Suggested text: "Skipping WorkInTexas.com registration, TWC requires it within three business days of applying"

### Line 3062: CHANGE
Source: TWC handbook p.13, https://www.twc.texas.gov/sites/default/files/ui/docs/unemployment-benefits-handbook-twc.pdf: "You must respond to all TWC and Workforce Solutions contact requests, either by phone or in person. If you do not, this could impact your benefits, and could result in an overpayment. You will receive all TWC correspondence by U.S. mail unless you sign up for Electronic Correspondence (EC)."
"Suspends your claim until you respond" is not supported.
Replacement:
{ headline: "Respond to every TWC letter.", body: "TWC requires you to respond to every contact request by the date given. Not responding can affect your benefits or create an overpayment. Check your mail and your Electronic Correspondence mailbox often." }

### Extra item, TX waiting week FAQ (line 3044): CHANGE
Sources:
- https://www.twc.texas.gov/programs/unemployment-benefits/request-benefit-payments: "Texas law requires us to hold the payment for the first payable week, known as the "waiting week," until you are paid two times your weekly benefit amount and you: Return to full-time work. OR Exhaust your unemployment benefits. To report that you returned to full-time work, you must: Select Request Your Waiting Week from Unemployment Benefits Services (UBS) OR Call Tele-Serv at 800-558-8321 and select Option 2, and then Option 4 OR Call a Tele-Center at 800-939-6631".
- Handbook p.18: "We pay your waiting week after you have received two times your weekly benefit amount and returned to full-time work or exhausted your benefits."

Replacement answer:
"You can receive benefits for up to 26 weeks. Texas has a waiting week. TWC holds the payment for your first payable week until you have been paid two times your weekly benefit amount and you either return to full-time work or use up your benefits. If you go back to full-time work, ask for it with Request Your Waiting Week in Unemployment Benefits Services or by calling Tele-Serv at 800-558-8321."

### Extra item, TX $2,500 (line 3010): REMOVE the clause
Sources:
- https://www.twc.texas.gov/programs/unemployment-benefits/eligibility-benefit-amounts: "You have wages in more than one of the four base period calendar quarters. Your total base period wages are at least 37 times your weekly benefit amount. If you qualified for benefits on a prior claim, you must have earned six times your new weekly benefit amount since that time."
- Handbook p.11 lists the same tests.

Neither source mentions $2,500. Remaining text:
"You have wages in at least two base period quarters totaling at least 37 times your weekly benefit amount"
minEarnings (line 3007) is accurate as written. The same page confirms "between $76 and $619", with $619 for claims from October 4, 2026.

### Extra item, TX biweekly certification (lines 3020, 3031, 3060): OK
Sources:
- apply-benefits page: "Request benefit payments every two weeks on your filing day."
- Handbook p.8: "Request payment on your first scheduled filing date and every two weeks after that or your payments may be delayed."

The claim that people "lose payments" (line 3060) is stronger than TWC's wording, which says "may be delayed". Suggested body: "Texas uses biweekly payment requests on your assigned filing day. If you miss your filing day, TWC says to request payment Thursday through Saturday of the same week." The second sentence quotes the apply-benefits page.

## UTAH

### Line 3101: CHANGE
Source: DWS Claimant Guide (PDF modified Oct 27, 2026), https://jobs.utah.gov/ui/jobseeker/ClaimantGuide.pdf, p.14: "Unless otherwise instructed, you are required to complete all steps of the work registration... To register, go online to jobs.utah.gov, select "Sign in"... then "my Unemployment" and choose "Register for Work."... Failure to register within 10 working days of your application for unemployment benefits could result in a denial of benefits."
Replacement:
"Skipping the Register for Work step on jobs.utah.gov, Utah says not registering within 10 working days of applying can lead to a denial of benefits"

### Line 3104: CHANGE
Sources:
- Claimant Guide p.6: "Your claim is normally effective the Sunday of the week you file an application for unemployment benefits".
- Utah Admin. Code R994-403-101a(2), read via Cornell LII because adminrules.utah.gov would not render in headless Chrome, so this is a secondary copy: "A claim for benefits can only be made effective for a prior week if the claimant can establish good cause for late filing in accordance with R994-403-106a."

"Doesn't backdate" is too absolute.
Replacement:
"Filing late, a Utah claim starts the Sunday of the week you file, and an earlier week is allowed only if you can show good cause"
If the LII copy is not acceptable, use the version based only on the guide: "Filing late, Utah normally starts your claim the Sunday of the week you file"

### Extra item, Utah 2027 amounts: UNVERIFIED for 2027, no schedule posted yet
- The DWS Benefit Schedule at https://jobs.utah.gov/ui/UIShared/PDFs/BenefitCalculation.pdf is still the "January 2026" edition. It says: "Maximum weekly benefit amount (WBA) $806 ... EFFECTIVE JANUARY 1, 2026 to DECEMBER 31, 2026" and "you must have earned at least $5,500". No 2027 file is linked yet, and guessed 2027 URLs went to a login page.
- The site's $806 and $5,500 are correct for 2026 claims. They expire for claims effective in 2027. The first 2027 week starts Sunday Jan 3, 2027.
- DWS is inconsistent with itself. Its FAQ, https://jobs.utah.gov/ui/FAQ.html (last-modified Dec 15, 2026), says "up to $801 for new claims effective on or after January 1, 2026". That conflicts with the official $806 schedule, so trust the schedule.

Recommendation: change the UT FAQ (line 3110) to "Utah pays up to $806 per week for new claims effective January 1 through December 31, 2026. Note: Utah has a one-week waiting period before benefits begin." Then re-check BenefitCalculation.pdf in the first week of January 2027 and update maxWeeklyBenefit and the $5,500 lines (3078, 3081).
