# G6 audit results: MT NE NV NH NJ (fetched 2026-12-28)

Downloads/extracts in /private/tmp/claude-501/s/098953881586/scratchpad/audit/dl-g6/

---------------------------------------------------------------------
## MT (Montana): CHANGE NEEDED

### 1. Max weekly benefit: site $698. WRONG. Correct figure is $805 for benefit years starting 2026-07-01 through 2027-06-30
- MCA 39-51-2201(3)(b)(i), https://mca.legmt.gov/bills/mca/title_0390/chapter_0510/part_0220/section_0010/0390-0510-0220-0010.html (MCA 2025):
  "If the unemployment insurance contributions schedule ... is Schedule I, the maximum weekly benefit amount is 67.5% of the average weekly wage and must be applied to all maximum weekly benefit amount claims for benefits filed to establish a benefit year commencing on or after July 1 of the same year." (Schedule II or higher: 66.5%.)
- MT DLI Research & Analysis, https://lmi.mt.gov/qcewWkWage : "Average Weekly Wages Used for Determining Unemployment Insurance Benefits ... State Fiscal Year Average Weekly Wage 2027 $1,192.06 2026 $1,136.67 2025 $1,084.49 2024 $1,034.49"
- MT UID's own benefits estimator code, https://uid.dli.mt.gov/_files/js/benefits-estimator-calculator.js (loaded by https://uid.dli.mt.gov/claimants/benefits-estimator):
  "// 2026 UPDATES  const saaw = 61987.12; //State Average Annual Wage ... const maxwba = 805; //Max Weekely Benefit Amount  const minwba = 238;"
  Older commented-out blocks: "maxwba = 698" (with saaw 53793.28) and "// 2025 UPDATES ... maxwba = 767".
