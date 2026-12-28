# b4 results (ME MI MO MS MT NC), 2026-12-28

Read-only audit. All quotes are from files fetched today into audit2/dl-b4/.

## ME

### Line 1429 (howToFile): OK
"File your initial claim the same week you lose your job; Maine cannot backdate a claim, and weeks before your filing date are not payable"
- Source: https://www.maine.gov/unemployment/claimsfaq/ : "Any weeks prior to the date in which your application is filed cannot be considered, and are not eligible for benefits, so you should not wait to file your claim."
- Handbook (2018) https://www.maine.gov/unemployment/docs/2018/UIGuide2018.pdf : "CLAIMS CANNOT BE BACKDATED."
- Outage caveat (not a backdating rule, but relevant now): https://www.maine.gov/labor/reemployme/ : "Claimants will not lose benefits for eligible weeks because of the system outage. All benefits will be paid for all eligible weeks, regardless of when you submit your claim." Optional: the cyberattack notice elsewhere on the page can carry this; the howToFile line itself is accurate.

### Extra: one work search activity per week: OK (site says ONE)
- https://www.maine.gov/unemployment/faq/worksearch/ : "All claimants must conduct at least one work search related activity each week." and "You are required to take part in at least one activity each week."
- metaDescription "Maine requires just one work-search activity a week" is correct.

