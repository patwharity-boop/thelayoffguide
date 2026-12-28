# b3 results: IN KS KY LA MA MD (audited 2026-12-28)

Downloads: /private/tmp/claude-501/s/098953881586/scratchpad/audit2/dl-b3/

Access note: www.dol.ks.gov, kansasui.gov and governor.kansas.gov return Akamai 403 to plain curl and headless Chrome. www.mass.gov returns 403. The full-Chrome-header curl requested for mass.gov was BLOCKED by the auto-mode permission classifier ("Unauthorized Access", treated as WAF evasion), so I did not run it and did not try to get around it with another tool. Kansas and Massachusetts regulation text was read from Cornell LII (law.cornell.edu), which republishes the official K.A.R. / CMR text. It is a faithful mirror but not the agency site. Re-check against sos.ks.gov / mass.gov when they can be reached.

---

## INDIANA

Source: https://www.in.gov/dwd/files/Claimant_Handbook.pdf (cover says "Version Jul-25")

### Line 1066: OK
"You cannot go back and file for weeks before your initial claim filing. The date you filed cannot be "backdated" for weeks that you may have missed." Also: "Your claim for benefits must be completed by 8:59 p.m. Eastern Time (ET) on Saturday of the week you become unemployed to receive a voucher to file for benefits for that week. ... your claim will not be backdated." And in the FAQ: "claims cannot be backdated."

### Line 1088: OK
Same quotes. Indiana does not allow backdating.

### Extra: minEarnings (line 1040): CHANGE
Quote: "To meet the minimum eligibility for UI, your total base period wages must be equal to at least one and one-half (1.5) multiplied by your wages in the highest quarter of your base period. Your total base period wages must also total at least $4,200.00, with at least $2,500.00 of those wages earned in the last six (6) months of the base period." The chart adds: "$4200 of which $2500 must be in the last 6 months of the base period."
Replacement:
`minEarnings: "You must have earned at least $4,200 in your base period, with at least $2,500 of it in the last two quarters (the last six months) of the base period, and your total base period wages must be at least 1.5 times your highest quarter.",`
Related, eligibility item at line 1043 has the same gap. Replacement:
`"You earned at least $4,200 in base period wages, at least $2,500 of it in the last two quarters, with total wages at least 1.5 times your highest quarter",`
I did not fetch the statute (IC 22-4-14-5 is the usual cite; the task listed IC 22-4-12-4). The DWD handbook is the primary agency source used.

---

## KANSAS

### Line 1187 (serviceAlert workaround): OK on substance, EO number checked only in news
Source: https://content.govdelivery.com/accounts/KSOG/bulletins/4376347 (KDOL release, Dec 22, 2026): "The disaster declaration and executive order issued on Monday by Governor Laura Kelly allow KDOL to accept backdated unemployment claims beyond the usual two-week limit. Once new claim filing is available by phone, individuals who were unable to file a claim for the first time while the system was offline should request to have their claims backdated when filing."
The KDOL release does not give the number "26-08". News coverage (KCTV5, Spectrum, govtech) says EO 26-08, but governor.kansas.gov 403s, so the number has no primary source. The cautious option is to drop the number:
`"When you file a new claim, ask for it to be backdated. Governor Kelly's December 21 executive order lets KDOL accept backdated claims beyond the usual two-week limit.",`