- Arithmetic check: 1,192.06 x 52 = 61,987.12 (matches the estimator's saaw). 1,192.06 x 67.5% = 804.64, giving $805. Min: 20% = 238.41, giving $238 (matches). $698 = 1,034.49 x 67.5%, which was the FY2024 (July 2023) figure, so the site is two resets out of date.
- Caveat: I did not find a DLI prose page that says "$805" in words. The figure rests on DLI's live estimator constant plus the statute and DLI-published AWW, which all agree. Next reset: 2027-07-01 (LMI says the AWW "is updated by May 30th each year"). Nothing changes on Jan 1 2027.

### 2. Max weeks: 24. OK. Varies by ratio
- MCA 39-51-2204, https://mca.legmt.gov/bills/mca/title_0390/chapter_0510/part_0220/section_0040/0390-0510-0220-0040.html : table from "1.00 1.25 8" up to "3.00 ....... 24" full weeks (ratio of base-period wages to high quarter).
- Claimant Handbook (Dec 2025), https://uid.dli.mt.gov/_docs/claims-processing/claimant-handbook.pdf : "a Weekly Benefit Amount (WBA) that you can draw out for a number of weeks (24 maximum)."
- Suggest the FAQ say "8 to 24 weeks depending on how your wages are spread across quarters".

### 3. Waiting week: yes. OK
- Handbook (Dec 2025): "The first week you are eligible is called your Waiting Week. ... You will not be paid for the Waiting Week. ... There is only one Waiting Week per Benefit Year."

### 4. filingUrl https://uid.dli.mt.gov/ returns 200, the UI Division home. OK.
- The actual claimant portal is now the "UI Claimant Center" at https://uiclaimant.mt.gov (200, redirects to /TUP/Claimant/). The handbook footer reads "uiclaimant.mt.gov | Claims Processing (406) 444-2545". Optional: point filingUrl / howToFile at uiclaimant.mt.gov.

### 5. filingPhone 1-406-444-2545. OK
- uid.dli.mt.gov: "Question(s) About Your Unemployment Claim? ... Claims Processing Center 406-444-2545". The handbook footer says the same.

### 6. Content issues
- FAQ "up to $698", minEarnings fine as far as it goes. Change $698 to $805 everywhere (FAQ).
- minEarnings/eligibility leaves out the statute's alternative route. MCA 39-51-2105: "(1) not less than 1 1/2 times the wages earned in the [high] quarter ... however, the total wages ... must be equal to or greater than 7% of the average annual wage ...; or (2) equal to or greater than 50% of the average annual wage". Suggest adding "or at least 50% of the state average annual wage". Using the estimator's saaw, 7% comes to about $4,339 and 50% to about $30,994. Those dollar figures are my own arithmetic, so do not publish them unless DLI states them.
- handbookUrl https://uid.dli.mt.gov/Portals/55/Documents/Claims-Processing/dli-uid-cl001.pdf still loads but is "Revised April 2021" and refers to the old MontanaWorks/UI4U flow. The current handbook is https://uid.dli.mt.gov/_docs/claims-processing/claimant-handbook.pdf (dated "December 2025"). CHANGE handbookUrl.
- commonMistakes "Skipping MontanaWorks registration, required for benefit payments" and the tip "Montana DLI holds payments until your MontanaWorks profile is complete" are CONTRADICTED by the current handbook: "Do I need to be registered for work at the local Job Service Montana Office? No. However, your local Job Service is a valuable resource". The handbook only requires out-of-state residents to "register with the Workforce Agency in your state". Recommend removing or rewording both.
- The tips mention "UI eServices portal". The claimant system is now called the "UI Claimant Center" (uiclaimant.mt.gov, Login.gov/Okta sign-in per the MT FAQ "Last Updated 9/28/26"). "UI eServices" is the employer system. Reword.

---------------------------------------------------------------------
## NE (Nebraska): OK for today; 2027 figure UNVERIFIED (not yet published)

### 1. Max weekly benefit: $582 for 2026. OK. 2027: NOT PUBLISHED
- https://dol.nebraska.gov/UIBenefits/UIBenefitsOverview/BenefitAmounts : "The maximum weekly benefit amount that anyone in Nebraska can receive is 2026 is $582."
- https://dol.nebraska.gov/UIBenefits/Claims/FAQ/PaymentInformation : "The maximum weekly benefit amount for 2026 is $582."
- Handbook "Updated August 2026", https://dol.nebraska.gov/webdocs/Resources/Items/Updated%20English%20Handbook%20for%20Unemployed%20Workers.pdf : "The maximum weekly benefit amount that anyone in Nebraska can receive in 2026 is $582."
- Reset rule, Neb. Rev. Stat. 48-624, https://nebraskalegislature.gov/laws/statutes.php?statute=48-624 : the WBA "shall not exceed one-half of the state average weekly wage as annually determined under section 48-121.02 ... Any change in the weekly benefit amounts ... shall be applicable for the calendar year following the annual determination". So a new max applies to calendar 2027 (Jan 1).
- Checked the NDOL press list (https://dol.nebraska.gov/PressRelease, newest #377, Nov 2026 rate) and the benefit pages. No 2027 max is posted. UNVERIFIED; re-check in early January.

### 2. Max weeks 26. OK
- BenefitAmounts page: "The total benefit amount you can get during your benefit year is 26 times your weekly benefit amount, or one - third of your total base period wages, whichever is less."

### 3. Waiting week: yes. OK
- Handbook (Aug 2026): "Nebraska law requires you to serve a one-week waiting period after filing a new application for benefits."

### 4. filingUrl https://dol.nebraska.gov/UIBenefits returns 200: "Unemployment Home - File a Claim at NEworks.nebraska.gov". OK.

### 5. filingPhone 1-402-458-2500. OK
- Handbook: "Call us: 402-458-2500 Agents are available 8 a.m. to 4:30 p.m., Monday through Friday".

### 6. Content
- minEarnings $5,440 / $1,850 / $800 matches the Aug 2026 handbook: "You earned at least $5,440 in the 12-18 months before filing a claim ... you must have been paid at least $1,850 in one quarter". NDOL's own eligibility web page (https://dol.nebraska.gov/UIBenefits/UIBenefitsOverview/UIEligibility) still shows "$5,297 ... This is the amount for 2025. It will change each year." That is internally stale on NDOL's side. Keep $5,440 for now. The base-wage threshold also changes yearly, so the 2027 figure is UNVERIFIED (not published) and needs re-checking in January along with the max.
- Tip "Nebraska blocks benefits until your NEworks profile is 100% complete. Skipping optional fields..." is not supported as worded. NDOL says: "An online, searchable resume in NEworks is required in order to meet eligibility requirements." Suggest rewording to the searchable-resume requirement.
- Tip "Read the Nebraska Claimant Guide": the document is titled "Handbook for Unemployed Workers". Minor wording.

---------------------------------------------------------------------
## NV (Nevada): CHANGE NEEDED (max is badly understated)

### 1. Max weekly benefit: site $469. WRONG. Correct figure is $657 effective 2026-07-01 (benefit years 7/1/2026 to 6/30/2027)
- DETR Research & Analysis Bureau memo, "DATE: June 1, 2026 ... SUBJECT: MWBA & Taxable Wage Base", https://nevadaworkforce.com/_docs/EDS_Wage-Benefit/MWB-Statewide-2026.pdf (nevadaworkforce.com is DETR's R&A Bureau site, footer "Department of Employment, Training & Rehabilitation | Research & Analysis Bureau"):
  "In accordance with the provisions set forth in NRS 612.340, the maximum weekly benefit amount, effective July 1, 2026, has been determined to be $657." "$1,314.50 x 0.5 = $657.25 which by law is rounded down ... or $657". Signed: "I certify that the above are computed from official records of the Nevada Employment Security Division."
- NRS 612.340, https://www.leg.state.nv.us/NRS/NRS-612.html : "Fifty percent of that average weekly wage ... constitutes the maximum weekly benefit amount ... must be paid to persons whose benefit year commences on or after July 1 of that year and before July 1 of the following year."
- Next reset 2027-07-01. No Jan 1 change.

### 2. Max weeks 26. OK
- NRS 612.355: "the lesser of: (a) Twenty-six times the persons weekly benefit amount; or (b) One-third of the persons total wages ... during the persons base period".

### 3. Waiting week: none. OK (statutory)
- Full NRS chapter 612 text (https://www.leg.state.nv.us/NRS/NRS-612.html) contains zero occurrences of "waiting". The NRS 612.375 eligibility conditions (registration, claim, able/available, base-period wages, etc.) contain no waiting-period condition. I could not read DETR's claimant handbook to get a positive "no waiting week" quote (see 5).

### 4. filingUrl https://nui.nv.gov/CSS/ works. OK.
- With cookies enabled it resolves (200) to https://nui.nv.gov/CSS/_/ , titled "Claimant Self Service - Home" (DETR). Without cookies it shows "Cookies are required"; a real browser is fine.

### 5. filingPhone 1-702-486-0350: UNVERIFIED
- DETR's contact page https://detr.nv.gov/Page/NUI_Contact_Us (linked from the CSS portal) returns HTTP 403 to automated fetches, as does all of detr.nv.gov. The number does not appear on nui.nv.gov. Needs a manual browser check.

### 6. Content
- FAQ "Nevada pays up to $469 per week". Change to $657.
- handbookUrl .../DETR_250032_001_Claimant_Handbook_EN_v2_F.pdf: the CSS portal now links "Claimant Handbook" to https://detr.nv.gov/content/media/DETR_250032_001_Claimant_Handbook_EN_v3_8_2026.pdf . Update handbookUrl to v3 (fetch blocked by 403, so the URL is taken from the portal's link only).
- minEarnings "1.5 times your highest quarter" leaves out the statutory alternative. NRS 612.375(1)(d): wages "(1) Equal to or exceeding 1 1/2 times the persons total wages ... during the [high] quarter ...; or (2) In each of at least three of the four quarters in the persons base period." Suggest adding the "or wages in 3 of 4 quarters" route. The $400 high-quarter figure is consistent with the $16 minimum WBA (x25) in NRS 612.340, but I did not see "$400" stated on a fetchable DETR page.

---------------------------------------------------------------------
## NH (New Hampshire): figures OK via statute; filingUrl/phone UNVERIFIED (site blocks automated fetch)

### 1. Max weekly benefit $427. OK (fixed schedule, not indexed; no Jan 2027 change in statute)
- RSA 282-A:25, https://gc.nh.gov/rsa/html/XXIII/282-A/282-A-25.htm : schedule ends "41,500 427 11,102" (annual earnings, max WBA, max benefits). Source note "2006, 308:1, eff. July. 1, 2007." 11,102 = 26 x 427.

### 2. Max weeks 26. OK (same table, 11,102 / 427 = 26)

### 3. Waiting week: yes. OK
- RSA 282-A:31 I(h), https://gc.nh.gov/rsa/html/XXIII/282-A/282-A-31.htm : "For benefit years commencing on or after January 3, 2010, the individual has served a waiting period of one week of total or partial unemployment".

### 4. filingUrl https://www.nhes.nh.gov/services/claimants/index.htm: UNVERIFIED
- It returns HTTP 403 "Access Denied" (Akamai edge) to every automated request. The entire nhes.nh.gov domain does the same, including the homepage and uc-r-and-o.pdf. WebFetch also gets 403. This looks like bot blocking, not a dead page, but I cannot confirm the page still exists. Manual browser check needed.

### 5. filingPhone 1-603-271-7700: UNVERIFIED (same block)

### 6. Content
- minEarnings "at least $2,800 in your base period" is incomplete. RSA 282-A:25 I: "of which in each of 2 calendar quarters the individual must have earned not less than $1,400". Suggest: "$2,800 in your base period, with at least $1,400 in each of two quarters."
- The Pathway to Work text and the handbook and JobMatch tips could not be checked (nhes.nh.gov blocked).

---------------------------------------------------------------------
## NJ (New Jersey): CHANGE NEEDED on 2027-01-01 (plus one existing error)

### 1. Max weekly benefit: $905 for 2026 (correct today). $937 for 2027
- https://www.nj.gov/labor/ea/employer-services/rate-info/ : "2027 Maximum Unemployment Insurance weekly benefits rate: $937 ... 2027 Alternative earnings test amount for UI and TDI: $16,000 2027 Base week amount: $319"; and "2026 Maximum Unemployment Insurance weekly benefits rate: $905 ... 2026 Alternative earnings test amount for UI and TDI : $15,500 2026 Base week amount: $310".
- The same page also says a base week is "20 times the state hourly minimum wage of the prior year ($310 in 2026 and $319 in 2027)".
- The claimant calculator page https://www.nj.gov/labor/myunemployment/before/about/calculator/ still shows only 2026 ("For 2026, the maximum weekly benefit rate is $905"; max total "$23,530 ($905 x 26)"). The 2027 equivalent is 26 x 937 = $24,362 (my arithmetic).

### 2. Max weeks 26. OK
- Handbook PR-94 (7/2026): "Your maximum benefit amount is your weekly benefit rate multiplied by the number of your base weeks, up to a maximum of 26 weeks."

### 3. Waiting week: none. OK
- NJ UI statute compilation (dated "December 2024"), https://www.nj.gov/labor/myunemployment/assets/pdfs/UI_statute.pdf , R.S.43:21-4(d): "The waiting period provided by this subsection shall not apply to benefit years commencing on or after January 1, 2002."

### 4. filingUrl https://myunemployment.nj.gov/ returns 200 and redirects to https://www.nj.gov/labor/myunemployment/ (Division of UI claimant hub). OK.

### 5. filingPhone. OK
- https://www.nj.gov/labor/myunemployment/help/contact-us/index.shtml : "To reach a Reemployment Call Center (RCC) by phone to file a new claim North New Jersey: 201-601-4100 Central New Jersey: 732-761-2020 South New Jersey: 856-507-2340". The page also lists "Out-of-state claims: 888-795-6672".

### 6. Content changes
On 2027-01-01:
- maxWeeklyBenefit 905 to 937. FAQ "$905" to "$937". Tip text "$905" to "$937".
- minEarnings/eligibility: "$310 per week ... or $15,500" becomes "$319 per week for 20 or more weeks ... or $16,000" for claims filed in 2027 (source: rate-info quote above; the claimant pages haven't been updated yet).

Existing error (fix now):
- FAQ "New Jersey pays up to $905 per week (with dependency allowance)" and tip "Claim your dependency allowance ... New Jersey adds 7% per dependent up to a max ... The $905 max benefit reflects this allowance, not the base." Both are WRONG. Dependency benefits cannot push anyone past the max, and they are not 7% per dependent.
  - https://www.nj.gov/labor/myunemployment/before/about/howtoapply/dependencybenefits.shtml : "Dependency Benefits are equal to 7 percent of your weekly benefit rate for the first dependent, and 4 percent for each of the next two dependents. The maximum amount of Dependency Benefits you can collect is an additional 15 percent of your weekly benefit rate for up to three dependents." ... "No one may receive more than the maximum Weekly Benefit Amount."
  - Calculator page: "If your weekly benefit rate is less than the maxium weekly benefit rate and you have dependents, you may qualify for Dependency Benefits."
  - Also from that page: "If you indicate that you are interested in Dependency Benefits when you submit your claim, you will get an email ... Otherwise, you need to call us within six weeks of submitting your claim." Worth adding to the tip.
  - Suggested FAQ: "New Jersey pays up to $937 per week for claims filed in 2027 ($905 in 2026). Your rate is 60% of your average weekly base-year wage, up to that cap." The 60% is from the calculator page: "We will calculate your weekly benefit rate at 60% of the average weekly wage you earned during the base year, up to that maximum."

Handbook URL:
- handbookUrl https://www.nj.gov/labor/forms_pdfs/ui/PR-94.pdf serves an OLD edition ("the maximum weekly benefit amount for 2019 is $696"). The current PR-94 "(7/2026)" is at https://nj.gov/labor/myunemployment/assets/pdfs/PR-94.pdf ("the maximum weekly benefit amount for 2025 is $875 and for 2026 is $905"). CHANGE handbookUrl.
