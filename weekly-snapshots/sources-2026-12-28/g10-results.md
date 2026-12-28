# G10 audit: VA WA WV WI WY (fetched 2026-12-28)

Raw downloads: /private/tmp/claude-501/s/098953881586/scratchpad/audit/dl-g10/

---------------------------------------------------------------------
## VA: OK on figures. One minEarnings wording fix.

- maxWeeklyBenefit 478: CONFIRMED.
  https://www.vec.virginia.gov/benefits-eligibility : "For claims filed before July 5, 2026 : The maximum weekly benefit amount is $430 and the minimum is $112. For new claims filed on or after July 5, 2026 : The maximum weekly benefit amount increases to $478, while the minimum increases to $160."
  2027: no change announced. Statute https://law.lis.virginia.gov/vacode/title60.2/chapter6/section60.2-602/ (as of 12/28/2026) ends with an open-ended tier: "D. Beginning on July 1, 2026, for claims effective on or after July 1, 2026 ..." No later step is scheduled. No "2027" text on any VEC page I fetched.
- maxWeeks 26: CONFIRMED as the cap. It varies with wages. https://www.vec.virginia.gov/unemployed/benefits-information : "The amount of wages you earned will determine your Weekly Benefit Amount and the maximum number of weeks (12 to 26)". The FAQ says "Up to 26 weeks", which is fine. Optionally add "12 to 26 depending on wages".
- waitingWeek true: CONFIRMED. VEC Claimant Handbook PDF https://www.vec.virginia.gov/sites/default/files/documents/VEC%20Claimant%20Handbook%20updated%2012.11.23.pdf : "The first week of your claim is considered a waiting week. You must file a weekly claim and meet all eligibility requirements during this week, but you will not be paid."
- filingUrl https://www.vec.virginia.gov/unemployment : 200, the VEC claimant page ("APPLY FOR BENEFITS Using Customer Self Service..."). OK.
- filingPhone 1-866-832-2363: CONFIRMED on that same page: "Customer Contact Center at (866)-832-2363" and "Call Center 866-832-2363 8:00am to 4:30pm, Monday - Friday".
- handbookUrl https://www.vec.virginia.gov/unemployed/Claimant-Handbook : redirects (200) to https://www.vec.virginia.gov/online-services, which links to "Claimant handbook English Spanish". It still works. Note that the handbook PDF itself is stale on amounts: "For new claims with an effective date on or after January 4, 2026, the maximum weekly benefit amount is $430". Our tip does not quote a figure, so no change is needed. Optionally point handbookUrl at the online-services page directly.
- CHANGE (minEarnings + eligibility[1]): the site says "at least $3,000 in your base period with wages in at least two quarters". VEC's rule is $3,000 in the two highest quarters combined, not total base period wages:
  https://www.vec.virginia.gov/unemployed/benefits-information : "In order to qualify for benefits, you must have earned at least a total of $3,000 in two quarters in the base period."
  https://www.vec.virginia.gov/faqs?category=unemployment : "To receive benefits, you must have earned at least $3,000 in your two highest paying quarters combined."
  Suggested text: "You must have earned at least $3,000 in your two highest-paid base period quarters combined."

---------------------------------------------------------------------
## WA: OK

- maxWeeklyBenefit 1208: CONFIRMED. https://esd.wa.gov/get-financial-help/unemployment-benefits/understand-your-claim-benefit-estimate : "More than Washington's official maximum weekly benefit amount of $1,208, you will get $1,208."
  Next reset: the statute recalculates the cap each June 30 for benefit years in the following 12 months, so there is no January 2027 change. https://app.leg.wa.gov/RCW/default.aspx?cite=50.20.120 : "determined as of each June 30th to apply to benefit years beginning in the twelve-month period immediately following such June 30th. (a) The maximum amount payable weekly shall be either four hundred ninety-six dollars or sixty-three percent of the 'average weekly wage'..."
