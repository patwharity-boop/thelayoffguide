# b6 results: OH OK OR PA RI (verified 2026-12-28)

Downloads are in /private/tmp/claude-501/s/098953881586/scratchpad/audit2/dl-b6/

## OHIO

Sources:
- ODJFS policy "Active Work Search and OhioMeansJobs.com Reemployment Activities", effective Sept 1, 2025: https://dam.assets.ohio.gov/image/upload/jfs.ohio.gov/EBS/Programs%20Rules%20and%20Resources/OUIO/Active_Work_Search_And_Reemployment_Activities.pdf
  - "When applying for unemployment benefits, individuals who are required to search for work must register on OhioMeansJobs.com. An account is automatically established for them during the initial application process, and they are sent login credentials."
  - "By week 4, they must upload a complete, searchable resume." / "By week 8, they must complete the Career Profile survey." / "If these activities are not completed by the deadlines, benefits will be denied." / "their benefits will be denied until the requirements are met."
  - Exempt: people legally barred from computers, with a physical or visual disability that prevents computer use, or with limited English (they work with an OhioMeansJobs Center instead). Matches ORC 4141.29(A)(4)(b)(iii).
- ODJFS policy "Filing an Application for Unemployment Benefits" (effective 6/6/2025, revised 3/6/2026): https://dam.assets.ohio.gov/image/upload/jfs.ohio.gov/EBS/Programs%20Rules%20and%20Resources/OUIO/Filing_Applications_for_Benefits.pdf
  - "The benefit year beginning (BYB) date on an initial claim application is the Sunday of the week in which the valid application is filed."
  - "A claimant cannot backdate their own application when filing a claim through self-service; however, claims may be backdated if one or more of the following circumstances apply:" transitional claims (within 21 days of the prior benefit year ending), agency closed for a holiday on a Friday, disallowed interstate claim. "Backdating ... is typically not permitted outside of the three reasons listed above. However, the Director reserves the right to backdate ... such as act of God or other catastrophic event." The claimant can appeal the benefit year beginning date.

- Line 2520: CHANGE. The claim that registration blocks payment from the start is wrong. The account is created automatically, and denial comes from missing the week-4 resume or week-8 Career Profile deadlines.
  Replacement: "Skipping your OhioMeansJobs.com tasks, ODJFS denies benefits if you have not uploaded a searchable resume by week 4 or finished the Career Profile survey by week 8"
- Line 2523: OK. ODJFS policy: the claim starts the Sunday of the week you file, and you cannot backdate it for late filing (narrow exceptions only: transitional claim within 21 days, Friday holiday closure, disallowed interstate claim, catastrophe). Optional, more precise wording: "Filing late, Ohio starts your claim the Sunday of the week you file and only backdates it in narrow cases, such as a holiday closure"
- Line 2542: CHANGE. "The two systems aren't automatically linked" is FALSE. ODJFS creates the account automatically.
  Replacement: { headline: "Finish your OhioMeansJobs.com tasks early.", body: "ODJFS creates your OhioMeansJobs.com account automatically when you apply and sends you login details. You must upload a complete, searchable resume by week 4 and finish the Career Profile survey by week 8, or benefits are denied until you do." }
- Line 2546 metaDescription: CHANGE. "Register OhioMeansJobs or benefits are blocked" is not accurate, because registration is automatic.
  Replacement: "Ohio: $600/week base ($842 with dependents), 26 weeks. 1-week wait. File at unemployment.ohio.gov the week you separate. Upload your OhioMeansJobs resume by week 4."
  (The $600/$842 figures were not re-verified in this pass. The FAQ already gives the 2027 amounts.)
- handbookUrl (line 2495): DEAD. https://www.odjfs.state.oh.us/forms/num/JFS22758/pdf/ returns an HTML "Welcome" splash page, not a PDF. I searched ODJFS and dam.assets.ohio.gov and found no current "Worker's Guide to Unemployment" PDF. The only listing is a NASWA archive record. ODJFS appears to have replaced the guide with per-topic policy PDFs and a quick-tips sheet. Options:
  - Recommended: https://dam.assets.ohio.gov/image/upload/jfs.ohio.gov/EBS/Programs%20Rules%20and%20Resources/OUIO/Active_Work_Search_And_Reemployment_Activities.pdf (current, Sept 2025, covers what claimants must do after filing). It is a policy document, not a full handbook.
  - Alternative: https://dam.assets.ohio.gov/image/upload/jfs.ohio.gov/ouio/pdf/QuickTipsAndStepByStepGuide.pdf ("Filing for Unemployment Benefits in Ohio: Quick Tips and Step-By-Step Guide"). It is live and claimant-facing but OUT OF DATE: it says "$280 a week", while the current figure is $352. Don't link it as authoritative without a caveat.
  - A full current Worker's Guide could not be confirmed (UNVERIFIED). If the template allows it, the most cautious choice is the policy PDF above.
