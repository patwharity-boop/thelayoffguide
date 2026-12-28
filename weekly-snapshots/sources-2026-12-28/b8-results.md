# b8 results: VA VT WA WI WV WY (audit 2026-12-28)

Downloads: /private/tmp/claude-501/s/098953881586/scratchpad/audit2/dl-b8/

## VT

Source: VT DOL Claimant Handbook B-11 (02/2026), https://labor.vermont.gov/sites/labor/files/documents/Unemployment%20Insurance%20Claimant%20Handbook.pdf

- **3154** "You register on Vermont JobLink, required for benefits": **OK**.
  Quote (p.4): "Claimants are REQUIRED to register for work in the Department's Vermont JobLink system." Out-of-state residents register with their own state's agency and send proof "within 10 days of opening your Vermont unemployment insurance claim."
- **3171** "Filing late, a Vermont claim is effective the week you file and cannot be backdated...": **OK**.
  Quotes (p.5-6): "An Unemployment Insurance claim becomes effective when opened. It is essential that you open your claim during the first week you are out of work..." and "Untimely claims will not be backdated."
- **3193** tip "VT DOL blocks benefits until your Vermont JobLink profile is active. The two systems aren't automatically linked.": **CHANGE**. The handbook says JobLink registration is required. It does not say benefits are blocked until the profile is active, and it does not say whether the systems are linked. No deadline for Vermont residents is stated (the 10-day proof deadline applies to out-of-state residents).
  Replacement:
  `{ headline: "Register on Vermont JobLink the same day.", body: "VT DOL requires every claimant to register for work in Vermont JobLink at vermontjoblink.com. It is a separate account from your e-Services claim login, so set it up the same day you file. If you live outside Vermont, register with your own state's job service and send proof to the VT Claims Center within 10 days." }`

## VA

Source: VEC Claimant Handbook (current; has the Jan 4, 2026 max), https://www.vec.virginia.gov/sites/default/files/documents/VEC%20Claimant%20Handbook%20updated%2012.11.23.pdf. Regulation 16VAC5-60-10, https://law.lis.virginia.gov/admincode/title16/agency5/chapter60/section10/

- **3216** "You register on Virginia Workforce Connection, required for benefits": **OK**.
  Quote: "To receive UI benefits, you must fully register with the Virginia Workforce Connection at www.VAWC.virginia.gov within 10 days of filing your initial claim ... If you do not follow these steps, you can be denied UI benefits."
- **3233** "Skipping Virginia Workforce Connection registration, VEC blocks payments without it": **CHANGE**. The handbook gives a 10-day window and says you "can be denied". It does not describe an automatic block.
  Replacement: `"Skipping Virginia Workforce Connection registration, VEC requires it within 10 days of filing and you can be denied benefits without it",`
- **3236** "Filing late, VEC doesn't backdate beyond your file week": **CHANGE**. The claim is broadly correct, but the regulation lists exceptions.
  Quotes: Handbook: "The benefit period is not back-dated based on your unemployment date." 16VAC5-60-10(E): "an earlier effective date may apply for late filing of claims in the following cases: 1. The commission is at fault due to a representative of the commission giving inadequate or misleading information ... 3. Filing was delayed due to circumstances attributable to the commission ..."
  Replacement: `"Filing late, a Virginia claim starts the Sunday of the week you file, and VEC only allows an earlier date in narrow cases such as VEC's own error or misleading information"`
- **3254** tip "VEC blocks benefits until your VWC profile is active. The two systems aren't automatically linked...": **CHANGE**. Neither "blocks until active" nor "not automatically linked" is in the source.
  Replacement:
  `{ headline: "Register on Virginia Workforce Connection.", body: "VEC requires you to fully register at vawc.virginia.gov and add a resume within 10 days of filing your initial claim, or you can be denied benefits. Do it the same day you file so the deadline never sneaks up on you." }`

## WA

Source: WAC 192-110-095, https://app.leg.wa.gov/WAC/default.aspx?cite=192-110-095. ESD benefit calculation page, https://esd.wa.gov/unemployment/calculate-your-benefit

- **3302** "Filing late, Washington doesn't backdate beyond your file week": **CHANGE**. This is wrong: Washington allows backdating.
  Quote: "A benefit year begins on Sunday of the calendar week in which you file your application for benefits. However, an application may also be backdated for good cause or for the convenience of the department." Good cause means "factors that would prevent a reasonably prudent person ... from filing ... incapacity due to illness or injury, or other serious factors." Limit: "You must file your application ... during the first week in which those factors that constitute good cause are no longer present."
  Replacement: `"Filing late, a Washington claim normally starts the Sunday of the week you file; ESD only backdates for good cause like illness or injury, and you must file the first week that reason ends",`
