# G4 audit: KS KY LA ME MD (run 2026-12-28)

Read-only audit. No repo file edited. Downloads in /private/tmp/claude-501/s/098953881586/scratchpad/audit/dl-g4/.

## HEADLINE: KS, ME, MD claimant portals are OFFLINE after the December 2026 multi-state AI-driven cyberattack

All three states' filingUrl currently return an outage/maintenance page. New claims cannot be filed online in any of them (MD and KS cannot take new claims at all right now; ME takes claims by phone). The URLs are still the correct long-term portals, so do NOT change filingUrl; a temporary outage notice on these three state pages is the urgent fix (this is new content, so Patrick's call).

---

## KANSAS (KS): CHANGE NEEDED (metaDescription waiting-week claim is wrong) + OUTAGE

Note: dol.ks.gov returns 403 (Akamai "Access Denied") to both curl and WebFetch. Did not attempt to evade the block. KDOL press releases are published via the Kansas Office of the Governor's GovDelivery account, used below.

1. **Max weekly benefit $663**: UNVERIFIED to a fetched primary source. The KDOL overview page (dol.ks.gov/unemployment/overview) is blocked. A search snippet of that page reads "Current Weekly Benefit Amount (WBA) Benefit Year July 1, 2026-June 30, 2027 Maximum $663 Minimum $165", but that is a lead only. The Kansas Register 2026 notice could not be found (the 2025 notice at https://sos.ks.gov/publications/Register/Volume-44/Issues/Issue-22/05-29-25-53200.html says "For SFY 2026, new claims filed on or after July 1, 2025 and before July 1, 2026, the maximum weekly benefit amount will be $637"). Statute (K.S.A. 44-704(c), https://www.kslegislature.gov/li/b2025_26/statute/044_000_0000_chapter/044_007_0000_article/044_007_0004_section/044_007_0004_k/) sets the max at "55% of the statewide average weekly wages" each July 1. The next reset is July 1, 2027, so nothing is due for Jan 2027. Likely OK. Re-check when dol.ks.gov is reachable.
2. **Max weeks 16**: OK. K.S.A. 44-704(j) (same URL): "Less than 5%, a claimant shall be eligible for a maximum of 16 weeks", 5 to 6% gives 20, and 6% or more gives 26, based on "the three-month seasonally adjusted average unemployment rate" "at the beginning of the benefit year". The BLS LAUS series LASST200000000000003 (api.bls.gov) shows KS at Sep 3.8, Oct 3.9, Nov 3.9 (2026). That is under 5%, so 16 weeks.
3. **Waiting week: yes**: OK. K.S.A. 44-705(d)(1) (https://www.kslegislature.gov/li/b2025_26/statute/044_000_0000_chapter/044_007_0000_article/044_007_0005_section/044_007_0005_k/): "the claimant has been unemployed for a waiting period of one week".
   - **ERROR**: metaDescription says "The waiting week is paid back after 3 more weeks." 44-705(d)(3) says: "a claimant shall become eligible to receive compensation for the waiting period of one week ... upon completion of three weeks of unemployment consecutive to such waiting period. **This paragraph shall not apply to initial claims effective on and after April 1, 2021.**" The payback no longer exists. Change it to something like "Kansas unemployment: up to $663/week, 16 weeks at current state rates, 1-week unpaid wait. File at kansasui.gov."
   - Worth adding (new content, Patrick's call): 44-705(d)(2)(A) says the waiting week "shall not apply to: (i) New claims by claimants who become unemployed as a result of an employer terminating business operations within this state, declaring bankruptcy or initiating a work force reduction pursuant to ... the federal worker adjustment and retraining notification act". That matters for WARN-Act layoff readers.
4. **filingUrl** https://kansasui.gov/cp/landing returns **HTTP 403** with a Cloudflare-served page titled "KDOL - System Maintenance": "The Unemployment Insurance System is offline due to a cybersecurity incident. Visit dol.ks.gov for the latest updates, including alternative options for filing your weekly certification". This is still the correct portal, so keep the URL and add an outage notice. The governor/KDOL releases:
   - 12/15/2026 (https://content.govdelivery.com/accounts/KSOG/bulletins/4368105): "Public access was disabled on Tuesday, December 8".
   - 12/21/2026 (https://content.govdelivery.com/accounts/KSOG/bulletins/4373616): EO 26-08 "suspends the two-week regulatory limit and allows KDOL to accept backdated unemployment claims". Existing claimants "should visit dol.ks.gov to file their missed weekly certifications. This option is only for filing weekly certifications, not new or additional unemployment claims." KDOL also confirmed "an AI agent had accessed and obtained some degree of personal information" for claims filed "between July 1, 2018 to December 9, 2026".
   - 12/22/2026 (https://content.govdelivery.com/accounts/KSOG/bulletins/4376347): "We are working toward resuming new unemployment claim filing by phone on Wednesday, December 23. Work and testing continue, and this date may change." No later official release was found confirming that it resumed.
5. **filingPhone 1-800-292-6333**: OK. 12/15 release: "The UI Contact Center remains open during normal business hours at 785-575-1460 or toll-free at 1-800-292-6333".
6. Other: the FAQ "$165 and $663" is unverified (same block as item 1). The FAQ/howToFile line "Kansas does not backdate before the Sunday of your file week" is temporarily overridden by EO 26-08 for outage-affected claimants. The 16-day appeal window and the 3-work-search rule were not verifiable (dol.ks.gov blocked).

---

## KENTUCKY (KY): CHANGE NEEDED (phone)

Source: claimant guide PAM400, "(Rev. 07/26)", https://kcc.ky.gov/career/Documents/PAM400.pdf (HTTP 200). The same file is also linked as /career/individuals/Documents/PAM400.pdf.

1. **Max $746**: OK. PAM400: "Effective July 5, 2026 the minimum rate is $39 per week and the maximum rate is $746 per". kcc.ky.gov notice 06/30/2026: "claims with an effective date on or after July 5, 2026, will be potentially eligible for a maximum weekly unemployment benefit amount of $746, an increase from previous amount of $720." No Jan 2027 change was announced.
2. **Max weeks 16**: OK. PAM400: "Claimants who quality for UI benefits on or after July 5, 2026, will receive a maximum of 16 weeks of benefits, or up to 24 weeks if in an approved training program." Its table maps a rate of "6.5%" or less to 16 weeks, up to 10.5% for 24 weeks, based on the "State Average Unemployment Rate for the prior 6 months". BLS shows KY at 4.3 to 4.7% (Jun to Nov 2026), so early-2027 claims also get 16 weeks.
3. **Waiting week: yes**: OK. PAM400: "Claims must serve a Waiting Week. Benefits are not paid for the first week that you are eligible."
4. **filingUrl** https://uiclaimsportal.ky.gov/ returns HTTP 200 with title "Unemployment Insurance". OK.
5. **filingPhone 1-502-875-0442**: **CHANGE to 502-564-2900.** That number appears nowhere in PAM400 or on the KCC pages fetched. PAM400: "You can file your claim online at https://uiclaimsportal.ky.gov or KCC.KY.GOV or by phone at 502-564-2900". The KCC "If You Are Unemployed" page (https://kcc.ky.gov/career/individuals/Pages/If-You-Are-Unemployed-3.aspx) says "To avoid identity fraud, ONLY use ky.gov web addresses or (502) 564-2900 to file your claim and request benefits". The FAQ answer "call 1-502-875-0442" needs the same fix.
6. Other:
   - minEarnings/eligibility leave out the 4th test. PAM400: "4) Wages in the last two quarters must be at least eight times your weekly benefit rate."
   - Tip "Register with the Kentucky Career Center" is outdated. PAM400 "Work Registration": "Kentucky claimants must create an account at Citizen Connect (https://www.citizenconnect.ky.gov/login) ... submit proof of registration by using the 'Document Upload' feature ... within 10 days of claim filing. Failure to register and upload proof within ten (10) days of filing may result in denial or delayed benefits." The tip and commonMistakes should name Citizen Connect and the 10-day upload.
   - The "claimant portal password expire/locks after failed attempts" mistake and tip are unsupported by PAM400. KY uses ID.me plus an 8-digit PIN ("All users must create an 8-digit PIN when registering"). Flag as unverified.
   - The FAQ's "sliding scale of 16 to 24 weeks tied to the state unemployment rate" matches PAM400. OK.

---

## LOUISIANA (LA): OK (with one UNVERIFIED item)

Source: LWC Benefit Rights Information, "Rev. 08/2026", https://www.laworks.net/Downloads/UI/UIBenefitRightsInformation.pdf (HTTP 200).

1. **Max $282**: OK for 2026. BRI: "Your weekly benefit amount depends on your past wages and will be between $35 and $282." Under statute (R.S. 23:1474, https://www.legis.la.gov/Legis/LawPrint.aspx?d=83557), the max is set each January 1 from the September Revenue Estimating Conference trust-fund projection. **The 2027 amount is UNVERIFIED**: no LWC publication of it was found.
   - Note: the LWC claimant FAQ (https://www.laworks.net/FAQs/FAQ_UI_ClaimantBenefits.asp, "last updated on March 18, 2026") still says "The maximum Weekly Benefit Amount (WBA) ... is $275". The agency's own pages conflict, and the newer BRI (08/2026) says $282. Keep $282 and re-check in January.
2. **Max weeks 12 for H1 2027**: OK, derived from statute plus BLS. LWC has not published a Jan 2027 figure that I could find. R.S. 23:1595(B) (https://www.legis.la.gov/Legis/Law.aspx?d=83608) uses "the average of the three most recently published state seasonally adjusted unemployment rates available prior to January first and July first". A claimant "filing an initial claim ... between January first and June thirtieth shall be subject to the maximum duration determined based on the average unemployment rate preceding January first", and "(a) When the average unemployment rate is five percent or less, the maximum duration of benefits shall be limited to twelve weeks." BLS LASST220000000000003 shows Sep 4.0, Oct 3.9, Nov 3.8 (avg 3.9%), so 12 weeks. The FAQ text "Claims filed in the second half of 2026 get 12 weeks" will be stale on Jan 1. Update it to "Claims filed January 1 to June 30, 2027 get 12 weeks" (or confirm with the LWC notice once it is out).
3. **Waiting week: yes**: OK. BRI: "The first week after the effective date of your new claim is usually your waiting week. You must file, but you will not be paid."
4. **filingUrl** https://www.louisianaworks.net/hire/: curl gets an Incapsula bot challenge (a 302 loop, then 403), so I could not confirm it loads. The BRI (Rev. 08/2026) still directs claimants to "www.louisianaworks.net/HIRE". Likely OK; check it in a browser. No LA outage notice was seen on laworks.net.
5. **filingPhone 1-866-783-5567**: OK. BRI: "By phone at 1-866-783-5567 through the automated system".
6. Other: these all match the BRI: 5 work searches ("You must complete at least five work search activities each week"), $1,200 and 1.5x high quarter, the 21-day determination window, payment 3 to 4 days after filing, and the card mailed in 7 to 14 days.

---

## MAINE (ME): OK on figures + OUTAGE

1. **Max $649**: OK. https://www.maine.gov/unemployment/claimsfaq/: "Effective for new initial claims filed on or after June 1, 2026 to to May 31, 2027, the minimum is $113.00 and the maximum is $649.00 (plus $25 per dependent per week, and can total no more than seventy-five percent [75%] of the WBA)". The next reset is June 1, 2027. The site doesn't mention the dependency allowance (optional new content).
2. **Max weeks 26**: OK. Same page: "limited to a maximum of 26 weeks of regular unemployment benefits."
3. **Waiting week: yes**: OK. Same page: "The first eligible week claimed is a Waiting Period week, and no payment is made for that week."
4. **filingUrl** https://assist.reemployme.maine.gov/cp/landing: the server sends an incomplete TLS cert chain to curl. With -k (status check only) it returns **HTTP 503** "ReemployME Scheduled Maintenance ... This site is temporarily unavailable." The MDOL outage page (https://www.maine.gov/labor/reemployme/, "Last updated: December 26, 2026") says: "Due to a cybersecurity incident, ReEmployME remains temporarily unavailable" and "You can continue to file unemployment claims by phone. The department has added staff to help. Call 1-800-593-7660." Keep the URL and add an outage notice.
5. **filingPhone 1-800-593-7660**: OK (quoted above). During the outage, hours are temporarily "Monday and Tuesday: 8 a.m. to 3 p.m. Wednesday through Friday: 8 a.m. to 12:30 p.m.", which differs from the FAQ's "Monday through Friday, 8:00 a.m. to 3:00 p.m." This is temporary, so mention it in the outage notice rather than editing the FAQ.
6. Other:
   - minEarnings $7,494.72 / $2,498.24: OK. https://www.maine.gov/unemployment/eligibility/: "The minimum amounts are $7,494.72 in the base period and at least $2,498.24 in 2 of the last 4 quarters. *Amounts are updated yearly in June*".
   - One work search per week: OK. https://www.maine.gov/unemployment/faq/worksearch/: "All claimants must conduct at least one work search related activity each week."
   - The active JobLink requirement is confirmed on the same page.

---

## MARYLAND (MD): CHANGE NEEDED (phone) + OUTAGE; waiting week still weakly sourced

1. **Max $430**: OK. MD claimant guide (https://labor.maryland.gov/employment/clmtguide/uiclmtpamphlet.pdf): "Maryland ranges from $50 (minimum) to $430 (maximum)." The statute schedule (Md. Code, Lab. & Empl. §8-803, https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gle&section=8-803&enactments=false) tops out at "$10,296.01 and over 430.00". No 2027 change was found.
2. **Max weeks 26**: OK. Guide: "You may be eligible to receive up to 26 weeks of benefits under the regular" program.
3. **Waiting week: no**: still UNVERIFIED in the affirmative. Nothing found either way: neither the claimant guide, the "do I qualify" page (https://labor.maryland.gov/unemployment-insurance/claimants/do-i-qualify.shtml), nor LE §§8-801, 8-802, 8-803 or 8-1001 contains the word "waiting" in a waiting-week sense. The guide says the benefit year begins on "your claim's effective date (the Sunday before you filed an initial claim)" and describes no unpaid week. That is consistent with "no waiting week" but is evidence of absence. The only affirmative statement found was a COVID-era quote in Maryland Matters (news, a lead only). Keep false, but leave it flagged as weakly sourced.
4. **filingUrl** https://beacon.labor.maryland.gov/ returns HTTP 200, but the page says: "The Maryland Unemployment Insurance Portal (BEACON) is temporarily unavailable. If you already have a claim with us, you are now able to submit your weekly claim certification. Complete it online at unemployment.maryland.gov ... We are working rapidly to provide an alternative process for new claimants". The cyber FAQ (https://labor.maryland.gov/unemployment-insurance/beacon-cybersecurity-faqs.shtml, "Last updated: December 26, 2026") says: "We are unable to accept new claims at this time". Keep the URL and add an outage notice.
5. **filingPhone 1-410-949-0022**: **CHANGE to 667-207-6520** for claims. https://labor.maryland.gov/unemployment-insurance/ lists "Call to certify your claim or check payment status 410-949-0022 or 1-800-827-4839 Available 24/7" and "Call a claims agent 667-207-6520 Monday - Friday 8 a.m. - 4 p.m." The guide says to file "by calling a claims agent at 667-207-6520". 410-949-0022 is the IVR certification line, not the filing line. The FAQ "File through the BEACON portal or call 1-410-949-0022" should become 667-207-6520 (optionally keeping 410-949-0022 as the certification/payment-status line).
6. Other: minEarnings is OK. Do-i-qualify page: "at least $1,176.01 during 1 quarter (3 months) of the base period and a minimum of $1,800 over at least 2 quarters". Work search is OK. https://labor.maryland.gov/unemployment-insurance/claimants/job-search.shtml: "at least 3 job search activities each week, including at least 1 direct job contact in the Maryland Workforce Exchange". MWE registration is required per the guide.