- maxWeeks 26: CONFIRMED. https://esd.wa.gov/get-financial-help/unemployment-benefits/basic-eligibility-requirements : "Normally, you can collect regular unemployment benefits for up to 26 weeks during your benefit year."
- waitingWeek true: CONFIRMED. ESD Unemployed Worker's Handbook (October 2025), https://esd.wa.gov/media/pdf/152/en-unemployed-workers-handbookpdf : "You will get paid for weeks you submit a claim and are eligible, except for your waiting week."
- filingUrl: 200, the ESD unemployment benefits page. OK.
- filingPhone 1-800-318-6022: CONFIRMED on the filingUrl page: "Unemployment Claims Center Phone 800-318-6022".
- handbookUrl https://esd.wa.gov/get-financial-help/unemployment-benefits/unemployed-workers-handbook : 200, and it links the PDFs. OK.
- 680 hours: CONFIRMED on the eligibility page: "You need to have worked at least 680 hours during your base year". 3 job search activities: CONFIRMED, https://esd.wa.gov/get-financial-help/unemployment-benefits/weekly-unemployment-claims : "you need to complete 3 job search activities".
- $31,408 (1,208 x 26) is arithmetically right.
- FLAG (not an error I can prove): the FAQ and tip say "the highest maximum in the nation". That is a claim comparing WA with other states, and it was not verified in this pass (MA with dependency allowance is the likely challenger). Either verify it in the cross-state pass or soften it to "one of the highest".

---------------------------------------------------------------------
## WV: OK

- maxWeeklyBenefit 662: CONFIRMED in statute. https://code.wvlegislature.gov/21A-6-10/ : "(a) For individuals with base period wages of $62,650 or more, the weekly benefit amount shall be $662." It is a fixed table amount, not indexed. The statute's last amendment took effect July 1, 2024, and there is no 2027 change in its text. The agency handbook agrees: "The maximum amount of benefits you can receive per week in the state of West Virginia in 2023 is $662.00." (The agency's own wording is dated, but the value is current.)
- maxWeeks 26: CONFIRMED. 21A-6-10: "(b) The maximum benefit for each wage class shall be equal to 26 times the weekly benefit rate."
- minEarnings $2,200: CONFIRMED. 21A-6-10 table: "Under $2,200.00 Ineligible 1 $2,200.00 - 2,359.99 24.00".
- waitingWeek true: CONFIRMED. Handbook https://workforcewv.org/wp-content/uploads/2024/07/WorkForce-West-Virginia-Claimant-Handbook-Rev.-07.24.pdf : "WAITING WEEK The first payable week of your claim is considered a waiting week. You must file a weekly certification and meet all eligibility requirements during this week, but you will not be paid."
- filingUrl: 200, the WorkForce WV "My Unemployment Claim" page. OK.
- filingPhone 1-800-252-5627: CONFIRMED. The handbook says "Call Us 1-800-252-JOBS (5627) Monday – Friday 8:30am to 5:00pm EST", and the filingUrl page says "1-800-252-JOBS".
- handbookUrl (Rev. 07.24 PDF): 200. OK.
- Minor and unsourced: the tips "File during off-peak hours / occasional outages" and the "cross-references mining and oil/gas employer reports" claim have no primary source. They are not figures; leave them to Patrick's judgment. Job-service registration: the handbook says "you must register with job services within 6 weeks of filing ... registration in job services is a mandatory part of filing an online unemployment application." The tip "same day" is consistent with that.

---------------------------------------------------------------------
## WI: figures OK per statute. filingUrl and phone UNVERIFIED (agency site blocked).

- The whole dwd.wisconsin.gov domain (including /, /uiben/, /uiben/apply/, the handbook PDF and my.unemployment.wisconsin.gov) returns 403 with a Cloudflare "Attention Required!" challenge, to curl with several user agents and to WebFetch. This looks like bot blocking, not a dead page, but I could not confirm the page content, the filingUrl, the phone 1-414-435-7069 or the handbookUrl. These need a manual browser check.
- maxWeeklyBenefit 370: CONFIRMED in statute. Wis. Stat. ch. 108, https://docs.legis.wisconsin.gov/statutes/statutes/108.pdf ("Updated 2023-24 Wis. Stats. Published and certified under s. 35.18. December 4, 2026."), s.108.05(1)(r): "if that amount is less than $54, no benefits are payable to the employee and, if that amount is more than $370, the employee's weekly benefit rate shall be $370". It is fixed, with no indexing and no 2027 change in the statute.
- maxWeeks 26: CONFIRMED. s.108.06(1): "may not receive total benefits ... greater than 26 times the claimant's weekly benefit rate ... or 40 percent of the base period wages ..., whichever is lower."
- waitingWeek true: CONFIRMED. s.108.04(3)(a): "the first week of a claimant's benefit year for which the claimant has timely applied and is otherwise eligible for regular benefits under this chapter is the claimant's waiting period for that benefit year." (The (b) exception covers only 2020-21.)
- minEarnings: CONFIRMED. s.108.04(4)(a): "combined base period wages equal to at least 35 times the claimant's weekly benefit rate ..., including combined base period wages equal to at least 4 times the claimant's weekly benefit rate ... in one or more quarters outside of the quarter ... in which the claimant has the highest base period wages." The $54 floor is in s.108.05(1)(r). Our text matches.
- Verdict: figures OK. URL, phone and handbook are UNVERIFIED (blocked).