- **Extra: "highest maximum in the nation"** (FAQ line 3311, tip line 3326; the same claim is also in src/data/blog.ts line 121): **CHANGE**. ESD confirms "Washington's official maximum weekly benefit amount of $1,208." Massachusetts adds a dependency allowance, so a MA claimant with children can exceed $1,208. The MA figure was not re-fetched here: mass.gov returned 403 to curl and 404 at the URL I tried; I used the coordinator's $1,154 + $25/child.
  - FAQ 3311 replacement: `"Washington pays up to $1,208 per week, the highest base weekly maximum of any state. Massachusetts can pay slightly more to claimants who qualify for its dependent allowance."`
  - Tip 3326 replacement: `{ headline: "One of the highest maximums in the nation.", body: "Washington pays up to $1,208/week for 26 weeks = $31,408 max. Get every weekly payment by certifying on time and reporting accurately." }`
  - blog.ts 121: change "The highest maximum weekly benefit in the country." to "The highest base maximum weekly benefit of any state."

## WV

Source: WorkForce WV Claimant Handbook, March 2026, https://workforcewv.org/unemployment-insurance-benefits/unemployment-resources/claimant-handbook/ (serves a PDF)

- **3346** "You register on workforcewv.org, required for benefits": **OK**.
  Quote (p.14): "To receive UI benefits, you must register with job services within 6 weeks of filing your claim for UI benefits."
- **3363** "Skipping WorkForce WV registration, UI is blocked until your profile is active": **CHANGE**. Registration is built into the online claim, and there is a 6-week window. There is no "blocked until active" language.
  Quote: "registration in job services is a mandatory part of filing an online unemployment application."
  Replacement: `"Skipping WorkForce WV job services registration, it is mandatory and must be done within 6 weeks of filing (online filers complete it as part of the application)",`
- **3366** "Filing late, WorkForce WV doesn't backdate beyond your file week": **CHANGE** (soften). The handbook defines "Claim Effective Date – The Sunday of the week in which your initial claim was filed." For reopened claims it says "The weeks you failed to file for will not be available." It has no explicit "never backdates" statement, and I did not check the WV rules.
  Replacement: `"Filing late, a West Virginia claim takes effect the Sunday of the week you file, so weeks before you file are not covered"`
- **3384** tip "WorkForce WV blocks benefits until your profile is complete. Do it the same day you file your claim.": **CHANGE**.
  Replacement:
  `{ headline: "Complete your job services registration.", body: "WorkForce WV requires job services registration within 6 weeks of filing. If you file online it is part of the application, so finish every step before you log off rather than leaving it for later." }`

## WI

dwd.wisconsin.gov and my.unemployment.wisconsin.gov return 403 to curl. Headless Chrome got a Cloudflare "Sorry, you have been blocked" page. A Wayback Machine fetch was blocked by the session's permission system, so the handbook was NOT read. I used the Wisconsin statute and administrative code (docs.legis.wisconsin.gov) instead:
- s.108.04(2)(a)2: https://docs.legis.wisconsin.gov/statutes/statutes/108/04
- DWD 126: https://docs.legis.wisconsin.gov/document/administrativecode/ch.%20DWD%20126
- DWD 129: https://docs.legis.wisconsin.gov/document/administrativecode/ch.%20DWD%20129

- **3407** "You register on Job Center of Wisconsin, required for benefits": **OK** (registration requirement confirmed; the JCW name is unverified).
  Quote DWD 126.01: "Except as waived by the department under this chapter, a claimant who is unemployed is eligible for unemployment benefits for any given week only if the claimant has registered for work." That registration must be done "within a time-frame specified by the department" (126.02). Waivers apply, e.g. a "reasonable expectation that the claimant will be returning to employment within a period of 8 weeks" (126.03(2)). That Job Center of Wisconsin is the registration site could not be confirmed (DWD site blocked).
- **3424** "Skipping Job Center of Wisconsin registration, DWD blocks payments without it": **CHANGE** (minor). The rule supports "not eligible for the week", which is close. Clearer wording:
  `"Skipping Job Center of Wisconsin registration, Wisconsin law makes you ineligible for any week you are not registered unless DWD waives it",`
- **3427** "Filing late, DWD doesn't backdate beyond your file week": **CHANGE**. This is wrong on two counts.
  1. DWD 129.01(1): a claimant is not eligible "unless the claimant notifies the department during that week or within 7 days after the close of that week." So Wisconsin gives a 7-day grace after the week.
  2. DWD 129.03: "The department shall permit the backdating of a benefit year if an exceptional circumstance exists." This includes department error, an employer persuading you not to file, an employer failing to post the UI notice, and "Other exceptional circumstances over which the claimant has no control."
  Replacement: `"Filing late, Wisconsin only covers a week if you file during that week or within 7 days after it ends; DWD backdates further only for exceptional circumstances like department error or an employer telling you not to file"`
- **3445** tip "DWD blocks benefits until your Job Center profile is active...": **CHANGE**.
  Replacement:
  `{ headline: "Register for work right away.", body: "Wisconsin law says you are only eligible for weeks when you have completed DWD's work registration, unless DWD waives it (for example, a layoff with a recall expected within 8 weeks). Do it the same day you file your claim." }`