### Line 1226: CHANGE
Kansas does allow limited backdating. K.A.R. 50-3-2(c): "The effective date of an initial claim shall be the first day of the calendar week in which the filing date ... occurs, unless otherwise provided." K.A.R. 50-3-2(e): "if the worker establishes good cause for the late reporting in accordance with K.A.R. 50-3-4 (a) and files the initial claim during the second consecutive week in which the individual is unemployed, the effective date of the claim shall be the first day of the week in which the worker became unemployed." K.A.R. 50-3-4 lists the good-cause reasons: illness, the office being unable to serve you, wrong info from KDOL staff, circumstances beyond your control, and others. (https://www.law.cornell.edu/regulations/kansas/K-A-R-50-3-2 , .../K-A-R-50-3-4). The KDOL bulletin above confirms the "usual two-week limit".
Replacement:
`"Filing late, a Kansas claim starts the Sunday of the week you file, and KDOL backdates it to the week you lost your job only if you show good cause and file by your second week of unemployment",`

### Line 1251 (FAQ answer): CHANGE
Same sources.
Replacement:
`answer: "File the same week you separate. A Kansas claim normally starts on the Sunday of the week you file. KDOL can move the start back to the week you became unemployed only if you show good cause for the delay, such as illness or wrong instructions from KDOL, and you file during your second week of unemployment. Waiting longer can cost you benefits. During the December 2026 system outage, the governor's executive order lets KDOL accept backdated claims beyond that usual limit, so ask for backdating when you file."`

---

## KENTUCKY

Source: https://kcc.ky.gov/career/Documents/PAM400.pdf (the site's handbookUrl; same file as kcc.ky.gov/Documents/PAM400.pdf), "PAM-UI-400/ES-513 (Rev. 07/26)"

### Line 1269 (metaDescription): CHANGE
PAM400 p.~17: "Kentucky claimants must create an account at Citizen Connect (https://www.citizenconnect.ky.gov/login) and complete your registration. Upon completion, you must submit proof of registration by using the "Document Upload" feature in your portal ... within 10 days of claim filing. Failure to register and upload proof within ten (10) days of filing may result in denial or delayed benefits." The handbook says "may result in denial or delayed benefits", not "payments are held".
Replacement:
`metaDescription: "Kentucky unemployment: up to $746/week as of July 5, 2026, 16 weeks, 1-week wait. File at uiclaimsportal.ky.gov, then register on Citizen Connect and upload proof within 10 days.",`

### Line 1320 (tip): CHANGE
Same quote.
Replacement:
`{ headline: "Register on Citizen Connect within 10 days.", body: "Kentucky requires you to create an account at citizenconnect.ky.gov, complete your registration, and upload proof through Document Upload in your claims portal within 10 days of filing. Missing that deadline can delay or deny your benefits. It's a separate step from filing your claim." },`
(Out-of-state residents register with their own state's workforce agency and send proof within 10 days instead.)

### Extra: minEarnings (line 1274): CHANGE
PAM400: "1) You must have wages of at least $1,500 in at least one quarter; 2) Wages during the base period must be at least 1.5 times the wages in your highest quarter; 3) Total wages outside of the highest quarter must be at least $1,500; and 4) Wages in the last two quarters must be at least eight times your weekly benefit rate."
Replacement:
`minEarnings: "You must have earned at least $1,500 in one base period quarter and at least $1,500 in the other three quarters combined, with total base period wages of at least 1.5 times your highest quarter. Your wages in the last two quarters of the base period must also total at least 8 times your weekly benefit rate.",`

### Extra: Career Center mistake (line 1299): CHANGE
Replacement:
`"Not registering on Citizen Connect and uploading proof within 10 days of filing, Kentucky can delay or deny benefits",`

### Extra: password lockout mistake (line 1300): REMOVE the whole item
PAM400 has nothing about portal passwords expiring or accounts locking. You sign in through ID.me ("All claimants must verify their identity through ID.me before they can create a Kentucky UI account"), and the handbook says ID.me passwords are reset on ID.me ("go to the ID.me website ... Click the "Forgot password" link"). If the list needs four items, here is a supported replacement: `"Forgetting your 8-digit PIN, Kentucky requires it to request benefits by phone",` (PAM400: "All users must create an 8-digit PIN when registering ... The PIN will only be used if requesting your benefits by phone.")

### Extra: password lockout tip (line 1319): CHANGE
Replacement:
`{ headline: "Keep your ID.me login and 8-digit PIN handy.", body: "You sign in to Kentucky's claims portal with ID.me, and you need the 8-digit PIN you created at registration to request benefits by phone. If you forget your ID.me password, reset it on the ID.me website. A forgotten PIN can be reset in the claims portal under My Information." },`
(PAM400 "Forgot PIN": "visit KCC.KY.GOV ... To update your PIN, click the "My Information" tab ... "Personal Info" ... "Payment and PIN" tile.")

### Extra: biweekly certification: CONFIRMED
PAM400: "Benefits are claimed every two weeks." "Traditional UI claims require you to request benefits every two weeks." "Benefits for the previous two-week period can be requested Sunday through Friday." Lines 1287, 1297, 1298 and 1318 are OK. Small terminology note: Kentucky calls it a "bi-weekly benefit request", not a certification.

FYI, nothing on the claims list: Kentucky does allow backdating requests. PAM400: "If you fail to file a claim or request benefits on time, you may request Backdating by calling 502-564-2900 ... You must complete and return the electronic form within ten (10) days. Benefits for the missing week(s) will only be paid if ... you can provide good cause."

---

## LOUISIANA

### Line 1359: OK
Source: https://www.laworks.net/Downloads/UI/UIBenefitRightsInformation.pdf (Rev. 08/2026): "Identity Verification. You are required to verify your identity before benefits can be paid. ... Payments cannot be issued until this process is completed." It also says "ID.me verification is required to make changes." This is identity verification, not job-site registration, and the payment block is stated by the agency.

---

## MARYLAND

### Line 1476 (serviceAlert summary): OK
Source: https://beacon.labor.maryland.gov/ (fetched 2026-12-28): "The Maryland Unemployment Insurance Portal (BEACON) is temporarily unavailable. ... We are working rapidly to provide an alternative process for new claimants to apply for benefits as well. Once new filings resume, the Maryland Department of Labor will assist claimants with filing backdated claims. Marylanders will receive all of the Unemployment Insurance benefits they qualify for. ... Staff are not able to accept new claims at this time." The other workarounds (unemployment.maryland.gov M-F 7-7, 667-207-6520 Dec 28-31 7-7, the 100 S. Charles kiosk 8:30-3:30, the Largo/Eastpoint/Wheaton AJCs, Jan 1 closure, being ready to confirm identity) all match this page word for word.

### Line 1481: CHANGE (small)
The notice says MD "will assist claimants with filing backdated claims". It does not say how far back, so "to when you lost your job" goes beyond the source.
Replacement:
`"New to unemployment? You cannot file yet. When new filing resumes, the Maryland Department of Labor says it will help you file a backdated claim, so apply as soon as it reopens and ask about backdating.",`

### Line 1521: OK
Source: https://labor.maryland.gov/unemployment-insurance/claimants/job-search.shtml : "You must: Register in the Maryland Workforce Exchange. Upload or create a résumé." and "You must complete your job search documentation in the Maryland Workforce Exchange and your certification in the Maryland Unemployment Insurance Portal (BEACON) every week to receive your unemployment insurance benefits. Certain exemptions to the job search requirement apply."

### Line 1541 (tip): CHANGE
The page never says BEACON holds payments until the MWE profile is complete. What it does say is that you must register, document job search in MWE every week to get benefits, and log the activities before certifying. ("You are required to document your job search activities before completing your weekly certification.")
Replacement:
`{ headline: "Register on Maryland Workforce Exchange.", body: "Maryland requires you to register on the Maryland Workforce Exchange, upload or create a resume, and log at least 3 job search activities there each week, including 1 direct job contact, before you complete your weekly certification. Your MWE login is separate from your BEACON login." },`

---

## MASSACHUSETTS

### Line 1593: CHANGE
Massachusetts allows an earlier effective date ("pre-date") for good cause. 430 CMR 4.01(3) (https://www.law.cornell.edu/regulations/massachusetts/430-CMR-4-01): "...except that for good cause the Commissioner or his authorized agent may allow an earlier effective date. (a) In any case where an earlier effective date has been allowed, it shall be deemed ... that the individual registered and filed during the week of the effective date." 4.01(4)(b), on reopened claims: "The effective date of reopening of a claim shall be the Sunday of the week in which the claimant reports ... provided that for good cause an earlier date may be allowed." Search results led to many mass.gov Board of Review decisions that cite "430 CMR 4.01(3) and (4)(b)" for good-cause pre-dating, but I could not open them (403).
Replacement:
`"Filing late, a Massachusetts claim normally starts the Sunday of the week you file, and DUA allows an earlier start date only if you show good cause for the delay"`

### Extra: FAQ line 1603 (Springfield trigger, April 20, 2025): CHANGE (remove unverifiable detail)
M.G.L. c.151A s.30(a) (https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXXI/Chapter151A/Section30) supports the mechanism: total benefits are "thirty-six percent of his wages in the base period, or an amount equal to thirty times his benefit rate, whichever is less ... provided, however, that if in any month the average local unemployment for the last 12 months ... is equal to or below 5.1 per cent in each of the 10 metropolitan statistical areas of the commonwealth, the total benefits which an unemployed individual who then files a claim may receive ... shall be ... 26 times his benefit rate." The statute does not name Springfield or April 20, 2025, and mass.gov (where DUA publishes the trigger status) could not be fetched. Neither detail is verified, so remove both. I also could not re-confirm this pass that 30 weeks is in effect today, so put MA on the re-scrub list for when mass.gov can be reached.
Replacement:
`answer: "You can receive benefits for up to 30 weeks under current conditions. Massachusetts law sets total benefits at 30 times your weekly benefit rate or 36 percent of your base period wages, whichever is less. The maximum drops to 26 weeks for new claims only when the 12-month average unemployment rate is 5.1 percent or below in every one of the state's 10 metro areas."`
