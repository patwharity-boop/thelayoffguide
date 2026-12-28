# b5 results: ND NE NH NM NV (2026-12-28)

Downloads in /private/tmp/claude-501/s/098953881586/scratchpad/audit2/dl-b5/

## NORTH DAKOTA
Source: JSND Unemployment Insurance Claimant Guide (the handbookUrl, PDF created 2026-12-23)
https://www.jobsnd.com/sites/default/files/documents/jsnd-documents/UI/uiclaimantguidejsnd4003_0824%202026%20%283%29.pdf
Key quotes:
- p."Claim Filing Information": "Your claim is effective the Sunday of the week in which you file your claim. Job Service cannot backdate your claim." Also on reopening: "Backdating a claim is not allowed."
- "BASIC ELIGIBILITY REQUIREMENT: RESUME": "You must register for work by completing at least one online resume at jobsnd.com within 10 days of filing or reopening your claim if you are not returning to the employer that laid you off, and/or you are required to search for work and make job contacts. Failure to have an active resume online will result in a stop on your claim and may result in a loss of benefits. Job Service will consider your reasons and determine whether you have good cause..."
- "Your resume will remain active in the system for 90 days. If your resume is in the system for more than 90 days, you must update it"
- "You must include your Social Security number when completing your resume to avoid having a stop placed on your claim."
- Out-of-state residents who don't commute to ND register at the public employment office in their own state.

Line 2440: CHANGE
"You post an online resume on jobsnd.com within 10 days of filing, unless you are returning to the employer that laid you off"

Line 2457: CHANGE
"Skipping your jobsnd.com resume, you must post one within 10 days of filing and keep it active, or JSND puts a stop on your claim"

Line 2458: OK. Guide: "Your claim is effective the Sunday of the week in which you file your claim. Job Service cannot backdate your claim."

Line 2479: CHANGE
{ headline: "Post your jobsnd.com resume within 10 days.", body: "Job Service ND puts a stop on your claim if you don't have an active online resume within 10 days of filing, unless you are returning to the employer that laid you off. Resumes expire after 90 days, so update yours to keep payments flowing." }

Line 2483 metaDescription: CHANGE
"North Dakota: $800/week max, 26 weeks. 1-week unpaid wait. File at jobsnd.com the week you separate, no backdating. Post a resume within 10 days."
(The "1-week unpaid wait" and $800 were not in my scope; guide lists a "Waiting Week" section. Not independently rechecked here.)

## NEBRASKA
Sources:
- NDOL UI Handbook, "Updated August 2026" (the handbookUrl): https://dol.nebraska.gov/webdocs/Resources/Items/Updated%20English%20Handbook%20for%20Unemployed%20Workers.pdf
  - "You must have an NEworks account to apply for and receive unemployment benefits."
  - "Apply as soon as you lose your job. You should apply as soon as you become unemployed. You can't collect benefits for the weeks before you apply."
  - Example: "Jane applies for unemployment benefits on April 3. We consider Sunday, April 1 as the first day of Week 1"
  - No backdating provision found in handbook. (Late WEEKLY claims can be accepted "if you can show that the late filing was for reasons beyond your control", which is about weekly claims, not the initial claim.)
  - Handbook itself has no resume or "100% complete profile" language.
- NDOL UI Benefits page https://dol.nebraska.gov/UIBenefits : "Online Searchable Resume Requirement. An online, searchable resume in NEworks is required in order to meet eligibility requirements."
- NDOL "Confirming that Your Resume is Online" (rev. 11/2/2022) https://dol.nebraska.gov/webdocs/Resources/Items/Confirming%20that%20Your%20Resume%20is%20Online.pdf : "Your resume must be online and searchable in NEworks in order to remain eligible for unemployment benefits." "If you see 'Offline' on the screen below, click the red tab to put your resume online."
- Neb. Rev. Stat. 48-627(1): eligible only if "registered for work at an employment office".
- Could not load Title 219 NAC (JS-only site), so no regulation text on initial-claim backdating.

Line 1965: CHANGE (original is true for the account but misses the actual requirement)
"You keep an online, searchable resume in NEworks.nebraska.gov, required to stay eligible"

Line 1982: CHANGE
"Leaving your NEworks resume offline, Nebraska requires an online, searchable resume in NEworks to stay eligible for benefits"

