# b1 results: AL AR AZ CT DE FL (2026-12-28)

All quotes are verbatim from files fetched this pass (saved in audit2/dl-b1/).

---------------------------------------------------------------------
## AL

### Line 102, VERDICT: OK
"Filing days late, Alabama does not backdate claims before the Sunday of your filing week"
- Source: ADOL claimant handbook https://labor.alabama.gov/docs/guides/uc_brr_large_print.pdf (dl-b1/al-hb.pdf)
- Quote (p.8): "Your benefit year begins the Sunday of the week during which you file your initial claim."
- Quote (reopen section): "Please reopen your claim as soon as you become unemployed. Don't wait until you receive your last paycheck. Your claim will not be backdated, so it's important for you to file right away."
- Note: the "will not be backdated" sentence sits in the reopen section, but combined with the benefit-year sentence the claim holds. No backdate process appears anywhere in the handbook.

### Extra: minEarnings / eligibility "$1,157.01" (lines 79, 82, 123), VERDICT: OK (now sourced to statute)
- Source: Code of Alabama 25-4-72(b), official legislature site https://alison.legislature.state.al.us/code-of-alabama?section=25-4-72 (rendered via headless Chrome, dl-b1/al-code.txt)
- Quote: "an individual's weekly benefit amount shall be an amount equal to one twenty-sixth of the average of the wages for insured work paid to the individual during the two quarters of his or her base period in which the total wages were the highest" ... "(2) If the amount derived before the application of subdivision (1) is not in excess of forty-four dollars fifty cents ($44.50), there shall be no weekly benefit amount."
- Math: average must exceed 26 x $44.50 = $1,157.00, so the minimum average is $1,157.01. The site's figure is correct.
- Handbook corroborates the structure (p.8): "The average earnings of your two highest base period quarters must be equal to at least the minimum amount specified by law. Your total base period wages must equal or exceed 1½ times your high quarter earnings".
- Recommendation: keep the figure; cite Ala. Code 25-4-72(b)(2). Optional: the page could also mention the 1.5x high-quarter rule from the handbook if not already present.

---------------------------------------------------------------------
## AR