- **Extra: filingUrl https://dwd.wisconsin.gov/uiben/apply/, phone 1-414-435-7069, handbook https://dwd.wisconsin.gov/uiben/handbook/pdf/ucb10print.pdf**: **UNVERIFIED**. All three return Cloudflare 403 even in headless Chrome, and the Wayback route was not permitted. These need a check in a normal browser by Patrick or the coordinator. Do not change them on this basis.

## WY

Sources:
- W.S. Title 27 (current compiled PDF), https://wyoleg.gov/statutes/compress/title27.pdf
- DWS "Wyoming Unemployment Insurance Guide" (UI Claimant Guidebook, "Updated July 13, 2026", linked from https://dws.wyo.gov/dws-division/unemployment-insurance/claimants/ as Google Drive file 1rLIr_-h6HqE3qpZihZGycUnfMP_uZwFz)
- DWS FAQ, https://dws.wyo.gov/dws-division/unemployment-insurance/claimants/faq2/

- **3489** "Filing late, DWS doesn't backdate beyond your file week": **OK**.
  Guidebook quote: "Remember: File your claim as soon as you become unemployed. Benefits begin the week you file, and claims cannot be backdated."

### Extra: WY waiting week. Verdict: NO waiting week. Recommend flipping `waitingWeek: true` to `false`.
- Statute: 27-3-306's heading still reads "...unemployed waiting period..." but both operative provisions are repealed: "(a)(iv) Repealed By Laws 2005, ch. 186, § 3." and "(c) Repealed By Laws 2005, ch. 186, § 3."
- Guidebook (July 13, 2026): the word "waiting" does not appear anywhere in it. It says "Benefits begin the week you file" and "If you are eligible, payments will begin after all requirements have been met."
- DWS FAQ, filing-for-ui and claimants pages: no mention of a waiting week.
- Caveat: rules.wyo.gov (the UI Commission rules) could not be searched directly because the search is JS-driven and a web search did not surface the chapter. The 2005 repeal plus the 2026 agency guidebook is strong primary evidence, but nobody has read the commission rules text.

Every WY string or render path that states a waiting week (all driven by the single field, src/data/states.ts line 3458 `waitingWeek: true` -> `false`):
1. src/app/[state]/page.tsx:42 default meta description renders "1-week wait" for WY (WY has no metaDescription override). After the flip it renders "no waiting week". No text edit needed.
2. src/app/[state]/page.tsx:150 "Waiting Week: Yes" -> "No" automatically.
3. src/app/compare/ComparisonTable.tsx:166 "Yes" -> "No" automatically.
4. src/app/compare/page.tsx:38/204 the "States with no waiting week (N)" list gains Wyoming automatically.
5. src/app/my-claim/MyClaimClient.tsx:326 "Wyoming has a one-week unpaid waiting period." -> "Wyoming pays from your first eligible week, no waiting period." automatically.
6. src/lib/claimMilestones.ts:85 the waiting_week phase stops applying to WY automatically.
7. Hardcoded lists that need a manual edit (they omit WY, and also omit DE and VT, which are already `waitingWeek: false` in states.ts, and they include Rhode Island):
   - src/app/timeline/page.tsx:123-124 "Seven states have no waiting week (Connecticut, Iowa, Maryland, Michigan, Nevada, New Jersey, Rhode Island)."
   - src/data/blog.ts:156 "States without a waiting week (Connecticut, Iowa, Maryland, Michigan, Nevada, New Jersey, Rhode Island)".
   Suggested replacement for both, generated from the data, or as text: "Several states have no waiting week, including Connecticut, Delaware, Iowa, Maryland, Michigan, Nevada, New Jersey, Vermont and Wyoming." Before shipping, reconcile RI against the earlier waitingWeek audit, which flagged the DOL table as wrong on RI.
   No WY state-page prose (FAQ, tips, mistakes) mentions a waiting week, so nothing else in the WY block needs to change.

### Extra: WY tip "Wyoming's UI fund cross-references oil-industry, mining, and ranching employer reports.": **CHANGE** (remove the unsourced specifics).
No DWS source fetched mentions oil, mining or ranching cross-referencing. The guidebook says: "If you work while receiving unemployment benefits, you must report all hours worked and all earnings for the week you worked—not the week you were paid." and "Failing to report wages correctly may result in an overpayment or fraud investigation."
Replacement:
`{ headline: "Report every dollar you earn.", body: "Wyoming DWS requires you to report all hours and gross earnings, including part-time, oil-field, ranch and seasonal work, for the week you did the work, not the week you were paid. Reporting wages incorrectly can lead to an overpayment or a fraud investigation." }`
The related mistake "Not reporting oil-field, ranching, or seasonal earnings" is fine as advice and needs no change.