Line 1983: OK. Handbook: "You can't collect benefits for the weeks before you apply." and week 1 starts the Sunday of the week you apply. Optional clearer wording: "Filing late, Nebraska doesn't pay for weeks before the week you apply"

Line 2004: CHANGE (100% complete / optional fields claim is unsupported)
{ headline: "Put your NEworks resume online.", body: "Nebraska requires an online, searchable resume in NEworks to stay eligible for benefits. In Resume Builder, check that your resume shows as online, not offline." }

## NEVADA
Sources:
- NAC 612.110 (Nevada Legislature) https://www.leg.state.nv.us/NAC/NAC-612.html : "The effective date of an initial claim is: (a) Sunday of the week in which the claim is filed, if the claimant has an active application for work on file or completes an application during the week ... (c) Sunday of the week in which an application for employment was completed if the date is before the date the claim was filed and the person can show good cause for not having previously filed an initial claim. In no case may a claim be predated more than 2 weeks preceding the week in which the claim is actually filed."
- NAC 612.110(2)(b): "A continued claim will not be accepted if the claimant does not have an active application for employment on file with the employment service during all or a part of the week". NRS 612.375(1)(a) requires registering for work "in such a manner as the Administrator prescribes".
- DETR Claimant Handbook "Updated May 2025" (copy of DETR_250032_001 v2, fetched from a third-party mirror bchcares.org because detr.nv.gov returns Akamai 403 to curl, headless Chrome and WebFetch): "1.3 Register for Work. When you file a claim in Nevada, you'll automatically be registered with EmployNV Hub. If you live outside Nevada, you must register with your local job service unless you're exempt." Same handbook: "Your claim begins on the Sunday of the week you filed your claim." Contact: "Northern Nevada: (775) 684-0350 / Southern Nevada: (702) 486-0350 / Long Distance or Interstate Claims: (888) 890-8211".
- DETR Rapid Response packet (12/23/25) on employnv.gov https://www.employnv.gov/admin/gsipub/htmlarea/uploads/RR%20Packet%20FINAL%2012.23.25.pdf : "Your claim is effective the Sunday of the week in which you file." Filing lines: "Northern Nevada: (775) 684-0350 Southern Nevada: (702) 486-0350 Rural Areas and Out of State Callers: (888) 890-8211". Also: "Searching for jobs does not require you to register as a user in EmployNV, however, it is recommended so that you can post your resume".
- Caveat: could not read the current v3 (Aug 2026) handbook the site links; the automatic-registration finding is from the May 2025 edition.

Phone 1-702-486-0350: OK as a claim filing line, but it is the SOUTHERN Nevada line. Recommend FAQ answer: "Yes. File at nui.nv.gov through your Claimant Self-Service (CSS) account, or call 702-486-0350 (Southern Nevada), 775-684-0350 (Northern Nevada), or 888-890-8211 (rural and out of state)."

Line 2044: REMOVE whole item (registration is automatic for Nevada residents per May 2025 handbook). If a replacement is wanted:
"Living out of state and not registering with your local job service, Nevada only registers you automatically with EmployNV if you live in Nevada"

Line 2047: CHANGE
"Filing late, Nevada claims start the Sunday of the week you file, and a claim can be predated no more than 2 weeks, only with good cause"

Line 2067: CHANGE (contradicted: handbook says registration is automatic; "not automatically linked" is the opposite)
{ headline: "Build out your EmployNV profile.", body: "Filing a Nevada claim registers you with EmployNV automatically if you live in Nevada. Posting a resume there is optional but helps employers find you. If you live out of state, register with your local job service." }

Also flag (not in claims list): howToFile item "Register for work with EmployNV at employnv.gov (required)" and documentsNeeded "EmployNV (employnv.gov) account credentials" conflict with the automatic-registration text. Suggest howToFile: "Filing registers you with EmployNV automatically; out-of-state residents register with their local job service".