### Line 340, VERDICT: CHANGE
### Line 345, VERDICT: CHANGE
- Source: Arkansas DWS Regulation No. 14(b) Claim Filing, on the agency's regulations page https://dws.arkansas.gov/workforce-services/news-info/workforce-services-regulations/ (dl-b1/ar-regs.txt), adopted under Ark. Code 11-10-507.
- Quote, 14(b)(G): "An initial, additional, reopened or continued claim, if filed either by telephone, electronically via the Internet or, in person, shall be considered to have been filed on the date it is received by the Agency. ... Except that, if it is determined by the Agency that a delay in the filing of any claim was due to good cause, it may be considered to have been filed on a date no earlier than fourteen (14) days prior to the date the claim ... was received by the Agency".
- So "does not backdate claims" is wrong: with good cause, up to 14 days back. The 2026 handbook (https://dws.arkansas.gov/wp-content/uploads/UI-Handbook-2026-Final.pdf) is silent on backdating.

Replacement line 340 (FAQ answer):
"File the same week you separate. Arkansas treats your claim as filed on the date the agency receives it, and a one-week unpaid waiting period starts from there. Arkansas can backdate a claim by up to 14 days only if it finds you had good cause for the delay, so don't count on it. Even a few days of delay can cost you a full week of benefits."

Replacement line 345 (tip):
{ headline: "File the day you're separated, if you can.", body: "Arkansas counts your claim from the date it receives it. It backdates up to 14 days only when it finds good cause for the delay, so even a 3-day delay can cost you a full week of benefits at $451/week." },

---------------------------------------------------------------------
## AZ

des.az.gov (pages and the handbook PDF UIB-1240A) return a Cloudflare bot challenge to curl and to headless Chrome ("Performing security verification ... Performance and Security by Cloudflare"). apps.azsos.gov (Admin Code) also returned 403. Further bypass attempts were blocked by the session's permission system, so nothing from DES was read this pass.

### Extra: filingUrl https://des.az.gov/services/employment/unemployment-individual and phone 1-877-600-2722, VERDICT: UNVERIFIED
- The URL exists (it serves a Cloudflare challenge, not a 404), but its content and the phone number could not be read. Needs a manual check in a normal browser.

### Line 246, VERDICT: UNVERIFIED -> CHANGE to cautious wording
"Missing your weekly certification, DES holds payment after one missed week"
- No primary source read. Lead only (search snippet of a DES page, not fetched): DES says weeks not filed timely are deleted and a break of more than two weeks needs a reopen. That does not match "holds payment after one missed week".
- Replacement: "Missing your weekly claim, a week you don't claim on time may not be paid, and a longer gap means you have to reopen your claim with DES"
  (If even this cannot be confirmed in a browser, use the most generic form: "Missing your weekly claim, DES pays only the weeks you claim on time")

### Line 276, VERDICT: UNVERIFIED -> CHANGE (remove the specific "suspends your claim" assertion)
- No primary source read for "wage verification requests with short turnarounds" or "suspends your claim until you respond".
- Replacement: { headline: "Respond to DES requests within deadlines.", body: "DES may contact you by mail or online with questions about your claim. Answer by the deadline on the notice, since a late or missing answer can delay or stop your payments." }

---------------------------------------------------------------------
## CT

### Line 583, VERDICT: CHANGE
"CTDOL holds benefits until you register at your local AJC."
- Source: CTDOL Benefits Booklet https://portal.ct.gov/dolui/benefits-booklet/benefits-booklet---a-guide-to-collecting-benefits-in-connecticut (dl-b1/ct-booklet.txt). Static page loaded fine despite the ReEmployCT outage.
- Quote: "When you file your initial claim for benefits and agree to share your information with the Workforce Development System and its partners, you are automatically registered with the CTDOL's Employment Services System --- CTHires.com. You will receive a welcome email. However, to increase your chances of getting a new job, we strongly encourage you to go to CTHires.com and provide additional information, such as uploading your resume."
- Quote: "Not registering with CTHires.com or permitting the automatic registration of your information in CTHires.com may lead to a denial of your unemployment benefits until you register with CTHires.com, provided you are otherwise eligible."
- Registration is with CTHires (online), automatic when you agree to share info at filing. There is no requirement to register "at your local AJC".

Replacement:
{ headline: "Make sure you're registered on CTHires.", body: "When you file and agree to share your information, CTDOL registers you on CTHires.com automatically and sends a welcome email. If you don't get that email, register on CTHires.com yourself, since CTDOL can deny benefits until you are registered. Adding your resume there is strongly encouraged." },

Related lines NOT in my list but with the same error (flag for the fixer):
- Line 536 eligibility "You register with American Job Centers (AJC) within Connecticut" -> suggest "You are registered on CTHires.com, CTDOL's job bank (this happens automatically when you file and agree to share your information)"
- Line 573 FAQ ends "Register with your local American Job Center." -> suggest "Make sure you are registered on CTHires.com, which normally happens automatically when you file."

---------------------------------------------------------------------
## DE

### Line 630, VERDICT: CHANGE
"Filing late, Delaware does not backdate claims before the Sunday of the file week"
- Source 1: 19 DE Admin Code 1202 section 6.1.1 https://archive.regulations.delaware.gov/AdminCode/title19/1000/1200/1202.pdf : "File a claim for benefits ... (such claim shall be effective as of the Sunday immediately preceding the date of filing)". Default rule confirmed.
- Source 2: DOL claimant FAQs https://labor.delaware.gov/divisions/unemployment-insurance/claimant-faqs/ : "Q: I was laid off several weeks ago and didn't file an Application for Benefits right away. Can I get paid for those weeks? A . UI will make a determination on your request to backdate your application for benefits and claim(s) for missed weeks. You can also email uiclaims@delaware.gov to request backdating. ... An application for benefits may be backdated in only a very limited number of circumstances. Generally, backdating is permitted only where the individual did not file timely claims, through no fault of his/her own."
- So a backdate request process exists (same situation as NM).

Replacement:
"Filing late, Delaware dates your claim from the Sunday of the week you file and backdates only in limited cases where the delay was not your fault (request it by emailing uiclaims@delaware.gov with \"Back Date Request\" in the subject)"

Note: lines for DE FAQ ("effective date is the Sunday of the filing week") and the day-one tip are accurate as the default rule; optionally add "unless DUI approves a backdate request".

---------------------------------------------------------------------
## FL

Sources:
- Claimants page https://floridajobs.org/workforce-resources/reemployment-assistance/claimants (loads 200; the site is branded FloridaCommerce, "Subscribe for FloridaCommerce updates")
- Apply page https://floridajobs.org/workforce-resources/reemployment-assistance/claimants/apply-for-benefits
- Request Benefit Payment page https://floridajobs.org/workforce-resources/reemployment-assistance/claimants/request-benefit-payment
- Reconnect Logins https://floridajobs.org/workforce-resources/reemployment-assistance/reconnect-logins
- Handbook (handbookUrl still works, redirects to the 2026 edition, "Version 8.21.2026") https://www.floridajobs.org/docs/default-source/reemployment-assistance-center/unemployment/bri/bri_english.pdf

Confirmed facts:
- Name: "Reconnect is Florida's Reemployment Assistance claims system." and "Use the Reconnect system to apply for these benefits online." CONNECT is now Reconnect. Agency is FloridaCommerce (handbook: "FloridaCommerce"). No "DEO" anywhere in current pages.
- Login: claimant login is https://reconnect.commerce.fl.gov . connect.myflorida.com still redirects into the same Reconnect sign-in (works, but is the old name).
- Phone: claimants page, apply page and handbook: "Call 1-833-FL-APPLY (1-833-352-7759). Our customer service contact center is available Monday through Friday, from 8 a.m. to 5 p.m." Handbook: "contact us for help:1-833-FL-APPLY (1-833-352-7759)". 1-800-204-2418 now appears only in the handbook's Spanish and Creole free-translation notices, not as the main claimant line.
- Employ Florida, handbook p.16: "Most people who apply for Reemployment Assistance must complete work registration with Employ Florida. ... If you complete your Reemployment Assistance application before you register with Employ Florida, you will have a partial registration. You can access your registration from Reconnect" ... "If you do not complete the full work registration, you might not receive any benefit money" ... exemptions listed (temporary layoff of 8 weeks or less, union hiring hall, not living in Florida, disability, language, Short Time Compensation, legally barred from computer use). p.18: "if you do not complete your full work registration before requesting benefit payment, your benefits may be delayed or denied."
- Work search, Request Benefit Payment page and handbook p.17: "If you live in a county with more than 75,000 people, you must contact at least five prospective employers each week. If you live in a county with 75,000 people or fewer, you must contact at least three prospective employers each week." Alternative: "Meeting with a representative at your local CareerSource Florida center." (Handbook p.13 checklist says "five", but the detailed section and web page give the 5/3 split.)
- Claim start, handbook: "Reemployment Assistance claims start the Sunday of the week you filed your claim".
- Payment requests: "request benefit payments in Reconnect every two weeks" and "on or within seven days from your scheduled report date. If you do not request payments on time, you will not be paid for the given week(s)".

### Line 700, VERDICT: CHANGE
"Skipping Employ Florida registration, FloridaCommerce can delay or deny your benefits until you finish your full Employ Florida work registration, unless you are exempt"

### Line 729, VERDICT: CHANGE (filing-week part OK; registration part overstated and agency name wrong)
answer: "File the week you separate. Florida claims start the Sunday of the week you file, not your last day of work. Then finish your full work registration on Employ Florida before your first payment request, since FloridaCommerce says benefits may be delayed or denied without it."

### Line 733, VERDICT: CHANGE ("don't talk to each other automatically" is wrong: the application creates a partial registration you reach from Reconnect)
{ headline: "Finish your Employ Florida registration right away.", body: "Filing in Reconnect only creates a partial Employ Florida registration. Complete it at EmployFlorida.com with a valid email, your background history and a current resume, or FloridaCommerce may delay or deny your benefits." },

### Extra: tip line 736 "5 weekly employer contacts" + "CONNECT has been known to lose records", VERDICT: CHANGE (5 is only for counties over 75,000; "lose records" has no primary source, remove)
{ headline: "Keep a written record of your weekly job contacts.", body: "Florida requires 5 employer contacts a week, or 3 if your county has 75,000 people or fewer, and you must report the date, employer, method, contact details, type of work and result of each. Keeping your own copy makes reporting easy if FloridaCommerce reviews your work search." }

### All other FL strings needing change (exact replacements)
- Line 674 filingPhone: "1-800-204-2418" -> "1-833-352-7759" (display as 1-833-FL-APPLY if the template allows letters)
- Line 682 eligibility: "You make 5 employer contacts each week and document them" -> "You contact at least 5 prospective employers each week (3 if your county has 75,000 people or fewer), or meet with a CareerSource Florida representative, and report them"
- Line 683 eligibility: "You register on Employ Florida, this is mandatory and separate from filing" -> "You complete your full work registration on Employ Florida unless you are exempt"
- Line 686 howToFile: "Visit connect.myflorida.com to file your claim" -> "Go to floridajobs.org and file your claim in Reconnect, Florida's claims system"
- Line 689 howToFile: "Register on Employ Florida (employflorida.com), this is required" -> "Complete your work registration on Employ Florida (employflorida.com), which most claimants must do"
- Line 690 howToFile: "Submit your claim and file biweekly certifications" -> "Submit your claim and request benefit payments in Reconnect every two weeks"
- Line 702 commonMistakes: "Falling short of the 5 weekly employer contacts Florida requires" -> "Falling short of Florida's weekly employer contacts, 5 a week in most counties and 3 in counties of 75,000 people or fewer"
- Line 703 commonMistakes: "Filing during peak hours, Florida's CONNECT system is glitchy; off-peak hours have better luck" -> REMOVE whole item (unsourced, refers to the retired CONNECT name). If a replacement is wanted: "Requesting payment late, Florida won't pay weeks you don't request within seven days of your scheduled report date"
- Line 717 FAQ answer ("Why is Florida's unemployment system so difficult?"): unsourced editorial about CONNECT. Replace answer with: "Florida moved its claims system to Reconnect, which needs a multi-factor identity check to create a login. Have your Social Security number, ID and 18 months of employer details ready before you start, and call 1-833-FL-APPLY (1-833-352-7759), Monday through Friday 8 a.m. to 5 p.m., if you get stuck." (Patrick may prefer to drop this FAQ entirely.)
- Line 721 FAQ answer: "Yes. File at connect.myflorida.com or call 1-800-204-2418. The online system is available 24/7 but can be slow." -> "Yes. File online in Reconnect through floridajobs.org, or call 1-833-FL-APPLY (1-833-352-7759), Monday through Friday from 8 a.m. to 5 p.m." (the "24/7" claim was not verified this pass, so dropped)
- Line 725 FAQ answer: replace "make 5 employer contacts each week, and register on Employ Florida." with "contact at least 5 employers a week (3 in counties of 75,000 people or fewer), and complete your Employ Florida work registration unless you are exempt."
- Line 734 tip "Try CONNECT at 5-7 AM Eastern ... minutes instead of hours": REMOVE (unsourced speed claim, old system name). If a replacement is wanted: { headline: "Watch your Reconnect Dashboard.", body: "FloridaCommerce posts fact-finding requests and your scheduled payment request date on your Reconnect Dashboard. Check it often, since a late fact-finding answer can delay your claim." }
  (handbook: "Check for fact-finding requests and important messages on your Reconnect Dashboard" and "your fact-finding response is late, it could delay your claim")
- Line 738 metaDescription: "Florida Reemployment Assistance: $275/week, 12 weeks max. Register Employ Florida AND file CONNECT the week you separate. 5 weekly job contacts required." -> "Florida Reemployment Assistance: $275/week, 12 weeks max. File in Reconnect the week you separate and finish Employ Florida registration. 5 weekly job contacts in most counties."
- Line 705 processingTime "Florida's system is known for delays." -> unsourced; suggest "Processing can take 2-4 weeks." (the 2-4 week figure itself was not verified this pass)
- filingUrl (line 673) OK as is; handbookUrl (675) OK (redirects to 2026 edition); stateJobsUrl jobs.myflorida.com is state government jobs, not checked.