- Side note: the documentsNeeded item "OhioMeansJobs account credentials" is fine, since ODJFS sends login credentials.

## OKLAHOMA

Sources:
- OES-339 Claimant Handbook, Rev. 06-3-2026: https://www.oklahoma.gov/content/dam/ok/en/oesc/documents/forms/OES-339.pdf
  - "Claimants must have earned a minimum of $1,500 during their base period and have total wages of one and one-half times their highest quarter."
  - "Claimants must register for a job seeker account on employoklahoma.gov and complete/upload and publish their resume. Failing to publish a resume will stop unemployment benefts from being issued."
  - "The start date of the benefit year, which is the Sunday of the week the claim was filed"
- OESC unemployment page: https://oklahoma.gov/oesc/individuals/unemployment.html ("Earned a minimum of $1,500 from a covered employer during their base period." / "Meet the '1 and 1/2 rule' ... total wages of the base period must be at least one and a half times the amount of wages earned during the highest quarter")
- OAC 240:10-3-23(b) (OESC Title 240 compilation, effective 8.12.24): https://oklahoma.gov/content/dam/ok/en/oesc/documents/policies/Title_240%20-%20effective%208.12.24.pdf : "The effective date of an initial claim ... shall be the first day of the calendar week in which the individual first files the initial claim". I found no backdating provision for late initial claims. 240:10-3-23(c) allows up to 7 days only for good-cause failure to report as directed.

