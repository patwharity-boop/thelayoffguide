# G5 audit: MA MI MN MS MO (fetched 2026-12-28)

Downloads: /private/tmp/claude-501/s/098953881586/scratchpad/audit/dl-g5/

---------------------------------------------------------------------
## MA: CHANGE NEEDED (minEarnings and eligibility bullet only; core fields OK)

1. Max weekly: $1,154, effective 2026-10-04. CONFIRMED.
   - https://www.mass.gov/info-details/how-your-unemployment-benefits-are-determined (served at .../how-unemployment-insurance-benefits-are-determined, 200): "As of October 4, 2026, the maximum weekly benefit amount is $1,154.00 per week."
   - https://www.mass.gov/info-details/unemployment-insurance-eligibility (200, now current): "You may qualify for up to $1,154 a week for up to 30 weeks."
   - Reset rule, M.G.L. c.151A s.29 (https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXXI/Chapter151A/Section29): max applies to "any individual whose benefit year commences on or after the first Sunday of October of each year". Next reset Oct 2027; nothing for Jan 2027.
2. Max weeks: 30. CONFIRMED. how-...-determined page: "In Massachusetts, the maximum duration of benefits is 30 weeks." c.151A s.30(a) (.../Section30): "thirty times his benefit rate ... provided, however, that if in any month the average local unemployment for the last 12 months ... is equal to or below 5.1 per cent in each of the 10 metropoli[tan areas]..." (26-week revert rule). The FAQ's "Springfield, effective April 20, 2025" detail was NOT found on any mass.gov page I fetched: UNVERIFIED detail, statute mechanism matches.
3. Waiting week: YES. c.151A s.23 (.../Section23): "Said waiting period shall consist of one week of total or partial unemployment. No benefits shall be paid or become payable during said waiting perio[d]".
4. filingUrl https://www.mass.gov/how-to/apply-for-unemployment-insurance-benefits: 200, DUA "Apply for unemployment benefits online". OK.
5. filingPhone 1-877-626-6800: OK. Same page: "call the TeleClaim Center at (877) 626-6800, Monday – Thursday, 8:30 a.m. – 4:30 p.m."
6. Content errors:
   - minEarnings "$3,500 in your base period" and eligibility bullet "You earned at least $3,500" are STALE. Change to $6,300.
     Source: https://www.mass.gov/info-details/unemployment-insurance-eligibility: "Earned at least $6,300 over the last 12 months". Statute c.151A s.24(a) (.../Section24): $2,000 base "increased annually proportionately ... to any increases ... in the minimum wage ... effective beginning on the first Sunday in January" (so it can move again in Jan 2027 only if the MA minimum wage changed during 2026; not checked).
   - Tip "resets ... first Sunday in October" matches s.29. Dependency $25/child matches DUA guide PDF ("additional $25 per week for each dependent").
   - Minor: handbookUrl .../a-guide-to-benefits-and-employment-services/download now redirects to .../unemployment-benefits-and-free-services-to-help-you-find-a-new-job-p2594-english/download (still a DUA doc, works).

---------------------------------------------------------------------
## MI: CHANGE NEEDED (portal replaced, certification now weekly; $614 confirmed)

1. Max weekly: $530 now; $614 for claims filed on/after 2027-01-01. CONFIRMED.
   - https://www.michigan.gov/leo/news/2026/12/09/maximum-weekly-unemployment-benefit-rate-increases-to-$614-on-jan-1-2027 (Dec 9 2026): "Workers who file a new unemployment claim as of Jan. 1, 2027, may qualify for payments of up to $614 a week. The $84 increase from the current $530 ... Only new claims filed on or after Jan. 1, 2027, would be eligible ... Claims filed this year would not see any change in weekly benefits, even if the individual continues to collect payments in the new year. Also on Jan. 1, 2027, the amount received for each dependent goes up to $26 ... Beginning in January 2028, the maximum weekly benefit rate will change annually based on the U.S. Consumer Price Index."
   - MCL 421.27 (https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-421-27): "(c) For a claim filed on or after January 1, 2027, $26.00 for each dependent, and the maximum weekly benefit rate must not exceed $614.00."
   - Site FAQ "rising to $614 for claims starting January 1, 2027" is CORRECT. On Jan 1 switch maxWeeklyBenefit 530 -> 614 and the metaDescription. Suggest FAQ add: claims filed in 2026 stay at the old rate; CPI indexing from Jan 2028 (so "MI is not indexed" stops being true in 2028).