### Extra: review of ME tips
1. JobLink tip: OK. https://www.maine.gov/unemployment/uifilingtips/index.shtml : "the UI system creates a partial Maine JobLink account for them, assigning a generic username and a temporary password"; worksearch page: "All unemployment claimants must have an active account on the Maine JobLink" and "browsing the Maine JobLink does not meet the requirements for a work search activity."
2. "File each weekly claim within 14 days." CHANGE. Partly sourced, partly not.
   - Sourced: work search 14 days (https://www.maine.gov/unemployment/reemploymeguide/ : "IF THE WORK SEARCH INFORMATION IS NOT PROVIDED WITHIN 14 DAYS OF THE WEEK BEING FILED, BENEFITS WILL BE DENIED FOR THE WEEK."); 12:01 a.m. Sunday (2018 handbook: "You can file your Weekly Certification for the completed Benefit Week as of 12:01 a.m. Sunday morning").
   - Not sourced as written: "within 14 days of the Saturday" for the certification itself (2018 handbook says "timely if it is filed within 13 days of the week ending date"), and "Skip two weeks in a row and you have to reopen" (current tips page says "If you have three or more weekly certifications that were not filed, your ability to file them freezes"; worksearch page says the system marks the claim inactive "after three weeks"; 2018 handbook says you can file the current or previous week and "You cannot skip a week and then file a Weekly Certification for a subsequent week without reopening your claim").
   - Replacement: { headline: "File every weekly claim on time.", body: "You can file each weekly certification any time starting 12:01 a.m. Sunday for the week that just ended. Maine says that if your work search information is not provided within 14 days of the week being filed, benefits will be denied for that week. Do not let weeks pile up: once three or more weekly certifications go unfiled, ReEmployME freezes your ability to file them and you may have to reopen your claim." }
   - Note, not in my claims list: the howToFile item "...within 14 days of the Saturday that ends the week" and the commonMistakes item "Filing a weekly certification more than 14 days after the Saturday..." rest on the same unsourced 14-day figure (2018 handbook says 13 days). Suggest: howToFile "File a weekly certification for every week, starting with your unpaid waiting week, any time after 12:01 a.m. Sunday for the week that just ended, and enter your work search within 14 days or that week will be denied"; commonMistakes "Letting weekly certifications pile up, Maine denies the week if work search information is not provided within 14 days".
3. 10-minute timeout tip: OK. Tips page: "the system will log you off after 10 minutes of no activity" ... "any data already saved beforehand will be retained for when you log back in."
4. Appeal tip: OK. https://www.maine.gov/unemployment/appeals/index.shtml : "you must file the appeal within 30 calendar days of the MAILING date of the Deputy's Decision." Tips page: "they will receive a written determination from MDOL in the mail." Self-service guide (https://www.maine.gov/unemployment/docs/2023/SelfServiceOptionsforClaimants.pdf) has "VIEW/PRINT OUTGOING SYSTEM CORRESPONDENCE". Caveat: ReEmployME is offline during the cyber outage, so online correspondence is unavailable for now.

## MI

### Line 1654 (commonMistakes): CHANGE
"Skipping Michigan Works! registration, UIA blocks payments until you're registered"
- Source: UIA-1901 handbook (Rev. 11-26) https://www.michigan.gov/-/media/Project/Websites/leo/Documents/UIA/Claimant-Forms/UIA-1901.pdf : "The two steps - creating a profile and meeting with Michigan Works! Staff - must be completed and verified at least one business day before you certify for the first time to receive weekly unemployment benefits. If you fail to meet with Michigan Works! Service Center staff, it could prevent you from receiving your unemployment benefits." Waivers exist (job-attached within 45 days, temporary layoff 45 to 120 days, union hall) and R 421.208(5) excuses failure with good cause.
- Replacement: "Skipping Michigan Works! registration, your profile has to be verified by Michigan Works! staff at least one business day before your first certification or it could keep you from being paid"

### Line 1656 (commonMistakes): CHANGE (claim is wrong)
"Filing late, Michigan does not backdate beyond your file week"
- Source: Mich. Admin. Code R 421.210(4) and (6), michigan.gov copy https://www.michigan.gov/leo/-/media/Project/Websites/leo/Documents/Executive2/Unemployment_Insurance_Administrative_Rules.pdf : "To be filed on time and effective as of the beginning of the individual's first week of unemployment, a new or additional claim shall be received by the agency ... not later than the Friday after the end of the week containing the individual's last day of work." and "files the new, additional, or reopened claim not later than the fourteenth calendar day after the time limits ... is considered filed on time if the claimant has good cause ... If the claimant does not have good cause ... the new ... claim is effective beginning with the week in which it is filed." R 421.210(10): if agency services are unavailable, the claim is on time if received the next workday.
- Replacement: "Filing late, a Michigan claim only reaches back to your first week of unemployment if UIA receives it by the Friday after the week your job ended, or within 14 more days with good cause, otherwise it starts the week you file"

### Line 1675 (tip): CHANGE
{ headline: "Register with Michigan Works! the same day you file.", body: "UIA blocks benefits until..." }
- Source: same handbook quotes as line 1654. Also: "Use your MiLogin account to create your job seeker profile with Pure Michigan Talent Connect" and "Michigan Works! Service Center staff, who will verify your job seeker profile and send their verification to the Unemployment Insurance Agency (UIA). You will receive a confirmation email."
- Replacement: { headline: "Register with Michigan Works! the same day you file.", body: "Create your job seeker profile on Pure Michigan Talent Connect with your MILogin account, then meet with Michigan Works! staff, in person or virtually, so they can verify it and send the verification to UIA. Both steps must be done at least one business day before you certify for the first time, and skipping the meeting could keep you from being paid. Watch for the confirmation email." }

## MO

### Line 1845 (commonMistakes): CHANGE
"Filing late, Missouri doesn't backdate beyond your file week"
- Sources: DES pamphlet https://labor.mo.gov/media/22116/download : "The new or renewed claim is effective the week in which it is filed, not with the last day worked." 8 CSR 10-3.010(2) (current CSR, https://www.sos.mo.gov/cmsimages/adrules/csr/current/8csr/8c10-3.pdf): "the benefit year begins with the first day of the week in which the initial claim was filed. For good cause, however, an earlier date may be assigned as the beginning of the benefit year." 8 CSR 10-3.010(12): "good cause shall be only those circumstances which are beyond the reasonable control of the claimant and then only if the claimant acts as soon as practical."
- Replacement: "Filing late, a Missouri claim is effective the week you file it, not your last day worked, and an earlier start date is allowed only for good cause beyond your control"

### Line 1868 (tip): CHANGE (soften; payment-block claim unsupported)
- Source: handbook https://labor.mo.gov/media/22111/download : "3. Visit jobs.mo.gov at least once a month." ... "To reduce the time you will need to spend completing a Reemployment Services and Eligibility Assessment, you can go to app-jobs.mo.gov to pre-register in MoJobs prior to your appointment." ... "Important Note: Failure to complete any of these requirements may result in denial of benefits." Nothing says payments are blocked until a profile is active.
- Replacement: { headline: "Visit jobs.mo.gov at least once a month.", body: "Missouri's claimant handbook lists visiting jobs.mo.gov at least once a month as a requirement, and failing to meet the listed requirements may result in denial of benefits. Setting up your MoJobs profile early also saves time if you are called to a Reemployment Services and Eligibility Assessment." }

### Related strings, not on my list (same unsupported claim)
- commonMistakes "Skipping jobs.mo.gov registration, Missouri requires it before paying benefits" -> "Not visiting jobs.mo.gov at least once a month, Missouri lists it as a claimant requirement and failing to meet requirements may result in denial of benefits"
- documentsNeeded "MO Job Seeker account on jobs.mo.gov (registration required)" -> REMOVE whole item (not needed to file; the monthly-visit requirement is covered above).

## MS

mdes.ms.gov: 403 Cloudflare block for curl, headless Chrome ("Sorry, you have been blocked") and WebFetch. Agency pages UNVERIFIED. Primary fallback used: MDES regulations as published by the MS Secretary of State, 20 Miss. Code R. Part 101, https://www.sos.ms.gov/adminsearch/ACCode/00000185c.pdf.

### Line 1783 (commonMistakes): CHANGE (claim is wrong)
"Filing late, Mississippi doesn't backdate before the Sunday of your file week"
- Source: Reg 300.00: "The effective date of an initial claim will be the Sunday preceding the date on which the individual files a claim ... If the Agency determines that an individual filed their initial claim at the first available opportunity, the effective date of the claim will be the Sunday prior to the date they became unemployed. An initial claim for benefits may be backdated to the Sunday proceeding the date the individual became unemployed provided good cause is established, and the individual reports within seven (7) calendar days of the date the first opportunity was afforded by the Agency. Good cause will be defined as circumstances beyond the control of the person." Also "In case of a catastrophic occurrence, the Agency will have the authority to waive the time afforded the applicant to file a claim."
- Lead only (not verified, site blocked): a search snippet of the mdes.ms.gov homepage cyberattack notice says claims can be backdated and gives UI Support 601-493-9427. Check by hand in a normal browser.
- Replacement: "Filing late, Mississippi only backdates a claim to the week you lost your job if you file at your first opportunity or show good cause within 7 days, otherwise it starts the week you file"

### Line 1806 (tip): CHANGE
"MDES blocks payments until Re-Employ MS registration is complete."
- Source: Reg 305.01: "In order to receive unemployment benefits an individual must be registered for work through the Agency unless they fall within one the following categories of workers: 1. Temporary layoff of less than four (4) weeks; 2. In Agency approved training; 3. Unemployed due to a Labor Dispute; and/or 4. Individuals who have a specific return to work date." The "Re-Employ MS" name and "separate step" could not be verified (site blocked).
- Replacement: { headline: "Register for work with MDES the same day.", body: "Mississippi regulations say you must be registered for work through MDES to receive unemployment benefits, unless you are on a temporary layoff of less than four weeks, in approved training, out because of a labor dispute, or have a specific return-to-work date. Complete the work registration steps MDES gives you when you file." }

### Related, not on my list
- commonMistakes "Skipping Re-Employ MS registration, required for active claimants" -> "Skipping MDES work registration, Mississippi regulations require it to receive benefits unless you qualify for an exception"
- documentsNeeded "MDES Re-Employ MS account credentials": UNVERIFIED name; leave or genericise to "Your MDES online account login".
- Work search (Reg 305.02) for reference: "make contact with at least three (3) employers each week. At least one (1) employer contact must include the submission of an application for employment."

### Extra MS items
- $235 max, 26 weeks: UNVERIFIED (agency site blocked; regs do not state amounts). Check by hand.
- Waiting week: regs reference it, Reg 303.00: "A claim for waiting period credit or benefits must be filed by the Friday following the week being claimed". Supports a waiting week existing; length not stated.
- Phone 1-888-844-3577: UNVERIFIED.
- filingUrl https://mdes.ms.gov/unemployment-claims/ : returns HTTP 403 Cloudflare to automated clients; cannot confirm it loads for people. Check by hand.
- Weekly certification timing for reference (Reg 303.00): file by the Friday after the week claimed, exception within 14 days; 3 or more weeks unfiled requires reopening.

## MT

Handbook: https://uid.dli.mt.gov/_docs/claims-processing/claimant-handbook.pdf (dated "December 2025").

### Line 1915 (commonMistakes): CHANGE
"Filing late, Montana doesn't backdate beyond your file week"
- Sources: handbook glossary: "Claim Effective Date - The Sunday of the week in which a claim is filed." ARM 24.40.803 "EFFECTIVE DATE, BACKDATING, AND CANCELLATION OF CLAIM" exists (confirmed via rules.mt.gov search, text did not render); its text as proposed by DLI in MAR 24-40-414 (https://dli.mt.gov/_docs/rules/24-40-414pro-arm.pdf): "(1) A claim is effective on the Sunday of the week in which the claim is filed ... (3) The department may backdate a claim or grant a late request to cancel a claim if the claimant shows good cause for the delay in filing the claim or requesting cancellation." (Proposal text; adopted wording not rendered, but rule title matches.)
- Replacement: "Filing late, a Montana claim is effective the Sunday of the week you file, and the department backdates only if you show good cause for the delay"

### Extra: "UI eServices" strings and MontanaWorks
Handbook cover: "To file or access your claim: uiclaimant.mt.gov"; "The Claimant Center"; "You request payment online at uiclaimant.mt.gov for each week you want to get paid." FAQ: "Do I need to be registered for work at the local Job Service Montana Office? No." Handbook has no desktop vs mobile guidance.
- eligibility "You complete weekly work search and report it through UI eServices" -> "You make work search contacts every week and report them when you request payment at uiclaimant.mt.gov"
- documentsNeeded "MontanaWorks (jobs.mt.gov) registration information" -> REMOVE whole item (handbook says registration is not required).
- tip { headline: "Use the UI eServices portal on desktop.", ... "Mobile sessions have been known to drop mid-application." } -> unsourced; replace with: { headline: "Request payment every week in the Claimant Center.", body: "Filing a claim is not the same as requesting payment. Each Sunday through Saturday, request payment for the prior week in the UI Claimant Center at uiclaimant.mt.gov. If you file a week late, you will be asked what prevented you from filing on time." } (handbook: "Filing a claim is not the same as requesting payment." "Requests are made beginning Sunday through Saturday for the prior week." "If you file a week late, you will be required to provide information as to what prevented you from filing timely.")
- Also noticed: commonMistakes "Missing weekly certifications on uid.dli.mt.gov" -> "Missing weekly payment requests at uiclaimant.mt.gov"; howToFile "Visit uid.dli.mt.gov to file online" -> "Visit uiclaimant.mt.gov to file online".

## NC

### Line 2397 (commonMistakes): CHANGE
"Filing late, DES doesn't backdate beyond your file week"
- Source: 04 NCAC 24B .0105 ANTEDATING (official OAH copy http://reports.oah.state.nc.us/ncac/title%2004%20-%20commerce/chapter%2024%20-%20employment%20security/subchapter%20b/04%20ncac%2024b%20.0105.pdf): "A valid initial claim shall be retroactively effective to the Sunday of the calendar week during which a claimant would have filed a claim if the failure to file the claim at that time includes the following: (1) a notice of the time and place for filing a claim for benefits that should have been posted was not posted in the claimant's employment establishment; (2) the claimant's employer coerced the claimant not to file a claim for benefits and the claimant contacted an authorized representative of DES no later than 14 days following his or her last day of work; (3) natural disaster where the claimant works or resides; or (4) an invalid claim was filed in good faith in another state." DES FAQ: "You should apply for benefits the same week you become unemployed."
- Replacement: "Filing late, DES only backdates a claim in narrow cases such as a natural disaster or an employer pressuring you not to file, so apply the same week you become unemployed"

### Line 2416 (tip): CHANGE (mostly right, tighten wording)
- Source: DES FAQ https://www.des.nc.gov/need-help/faqs/ui : "If you do not register to look for a job at NCWorks.gov or keep your account active, your unemployment benefits may be delayed or denied." "If you do not register, you cannot get benefits." "An NCWorks account is different from your MyNCUIBenefits account with DES. You must file a claim with DES AND also register with NCWorks to get unemployment benefits." "If more than 90 days have passed since you last logged in to NCWorks.gov, you must log in to reactivate your registration."
- Replacement: { headline: "Register on NCWorks the same day you file.", body: "DES says you must register at NCWorks.gov to get benefits, and if you do not register or keep the account active, your benefits may be delayed or denied. NCWorks is separate from DES, so your MyNCUIBenefits login does not cover it. If 90 days pass without logging in to NCWorks, log in again to reactivate your registration." }

### Extra: metaDescription "NCWorks registration required": OK
- Same DES FAQ quotes. Timing: DES gives no specific day deadline for NCWorks registration; it says weekly requirements start "the week that you file your claim" (https://www.des.nc.gov/am-i-eligible-unemployment : "Get started the week that you file your claim. To get unemployment benefits, you must: Register at NCWorks to find a job.") and the 90-day reactivation rule.
- Noticed, not on list: eligibility "You complete weekly work search activities through NCWorks" is inaccurate; DES: "You must record your work search activities in your MyNCUIBenefits account before you can file your weekly certification." Suggest: "You contact at least three employers each week and record them in your MyNCUIBenefits account".