- Line 2566: OK. The handbook says registering, uploading and publishing a resume is required, and failing to publish stops benefits.
- Line 2584: OK. OAC 240:10-3-23(b) makes the claim effective the first day of the week you file, and no backdate provision exists. (OESC's FAQ line "payments will be backdated to the date the claim was filed" refers to approved claims after an issue is resolved, not to late filing.)
- minEarnings (line 2560): CHANGE.
  Replacement: "You must have earned at least $1,500 in your base period, and your total base period wages must be at least one and a half times the wages in your highest quarter."
  Also update eligibility line 2563 to: "You earned at least $1,500 in base period wages, totaling at least one and a half times your highest quarter"
  Caveat: a secondary summary suggests 40 O.S. 2-207 also has an alternative test based on the taxable wage base. I could not fetch the official statute text, so this is UNVERIFIED and should not be added. OESC itself says "Typically, individuals must meet the following criteria".

## OREGON

Sources:
- UI Claimant Handbook UIPUB350 English (0326): https://unemployment.oregon.gov/uploads/docs/UIPUB350-EN.pdf
  - "To receive benefits, you must sign up and register in iMatchSkills®, or your state's labor exchange system, for job search and reemployment activities within 14 days of filing your claim for benefits."
  - "you must register in iMatchSkills and attend an orientation with WorkSource Oregon staff" / "When we process your claim, it creates a partial registration in iMatchSkills if you did not already have a prior registration."
  - Union members and others who meet specific criteria are notified that they are exempt.
  - "New claims are effective the week you file your claim application."
- ORS 657.155(1)(a): https://www.oregonlegislature.gov/bills_laws/ors/ors657.html ("eligible to receive benefits with respect to any week only if ... The individual has registered for work")
- ORS 657.150(2) (same URL): "(A) ... total base year wages of $1,000 or more and have total base year wages equal to or in excess of one and one-half times the wages in the highest quarter of the base year" and "(b) If the individual does not meet the requirements of paragraph (a)(A) ... the individual may qualify for benefits if the individual has worked a minimum of 500 hours in employment subject to this chapter during the base year."
- OAR 471-030-0040 as quoted in Oregon Employment Appeals Board decision 2026-EAB-0354: https://roboprode.emp.state.or.us/eab/decisions/2026/26RAB0354.pdf . The rule says "An initial claim is effective the Sunday of the calendar week in which it is filed." It defines "Backdating" as changing the effective date "to reflect filing in a prior week. Backdating may occur based upon evidence of the individual's documented contact on the prior date with the Employment Department or with any other state Workforce agency". In that case EAB did backdate an initial claim one week because of a documented contact. (The SOS OARD site blocked automated fetch, so the rule text comes from the EAB decision quoting the January 11, 2018 rule version.)

- Line 2642: CHANGE. The requirement is real, but it has a 14-day window.
  Replacement: "You register in iMatchSkills within 14 days of filing your claim, or in your home state's job system if you live outside Oregon"
- Line 2659: CHANGE. "blocks payments" is stronger than OED's wording, and there is a 14-day window.
  Replacement: "Skipping iMatchSkills registration, OED requires you to complete it within 14 days of filing your claim to receive benefits"
- Line 2662: CHANGE. Oregon does allow backdating when you had documented contact with OED in the earlier week.
  Replacement: "Filing late, an Oregon claim starts the Sunday of the week you file, and OED only backdates it if you had documented contact with the department in the earlier week"
- Line 2681: CHANGE. "aren't automatically linked" is FALSE, because filing creates a partial iMatchSkills registration.
  Replacement: { headline: "Finish your iMatchSkills registration within 14 days.", body: "Filing your claim creates a partial iMatchSkills registration, but you must complete it and attend an orientation with WorkSource Oregon staff. OED requires this within 14 days of filing to receive benefits." }
- Extra: "UI Pub" tip (line 2680): CHANGE. This is garbled: UIPUB is OED's publication code (for example UIPUB350, the handbook), not a claim system. OED material I could not fetch calls the old claim system "OCS". News reports the March 4, 2024 switchover, but I did not fetch that on an OED page, so I left the old system's name and the date out.
  Replacement: { headline: "Use Frances Online for your claim.", body: "Oregon unemployment claims are filed and managed in Frances Online at frances.oregon.gov. Bookmark unemployment.oregon.gov for official updates." }
- Extra: minEarnings (line 2636): CHANGE.
  Replacement: "You must have earned at least $1,000 in your base year, with total base year wages of at least one and a half times your highest quarter. If you do not meet that test, you can qualify by working at least 500 hours in the base year."
  Also update eligibility line 2639 to: "You earned at least $1,000 in base year wages and at least one and a half times your highest quarter, or worked at least 500 hours in the base year"

## PENNSYLVANIA

Sources:
- PA UC Handbook UCP-1 REV 11-26: https://www.pa.gov/content/dam/copapwp-pagov/en/dli/documents/uc/ucp-forms/ucp-1.pdf
  - "To receive UC benefits, you must register within 30 days of filing your claim for UC benefits." / "For your registration to be complete, you are required to obtain a Keystone ID and upload/create a resume in the PA CareerLink® system."
  - Exemptions: Shared-Work, approved or TAA training, RESEA week, a written recall date.
  - "Claim Effective Date – The Sunday of the week in which your initial..."
  - Benefit reduction: "UC Law requires a benefit reduction when the balance in the Pennsylvania UC Trust fund is low ... This amount is a percentage of your total benefits which changes year to year. Your Notice of Financial Determination will show you the percentage."
- pa.gov Work Search/Job Registration FAQs: https://www.pa.gov/agencies/dli/resources/for-claimants-workers/benefits-information/using-the-uc-system/claimant-faqs/work-search-job-registration-faqs
  - "All claimants, unless otherwise exempt, are required to complete a job registration with the PA CareerLink® within 30 days of filing an application for UC benefits in order to maintain eligibility."
  - "You can prevent your disqualification by registering on PA CareerLink®. If disqualified, and you register on a Sunday after your denial notice, you become eligible for that week. However, if you register Monday-Saturday after your denial notice, you do not qualify until the following week."
- pa.gov Benefit Guide, Eligibility Information: https://www.pa.gov/agencies/dli/resources/for-claimants-workers/benefits-information/benefit-guide/eligibility-information
  - "A credit week is any calendar week (Sunday through Saturday) within the base year in which an individual earned $116 or more, no matter when paid." / "You are not eligible to receive benefits if you have fewer than 18 credit weeks in the base year."
  - The financial chart's lowest row is HQW 1688-1712, rate $68, qualifying wages $2,718. Top row: "15,388 or more ... 605". The 37% rule is quoted from Section 401(A)(2).
- Form UC-44FR explanation: https://www.pa.gov/content/dam/copapwp-pagov/en/dli/documents/uc/uc-forms/44fr_explanation.pdf ("Dependents Claimed (max of 2)" / "Weekly dependent allowance for 1 dependent is $5. The per-week allowance for two or more dependents is $8.")

- Line 2705: CHANGE. The requirement is real, but it has a 30-day window and exemptions.
  Replacement: "You register with PA CareerLink, including a Keystone ID and a resume, within 30 days of filing, unless you are exempt"
- Line 2723: CHANGE. Payment is not blocked from the start: you have 30 days, then you face disqualification until you register.
  Replacement: "Skipping PA CareerLink registration, if you have not registered with a resume within 30 days of filing you can be disqualified until you do"
- Line 2745: CHANGE.
  Replacement: { headline: "Register on PA CareerLink right away.", body: "Pennsylvania requires you to register on PA CareerLink, with a Keystone ID and a resume, within 30 days of filing unless you are exempt. Miss it and you can be disqualified until you register, so do it the week you file." }
- Extra: "$116 credit week": OK, VERIFIED on the pa.gov Benefit Guide. The $2,718 minimum qualifying wages and the 37% outside-highest-quarter rule are also verified. minEarnings (line 2699) and eligibility lines 2702-2703 can stay as written.
- Extra: FAQ "$605 with dependents" (line 2731): CHANGE. $605 is the top rate before dependents. The dependents allowance is $5 a week for one dependent and $8 for two or more (max 2 counted).
  Replacement: "Pennsylvania's maximum weekly benefit rate is $605, plus a dependents allowance of $5 a week for one dependent or $8 for two or more. A trust fund benefit reduction, shown on your Notice of Financial Determination, can lower what is actually paid."
  (The metaDescription's "3.2% / $585" was not in my scope and was not verified here. The UCP-1 handbook only says the percentage "changes year to year".)

## RHODE ISLAND

Sources:
- DLT "Unemployment Insurance Benefit Rights and Responsibilities", Rev. 11/25: https://dlt.ri.gov/sites/g/files/xkgbur571/files/2025-11/FINAL%20UI%20Benefit%20Rights%20-%20Nov.%202025.pdf
  - "Reemployment: You must be registered with reemployment services. If you live in Rhode Island or are commuting to Rhode Island for work, the Department will register you when you file. All other claimants are required to register with their resident state."
  - "You may also be selected to participate in the mandatory Reemployment Services & Eligibility Assessment (RESEA) program. If selected, attending this appointment will help ensure your benefits continue uninterrupted."
- The current handbookUrl https://dlt.ri.gov/sites/g/files/xkgbur571/files/documents/pdf/ui/UIGuide.pdf is live, but it is only a "Guide to Filing an Unemployment Insurance Claim" question list dated Rev. 6/20. It is not a handbook, and it says nothing about dependency allowance rules or partial-earnings formulas.

- Line 2808: CHANGE. This is WRONG: DLT registers RI residents and commuters automatically when they file. No source says benefits are blocked.
  Replacement: { headline: "Watch for a RESEA appointment.", body: "DLT registers Rhode Island residents and commuters with reemployment services automatically when you file. If you are selected for a Reemployment Services and Eligibility Assessment appointment, attend it so your benefits continue uninterrupted." }
- Related lines that are not in my claims list but have the same error:
  - eligibility line 2768 "You register on EmployRI": change to "You are registered with reemployment services, which DLT does for you when you file if you live or commute to work in Rhode Island"
  - commonMistakes line 2788 "Skipping EmployRI registration": REMOVE the whole item, or replace it with "Missing a RESEA appointment, if DLT selects you, attending keeps your benefits uninterrupted"
- Recommendation: change handbookUrl to the Benefit Rights PDF above (current, Rev. 11/25, downloads directly). Then reword tip line 2809, which claims the guide covers dependency allowance rules and partial-earnings formulas. The Benefit Rights PDF does cover dependency allowance eligibility and the 150% partial-earnings ceiling, but it gives no formulas.