---------------------------------------------------------------------
## WY: CHANGE NEEDED

- CHANGE maxWeeklyBenefit 651 -> 671 (FAQ "Wyoming pays up to $651" -> $671).
  https://dws.wyo.gov/dws-division/unemployment-insurance/claimants/faq2/ : "As of July 5, 2026, the weekly benefit can range from a minimum of $48 to a maximum of $671. These amounts can change each year because they're calculated using a formula based on Wyoming's average weekly wage."
  Statute basis, W.S. 27-3-303(a) (https://wyoleg.gov/statutes/compress/title27.pdf): the maximum is "the statewide weekly wage multiplied by fifty-five percent (55%)" and "applies only to the benefit year beginning on or after July 1." So it resets in July, and there is no January 2027 change. The next reset is about July 2027.
- maxWeeks 26: CONFIRMED. FAQ: "You can receive full unemployment benefits for up to 26 weeks during your benefit year." W.S. 27-3-304: "shall not exceed twenty-six (26) times his weekly benefit or thirty percent (30%) of his wages payable for insured work in his base period, whichever is less."
- waitingWeek true: UNVERIFIED, and there is a possible conflict that needs Patrick's attention. The heading of W.S. 27-3-306 still reads "...unemployed waiting period...", but the subsection reads "(c) Repealed By Laws 2005, ch. 186, § 3", and the word "waiting" appears nowhere else in Title 27. None of the DWS FAQ, the UI Claimant Guidebook (Drive PDF linked from the claimants page), the Claimant Registration Guide or the filing page mentions a waiting week. The prior (2026-07-27) audit recorded that "WY reinstated" a waiting week, but I could not re-trace it to a primary source today. It may live in the DWS rules (rules.wyo.gov, not fetched). Do not flip the flag without that source, and re-verify before the next publish.
- minEarnings: CONFIRMED. W.S. 27-3-306(d): "(i) ... not less than eight percent (8%) of the statewide average annual wage ... rounded to the lowest fifty dollars ($50.00); ... (iii) Wages for insured work of one and four-tenths (1.4) times the high quarter earnings". Note: the "earnings in two or more quarters" phrasing is implied by 1.4x HQ but is not stated literally. That is acceptable.
- filingUrl https://dws.wyo.gov/dws-division/unemployment-insurance/claimants/filing-for-ui/ : 200, the DWS "Filing for UI" page ("register on the Wyoming Unemployment Insurance (WYUI portal)", linking https://wyui.wyo.gov/benefits/home.do). OK. The page carries a banner about "Temporary Website Outages" affecting WOTC, Relay and others, not UI.
- filingPhone 1-307-473-3789: CONFIRMED. https://dws.wyo.gov/dws-division/unemployment-insurance/contact/ : "Claimants Only ... (307) 473-3789 Claims Center (For UI Claims info)".
- handbookUrl (claimants page): 200. It links "UI Claimant Guidebook" (https://drive.google.com/file/d/1rLIr_-h6HqE3qpZihZGycUnfMP_uZwFz/view), which downloaded fine. OK.
- CHANGE ("Wyoming at Work" is stale; the system is now HireWYO). Affects eligibility[4], documentsNeeded[3], commonMistakes[0] and tips[0]. The UI Claimant Guidebook says: "Search for Jobs HireWYO: hire.wyo.gov HireWYO is Wyoming's online job matching system. Use HireWYO to: • Register for work." No DWS page fetched mentions "Wyoming at Work". Replace it with "HireWYO (hire.wyo.gov)".
- CHANGE (wrong agency name): howToFile[0] says "Visit the Wyoming DOE website" and FAQ[2] says "Visit the Wyoming DOE website or call...". The agency is the Wyoming Department of Workforce Services (DWS), and claims are filed in the WYUI portal. Suggested text: "File online at wyui.wyo.gov (Wyoming DWS) or call (307) 473-3789." The contact page says: "UI Claims may be filed anytime via wyui.wyo.gov".
- CHANGE (minor, tip text): the "Read the Wyoming Claimant Guidebook" tip says "partial-earnings formulas". That is fine, since the guidebook covers reporting earnings. No change needed. The tip claim that DWS "cross-references oil-industry, mining, and ranching employer reports" is unsourced; leave it to Patrick's judgment.