2. Max weeks: 26. UIA-1901 handbook "NOVEMBER 2026" (https://www.michigan.gov/-/media/Project/Websites/leo/Documents/UIA/Claimant-Forms/UIA-1901.pdf): "The maximum number of benefits weeks is 26 and the minimum number of weeks is 14." OK.
3. Waiting week: NO (site false). No waiting-period provision found in MCL 421.27, 421.28 or UIA-1901 (Nov 2026). The handbook has a 10-day employer-protest hold before the first payment ("Your initial payment will not be released until 10 days from the mail date on the claim determination"), which is not a waiting week. OK, but this is confirmed by absence, not by a positive statement.
4. filingUrl https://www.michigan.gov/leo/bureaus-agencies/uia: 200, UIA home with "Login to MiUI" (https://miui.michigan.gov/claimant; 403 to curl, so not tested). OK.
5. filingPhone 1-866-500-0017: OK. UIA page: "Call our customer service line at 1-866-500-0017".
6. Content errors (STALE since 2026-11-09):
   - https://www.michigan.gov/leo/news/2026/11/09/uia-enters-new-era-with-miui-a-modern-unemployment-system-for-workers-and-employers: "The new system replaces the 14-year-old Michigan Web Account Manager (MiWAM), which is now permanently offline." and "In MiUI, users must certify for benefits each week, but they will also receive benefits payments weekly. This is a change from the current biweekly schedule in MiWAM." UIA-1901: "Certify every week (weekly)".
   - Fix every MiWAM/biweekly reference:
     * metaDescription "File Michigan.gov MiWAM" -> MiUI
     * howToFile "File online through MiWAM" -> MiUI (log in with MiLogin); "Certify biweekly" -> "Certify weekly"
     * commonMistakes "Michigan uses 2-week, not weekly, certification through MiWAM" -> WRONG now; rewrite around weekly MiUI certification
     * FAQ "File through MiWAM" -> MiUI
     * Tip "Certify every two weeks" -> WRONG; now weekly
     * Tip "Use MiWAM on desktop" -> drop or rewrite (MiUI release says it is "seamlessly accessible on a smartphone")
   - Michigan Works! registration still required (Nov 9 release: "will still have to register in person with Michigan Works!"). OK.
   - minEarnings $5,328 high quarter: CONFIRMED for 2026 only. UIA-1901: "earned a minimum of $5,328.00 (for 2026)". MCL 421.46: "state minimum hourly wage multiplied by 388.06". This will change in 2027 as the minimum wage changes; the 2027 figure is not published. Re-check early 2027.
   - Three work-search activities a week: UIA-1901 says "report at least three work search activities each week". The bullet's "(required since July 19, 2026)" date is UNVERIFIED (not found on the pages I fetched).

---------------------------------------------------------------------
## MN: CHANGE NEEDED ($948 -> $983; website moved; MinnesotaWorks gone)

1. Max weekly: $983 for accounts effective 2026-10-25 through 2027-10-30. CONFIRMED.
   - DEED Information Handbook PDF (https://www.uimn.org/assets/22c_tcm1068-193111.pdf, cover "October 25, 2026 through October 30, 2027", footer "DEED-22A ... Rev. 10/2026"): "Your weekly benefit amount will be about 50 percent of your average weekly wage up to a state maximum of $983."
   - https://ui.mn.gov/applicants/howapply/info-handbook/after-you-apply.jsp (same text on www.uimn.org): "up to a state maximum of $983".
   - Minn. Stat. 268.07 subd. 2a(b) (https://www.revisor.mn.gov/statutes/cite/268.07): the max "applies to a benefit account established effective on or after the last Sunday in October. Once established, an applicant's weekly unemployment benefit amount is not affected by the last Sunday in October change". Next reset 2027-10-31; nothing changes Jan 1.
   - CHANGE maxWeeklyBenefit 948 -> 983, plus the metaDescription and FAQ "$948".
2. Max weeks: 26. 268.07 subd. 2a(c): "the lower of: (1) 33-1/3 percent of the applicant's total wage credits; or (2) 26 times the applicant's weekly unemployment benefit amount." OK.
3. Waiting week: YES. Minn. Stat. 268.085 subd. 1(6) (https://www.revisor.mn.gov/statutes/cite/268.085): "the applicant has served a nonpayable period of one week". Handbook: "Minnesota law requires a nonpayable week before..." OK.
4. filingUrl https://www.uimn.org/: 200 (no redirect seen from curl), but the agency says it has moved. https://www.uimn.org/applicants/needtoknow/news-updates/new-website.jsp: "Our website address changed from uimn.org to ui.mn.gov. The ui.mn.gov website is now the official site ... If you go to the old web address, we will send you to ui.mn.gov automatically." https://ui.mn.gov/ returns 200. CHANGE filingUrl -> https://ui.mn.gov/ and update "uimn.org" in metaDescription, eligibility, howToFile, FAQ and tips. (handbookUrl still works on uimn.org.)
5. filingPhone 1-651-296-3644: OK. https://ui.mn.gov/... applying-benefits.jsp and the handbook: "Twin Cities area: 651-296-3644 Greater Minnesota: 1-877-898-9090". Suggest also listing 1-877-898-9090.
6. Content errors:
   - MinnesotaWorks.net: eligibility bullet, documentsNeeded, commonMistakes, metaDescription ("Must also register on MinnesotaWorks.net or payments are held") and tip ("MN UI holds payments until your MinnesotaWorks profile is complete") are NOT SUPPORTED. https://www.minnesotaworks.net/ now redirects to https://careerforce.mn.gov/. The 2026-27 handbook, the eligibility-requirements page and the job-seeking page don't mention a MinnesotaWorks or job-bank registration requirement. Job-seeking page: "CareerForce.MN.gov is the state's official career exploration and job search resource." RECOMMEND removing the MinnesotaWorks "payments held" claim (and the registration requirement) unless a primary source for it turns up.
   - minEarnings "$3,900 (approximately 5.3% of the state average annual wage)": the formula is correct per 268.07 subd. 2 ("at least 5.3 percent of the state's average annual wage rounded down to the next lower $100"), and 268.035 subd. 23(d) says the wage figure resets the last Sunday in October. I found no 2026-27 dollar figure on any DEED page, so the $3,900 is UNVERIFIED and likely stale: it fits the old $948-era wage, and the higher $983 max suggests about $4,000. Don't publish a new number without a primary source. Interim option: state the formula without a dollar figure.

---------------------------------------------------------------------
## MS: UNVERIFIED (MDES blocks every automated fetch)

- https://mdes.ms.gov/unemployment-claims/ -> 301 to https://www.mdes.ms.gov/ (curl -I: "location: https://www.mdes.ms.gov/"; the redirect DROPS the path and lands on the homepage). www.mdes.ms.gov returns a Cloudflare 403 "Attention Required!" to curl with a full Chrome header set, to plain curl, and to WebFetch, on both /unemployment-claims/ and /unemployment-claims/benefit-information/. I did not try archived copies (denied by auto mode; not a primary source anyway).
- 1-4. Max $235, 26 weeks, waiting week, phone 1-888-844-3577: all UNVERIFIED this pass; nothing could be fetched from the primary source.
- Actionable: the filingUrl's non-www host redirects to the homepage, not the claims page. Consider changing it to https://www.mdes.ms.gov/unemployment-claims/ once someone confirms in a real browser that the page exists. The www path could not be confirmed (403).
- Needs a manual browser check by Patrick or a later pass. Also check the Mississippi Code 71-5-501/503 or the 2026 session for any change to the $235 cap.

---------------------------------------------------------------------
## MO: OK (minor wording flags)

1. Max weekly: $320. RSMo 288.038 (https://revisor.mo.gov/main/OneSection.aspx?section=288.038, "Maximum weekly benefit amount defined", eff. 10-01-06): "With respect to initial claims filed during calendar year 2008 and each calendar year thereafter ... the maximum weekly benefit amount shall not exceed three hundred twenty dollars." No scheduled change. (The DES pages I fetched don't state the dollar cap; the benefits calculator is JS-driven.)
2. Max weeks: 20, flat. Not rate-based in practice: the rate-based scale (13-20 weeks) in the 2015 HB 150 version of 288.060 carries the revisor's note "This section was declared unconstitutional in Pestka et al. v. State". The operative 2011 version (https://revisor.mo.gov/main/PageSelect.aspx?section=288.060&bid=33834): "shall not exceed twenty times his or her weekly benefit amount, or thirty-three and one-third percent of his or her wage credits, whichever is the lesser." DES https://labor.mo.gov/des/unemployed-workers/help-topics: "Twenty weeks of benefits is the maximum allowed during your benefit year." OK.
3. Waiting week: YES. RSMo 288.040 (eff. 28 Aug 2026, A.L. 2026 S.B. 890): "unemployed for a waiting period of one week. No more than one waiting week will be required in any benefit year" (compensable at the end of the claim). DES help-topics: "The waiting week is the first week of your claim for which you are eligible for UI benefits, but not paid ... You may receive compensation for the waiting week as t[he last payment]". OK.
4. filingUrl https://labor.mo.gov/unemployed-workers: 200, DES Unemployed Workers page linking UInteract (https://uinteract.labor.mo.gov/benefits/). OK.
5. filingPhone 1-800-320-2519: OK. labor.mo.gov footer: "Claimant Contact: 800-320-2519"; RCC list: "Outside Local Calling Area 800-320-2519".
6. Content:
   - minEarnings matches the DES handbook (https://labor.mo.gov/media/22111/download): "You must earn at least $2,250 (at least $1,500 during one of the calendar quarters, and at least $750 during the remainder of the year) ... AND your total base period wages must be at least 1.5 times your highest quarter wages. OR you must earn at least 1.5 times the taxable wage base during at least two of the four quarters." OK. Optional: add the alternative route.
   - Tip "Missouri blocks payments until your jobs.mo.gov profile is active" and commonMistakes "requires it before paying benefits" are OVERSTATED. The handbook says "Visit jobs.mo.gov at least once a month" and 288.040 says "registered for work at ... an employment office". No primary source says payments are blocked until the profile is active. Suggest softening.
   - Handbook: weekly request "must be made within 14 days of the week ending date ... or the week will be denied", and three work-search activities weekly (288.040: "a minimum of three work search contacts"). These would make useful tip content.
   - 288.040 was amended by 2026 S.B. 890 (eff. 2026-08-28). I didn't diff what changed. The waiting-week and work-search text above is from the current version.