## NEW HAMPSHIRE
Sources:
- RSA 282-A:25 I https://gc.nh.gov/rsa/html/XXIII/282-A/282-A-25.htm : "determined by the individual's annual earnings, of which in each of 2 calendar quarters the individual must have earned not less than $1,400" and table starts "Annual Earnings of Not Less Than $ 2,800".
- RSA 282-A:31 I(a): eligible only if "registered for employment with and by the commissioner".
- NH Admin Rules Emp 501.01 https://gc.nh.gov/rules/state_agencies/emp100-500.html : "(a) No benefits shall be payable for any week to an individual who is required to register for employment services and seek suitable work unless such individual has an active work registration on file in that week. (b) For the first 2 weeks of continued unemployment beginning with the effective date of an initial claim, such initial claim shall be a sufficient work registration. (c) Beginning with the third week ... an individual shall be considered to have an active work registration if the individual: (1) Resides in New Hampshire or ... within 25 miles of a New Hampshire employment security office and is registered on the New Hampshire department of employment security job match system".
- Emp 501.03(j): "An initial claim shall be allowed for the week during which it is filed if: (1) It is filed by the last day of the week for which the claimant is applying for benefits". Emp 501.06: "The effective date of a claim ... shall be the first day of the week applicable to such claim." No backdating provision for initial claims found in Emp 501.
- nhes.nh.gov: Akamai 403 to curl, plain headless Chrome and WebFetch. filingUrl and 1-603-271-7700 UNVERIFIED by direct fetch. Search-result snippets (leads only) show NHES pages (nhes.nh.gov/notice.htm, /contact/) listing 603-271-7700 as the "NH Unemployment Assistance Hotline". Note Emp 501.03 names the filing portal as https://nhuis.nh.gov/claimant/login.

minEarnings: CHANGE
"You must have earned at least $2,800 in your base period, with at least $1,400 in each of 2 calendar quarters."
(Suggest also eligibility line: "You earned at least $2,800 in base period wages, with at least $1,400 in each of 2 quarters")

Line 2113: CHANGE (core claim supported, timing added)
"Skipping NH JobMatch registration, from your third week NHES pays no benefits without an active job match registration"

Line 2116: OK. Emp 501.03(j) allows the initial claim for the week it is filed; no initial-claim backdate provision found.

Line 2134: CHANGE ("aren't automatically linked" unverified; "same day" not required)
{ headline: "Register on NH JobMatch in your first two weeks.", body: "Your initial claim counts as your work registration for the first 2 weeks only. From the third week, NHES pays no benefits unless you have an active registration on the NH job match system, so set it up right after you file." }

## NEW MEXICO
Sources:
- 11.3.300.301 NMAC as amended 10/29/2019 (NM Register Vol XXX Issue 20) https://www.srca.nm.gov/nmac/nmregister/xxx/11.3.300amend.pdf :
  "C. The date of filing of any initial, additional or reopened claim shall be the Sunday of the week in which filed. Upon a showing of good cause, any initial claim or additional claim may be back-dated to the Sunday of the week immediately following the week in which the claimant was separated, and any reopened claim may be back-dated up to a maximum of 21 days from the preceding Sunday of the date of the request for back-dating. 'Good cause,' ... exists when it is established that factors or circumstances beyond the reasonable control of the claimant caused the delay in filing. All requests for back-dating ... shall include a fact-finding response."
  "D. ... A claimant shall also separately register for work within 14 calendar days of the date the claim is filed. If a claimant is already registered with the department from a prior claim, the registration must be reactivated within 14 days ... If a claimant's registration is not current with the department, their benefits shall be temporarily withheld until they comply unless good cause for the failure to register is shown."
  (Caveat: this is the 2019 amended text; I could not load the current compiled NMAC HTML (403), so a later amendment is possible.)
- DWS UI FAQs https://www.dws.nm.gov/UI-FAQs/category/filing-a-new-claim : "When filling out my initial claim, I requested a backdate. It asked me to fill out a questionnaire..." (questions include "Did you know you could file for benefits?" and whether the employer posted notice of the right to file).

Line 2229: CHANGE
"You register for work separately on jobs.dws.nm.gov within 14 days of filing, or benefits are withheld until you do"

Line 2246: CHANGE
"Filing late, your claim starts the Sunday of the week you file; you can request a backdate when you file, but it needs good cause, meaning circumstances beyond your control, and a fact-finding questionnaire"

Suggested NM FAQ/tip text on backdating (if wanted):
{ headline: "Ask for a backdate if you filed late for a reason beyond your control.", body: "New Mexico can backdate a new claim to the week after you separated if you show good cause, meaning circumstances beyond your reasonable control. You request it on the initial claim and answer a fact-finding questionnaire. Reopened claims can go back at most 21 days." }

Also flag (not in list): commonMistakes "Skipping NM Workforce Connection registration" could become "Skipping NM Workforce Connection registration, you must register within 14 days or benefits are withheld".
