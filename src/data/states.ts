export interface StateData {
  name: string;
  slug: string;
  abbreviation: string;
  maxWeeklyBenefit: number;
  maxWeeks: number;
  waitingWeek: boolean;
  filingUrl: string;
  filingPhone: string;
  handbookUrl?: string;
  stateJobsUrl?: string;
  minEarnings: string;
  eligibility: string[];
  howToFile: string[];
  documentsNeeded: string[];
  commonMistakes: string[];
  processingTime: string;
  faq: { question: string; answer: string }[];
  advocacy?: { title: string; url: string; description: string }[];
  tips?: { headline: string; body: string }[];
  /**
   * Programmes this state runs that go BEYOND the federal baseline.
   *
   * The baseline, true in every state, is 26 U.S.C. 3304(a)(8): a state cannot
   * deny benefits because you are in state-approved training, nor deny you on
   * work-search grounds while you are in it. That is universal and lives on
   * /fast-track-careers, not here.
   *
   * Only populate this where a state-specific programme has been CONFIRMED to a
   * primary source. Absence means not confirmed, NOT that the state lacks one,
   * so the rendered copy must never imply "your state does not have this".
   */
  beyondBaseline?: {
    /** Extra weeks of benefits for people in approved training, if any. */
    trainingExtension?: { name: string; detail: string; url?: string };
    /** Self-employment assistance, run by only a handful of states. */
    selfEmployment?: { name: string; detail: string; url?: string };
  };
  // Optional ISO date (YYYY-MM-DD) of the last hand-review for this state.
  // When present, overrides the global LAST_REVIEWED on the AuthorBlock and
  // in JSON-LD dateModified. Leave undefined to fall back to the global date.
  lastReviewedAt?: string;
  /**
   * Temporary notice shown at the top of the state page when the state's own
   * claims system is down or disrupted (e.g. the December 2026 cyberattacks).
   * Everything in it must come from the agency's own outage page, and it must
   * be removed as soon as the agency says normal service is back.
   */
  serviceAlert?: {
    headline: string;
    /** ISO date the alert was last checked against the agency's page. */
    checkedAt: string;
    summary: string;
    /** What claimants can do right now, per the agency. */
    workarounds: string[];
    sourceUrl: string;
    sourceLabel: string;
  };
  // Optional override for the page meta description. When present, replaces
  // the auto-generated template in generateMetadata. Keep under 160 chars.
  metaDescription?: string;
}

// Per-state unemployment data sourced from each state's Department of Labor or workforce agency (2026).
// Each state's eligibility, documents, mistakes, and tips reflect state-specific rules, not generic boilerplate.
export const states: StateData[] = [
  {
    name: "Alabama",
    slug: "alabama",
    abbreviation: "AL",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 275,
    maxWeeks: 14,
    waitingWeek: true,
    filingUrl: "https://adol.alabama.gov/claimants/",
    filingPhone: "1-866-234-5382",
    handbookUrl: "https://labor.alabama.gov/docs/guides/uc_brr_large_print.pdf",
    stateJobsUrl: "https://www.governmentjobs.com/careers/alabama",
    minEarnings: "You must have earned wages in at least two quarters of your base period, with your two highest quarters averaging at least $1,157.01 each.",
    eligibility: [
      "You separated from your Alabama job through no fault of your own, layoffs, closures, and reductions qualify under ADOL rules",
      "You earned at least $1,157.01 on average in your two highest base period quarters",
      "You are physically able to work and available for full-time employment",
      "You complete and document active work search contacts each week you claim benefits",
      "You serve Alabama's one-week unpaid waiting period before paid benefits begin"
    ],
    howToFile: [
      "Visit the Alabama Department of Labor website or call the claims center",
      "Create an account or log in to the online filing system",
      "Provide your Social Security number, driver's license, and employer information",
      "Complete and submit your initial claim",
      "File weekly certifications to continue receiving benefits"
    ],
    documentsNeeded: [
      "Social Security number",
      "Alabama driver's license or state ID number",
      "Name, address, phone, and dates for every employer in the last 18 months",
      "Reason for separation from each Alabama employer (layoff, fired, voluntary quit)",
      "Banking information for direct deposit, the alternative is Alabama's Way2Go debit card"
    ],
    commonMistakes: [
      "Filing days late, Alabama does not backdate claims before the Sunday of your filing week",
      "Missing a weekly certification, ADOL pauses payment after one skipped week",
      "Skipping Alabama Career Center registration, which is required for active claimants",
      "Failing to log work search contacts, ADOL audits work search records randomly"
    ],
    processingTime: "Most claims are processed within 2-3 weeks after filing.",
    faq: [
      {
        question: "How much will I receive in unemployment benefits in Alabama?",
        answer: "Alabama pays up to $275 per week. Your actual amount is calculated as 1/26th of your highest quarter earnings in the base period."
      },
      {
        question: "How long can I receive unemployment benefits in Alabama?",
        answer: "Alabama pays a set number of weeks, from 14 to 20, depending on the state unemployment rate. At current rates that is 14 weeks. Up to 5 more weeks can be added if you are in approved training. Alabama also has a one-week unpaid waiting period before benefits begin."
      },
      {
        question: "Can I file for unemployment online in Alabama?",
        answer: "Yes. The fastest way to file is online through the Alabama Department of Labor website. You can also call 1-866-234-5382."
      },
      {
        question: "Who qualifies for unemployment in Alabama?",
        answer: "You qualify if you separated from your Alabama job through no fault of your own, earned wages in at least two quarters of your base period with the two highest quarters averaging at least $1,157.01 each, and are able and available for full-time Alabama work."
      },
      {
        question: "When should I apply for unemployment in Alabama?",
        answer: "File the same week you separate. Alabama's effective date is the Sunday of the filing week, so waiting even a few days can cost you a week of benefits."
      }
    ],
    tips: [
      { headline: "File the same week you separate.", body: "Your Alabama effective date is the Sunday of the filing week, separation dates earlier than that do not extend coverage backward." },
      { headline: "Pick direct deposit at filing.", body: "Alabama's default Way2Go debit card takes 7-10 days to arrive in the mail. Direct deposit gets you paid a week sooner." },
      { headline: "Log every job contact in writing.", body: "ADOL audits work search activity, and a missing date, employer, or contact method can disqualify the entire week." },
      { headline: "Call ADOL early in the morning.", body: "Hold times stretch mid-day. Calls placed at 8 AM Central time typically reach a representative fastest." }
    ],
    metaDescription: "Alabama: $275/week max, 14 to 20 weeks. 1-week unpaid wait before pay starts. File ADOL portal the week you're laid off. Your start date is your filing week."
  },
  {
    name: "Alaska",
    slug: "alaska",
    abbreviation: "AK",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 470,
    maxWeeks: 26,
    waitingWeek: true,
    filingUrl: "https://my.alaska.gov/",
    filingPhone: "1-907-269-4700",
    handbookUrl: "https://labor.alaska.gov/unemployment/documents/uihandbook.pdf",
    stateJobsUrl: "https://www.governmentjobs.com/careers/alaska",
    minEarnings: "You must have earned at least $2,500 in your base period with wages in at least two quarters.",
    eligibility: [
      "You separated from your Alaska employer through no fault of your own",
      "You earned at least $2,500 across your base period with wages in two or more quarters",
      "You are able and available to accept full-time work in Alaska",
      "You report weekly work search contacts through my.alaska.gov",
      "You serve a one-week unpaid waiting period at the start of the claim"
    ],
    howToFile: [
      "Visit my.alaska.gov and create an account",
      "Navigate to the unemployment insurance section",
      "Provide your personal information and employment history",
      "Submit your initial claim online",
      "File weekly certifications to continue receiving benefits"
    ],
    documentsNeeded: [
      "Social Security number",
      "Alaska driver's license, state ID, or military ID",
      "Names, addresses, and dates for every Alaska employer in the last 18 months",
      "Union local number and dispatch hall, if you work in a union trade",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Filing late, Alaska benefits start the Sunday of your filing week, not your separation date",
      "Underreporting Alaska's seasonal earnings (fishing, tourism, oil), every dollar must be reported",
      "Forgetting to report union hiring hall referrals if you're in a union trade",
      "Letting your address go stale, Alaska mails key benefit notices that affect appeal deadlines"
    ],
    processingTime: "Initial claims typically take 2-4 weeks to process.",
    faq: [
      {
        question: "How much will I receive in unemployment benefits in Alaska?",
        answer: "Alaska pays up to $370 per week for claims filed before January 3, 2027. For new claims filed on or after Sunday, January 3, 2027, the maximum rises to $470 per week and the dependent allowance rises from $24 to $72 per child per week, for up to three children. Your benefit amount depends on your earnings during the base period."
      },
      {
        question: "How long can I receive unemployment benefits in Alaska?",
        answer: "You can receive benefits for up to 26 weeks. There is a one-week waiting period before benefits begin."
      },
      {
        question: "Can I file for unemployment online in Alaska?",
        answer: "Yes. File online at my.alaska.gov or call 1-907-269-4700 for assistance."
      },
      {
        question: "Who qualifies for unemployment in Alaska?",
        answer: "You qualify if you separated from your Alaska job through no fault of your own, earned at least $2,500 in your base period with wages in at least two quarters, and are able and available for full-time Alaska work."
      },
      {
        question: "When should I apply for unemployment in Alaska?",
        answer: "File the same week you separate. Alaska has a one-week unpaid waiting period that starts when you file, so delay only pushes back your first payment."
      }
    ],
    tips: [
      { headline: "Use my.alaska.gov, not paper forms.", body: "Online claims process days faster than mailed paperwork, a meaningful gap when Alaska weather affects mail delivery." },
      { headline: "Report seasonal earnings honestly.", body: "Alaska's UI fund cross-references Department of Fish and Game and Permanent Fund Dividend records, discrepancies trigger overpayment investigations." },
      { headline: "Keep your address current with DOLWD.", body: "Alaska mails monetary determinations and appeal deadlines, missing one letter can cost you the right to appeal a denial." },
      { headline: "Read the Alaska UI Handbook before calling.", body: "It explains the union hiring hall and seasonal industry rules that are unique to Alaska and confuse most first-time claimants." }
    ],
    metaDescription: "Alaska: $470/week max for claims filed since Jan 3 2027, 26 weeks, 1-week wait. File at my.alaska.gov the week you separate. Fishing crew wages may not count toward your base period claim."
  },
  {
    name: "Arizona",
    slug: "arizona",
    abbreviation: "AZ",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 320,
    maxWeeks: 24,
    waitingWeek: true,
    filingUrl: "https://des.az.gov/services/employment/unemployment-individual",
    filingPhone: "1-877-600-2722",
    handbookUrl: "https://des.az.gov/sites/default/files/legacy/dl/UIB-1240A.pdf",
    stateJobsUrl: "https://www.azstatejobs.gov/",
    minEarnings: "You must have earned at least 390 times the Arizona minimum wage in effect when you file in your highest quarter of your base period (about $5,909 at the 2026 minimum wage; the figure rises when the minimum wage does).",
    eligibility: [
      "You lost your Arizona job through no fault of your own, layoffs and reductions qualify, voluntary quits typically don't",
      "You earned at least 390 times the Arizona minimum wage in effect when you file (about $5,909 at the 2026 rate) in your highest base period quarter",
      "You are physically able to work and immediately available for full-time Arizona employment",
      "You complete at least 4 work search activities each week and document them",
      "You serve Arizona's one-week unpaid waiting period before paid benefits begin"
    ],
    howToFile: [
      "Visit the Arizona DES website to file online",
      "Create an account and provide your personal information",
      "Enter your employment history for the past 18 months",
      "Submit your initial claim",
      "File weekly certifications to continue receiving benefits"
    ],
    documentsNeeded: [
      "Social Security number",
      "Arizona driver's license or state ID",
      "Employer details (name, address, phone, dates) for every job in the last 18 months",
      "USCIS alien registration number if you are not a US citizen",
      "Bank account information for direct deposit"
    ],
    commonMistakes: [
      "Filing late, your effective date is the Sunday of the week you file with DES",
      "Falling short of Arizona's required 4 weekly work search activities",
      "Missing your weekly claim, DES pays only the weeks you claim on time",
      "Not reporting earnings from temp or part-time work, even small amounts"
    ],
    processingTime: "Most claims are processed within 2-3 weeks.",
    faq: [
      {
        question: "How much will I receive in unemployment benefits in Arizona?",
        answer: "Arizona pays up to $320 per week. Your benefit amount is 1/25th of your highest quarter wages, up to the maximum."
      },
      {
        question: "How long can I receive unemployment benefits in Arizona?",
        answer: "Arizona pays up to 24 weeks when the state unemployment rate in the prior calendar quarter is below 5 percent, which is the case now, and up to 26 weeks when it is 5 percent or higher. Arizona has a one-week unpaid waiting period."
      },
      {
        question: "Can I file for unemployment online in Arizona?",
        answer: "Yes. File online at des.az.gov or call 1-877-600-2722."
      },
      {
        question: "Who qualifies for unemployment in Arizona?",
        answer: "You qualify if you separated from your Arizona job through no fault of your own, earned at least 390 times the Arizona minimum wage in effect when you file (about $5,909 at the 2026 rate) in your highest quarter of your base period, and meet Arizona's job-search requirement of 4 contacts on 4 separate days each week."
      },
      {
        question: "When should I apply for unemployment in Arizona?",
        answer: "File the same week you separate. Arizona's one-week unpaid waiting period starts from your filing date, so filing late means delayed payments."
      }
    ],
    tips: [
      { headline: "File at des.az.gov within the first week.", body: "Arizona pays from the Sunday of the filing week, not your separation date, so a delayed filing means lost benefits you can't recover." },
      { headline: "Hit all four work search activities weekly.", body: "Arizona's minimum is higher than most states. Falling short on any week disqualifies that week's payment, not just reduces it." },
      { headline: "Keep USCIS documents ready.", body: "Non-citizens with valid work authorization still cannot complete Arizona's DES intake without their alien registration number on hand." },
      { headline: "Respond to DES requests within deadlines.", body: "DES may contact you by mail or online with questions about your claim. Answer by the deadline on the notice, since a late or missing answer can delay or stop your payments." }
    ],
    metaDescription: "Arizona: up to $320/week, 24 weeks, 1-week wait. File DES online the week you're laid off. Benefits date from your filing week, not your last day of work."
  },
  {
    name: "Arkansas",
    slug: "arkansas",
    abbreviation: "AR",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 451,
    maxWeeks: 12,
    waitingWeek: true,
    filingUrl: "https://reemployment.arkansas.gov/unemployment-for-individuals/how-to/apply-for-unemployment-insurance/",
    filingPhone: "1-844-908-2178",
    handbookUrl: "https://dws.arkansas.gov/wp-content/uploads/UI-Handbook-2026-Final.pdf",
    stateJobsUrl: "https://arcareers.arkansas.gov/",
    minEarnings: "You must have wages in at least two quarters of your base period and total base period wages of at least 35 times your weekly benefit amount (the minimum weekly benefit amount is $81).",
    eligibility: [
      "You separated from your Arkansas job through layoff, closure, or reduction in force",
      "You have wages in at least two quarters and total base period wages of at least 35 times your weekly benefit amount",
      "You are able to work and accepting full-time Arkansas employment",
      "You document weekly job search activity through the Arkansas Workforce system",
      "You serve a one-week unpaid waiting period before benefits begin"
    ],
    howToFile: [
      "Visit the Arkansas Division of Reemployment website at reemployment.arkansas.gov",
      "Create an account and file your initial claim online",
      "Provide your employment history and reason for separation",
      "Submit your claim and wait for a determination",
      "File weekly certifications to continue receiving benefits"
    ],
    documentsNeeded: [
      "Social Security number",
      "Arkansas driver's license or state ID",
      "Employer name, address, phone, and dates for the last 18 months of work",
      "Reason for leaving each job, DWS investigates separations marked as 'fired'",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Not filing during the week you separate, Arkansas only pays from your file date forward",
      "Missing weekly certification deadlines, DWS suspends claims after a single missed week",
      "Falling below the minimum work search contacts required each week",
      "Not reporting part-time or contract earnings on your weekly certification"
    ],
    processingTime: "Claims are typically processed within 2-3 weeks.",
    faq: [
      {
        question: "How much will I receive in unemployment benefits in Arkansas?",
        answer: "Arkansas pays up to $451 per week. Your benefit amount is based on your earnings during the base period."
      },
      {
        question: "How long can I receive unemployment benefits in Arkansas?",
        answer: "Arkansas provides benefits for up to 12 weeks, one of the shorter durations in the country."
      },
      {
        question: "Can I file for unemployment online in Arkansas?",
        answer: "Yes. File online at the Arkansas DWS website or call 1-844-908-2178."
      },
      {
        question: "Who qualifies for unemployment in Arkansas?",
        answer: "You qualify if you separated from your Arkansas job through a layoff, closure, or reduction in force, have wages in at least two quarters and total base period wages of at least 35 times your weekly benefit amount, are able to work and accepting full-time Arkansas employment, and document weekly job search activity through the Arkansas Workforce system."
      },
      {
        question: "When should I apply for unemployment in Arkansas?",
        answer: "File the same week you separate. Arkansas treats your claim as filed on the date the agency receives it, and a one-week unpaid waiting period starts from there. Arkansas can backdate a claim by up to 14 days only if it finds you had good cause for the delay, so don't count on it. Even a few days of delay can cost you a full week of benefits."
      }
    ],
    tips: [
      { headline: "Plan for only 12 weeks of benefits.", body: "Arkansas has one of the shortest durations in the country, start your job search aggressively from week one, not week six." },
      { headline: "File the day you're separated, if you can.", body: "Arkansas counts your claim from the date it receives it. It backdates up to 14 days only when it finds good cause for the delay, so even a 3-day delay can cost you a full week of benefits at $451/week." },
      { headline: "Track weekly job contacts on paper too.", body: "DWS audits work search records and the online portal occasionally loses entries, keep a backup log with date, employer, and method." },
      { headline: "Read the Arkansas UI Handbook.", body: "The Division of Reemployment's claimant handbook explains the monetary requirements, the 12-week maximum, and weekly certification in plain language." }
    ],
    metaDescription: "Arkansas: $451/week max but only 12 weeks total. One of the shortest caps in the U.S. 1-week wait. File DWS the week you're laid off."
  },
  {
    name: "California",
    slug: "california",
    abbreviation: "CA",
    maxWeeklyBenefit: 450,
    maxWeeks: 26,
    waitingWeek: true,
    beyondBaseline: {
      trainingExtension: {
        name: "California Training Benefits",
        detail:
          "California can extend you to 52 total weeks of payments, roughly 26 extra. The binding deadline is the inquiry: ask before the 16th week of benefit payments to protect the extension. You cannot be approved in advance, so you tell them early, enrol, then report the start date in the week it happens. Training through WIOA, the state provider list, a union, an employer or an apprenticeship is pre-blessed; self-arranged training has a stiffer test. One extension per claim.",
        url: "https://edd.ca.gov/en/unemployment/qualifying_for_a_training_extension/",
      },
    },
    filingUrl: "https://edd.ca.gov/unemployment/",
    filingPhone: "1-800-300-5616",
    handbookUrl: "https://edd.ca.gov/siteassets/files/pdf_pub_ctr/de1275a.pdf",
    stateJobsUrl: "https://calcareers.ca.gov/",
    minEarnings: "You must have earned at least $1,300 in your highest quarter, or $900 in your highest quarter with total base period earnings at least 1.25 times your highest quarter.",
    eligibility: [
      "You separated from your California job through no fault of your own, layoffs and reductions qualify under EDD rules",
      "You earned at least $1,300 in your highest base period quarter, or meet the alternative $900 threshold with sufficient total wages",
      "You are physically able to work and immediately available for California employment",
      "You actively search for work each week and can document the contacts",
      "You are a US citizen or legally authorized to work in the United States"
    ],
    howToFile: [
      "Visit the California EDD website and select 'File a UI Claim'",
      "Create a Benefit Programs Online (BPO) account",
      "Complete the online application with your personal and employment information",
      "Submit your claim, your start date is the Sunday of the week you file",
      "Certify for benefits every two weeks to continue receiving payments"
    ],
    documentsNeeded: [
      "Social Security number",
      "California driver's license or state ID number",
      "Last employer's name, address, phone, and dates of employment",
      "Information for all employers in the last 18 months",
      "USCIS alien registration number if you are not a US citizen",
      "Banking information for direct deposit, or you'll receive an EDD-issued debit card via Money Network"
    ],
    commonMistakes: [
      "Waiting to file, your claim starts the week you file, not when you lost your job",
      "Skipping the biweekly certification, EDD requires certification every two weeks, not weekly",
      "Forgetting to report any earnings, even small freelance amounts",
      "Not keeping records of your job search contacts, EDD audits them",
      "Ignoring EDD correspondence, respond to all requests within the printed deadlines"
    ],
    processingTime: "Standard processing takes 2-3 weeks. If your claim requires an interview or review, it may take longer.",
    faq: [
      {
        question: "How much will I receive in unemployment benefits in California?",
        answer: "California pays between $40 and $450 per week. Your weekly benefit amount is based on the wages in the highest-earning quarter of your base period, up to the maximum."
      },
      {
        question: "How long can I receive unemployment benefits in California?",
        answer: "You can receive benefits for up to 26 weeks. There is a 7-day unpaid waiting period at the start of your claim."
      },
      {
        question: "Can I file for unemployment online in California?",
        answer: "Yes. The fastest way is online through the EDD's Benefit Programs Online at edd.ca.gov. You can also call 1-800-300-5616, though wait times can be long."
      },
      {
        question: "What if I was fired, can I still get unemployment in California?",
        answer: "It depends. If you were fired for misconduct, you may be disqualified. If you were let go for performance reasons or a business decision, you likely still qualify. EDD will investigate and make a determination."
      },
      {
        question: "Who qualifies for unemployment in California?",
        answer: "You qualify if you separated from your California job through no fault of your own, which includes layoffs and reductions under EDD rules, earned at least $1,300 in your highest base period quarter or meet the alternative $900 threshold with sufficient total wages, are physically able and immediately available for California work, and are a US citizen or legally authorized to work in the United States."
      },
      {
        question: "When should I apply for unemployment in California?",
        answer: "File the same week you separate. Your claim starts the Sunday of the week you file, not the day you lost your job, and a seven-day unpaid waiting period begins then, so filing late only pushes back your first payment."
      }
    ],
    tips: [
      { headline: "Set up direct deposit before your first payment.", body: "EDD's default is the Money Network debit card, which can take 7-10 days to arrive. Direct deposit shaves a week off your first payment timeline." },
      { headline: "Certify every two weeks, not every week.", body: "California is one of the few states that uses biweekly certification. Many first-time claimants miss this and lose payments." },
      { headline: "Use UI Online from a desktop browser.", body: "The mobile EDD experience is unstable, long forms time out and lose your work. A laptop session is the safest way to certify." },
      { headline: "Respond to every EDD letter immediately.", body: "EDD frequently mails 'request for additional information' notices with 10-day deadlines. Missing one suspends your claim until the response is processed." }
    ],
    metaDescription: "California EDD: $450/week max, 26 weeks, 1-week wait. File edd.ca.gov the week you're laid off. Many first denials are reversible. File an appeal if rejected."
  },
  {
    name: "Colorado",
    slug: "colorado",
    abbreviation: "CO",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 884,
    maxWeeks: 26,
    waitingWeek: true,
    filingUrl: "https://cdle.colorado.gov/unemployment",
    filingPhone: "1-303-318-9000",
    handbookUrl: "https://cdle.colorado.gov/unemployment/ui-claimant-guide",
    stateJobsUrl: "https://careers.colorado.gov/",
    minEarnings: "You must have earned at least $2,500 in wages during your base period.",
    eligibility: [
      "You separated from a Colorado employer through no fault of your own",
      "You earned at least $2,500 in covered wages during your base period",
      "You are physically able and immediately available to work full-time",
      "You complete and report work search activities every week through MyUI+ (CDLE recommends at least 3 to 5)",
      "You register with your local Colorado Workforce Center"
    ],
    howToFile: [
      "Visit MyUI+ at coloradoui.gov to file your claim online",
      "Create an account with your personal information",
      "Provide details about your employment history",
      "Submit your initial claim",
      "Request payment every week to continue benefits"
    ],
    documentsNeeded: [
      "Social Security number",
      "Colorado driver's license or state ID",
      "Employer names, addresses, and dates of employment for past 18 months",
      "Reason for separation from each Colorado employer",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Forgetting to 'request payment' weekly, Colorado uses this term, not 'certify'",
      "Skipping the local Colorado Workforce Center registration",
      "Not keeping records of your work search activities, CDLE can verify them for up to two years after your claim starts",
      "Failing to report any earnings, including 1099 work"
    ],
    processingTime: "Most claims are processed within 1-2 weeks.",
    faq: [
      {
        question: "How much will I receive in unemployment benefits in Colorado?",
        answer: "Colorado pays up to $884 per week. Your benefit amount is 60% of your average weekly wage, up to the maximum."
      },
      {
        question: "How long can I receive unemployment benefits in Colorado?",
        answer: "You can receive benefits for up to 26 weeks."
      },
      {
        question: "Can I file for unemployment online in Colorado?",
        answer: "Yes. File online at coloradoui.gov or call 1-303-318-9000."
      },
      {
        question: "Who qualifies for unemployment in Colorado?",
        answer: "You qualify if you separated from a Colorado employer through no fault of your own, earned at least $2,500 in covered wages during your base period, are physically able and immediately available to work full-time, complete and report weekly work search activities through MyUI+ (CDLE recommends 3 to 5 a week)."
      },
      {
        question: "When should I apply for unemployment in Colorado?",
        answer: "File the same week you separate. By law, the first week of any Colorado claim is an unpaid waiting week (CDLE cannot pay benefits for it), so filing sooner starts that week sooner. You must still request payment every week, including the waiting week."
      }
    ],
    tips: [
      { headline: "Use 'request payment', not 'certify'.", body: "Colorado's MyUI+ portal phrases the weekly action as 'request payment.' Looking for 'certify' will leave you confused on the dashboard." },
      { headline: "Log 3 to 5 work search activities every week.", body: "CDLE recommends at least 3 to 5 work search activities a week and can verify what you report at any time up to two years after your claim starts. Keep a record of every one." },
      { headline: "Colorado's first week is an unpaid waiting week, so file the day you separate.", body: "By law, CDLE cannot pay benefits for the first week of your claim. You still must request payment for it. Filing the day you separate starts the waiting week sooner, so your first paid week comes sooner." },
      { headline: "Register at your local Workforce Center early.", body: "Colorado verifies your in-person or online workforce center registration before releasing benefits, do it the same week you file." }
    ],
    metaDescription: "Colorado: $884/week max, 26 weeks, 1-week wait. File MyUI+ the week you separate. Log your work search activities every week in MyUI+."
  },
  {
    name: "Connecticut",
    slug: "connecticut",
    abbreviation: "CT",
    lastReviewedAt: "2026-12-28",
    serviceAlert: {
      headline: "ReEmployCT is offline after a cyberattack",
      checkedAt: "2026-12-28",
      summary: "The Connecticut Department of Labor shut down ReEmployCT on December 13, 2026 during a cyberattack. It is not accepting new claims or weekly certifications online, and CTDOL has not announced a date for it to come back. CTDOL says eligible filers are receiving benefits for the days the system was down.",
      workarounds: [
        "If you already have a claim, you can file your weekly certification by phone through the CTDOL Consumer Contact Center. You can also file by phone if you paused a claim and did not work during the paused weeks.",
        "New filers cannot file yet, online or by phone. CTDOL asks new filers not to call the contact center to file; watch its recovery page for the relaunch date.",
        "CTDOL says payments for eligible phone filers began December 28 and take 3 to 4 days to reach your account.",
        "Watch for scams. CTDOL only calls from (203) 941-6868, (860) 967-0493 or (800) 956-3294, and never does claims work by text or social media. If your information was exposed, CTDOL will mail you a letter about free credit monitoring.",
      ],
      sourceUrl: "https://portal.ct.gov/dol/knowledge-base/articles/reemployct-cyberattack-recovery",
      sourceLabel: "CTDOL ReEmployCT Cyberattack Recovery page",
    },
    maxWeeklyBenefit: 721,
    maxWeeks: 26,
    waitingWeek: false,
    filingUrl: "https://reemployct.dol.ct.gov/",
    filingPhone: "1-800-956-3294",
    handbookUrl: "https://portal.ct.gov/dolui/benefits-booklet/benefits-booklet---a-guide-to-collecting-benefits-in-connecticut",
    stateJobsUrl: "https://www.jobapscloud.com/CT/",
    minEarnings: "You must have earned at least $1,760 in total base period wages (40 times the minimum weekly benefit rate).",
    eligibility: [
      "You separated from your Connecticut job through no fault of your own",
      "You earned at least $1,760 across your base period (40 times the minimum weekly rate)",
      "You are physically able and available for full-time Connecticut work",
      "You complete at least 3 work search activities every week, at least 1 of them an employer contact, and report them to CTDOL",
      "You are registered on CTHires.com, CTDOL's job bank (this happens automatically when you file and agree to share your information)"
    ],
    howToFile: [
      "Visit the Connecticut DOL website to file online",
      "Provide your personal and employment information",
      "Submit your initial claim",
      "File weekly certifications to continue receiving benefits"
    ],
    documentsNeeded: [
      "Social Security number",
      "Connecticut driver's license or state ID",
      "Employer details for every job in the past 18 months",
      "Severance agreement, if any, Connecticut treats some severance as disqualifying earnings",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Missing the weekly certification, CTDOL stops payment after one skipped week",
      "Not reporting severance pay, Connecticut may deny benefits during weeks covered by severance",
      "Failing to register with the local American Job Center",
      "Underreporting freelance income, CTDOL cross-checks 1099 records"
    ],
    processingTime: "Claims are typically processed within 2-3 weeks.",
    faq: [
      {
        question: "How much will I receive in unemployment benefits in Connecticut?",
        answer: "Connecticut pays up to $721 per week. Your benefit amount depends on your base period earnings."
      },
      {
        question: "Is there a waiting week in Connecticut?",
        answer: "No. Connecticut does not require an unpaid waiting week, you can receive benefits starting from your first eligible week."
      },
      {
        question: "Can I file for unemployment online in Connecticut?",
        answer: "Yes. File online through ReEmployCT at reemployct.dol.ct.gov or call 1-800-956-3294."
      },
      {
        question: "Who qualifies for unemployment in Connecticut?",
        answer: "You qualify if you separated from your Connecticut job through no fault of your own, earned at least $1,760 across your base period, are physically able and available for full-time work, and complete at least 3 work search activities every week, at least 1 of them an employer contact. Make sure you are registered on CTHires.com, which normally happens automatically when you file."
      },
      {
        question: "When should I apply for unemployment in Connecticut?",
        answer: "File the same week you separate. Connecticut has no waiting week, so every delayed day is a lost benefit day. File 24/7 through ReEmployCT at reemployct.dol.ct.gov."
      }
    ],
    tips: [
      { headline: "Report severance honestly.", body: "Connecticut treats severance as disqualifying income for the weeks it covers. Reporting it correctly prevents an overpayment that you'll be forced to repay later." },
      { headline: "No waiting week, file immediately.", body: "Connecticut pays from your first eligible week, unlike most states. A delayed filing is pure money lost." },
      { headline: "Make sure you're registered on CTHires.", body: "When you file and agree to share your information, CTDOL registers you on CTHires.com automatically and sends a welcome email. If you don't get that email, register on CTHires.com yourself, since CTDOL can deny benefits until you are registered. Adding your resume there is strongly encouraged." },
      { headline: "Use a desktop browser for ReEmployCT.", body: "Connecticut files through ReEmployCT at reemployct.dol.ct.gov. Mobile sessions can time out mid-application, so a desktop browser is more reliable." }
    ],
    metaDescription: "Connecticut: $721/week max (frozen through Oct 2028), 26 weeks, no waiting week. File ReEmployCT at reemployct.dol.ct.gov the week you separate."
  },
  {
    name: "Delaware",
    slug: "delaware",
    abbreviation: "DE",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 450,
    maxWeeks: 26,
    waitingWeek: false,
    beyondBaseline: {
      selfEmployment: {
        name: "Self-Employment Assistance Program",
        detail:
          "Delaware has self-employment assistance in law under 19 Del. C. section 3328, and the US Department of Labor lists it as active. You would draw your existing benefits while working full time on a business, with work search waived and business income not treated as disqualifying. It adds no extra weeks. One honest warning: Delaware publishes nothing about this programme anywhere on its website, so there is no page to point you to. Phone the Division of Unemployment Insurance and ask about the self-employment assistance allowance, citing the statute.",
      },
    },
    filingUrl: "https://uics.delawareworks.com/",
    filingPhone: "1-302-761-8446",
    handbookUrl: "https://laborfiles.delaware.gov/main/dui/handbook/UI%20Claimant%20Handbook.pdf",
    stateJobsUrl: "https://statejobs.delaware.gov/",
    minEarnings: "Your weekly benefit rate is 1/46 of your wages in your two highest base period quarters, and your total base period wages must be at least 36 times your weekly benefit rate.",
    eligibility: [
      "You separated from your Delaware job through no fault of your own",
      "You have total base period wages of at least 36 times your weekly benefit rate",
      "Your total base period wages are at least 36 times your calculated weekly benefit",
      "You are able and available for full-time Delaware employment",
      "You complete weekly work search activities and document them"
    ],
    howToFile: [
      "Visit uics.delawareworks.com to file online",
      "Create an account and provide personal information",
      "Enter employment history and reason for separation",
      "Submit your initial claim",
      "File weekly certifications"
    ],
    documentsNeeded: [
      "Social Security number",
      "Delaware driver's license or state ID",
      "Employer name, address, phone, and dates for the past 18 months",
      "Reason for separation from each Delaware employer",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Filing late, Delaware dates your claim from the Sunday of the week you file and backdates only in limited cases where the delay was not your fault (request it by emailing uiclaims@delaware.gov)",
      "Missing a weekly certification, DUI pauses claims after one skipped week",
      "Failing to make required weekly job contacts",
      "Not reporting earnings from temp or part-time work"
    ],
    processingTime: "Most claims are processed within 2-4 weeks.",
    faq: [
      {
        question: "How much will I receive in unemployment benefits in Delaware?",
        answer: "Delaware pays up to $450 per week. Your benefit amount depends on your base period earnings."
      },
      {
        question: "How long can I receive unemployment benefits in Delaware?",
        answer: "You can receive benefits for up to 26 weeks."
      },
      {
        question: "Can I file for unemployment online in Delaware?",
        answer: "Yes. File online at uics.delawareworks.com or call 1-302-761-8446."
      },
      {
        question: "Who qualifies for unemployment in Delaware?",
        answer: "You qualify if you separated from your Delaware job through no fault of your own, have total base period wages of at least 36 times your calculated weekly benefit rate, are able and available for full-time work, and complete weekly work search activities."
      },
      {
        question: "When should I apply for unemployment in Delaware?",
        answer: "File the same week you separate. Delaware's effective date is the Sunday of the filing week, so waiting even a few days can cost you a full week of benefits. File online at uics.delawareworks.com or call 1-302-761-8446."
      }
    ],
    tips: [
      { headline: "File at uics.delawareworks.com on day one.", body: "Delaware's effective date is the Sunday of your filing week. Even a 2-day delay can mean a full week of benefits unrecovered." },
      { headline: "Read the DUI Claimant Handbook before calling.", body: "Delaware's call center is small and hold times are long, the handbook answers most first-time questions in writing." },
      { headline: "Document every employer contact.", body: "Delaware requires written records of weekly work search activity. DUI audits randomly and a missing entry disqualifies the week." },
      { headline: "Watch the mail for monetary determinations.", body: "Delaware mails the determination of your weekly benefit amount, the appeal window starts the date of the letter, not the date you receive it." }
    ],
    metaDescription: "Delaware: $450/week max, 26 weeks, no waiting week. File uics.delawareworks.com the week you separate. Benefits date from Sunday of your filing week."
  },
  {
    name: "Florida",
    slug: "florida",
    abbreviation: "FL",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 275,
    maxWeeks: 12,
    waitingWeek: true,
    filingUrl: "https://floridajobs.org/workforce-resources/reemployment-assistance/claimants",
    filingPhone: "1-833-352-7759",
    handbookUrl: "https://www.floridajobs.org/docs/default-source/reemployment-assistance-center/unemployment/bri/bri_english.pdf",
    stateJobsUrl: "https://jobs.myflorida.com/",
    minEarnings: "You must have earned at least $3,400 in your base period with wages in at least two quarters.",
    eligibility: [
      "You separated from your Florida job through no fault of your own, Florida calls UI 'Reemployment Assistance'",
      "You earned at least $3,400 in your base period with wages in two or more quarters",
      "You are able and immediately available for full-time Florida work",
      "You contact at least 5 prospective employers each week (3 if your county has 75,000 people or fewer), or meet with a CareerSource Florida representative, and report them",
      "You complete your full work registration on Employ Florida unless you are exempt"
    ],
    howToFile: [
      "Go to floridajobs.org and file your claim in Reconnect, Florida's claims system",
      "Create an account and provide personal information",
      "Enter your employment history for the past 18 months",
      "Complete your work registration on Employ Florida (employflorida.com), which most claimants must do",
      "Submit your claim and request benefit payments in Reconnect every two weeks"
    ],
    documentsNeeded: [
      "Social Security number",
      "Florida driver's license or state ID",
      "Employer names, addresses, phone numbers, and dates of employment",
      "USCIS alien registration number if you are not a US citizen",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Skipping Employ Florida registration, FloridaCommerce can delay or deny your benefits until you finish your full work registration, unless you are exempt",
      "Requesting payment late, Florida won't pay weeks you don't request within seven days of your scheduled report date",
      "Falling short of Florida's weekly employer contacts, 5 a week in most counties and 3 in counties of 75,000 people or fewer"
    ],
    processingTime: "Processing can take 2-4 weeks.",
    faq: [
      {
        question: "How much will I receive in unemployment benefits in Florida?",
        answer: "Florida pays up to $275 per week, one of the lowest maximums in the country."
      },
      {
        question: "How long can I receive unemployment benefits in Florida?",
        answer: "Florida provides benefits for only 12 weeks, tied for the shortest duration of any state."
      },
      {
        question: "What do I need to file for unemployment in Florida?",
        answer: "Florida moved its claims system to Reconnect, which needs a multi-factor identity check to create a login. Have your Social Security number, ID and 18 months of employer details ready before you start, and call 1-833-FL-APPLY (1-833-352-7759), Monday through Friday 8 a.m. to 5 p.m., if you get stuck."
      },
      {
        question: "Can I file for unemployment online in Florida?",
        answer: "Yes. File online in Reconnect through floridajobs.org, or call 1-833-FL-APPLY (1-833-352-7759), Monday through Friday from 8 a.m. to 5 p.m."
      },
      {
        question: "Who qualifies for unemployment in Florida?",
        answer: "You qualify if you separated from your Florida job through no fault of your own, earned at least $3,400 in your base period across at least two quarters, are able and immediately available for full-time work, contact at least 5 employers a week (3 in counties of 75,000 people or fewer), and complete your Employ Florida work registration unless you are exempt."
      },
      {
        question: "When should I apply for unemployment in Florida?",
        answer: "File the week you separate. Florida claims start the Sunday of the week you file, not your last day of work. Then finish your full work registration on Employ Florida before your first payment request, since FloridaCommerce says benefits may be delayed or denied without it."
      }
    ],
    tips: [
      { headline: "Finish your Employ Florida registration right away.", body: "Filing in Reconnect only creates a partial Employ Florida registration. Complete it at EmployFlorida.com with a valid email, your background history and a current resume, or FloridaCommerce may delay or deny your benefits." },
      { headline: "Watch your Reconnect Dashboard.", body: "FloridaCommerce posts fact-finding requests and your scheduled payment request date on your Reconnect Dashboard. Check it often, since a late fact-finding answer can delay your claim." },
      { headline: "Plan your finances for 12 weeks max.", body: "Florida is tied for the shortest duration in the country, so start your job search aggressively from week one." },
      { headline: "Keep a written record of your weekly job contacts.", body: "Florida requires 5 employer contacts a week, or 3 if your county has 75,000 people or fewer, and you must report the date, employer, method, contact details, type of work and result of each. Keeping your own copy makes reporting easy if FloridaCommerce reviews your work search." }
    ],
    metaDescription: "Florida Reemployment Assistance: $275/week, 12 weeks max. File in Reconnect the week you separate and finish Employ Florida registration. 5 weekly job contacts in most counties."
  },
  {
    name: "Georgia",
    slug: "georgia",
    abbreviation: "GA",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 365,
    maxWeeks: 14,
    waitingWeek: false,
    filingUrl: "https://dol.georgia.gov/file-unemployment-insurance-claim",
    filingPhone: "1-877-709-8185",
    handbookUrl: "https://dol.georgia.gov/document/unemployment-benefits/ui-claimant-handbook/download",
    stateJobsUrl: "https://careers.georgia.gov/",
    minEarnings: "You must have earned at least $1,134 in your two highest base period quarters combined, with wages in at least two quarters and total base period wages of at least 1.5 times your highest quarter.",
    eligibility: [
      "You separated from your Georgia job through no fault of your own",
      "You earned at least $1,134 across your two highest base period quarters, with earnings in two or more quarters",
      "You are physically able to work and available for full-time Georgia employment",
      "You complete and report weekly work search activities through the MyUI Claimant Portal",
    ],
    howToFile: [
      "Visit the Georgia DOL website to file online",
      "Create a MyUI Claimant Portal account",
      "Enter your personal and employment information",
      "Submit your initial claim",
      "File weekly certifications"
    ],
    documentsNeeded: [
      "Social Security number",
      "Georgia driver's license or state ID",
      "Employer names, addresses, and dates for the past 18 months",
      "Most recent pay stubs for wage verification",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Filing days after separation, Georgia does not backdate before the Sunday of your file week",
      "Missing weekly certifications through MyUI Claimant Portal",
      "Forgetting to report any wages or 1099 income earned during the week"
    ],
    processingTime: "Claims are typically processed within 2-3 weeks.",
    faq: [
      {
        question: "How much will I receive in unemployment benefits in Georgia?",
        answer: "Georgia pays up to $365 per week. Your benefit amount is based on your base period earnings."
      },
      {
        question: "How long can I receive unemployment benefits in Georgia?",
        answer: "Georgia provides benefits for up to 14 weeks."
      },
      {
        question: "Can I file for unemployment online in Georgia?",
        answer: "Yes. File at the Georgia DOL website or call 1-877-709-8185."
      },
      {
        question: "Who qualifies for unemployment in Georgia?",
        answer: "You qualify if you separated from your Georgia job through no fault of your own, earned at least $1,134 across your two highest base period quarters with wages in two or more quarters, and are physically able and available for full-time Georgia work."
      },
      {
        question: "When should I apply for unemployment in Georgia?",
        answer: "File the same week you separate. Georgia does not backdate claims before the Sunday of your filing week, so waiting even a few days can cost you a full week of benefits. File online through the Georgia DOL website or call 1-877-709-8185."
      }
    ],
    tips: [
      { headline: "Plan finances around 14 weeks of benefits.", body: "Georgia's duration is shorter than most states. Stretch the runway by minimizing fixed costs immediately, not in week 10." },
      { headline: "Keep the MyUI Claimant Portal as your single source of truth.", body: "GDOL communicates almost exclusively through the portal, check it daily, not weekly, to avoid missing requests." },
      { headline: "File during off-peak hours.", body: "GDOL's online system has had outages during peak filing periods. Early morning or late evening filings are most reliable." }
    ],
    metaDescription: "Georgia: $365/week max, 14 weeks, no waiting week. File GDOL the week you're laid off. Register with WorkSource Georgia and log 3 work search activities a week."
  },
  {
    name: "Hawaii",
    slug: "hawaii",
    abbreviation: "HI",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 905,
    maxWeeks: 26,
    waitingWeek: true,
    metaDescription: "Hawaii: $905/week max, 26 weeks, 1-week wait. File huiclaims.hawaii.gov the week you separate. Hawaii residents are registered with HireNet Hawaii automatically.",
    filingUrl: "https://huiclaims.hawaii.gov/",
    filingPhone: "1-808-762-5752",
    handbookUrl: "https://labor.hawaii.gov/ui/files/2026/01/DLIR-UI-Claimant-Handbook-Rev1.26-with-BABEL.pdf",
    stateJobsUrl: "https://www.governmentjobs.com/careers/hawaii",
    minEarnings: "You must have wages in at least two quarters of your base period and total base period wages of at least 26 times your weekly benefit amount. Hawaii does not set a separate highest-quarter dollar minimum.",
    eligibility: [
      "You separated from your Hawaii employer through no fault of your own",
      "You have wages in at least two base period quarters and total base period wages of at least 26 times your weekly benefit amount",
      "You are able and available to accept full-time work in Hawaii",
      "You complete weekly work search activity and report it to DLIR",
      "You serve a one-week unpaid waiting period before paid benefits begin"
    ],
    howToFile: [
      "Visit huiclaims.hawaii.gov to file online",
      "Create an account and enter your personal information",
      "Provide employment history details",
      "Submit your initial claim",
      "File biweekly claims, answering for each week separately"
    ],
    documentsNeeded: [
      "Social Security number",
      "Hawaii driver's license or state ID",
      "Employer details for every job in the last 18 months",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Filing late, Hawaii pays from the Sunday of your file week, not your separation date",
      "Missing your biweekly claim on huiclaims.hawaii.gov",
      "Ignoring your work search, Hawaii requires an active job search every week you claim, and automatic HireNet Hawaii registration does not count as a search",
      "Underreporting earnings from Hawaii's high-tip industries (hospitality, restaurants)"
    ],
    processingTime: "Claims are typically processed within 2-3 weeks.",
    faq: [
      {
        question: "How much will I receive in unemployment benefits in Hawaii?",
        answer: "Hawaii pays up to $868 per week for claims filed in 2026 and up to $905 per week for claims filed in 2027, one of the highest in the nation."
      },
      {
        question: "How long can I receive unemployment benefits in Hawaii?",
        answer: "You can receive benefits for up to 26 weeks."
      },
      {
        question: "Can I file for unemployment online in Hawaii?",
        answer: "Yes. File at huiclaims.hawaii.gov or call 1-808-762-5752."
      },
      {
        question: "Who qualifies for unemployment in Hawaii?",
        answer: "You qualify if you separated from your Hawaii employer through no fault of your own, have wages in at least two base period quarters with total base period wages of at least 26 times your weekly benefit amount, and are able and available to accept full-time work in Hawaii."
      },
      {
        question: "When should I apply for unemployment in Hawaii?",
        answer: "File the same week you separate from your employer. Hawaii pays from the Sunday of the week you file, not your separation date. Waiting even a few days means losing that week of benefits."
      }
    ],
    tips: [
      { headline: "Use HireNet Hawaii for your job search.", body: "DLIR registers Hawaii residents with HireNet Hawaii automatically when you file. If you live in another state, you must register with the job service where you live, and union members need their union to send Form UC-226 within 7 days of filing." },
      { headline: "Report all tips and gratuities.", body: "Hawaii's UI fund cross-references restaurant and hotel earnings. Underreporting tip income triggers fraud investigations." },
      { headline: "Use a strong internet connection for huiclaims.hawaii.gov.", body: "Hawaii's UI portal can time out on slow connections, and the session won't save your work, wifi or wired is safer than mobile data." },
      { headline: "Watch for DLIR mailings.", body: "Hawaii sends critical determinations and appeal notices by mail. Missing one can mean missing a 10-day appeal window." }
    ]
  },
  {
    name: "Idaho",
    slug: "idaho",
    abbreviation: "ID",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 624,
    maxWeeks: 26,
    waitingWeek: true,
    beyondBaseline: {
      trainingExtension: {
        name: "Training extension benefits",
        detail:
          "Idaho law provides up to 26 times your average weekly benefit amount under Idaho Code section 72-1366(22). You must have exhausted regular and extended benefits and be enrolled in department-approved or WIOA training. If the department finds you were separated from a declining occupation, the training must prepare you for a high demand one. Not advertised on Idaho's claimant pages, so ask by name.",
        url: "https://legislature.idaho.gov/statutesrules/idstat/Title72/T72CH13/SECT72-1366/",
      },
    },
    metaDescription: "Idaho: $624/week max, 10-26 weeks, 1-week wait. File in the Claimant Portal the week you separate -- Idaho doesn't backdate claims. 5 work search actions required weekly.",
    filingUrl: "https://www.labor.idaho.gov/unemployment-benefits/",
    filingPhone: "1-208-332-8942",
    handbookUrl: "https://www.labor.idaho.gov/wp-content/uploads/2024/06/UI_Claimant-guide_Aug-2024.pdf",
    stateJobsUrl: "https://statecareers.idaho.gov/",
    minEarnings: "You must have earned at least $1,872 in your highest quarter, with total base period wages of at least 1.25 times your highest quarter, and wages in at least two quarters.",
    eligibility: [
      "You separated from your Idaho job through no fault of your own",
      "You earned at least $1,872 in your highest base period quarter",
      "Your total base period wages equal at least 1.25 times your highest quarter, with earnings in two or more quarters",
      "You are able and available for full-time Idaho work",
      "You complete at least five work search actions each week and report them on your weekly certification"
    ],
    howToFile: [
      "Go to labor.idaho.gov/unemployment-benefits, open the Claimant Portal, and click Sign in with ID.me to create an ID.me account and verify your identity",
      "File your claim in the Claimant Portal the same week you lose your job, before Saturday at midnight; Idaho only accepts claims online and does not backdate them",
      "Enter your complete work history for the past two years, including gross earnings, employer names, addresses, phone numbers, start and end dates, and the reason for each separation",
      "Starting the Sunday after you apply, file a weekly certification in the Claimant Portal every week (Sunday is recommended); your first certified week is an unpaid waiting week",
      "Report at least five work search actions on every weekly certification and register at IdahoWorks; payment comes by direct deposit or a U.S. Bank ReliaCard 2 to 4 business days after each payable certification"
    ],
    documentsNeeded: [
      "Social Security number",
      "Idaho driver's license or state ID",
      "Employer name, address, phone, dates, gross earnings, and reason for job loss for every employer in the past two years",
      "An ID.me account, you sign in to the Claimant Portal with ID.me",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Filing days after separation, Idaho doesn't backdate before the Sunday of the file week",
      "Skipping two weeks of certifications in the Claimant Portal, your claim goes inactive and has to be reopened",
      "Reporting fewer than five work search actions, or counting a call to ask whether a business is hiring (that does not count)",
      "Not reporting any earnings, including farm or seasonal work"
    ],
    processingTime: "Idaho says your first payment comes no sooner than about 2.5 weeks after you apply. If you quit or were fired, the eligibility review can take 3 to 6 weeks. Once a week is payable, direct deposit lands 2 to 3 business days after you certify.",
    faq: [
      {
        question: "How much will I receive in unemployment benefits in Idaho?",
        answer: "Idaho pays up to $624 per week for claims filed in 2026. The maximum resets each January."
      },
      {
        question: "How long can I receive unemployment benefits in Idaho?",
        answer: "You can receive benefits for 10 to 26 weeks depending on state unemployment rate and your earnings."
      },
      {
        question: "Can I file for unemployment online in Idaho?",
        answer: "Yes. File at labor.idaho.gov or call 1-208-332-8942."
      },
      {
        question: "Who qualifies for unemployment in Idaho?",
        answer: "You qualify if you lost your Idaho job through no fault of your own, earned at least $1,872 in your highest base period quarter (with total base period wages at least 1.25 times that amount across two or more quarters), and are able and available for full-time Idaho work."
      },
      {
        question: "When should I apply for unemployment in Idaho?",
        answer: "File the same week you separate from your employer. Your claim starts on the Sunday of the week you file, and Idaho does not backdate claims, so waiting even a few days can cost you a week of benefits. The only exception is if Idaho Labor's own filing system kept you from filing and you reported the problem within 7 days."
      }
    ],
    tips: [
      { headline: "Confirm your maximum weeks in writing.", body: "Idaho's duration ranges from 10 to 26 weeks based on the state unemployment rate. The Department of Labor will send you a determination, read it carefully." },
      { headline: "Track agricultural and seasonal earnings.", body: "Idaho's farm-heavy economy means many claimants pick up seasonal work. Report every dollar, the Department of Labor cross-checks employer wage reports." },
      { headline: "Certify on Sunday, before 6 p.m. Mountain Time.", body: "Idaho's benefit week runs Sunday through Saturday and you have seven days to certify for the week that just ended. The Department of Labor recommends Sunday. Certifications filed before 6 p.m. Mountain Time are processed the same business day; weekend filings are processed the next working day." },
      { headline: "Log five work search actions every week, with proof.", body: "Since July 1, 2024 Idaho requires at least five work search actions per week, up from the old two-contact rule. You enter them on each weekly certification and the Department of Labor checks them with employers, so save screenshots, application confirmations, and interview emails. Simply asking a business if it is hiring does not count." }
    ]
  },
  {
    name: "Illinois",
    slug: "illinois",
    abbreviation: "IL",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 628,
    maxWeeks: 26,
    waitingWeek: true,
    metaDescription: "Illinois: up to $628/week ($859 with dependents), 26 weeks, 1-week wait. File IDES and IllinoisJobLink.com the same day or payments won't start.",
    filingUrl: "https://ides.illinois.gov/unemployment/file-a-claim.html",
    filingPhone: "1-800-244-5631",
    handbookUrl: "https://ides.illinois.gov/unemployment/resources/unemployment-insurance-benefit-handbook.html",
    stateJobsUrl: "https://careers.illinois.gov/",
    minEarnings: "You must have earned at least $1,600 during your base period with at least $440 outside your highest quarter.",
    eligibility: [
      "You separated from your Illinois job through no fault of your own",
      "You earned at least $1,600 in your base period, with at least $440 outside your highest quarter",
      "You are able and immediately available for full-time Illinois work",
      "You actively seek work and document weekly contacts",
      "You register with IllinoisJobLink.com, required for IDES benefits"
    ],
    howToFile: [
      "Visit the IDES website to file online",
      "Create an account and provide personal details",
      "Enter your employment history",
      "Register on IllinoisJobLink.com, this is required",
      "Submit your claim and certify biweekly"
    ],
    documentsNeeded: [
      "Social Security number",
      "Illinois driver's license or state ID",
      "Employer details for every job in the past 18 months",
      "Spouse and dependent information if you're claiming a dependent allowance",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Skipping IllinoisJobLink.com registration, IDES won't pay benefits until you upload a resume there, and weeks before you finish can be lost if you miss the due date",
      "Forgetting to certify biweekly, Illinois uses 2-week, not weekly, certification",
      "Not reporting part-time or freelance income on your certification",
      "Not keeping a written log of weekly job search activities"
    ],
    processingTime: "Most claims are processed within 2-4 weeks.",
    faq: [
      {
        question: "How much will I receive in unemployment benefits in Illinois?",
        answer: "Illinois pays up to $628 per week (base), $748 with a non-working spouse, or $859 with dependent children."
      },
      {
        question: "How long can I receive unemployment benefits in Illinois?",
        answer: "You can receive benefits for up to 26 weeks."
      },
      {
        question: "Can I file for unemployment online in Illinois?",
        answer: "Yes. File at ides.illinois.gov or call 1-800-244-5631."
      },
      {
        question: "Who qualifies for unemployment in Illinois?",
        answer: "You qualify if you lost your Illinois job through no fault of your own, earned at least $1,600 in your base period with at least $440 outside your highest quarter, and are able and immediately available for full-time Illinois work."
      },
      {
        question: "When should I apply for unemployment in Illinois?",
        answer: "File the same week you separate from your employer and register at IllinoisJobLink.com the same day. IDES won't release payments until both steps are complete. Illinois certifies biweekly, so track the two-week windows carefully."
      }
    ],
    tips: [
      { headline: "Claim your dependent allowance.", body: "Illinois adds a dependent allowance if you have a non-working spouse or dependent children, worth up to $120 a week for a spouse or $231 for a child at the maximum rate. Many claimants miss this and leave money on the table." },
      { headline: "Register at IllinoisJobLink.com on day one.", body: "Unless IDES tells you that you are exempt, it will not pay benefits until your IllinoisJobLink.com registration is complete, which means at least one resume uploaded. Do it the same day you file your claim." },
      { headline: "Certify every two weeks, not every week.", body: "Illinois uses biweekly certification. First-time claimants who try to certify weekly often miss the actual deadline." },
      { headline: "Read the IDES handbook for dependent rules.", body: "The dependent allowance has specific definitions, Illinois doesn't accept just anyone you support. The handbook explains exactly who qualifies." }
    ]
  },
  {
    name: "Indiana",
    slug: "indiana",
    abbreviation: "IN",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 390,
    maxWeeks: 26,
    waitingWeek: true,
    metaDescription: "Indiana: $390/week max, 26 weeks, 1-week wait. File Unemployment.IN.gov the week you separate. Submit weekly 'vouchers' in Uplink or your claim goes inactive.",
    filingUrl: "https://www.in.gov/dwd/indiana-unemployment/file/",
    filingPhone: "1-800-891-6499",
    handbookUrl: "https://www.in.gov/dwd/files/Claimant_Handbook.pdf",
    stateJobsUrl: "https://workforindiana.in.gov/",
    minEarnings: "You must have earned at least $4,200 in your base period, with at least $2,500 of it in the last two quarters (the last six months) of the base period, and your total base period wages must be at least 1.5 times your highest quarter.",
    eligibility: [
      "You separated from your Indiana job through no fault of your own",
      "You earned at least $4,200 in base period wages, at least $2,500 of it in the last two quarters, with total wages at least 1.5 times your highest quarter",
      "You are able and available for full-time Indiana employment",
      "You complete weekly work search activities and report them through Uplink",
      "You serve a one-week unpaid waiting period before paid benefits begin"
    ],
    howToFile: [
      "Visit Unemployment.IN.gov to file online",
      "Create an account with your personal information",
      "Provide employment details for the past 18 months",
      "Submit your initial claim",
      "File weekly vouchers to continue benefits"
    ],
    documentsNeeded: [
      "Social Security number",
      "Indiana driver's license or state ID",
      "Employer name, address, and dates of employment for the past 18 months",
      "Reason for separation from each Indiana employer",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Forgetting weekly vouchers, Indiana calls weekly certifications 'vouchers' in Uplink",
      "Falling short on the required Indiana job search contacts",
      "Not reporting any 1099 or temp earnings",
      "Filing days after separation, Indiana doesn't backdate beyond the file week"
    ],
    processingTime: "Claims typically take 2-3 weeks to process.",
    faq: [
      {
        question: "How much will I receive in unemployment benefits in Indiana?",
        answer: "Indiana pays up to $390 per week."
      },
      {
        question: "How long can I receive unemployment benefits in Indiana?",
        answer: "You can receive benefits for up to 26 weeks."
      },
      {
        question: "Can I file for unemployment online in Indiana?",
        answer: "Yes. File at Unemployment.IN.gov or call 1-800-891-6499."
      },
      {
        question: "Who qualifies for unemployment in Indiana?",
        answer: "You qualify if you lost your Indiana job through no fault of your own, earned at least $4,200 in base period wages with earnings in the last two quarters, and are able and available for full-time Indiana employment."
      },
      {
        question: "When should I apply for unemployment in Indiana?",
        answer: "File the same week you separate from your employer at Unemployment.IN.gov. Indiana doesn't backdate claims beyond the filing week, so delay costs you benefits. After filing, submit weekly 'vouchers' in Uplink to keep your claim active."
      }
    ],
    tips: [
      { headline: "File 'vouchers,' not 'certifications.'", body: "Indiana's Uplink portal calls weekly claim filings 'vouchers.' Looking for the 'certify' button leaves first-time claimants stuck." },
      { headline: "Document each weekly job contact.", body: "Indiana DWD audits work search records randomly. Keep a written log with date, employer, position, and contact method for every week claimed." },
      { headline: "Use the Uplink portal on a desktop.", body: "Indiana's Uplink works best on a full browser. Mobile users sometimes lose voucher progress mid-submission." },
      { headline: "Watch for DWD requests for information.", body: "Indiana mails or emails wage and separation verification requests with short turnaround windows. Missing one suspends your claim." }
    ]
  },
  {
    name: "Iowa",
    slug: "iowa",
    abbreviation: "IA",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 790,
    maxWeeks: 16,
    waitingWeek: false,
    beyondBaseline: {
      trainingExtension: {
        name: "Training extension benefits",
        detail:
          "Iowa law provides up to 26 times your weekly benefit amount under Iowa Code section 96.3(5)(b). The timing rule is unforgiving: you must already be in approved training at the moment your regular benefits are exhausted. Enrol after they run out and the extension is simply gone. Training must be for a high demand or high technology occupation. Not advertised, so ask by name.",
        url: "https://www.legis.iowa.gov/docs/code/96.pdf",
      },
    },
    metaDescription: "Iowa: $790/week max (with 4 dependents), 16 weeks, no waiting week -- benefits start week one. File at iowaworks.gov the first week you want paid. 4 reemployment activities weekly.",
    filingUrl: "https://workforce.iowa.gov/unemployment/initial-claim",
    filingPhone: "1-866-239-0843",
    handbookUrl: "https://workforce.iowa.gov/unemployment/resources/unemployment-insurance-claimant-handbook",
    stateJobsUrl: "https://das.iowa.gov/state-employment",
    minEarnings: "For claims filed on or after July 5, 2026, you must have earned at least $2,210 in one base period quarter and at least $1,110 in a different quarter, with total base period wages of at least 1.25 times your highest quarter.",
    eligibility: [
      "You separated from your Iowa job through no fault of your own",
      "You earned at least $2,210 in one base period quarter and at least $1,110 in a different quarter",
      "Your total base period wages equal at least 1.25 times your highest quarter",
      "You are able and available for full-time Iowa employment",
      "You complete weekly work search activities and report them to IWD"
    ],
    howToFile: [
      "Go to iowaworks.gov, select Sign In/Register, then Individual, then Individual Registration to create your IowaWORKS account (you set up multi-factor authentication during registration)",
      "Verify your identity through ID.me when the application sends you there: online, by video chat with an agent, or in person at an IowaWORKS Center or a participating UPS Store",
      "File your initial claim in the Unemployment Services section of IowaWORKS during the first week you want to be paid; your claim starts on the Sunday of the week you file",
      "Choose direct deposit or the U.S. Bank ReliaCard; the debit card is the default unless you add a bank account under Change Payment Method",
      "Starting the Sunday after you file, submit your weekly claim on iowaworks.gov between 12:01 a.m. Sunday and 11:59 p.m. Friday (no Saturday filing) and certify four reemployment activities, three of them job applications"
    ],
    documentsNeeded: [
      "Social Security number",
      "Government photo ID for ID.me identity verification",
      "Employer name, address, and dates for every job in the last 18 months",
      "IowaWORKS login (iowaworks.gov), the same account you file and certify in",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Leaving your IowaWORKS registration incomplete, IWD only counts it once your Social Security number is entered and an active resume is visible to employers, and failing to register can mean a denial of benefits",
      "Missing the weekly claim window on iowaworks.gov (12:01 a.m. Sunday to 11:59 p.m. Friday, no Saturday filing)",
      "Adding dependents late, they can only be added within 10 days of filing your initial claim",
      "Forgetting that Iowa's max duration is just 16 weeks, plan for a shorter runway"
    ],
    processingTime: "IWD says it may take several weeks to process your application. Once approved, a direct deposit first payment can take 7-10 business days, and a new IWD debit card can take more than 10 business days to arrive. Keep filing weekly claims while you wait.",
    faq: [
      {
        question: "How much will I receive in unemployment benefits in Iowa?",
        answer: "For claims filed on or after July 5, 2026, Iowa pays up to $790 per week with four dependents. With no dependents the maximum is $644. The figures reindex each year after the first Sunday in July."
      },
      {
        question: "How long can I receive unemployment benefits in Iowa?",
        answer: "Iowa provides benefits for up to 16 weeks."
      },
      {
        question: "Can I file for unemployment online in Iowa?",
        answer: "Yes. File at iowaworks.gov (the IowaWORKS portal). For help, call Iowa Workforce Development at 1-866-239-0843, Monday through Friday, 8:00 a.m. to 4:30 p.m."
      },
      {
        question: "Who qualifies for unemployment in Iowa?",
        answer: "You qualify if you lost your Iowa job through no fault of your own, earned at least $2,210 in one base period quarter and at least $1,110 in a different quarter (with total base period wages at least 1.25 times your highest quarter), and are able and available for full-time Iowa employment."
      },
      {
        question: "When should I apply for unemployment in Iowa?",
        answer: "File as soon as you separate from your employer. Iowa has no waiting week, so benefits begin from your first eligible week. Every day you delay is potential benefits you cannot recover."
      }
    ],
    tips: [
      { headline: "No waiting week in Iowa.", body: "Unlike most states, Iowa pays from your first eligible week. File and certify immediately, every day's delay is benefit days you can't recover." },
      { headline: "Plan for a 16-week runway.", body: "Iowa's max duration is shorter than the national norm. Treat week one like week ten, apply aggressively, manage finances tightly." },
      { headline: "Log four reemployment activities every week, three of them job applications.", body: "Iowa requires four reemployment activities each week and at least three must be job applications. You record and certify them in IowaWORKS when you file your weekly claim. Applying to the same job at the same employer within six weeks does not count. If IWD pays a week without certified activities, you can be called to a fact-finding and made to repay it." },
      { headline: "Claim your dependents within 10 days.", body: "Iowa's $790 maximum applies with four dependents; with none it is $644. Dependents can only be added within 10 days of filing your initial claim, and a spouse counts if they earned $120 or less that week." }
    ]
  },
  {
    name: "Kansas",
    slug: "kansas",
    abbreviation: "KS",
    serviceAlert: {
      headline: "Kansas unemployment system is offline after a cyberattack",
      checkedAt: "2026-12-28",
      summary: "The Kansas Department of Labor disabled public access to its unemployment system on December 8, 2026 after an AI-driven cyberattack, and has no date yet for restoring the full website. KDOL resumed paying benefits on December 21 and says you will not lose benefits you are otherwise eligible for because the system was offline.",
      workarounds: [
        "If you were already claiming before December 8, file your weekly certifications through the alternative option on dol.ks.gov. It is for weekly certifications only, not new claims.",
        "New claims: as of December 22, KDOL was working toward taking new claims by phone through the UI Contact Center starting December 23, and said that date could change. Check dol.ks.gov for the current status before you call.",
        "When you file a new claim, ask for it to be backdated. The governor's December 21 executive order lets KDOL accept backdated claims beyond the usual two-week limit.",
        "Keep doing and recording your weekly work search. KDOL will accept late responses to information requests, and appeals can still be filed by mail or fax.",
        "If you filed a Kansas claim between July 1, 2018 and December 9, 2026, your personal information may have been accessed. KDOL is mailing letters to people who may be affected.",
      ],
      sourceUrl: "https://content.govdelivery.com/accounts/KSOG/bulletins/4376347",
      sourceLabel: "KDOL update, December 22, 2026",
    },
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 663,
    maxWeeks: 16,
    waitingWeek: true,
    metaDescription: "Kansas unemployment: up to $663/week, 16 weeks at current state rates. 1-week unpaid wait. File at kansasui.gov.",
    filingUrl: "https://kansasui.gov/cp/landing",
    filingPhone: "1-800-292-6333",
    handbookUrl: "https://www.dol.ks.gov/home/showpublisheddocument/1723/639209267075730000",
    stateJobsUrl: "https://admin.ks.gov/offices/personnel-services/jobs",
    minEarnings: "You must have wages in at least two quarters and total base period wages of at least 30 times your calculated weekly benefit amount.",
    eligibility: [
      "You separated from your Kansas job through no fault of your own",
      "You have wages in at least two base period quarters",
      "Your total base period wages are at least 30 times your weekly benefit amount",
      "You are able and available to accept work",
      "You log at least three work search activities each week, including one job application or resume sent to an employer, and keep proof"
    ],
    howToFile: [
      "Go to KansasUI.gov and create a Claimant Portal account (confirm your phone by text or call, confirm your email with a code, pick a user ID, and answer three security questions)",
      "Log in, open the menu, select Claims, and enter every employer from the last 18 months, your reason for separation, and any severance or pension pay, then choose direct deposit or the U.S. Bank ReliaCard",
      "Sign with the last four digits of your Social Security number and submit, but only after your last day of work is over; your claim starts the Sunday of the week you file and Kansas does not pay for earlier weeks",
      "Watch your email and the portal for an identity verification request; most claimants take the emailed barcode, a government ID, and proof of address to a listed post office",
      "File a weekly certification every week starting the first Sunday after you apply, by 11:59 p.m. Saturday, after logging at least three work search activities in the Work Search Journal"
    ],
    documentsNeeded: [
      "Social Security number",
      "Kansas driver's license or state ID",
      "Employer details for every job in the last 18 months",
      "Severance or separation pay details, Kansas says separation pay may reduce or stop benefits",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Filing late, a Kansas claim starts the Sunday of the week you file, and KDOL backdates it to the week you lost your job only if you show good cause and file by your second week of unemployment",
      "Missing the weekly certification on KansasUI.gov, it is due by 11:59 p.m. Saturday and 14 days of inactivity makes your claim inactive",
      "Trying to certify before the Work Search Journal shows three activities, the portal will not let you submit",
      "Not reporting severance, Kansas says separation pay may reduce or delay benefits"
    ],
    processingTime: "Once eligible, KDOL says payments normally arrive two to three business days after each weekly certification. A first U.S. Bank ReliaCard can take up to 10 business days to arrive after the first payable week, so direct deposit is faster.",
    faq: [
      {
        question: "How much will I receive in unemployment benefits in Kansas?",
        answer: "Kansas pays between $165 and $663 per week for claims filed between July 1, 2026 and June 30, 2027. The maximum resets each July 1."
      },
      {
        question: "How long can I receive unemployment benefits in Kansas?",
        answer: "Kansas provides benefits for up to 16 weeks."
      },
      {
        question: "Can I file for unemployment online in Kansas?",
        answer: "Yes. File at KansasUI.gov, the Claimant Self Service Portal, 24 hours a day. The Unemployment Contact Center is 1-800-292-6333 (weekdays, closes 3:15 p.m. Thursdays and 4 p.m. other days)."
      },
      {
        question: "Who qualifies for unemployment in Kansas?",
        answer: "You qualify if you lost your Kansas job through no fault of your own, have wages in at least two base period quarters with total base period wages of at least 30 times your weekly benefit amount, and are able and available to accept work."
      },
      {
        question: "When should I apply for unemployment in Kansas?",
        answer: "File the same week you separate. A Kansas claim normally starts on the Sunday of the week you file. KDOL can move the start back to the week you became unemployed only if you show good cause for the delay, such as illness or wrong instructions from KDOL, and you file during your second week of unemployment. During the December 2026 system outage, the governor's executive order lets KDOL accept backdated claims beyond that usual limit, so ask for backdating when you file."
      }
    ],
    tips: [
      { headline: "Plan for 16 weeks max.", body: "Kansas has one of the shorter benefit durations in the country. Budget tightly from week one, there's no extension if work doesn't materialize." },
      { headline: "Report severance honestly.", body: "Kansas says a severance package or other separation pay may reduce or stop your benefits, and KDOL may contact you for details to decide whether it is deductible. Reporting correctly avoids overpayment notices and clawbacks later." },
      { headline: "Log three work searches before you can certify.", body: "The KansasUI.gov portal will not let you submit a weekly certification until the Work Search Journal shows at least three activities for that week, and one must be an actual job application or resume sent to an employer. KDOL audits these, so keep proof." },
      { headline: "Watch for KDOL notices.", body: "You pick how KDOL sends official notices when you file. Appeals must be submitted within 16 days of the date the decision letter was mailed, so check that channel every few days." }
    ]
  },
  {
    name: "Kentucky",
    slug: "kentucky",
    abbreviation: "KY",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 746,
    maxWeeks: 16,
    waitingWeek: true,
    metaDescription: "Kentucky unemployment: up to $746/week as of July 5, 2026, 16 weeks, 1-week wait. File at uiclaimsportal.ky.gov, then register on Citizen Connect and upload proof within 10 days.",
    filingUrl: "https://uiclaimsportal.ky.gov/",
    filingPhone: "1-502-564-2900",
    handbookUrl: "https://kcc.ky.gov/career/Documents/PAM400.pdf",
    stateJobsUrl: "https://personnel.ky.gov/Pages/Careers.aspx",
    minEarnings: "You must have earned at least $1,500 in one quarter, plus $1,500 in the remaining three quarters combined, with total base period wages of at least 1.5 times your highest quarter. Your wages in the last two quarters of the base period must also total at least 8 times your weekly benefit rate.",
    eligibility: [
      "You separated from your Kentucky job through no fault of your own",
      "You earned at least $1,500 in one base period quarter and another $1,500 across the remaining three",
      "Your total base period wages equal at least 1.5 times your highest quarter",
      "You are able and available for full-time Kentucky work",
      "You complete your work search and report it through the claimant portal at uiclaimsportal.ky.gov"
    ],
    howToFile: [
      "Visit kcc.ky.gov to file online",
      "Create an account and enter personal information",
      "Provide employment history",
      "Submit your claim",
      "File biweekly certifications"
    ],
    documentsNeeded: [
      "Social Security number",
      "Kentucky driver's license or state ID",
      "Employer name, address, and dates for every job in the last 18 months",
      "Bank routing and account numbers for direct deposit",
      "Reason for separation from each Kentucky employer"
    ],
    commonMistakes: [
      "Forgetting that Kentucky uses biweekly certification, not weekly",
      "Not reporting part-time income on the biweekly certification",
      "Not registering on Citizen Connect and uploading proof within 10 days of filing, Kentucky can delay or deny benefits",
      "Forgetting your 8-digit PIN, Kentucky requires it to request benefits by phone"
    ],
    processingTime: "Claims typically take 2-3 weeks to process.",
    faq: [
      {
        question: "How much will I receive in unemployment benefits in Kentucky?",
        answer: "Kentucky pays up to $746 per week for claims effective on or after July 5, 2026. Note: Kentucky has a one-week unpaid waiting period before benefits begin."
      },
      {
        question: "How long can I receive unemployment benefits in Kentucky?",
        answer: "You can receive benefits for 16 weeks under current conditions. Kentucky uses a sliding scale of 16 to 24 weeks tied to the state unemployment rate."
      },
      {
        question: "Can I file for unemployment online in Kentucky?",
        answer: "Yes. File at kcc.ky.gov or call 1-502-564-2900."
      }
    ],
    tips: [
      { headline: "Certify every two weeks.", body: "Kentucky certifies through the claimant portal at uiclaimsportal.ky.gov. New claimants who try to certify weekly often miss the actual deadline." },
      { headline: "Keep your ID.me login and 8-digit PIN handy.", body: "You sign in to Kentucky's claims portal with ID.me, and you need the 8-digit PIN you created at registration to request benefits by phone. If you forget your ID.me password, reset it on the ID.me website." },
      { headline: "Register on Citizen Connect within 10 days.", body: "Kentucky requires you to create an account at citizenconnect.ky.gov, complete your registration, and upload proof through Document Upload in your claims portal within 10 days of filing. Missing that deadline can delay or deny your benefits. It's a separate step from filing your claim." },
      { headline: "Read PAM400 (the official handbook).", body: "Kentucky's claimant handbook explains the biweekly certification calendar and partial-earnings formulas in plain language, most first-time questions are answered there." }
    ]
  },
  {
    name: "Louisiana",
    slug: "louisiana",
    abbreviation: "LA",
    maxWeeklyBenefit: 282,
    maxWeeks: 12,
    waitingWeek: true,
    metaDescription: "Louisiana unemployment: $282/week max, 12 weeks (cut from 26 for claims filed on or after Jan 5, 2025). 5 work-search activities weekly. File HiRE at louisianaworks.net.",
    filingUrl: "https://www.louisianaworks.net/hire/",
    filingPhone: "1-866-783-5567",
    handbookUrl: "https://www.laworks.net/Downloads/UI/UIBenefitRightsInformation.pdf",
    stateJobsUrl: "https://jobs.la.gov/",
    minEarnings: "You must have earned at least $1,200 in your base period, with total wages at least 1.5 times what you earned in your highest quarter.",
    eligibility: [
      "You separated from your Louisiana job through no fault of your own",
      "You earned at least $1,200 in base period wages with earnings in two or more quarters",
      "You are able and available for full-time Louisiana work",
      "You complete and report weekly job search through HiRE",
      "You verify your identity through ID.me when you file in HiRE, required before benefits can be paid"
    ],
    howToFile: [
      "Go to HiRE at louisianaworks.net/hire and choose File a Claim / Re-open a Claim (or call 1-866-783-5567 if you cannot file online)",
      "Verify your identity through ID.me when HiRE redirects you, and save the recovery code it gives you",
      "Enter your Social Security number and the name, address, and phone number of every employer from the last 18 months, then choose direct deposit or the U.S. Bank debit card",
      "File your first weekly claim the Sunday after you apply, then every week by Saturday at 11:59 p.m. Central, under Weekly Claim Certification in HiRE or by phone",
      "Complete at least five work search activities each week, report them when you certify, and keep a detailed record in case you are asked for proof"
    ],
    documentsNeeded: [
      "Social Security number",
      "A current, unexpired photo ID for ID.me identity verification",
      "Employer information for every job in the last 18 months",
      "HiRE (louisianaworks.net/hire) login, the same account you file and certify in",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Skipping ID.me identity verification, Louisiana Works will not pay benefits until your identity is verified",
      "Missing the weekly claim deadline in HiRE, every week is due by Saturday at 11:59 p.m. Central",
      "Reporting fewer than five work search activities on a claim filed on or after January 4, 2026 (older claims need three)",
      "Filing days late, your benefit year begins the Sunday of the week you file"
    ],
    processingTime: "Louisiana Works says to allow at least 21 days after you file your first weekly certification for a determination. Once approved, payment is sent 3 to 4 days after each weekly filing, and U.S. Bank mails the debit card 7 to 14 days after your first payment is issued.",
    faq: [
      {
        question: "How much will I receive in unemployment benefits in Louisiana?",
        answer: "Louisiana pays between $35 and $282 per week."
      },
      {
        question: "How long can I receive unemployment benefits in Louisiana?",
        answer: "Louisiana sets the maximum between 12 and 20 weeks based on the state unemployment rate, updated each January and July. Claims filed in the second half of 2026 get 12 weeks, and you keep the duration in place when you first filed."
      },
      {
        question: "Can I file for unemployment online in Louisiana?",
        answer: "Yes. File through HiRE at louisianaworks.net/hire any time, or call the UI Call Center at 1-866-783-5567."
      }
    ],
    tips: [
      { headline: "Louisiana has an unpaid waiting week, so file the day you separate.", body: "The first week of your claim is an unpaid waiting week: you must file and certify it, but you are not paid for it. Filing the week you separate starts the waiting week sooner, so your first paid week comes sooner." },
      { headline: "Five work searches a week, reported when you certify.", body: "Claims filed on or after January 4, 2026 must complete at least five work search activities every week and report them on the weekly claim. Keep a detailed record, Louisiana Works can ask for proof later." },
      { headline: "Confirm your maximum weeks in writing.", body: "Louisiana's duration ranges from 12 to 20 weeks based on the state unemployment rate, reset each January and July. Your monetary determination comes in the mail, and if you disagree you have 15 days (not counting weekends and holidays) to appeal." },
      { headline: "Plan finances around $282/week.", body: "Louisiana has one of the lowest maximum weekly benefits in the country. Reduce fixed costs aggressively from week one, there's not much room." }
    ]
  },
  {
    name: "Maine",
    slug: "maine",
    abbreviation: "ME",
    lastReviewedAt: "2026-12-28",
    serviceAlert: {
      headline: "ReEmployME is offline after a cyberattack: file by phone",
      checkedAt: "2026-12-28",
      summary: "The Maine Department of Labor took ReEmployME offline after a cybersecurity incident that was part of a nationwide attack on state unemployment systems. There is no timeline for it to come back. Until it does, you cannot use your account, file online, or use the automated phone line.",
      workarounds: [
        "File a new claim or your weekly certification by phone at 1-800-593-7660 (TTY: Maine Relay 711). Hours: Monday and Tuesday 8 a.m. to 3 p.m., Wednesday through Friday 8 a.m. to 12:30 p.m. Closed Friday, January 1.",
        "Once you are waiting for a representative, stay on the line; MDOL says your call will be answered even after the phones close. Waits are shortest from 10 a.m. to noon and 1 to 3 p.m.",
        "In-person help is available at the Augusta, Bangor, Lewiston, Portland and Presque Isle CareerCenters on Monday, December 28 and every Thursday, 9 a.m. to 1 p.m.",
        "MDOL says you will not lose benefits for eligible weeks because of the outage, regardless of when you submit your claim.",
      ],
      sourceUrl: "https://www.maine.gov/labor/reemployme/",
      sourceLabel: "Maine DOL ReEmployME System Outage page",
    },
    maxWeeklyBenefit: 649,
    maxWeeks: 26,
    waitingWeek: true,
    beyondBaseline: {
      trainingExtension: {
        name: "Extended benefits for dislocated workers in approved training",
        detail:
          "Maine law provides up to 26 additional weeks for dislocated workers in approved training, under 26 M.R.S. section 1196. You must have exhausted your benefit year within 30 months of enrolling and exhausted all other state and federal unemployment entitlement first. Maine does not surface this on its claimant pages, so ask for it by name and cite the statute.",
        url: "https://legislature.maine.gov/legis/statutes/26/title26sec1196.html",
      },
    },
    metaDescription: "Maine unemployment: up to $649/week, 26 weeks, 1-week wait. Maine requires just one work-search activity a week. File ReEmployME at reemployme.maine.gov.",
    filingUrl: "https://assist.reemployme.maine.gov/cp/landing",
    filingPhone: "1-800-593-7660",
    handbookUrl: "https://www.maine.gov/unemployment/docs/2018/UIGuide2018.pdf",
    stateJobsUrl: "https://www.maine.gov/bhr/state-jobs",
    minEarnings: "You must have earned at least $7,494.72 in your base period, including at least $2,498.24 in each of two of the last four quarters (amounts reindex every June).",
    eligibility: [
      "You separated from your Maine job through no fault of your own",
      "You earned at least $7,494.72 in base period wages, with at least $2,498.24 in each of two of the last four quarters",
      "You are able and available for full-time work in Maine",
      "You complete weekly work search activities and document them through ReEmployME",
      "You serve a one-week unpaid waiting period before paid benefits begin"
    ],
    howToFile: [
      "Go to maine.gov/reemployme and select Create ReEmployME Account (all-lowercase username, then verify your email so you can reset your password later)",
      "File your initial claim the same week you lose your job; Maine cannot backdate a claim, and weeks before your filing date are not payable",
      "Enter your Social Security number, every employer from the past 18 months with dates, and your bank routing and account numbers for direct deposit",
      "Log into Maine JobLink at joblink.maine.gov with the temporary login ReEmployME creates for you and set a new password (an active JobLink account is required)",
      "File a weekly certification for every week, starting with your unpaid waiting week, any time after 12:01 a.m. Sunday for the week that just ended, and enter your work search within 14 days or that week will be denied"
    ],
    documentsNeeded: [
      "Social Security number",
      "DD-214 if you left the military in the last 18 months, or SF-8 / SF-50 if you were a federal employee",
      "Employer name, address, and dates for the past 18 months",
      "Maine JobLink (joblink.maine.gov) login, which ReEmployME creates for you when you file",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Never logging into Maine JobLink to activate the account ReEmployME creates for you, an active JobLink account is required",
      "Missing weekly certifications on ReEmployME",
      "Reporting earnings for the week you got paid instead of the Sunday-through-Saturday week you actually worked",
      "Letting weekly certifications pile up, Maine denies the week if work search information is not provided within 14 days"
    ],
    processingTime: "Maine says it takes approximately two to three weeks from the date you first file to receive your first payment. Your first eligible week is an unpaid waiting week, and direct deposit is the fastest way to get paid.",
    faq: [
      {
        question: "How much will I receive in unemployment benefits in Maine?",
        answer: "Maine pays up to $649 per week."
      },
      {
        question: "How long can I receive unemployment benefits in Maine?",
        answer: "You can receive benefits for up to 26 weeks."
      },
      {
        question: "Can I file for unemployment online in Maine?",
        answer: "Yes. File at maine.gov/reemployme (the ReEmployME portal) or call 1-800-593-7660, Monday through Friday, 8:00 a.m. to 3:00 p.m."
      }
    ],
    tips: [
      { headline: "Log into Maine JobLink right after you file.", body: "When you file, ReEmployME creates a partial Maine JobLink account for you and gives you a temporary login. Sign in at joblink.maine.gov, set a new password, and keep the account active. Every claimant must have an active JobLink account, and browsing JobLink does not count as a work search activity." },
      { headline: "File every weekly claim on time.", body: "You can file each weekly certification any time starting 12:01 a.m. Sunday for the week that just ended. Maine says that if your work search information is not provided within 14 days of the week being filed, benefits will be denied for that week. Do not let weeks pile up: once three or more weekly certifications go unfiled, ReEmployME freezes your ability to file them and you may have to reopen your claim." },
      { headline: "Watch the 10-minute timeout in ReEmployME.", body: "ReEmployME logs you out after 10 minutes of no activity. Anything already saved is kept for when you log back in, so save as you go and finish each screen before stepping away." },
      { headline: "Open your mail: appeal clocks run from the mailing date.", body: "You can view outgoing correspondence in ReEmployME, but written determinations come by mail. You have 30 calendar days from the mailing date of a deputy's decision to appeal, so do not let the envelope sit." }
    ]
  },
  {
    name: "Maryland",
    slug: "maryland",
    abbreviation: "MD",
    serviceAlert: {
      headline: "BEACON is offline after a cyberattack: new claims are paused",
      checkedAt: "2026-12-28",
      summary: "Maryland took its BEACON unemployment portal offline in response to a cybersecurity incident. Staff cannot accept new claims right now. The Maryland Department of Labor says it is working on another way for new claimants to apply, will help people file backdated claims once new filing resumes, and that Marylanders will receive all the benefits they qualify for.",
      workarounds: [
        "If you already have a claim, file your weekly certification online at unemployment.maryland.gov, Monday through Friday, 7 a.m. to 7 p.m.",
        "Or call a Claims Agent at 667-207-6520 (7 a.m. to 7 p.m., December 28 to 31). Wait times may be long.",
        "For in-person help with a weekly certification, use the kiosk at 100 S. Charles Street in Baltimore (Monday through Friday, 8:30 a.m. to 3:30 p.m.) or the American Job Centers in Largo, Eastpoint and Wheaton.",
        "New to unemployment? You cannot file yet. When new filing resumes, the Maryland Department of Labor says it will help you file a backdated claim, so apply as soon as it reopens and ask about backdating.",
        "Be ready to confirm your identity online, by phone or in person. Phone, web and in-person help are closed on January 1.",
      ],
      sourceUrl: "https://beacon.labor.maryland.gov/",
      sourceLabel: "Maryland BEACON portal notice",
    },
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 430,
    maxWeeks: 26,
    waitingWeek: false,
    metaDescription: "Maryland unemployment: $430/week max, 26 weeks, no waiting week. 3 work-search activities weekly, one a direct job contact. File BEACON at beacon.labor.maryland.gov.",
    filingUrl: "https://beacon.labor.maryland.gov/",
    filingPhone: "1-667-207-6520",
    handbookUrl: "https://labor.maryland.gov/employment/clmtguide/uiclmtpamphlet.pdf",
    stateJobsUrl: "https://dbm.maryland.gov/jobseekers/pages/jobseekershome.aspx",
    minEarnings: "You must have earned at least $1,176.01 in your highest quarter and at least $1,800 in total across at least two quarters of your base period.",
    eligibility: [
      "You separated from your Maryland job through no fault of your own",
      "You earned at least $1,176.01 in your highest base period quarter",
      "Your total base period wages are at least $1,800 across two or more quarters",
      "You are able and available for full-time Maryland work",
      "You complete weekly work search activities and document them in BEACON"
    ],
    howToFile: [
      "Visit the Maryland Department of Labor website",
      "File your claim through BEACON (the online portal)",
      "Provide personal and employment information",
      "Submit your claim",
      "File weekly certifications"
    ],
    documentsNeeded: [
      "Social Security number",
      "Maryland driver's license or state ID",
      "Employer information for every job in the past 18 months",
      "Maryland Workforce Exchange account credentials (mwejobs.maryland.gov)",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Filing outside BEACON, Maryland switched to BEACON years ago; legacy systems are gone",
      "Missing weekly certifications on BEACON",
      "Skipping Maryland Workforce Exchange registration, required for benefits",
      "Not reporting partial earnings or 1099 work"
    ],
    processingTime: "Claims typically take 2-4 weeks to process.",
    faq: [
      {
        question: "How much will I receive in unemployment benefits in Maryland?",
        answer: "Maryland pays up to $430 per week."
      },
      {
        question: "How long can I receive unemployment benefits in Maryland?",
        answer: "You can receive benefits for up to 26 weeks."
      },
      {
        question: "Can I file for unemployment online in Maryland?",
        answer: "Yes. File through the BEACON portal or call a claims agent at 667-207-6520. To certify or check payment status, the automated line is 410-949-0022, available 24/7."
      }
    ],
    tips: [
      { headline: "Use BEACON for everything.", body: "Maryland consolidated UI into the BEACON portal, claims, certifications, work search, messages. Bookmark it as your single source of truth." },
      { headline: "Register on Maryland Workforce Exchange.", body: "Maryland requires you to register on the Maryland Workforce Exchange, upload or create a resume, and document your job search there every week before you complete your weekly certification. Your MWE login is separate from your BEACON login." },
      { headline: "Use BEACON on desktop, not mobile.", body: "BEACON's mobile experience drops sessions occasionally. Filing weekly claims on a desktop browser is more reliable." },
      { headline: "Watch your BEACON inbox daily.", body: "Maryland sends critical questionnaires and determinations through BEACON, not always by mail. Missing one delays your payments." }
    ]
  },
  {
    name: "Massachusetts",
    slug: "massachusetts",
    abbreviation: "MA",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 1154,
    maxWeeks: 30,
    waitingWeek: true,
    beyondBaseline: {
      trainingExtension: {
        name: "Section 30 training extension",
        detail:
          "Massachusetts law allows your benefits to be extended by up to 26 times your benefit rate while in approved training, under chapter 151A section 30(c). Two catches. You must apply by the 20th week of your claim, and you must have exhausted your regular and extended benefits with no rights under any other law. Good cause waivers exist. The state does not advertise this on its claimant pages, so ask for the Section 30 training extension by name.",
        url: "https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXXI/Chapter151A/Section30",
      },
    },
    metaDescription: "Massachusetts: $1,154/week max as of October 4 2026, 30 weeks, 1-week wait. Highest cap in the US. File the week you're laid off. Dependents add $25 each on top.",
    filingUrl: "https://www.mass.gov/how-to/apply-for-unemployment-insurance-benefits",
    filingPhone: "1-877-626-6800",
    handbookUrl: "https://www.mass.gov/doc/a-guide-to-benefits-and-employment-services/download",
    stateJobsUrl: "https://www.mass.gov/find-your-career-at-the-commonwealth",
    minEarnings: "You must have earned at least $6,300 in your base period, plus total earnings of at least 30 times your calculated weekly benefit amount.",
    eligibility: [
      "You separated from your Massachusetts job through no fault of your own",
      "You earned at least $6,300 in base period wages",
      "Your total base period earnings equal at least 30 times your weekly benefit amount",
      "You are able and immediately available for full-time work",
      "You complete weekly work search activities through UI Online"
    ],
    howToFile: [
      "Visit mass.gov and navigate to unemployment insurance",
      "Create an account on the UI Online system",
      "Enter personal and employment information",
      "Submit your initial claim",
      "File weekly certifications"
    ],
    documentsNeeded: [
      "Social Security number",
      "Massachusetts driver's license or state ID",
      "Employer details for every job in the past 18 months",
      "Spouse and dependent information if claiming a dependency allowance",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Missing the weekly certification window in UI Online",
      "Not claiming the dependency allowance, Massachusetts adds up to $25 per dependent per week",
      "Not reporting freelance or 1099 income on weekly certifications",
      "Filing late, a Massachusetts claim normally starts the Sunday of the week you file, and DUA allows an earlier start date only if you show good cause for the delay"
    ],
    processingTime: "Claims typically take 2-3 weeks to process.",
    faq: [
      {
        question: "How much will I receive in unemployment benefits in Massachusetts?",
        answer: "Massachusetts pays up to $1,154 per week for benefit years starting on or after October 4, 2026, the highest in the nation. Dependent children add $25 each on top of that."
      },
      {
        question: "How long can I receive unemployment benefits in Massachusetts?",
        answer: "You can receive benefits for up to 30 weeks under current conditions. Massachusetts law sets total benefits at 30 times your weekly benefit rate or 36 percent of your base period wages, whichever is less. The maximum drops to 26 weeks for new claims only when the 12-month average unemployment rate is 5.1 percent or below in every one of the state's 10 metro areas."
      },
      {
        question: "Can I file for unemployment online in Massachusetts?",
        answer: "Yes. File at mass.gov or call 1-877-626-6800."
      }
    ],
    tips: [
      { headline: "Claim every dependent.", body: "Massachusetts adds $25 per week for each dependent child, paid on top of your weekly benefit. Spouses don't count. With several children this is real money, so don't skip it." },
      { headline: "Massachusetts pays one of the highest maximums in the nation.", body: "$1,154/week for up to 30 weeks, which is up to $34,620. The maximum resets every year for benefit years starting on or after the first Sunday in October. Get every weekly payment by certifying on time and reporting accurately." },
      { headline: "Use UI Online on a desktop browser.", body: "Massachusetts's UI Online has had mobile reliability issues. Desktop is more stable for filing weekly certifications." },
      { headline: "Read the 'Guide to Benefits' before filing.", body: "Massachusetts publishes a thorough claimant guide that explains the dependency allowance and partial-earnings rules in plain language." }
    ]
  },
  {
    name: "Michigan",
    slug: "michigan",
    abbreviation: "MI",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 614,
    maxWeeks: 26,
    waitingWeek: false,
    metaDescription: "Michigan: $614/week max, 26 weeks, no waiting week -- benefits start immediately. File in MiUI at Michigan.gov/UIA the week you separate. Dependent allowance available.",
    filingUrl: "https://www.michigan.gov/leo/bureaus-agencies/uia",
    filingPhone: "1-866-500-0017",
    handbookUrl: "https://www.michigan.gov/-/media/Project/Websites/leo/Documents/UIA/Claimant-Forms/UIA-1901.pdf",
    stateJobsUrl: "https://www.michigan.gov/som/job-seekers/state-of-michigan-employment",
    minEarnings: "You must have earned at least $5,328 in your highest quarter with total base period wages of at least 1.5 times your highest quarter.",
    eligibility: [
      "You separated from your Michigan job through no fault of your own",
      "You earned at least $5,328 in your highest base period quarter",
      "Your total base period wages are at least 1.5 times your highest quarter",
      "You are able and available for full-time Michigan employment",
      "You register with Michigan Works! and log at least three work search activities each week (required since July 19, 2026)"
    ],
    howToFile: [
      "Visit Michigan.gov/UIA and log in to MiUI to file online",
      "Create an account",
      "Provide personal and employment information",
      "Submit your claim",
      "Certify every week in MiUI"
    ],
    documentsNeeded: [
      "Social Security number",
      "Michigan driver's license or state ID",
      "Employer information for every job in the past 18 months",
      "Michigan Works! registration confirmation",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Certifying on the old two-week schedule, MiUI moved Michigan to weekly certification in November 2026",
      "Skipping Michigan Works! registration, your profile has to be verified by Michigan Works! staff at least one business day before your first certification or it could keep you from being paid",
      "Not reporting any earnings, including 1099 or partial work",
      "Filing late, a Michigan claim only reaches back to your first week of unemployment if UIA receives it by the Friday after the week your job ended, or within 14 more days with good cause, otherwise it starts the week you file"
    ],
    processingTime: "Claims typically take 2-4 weeks to process.",
    faq: [
      {
        question: "How much will I receive in Michigan?",
        answer: "Michigan pays up to $614 per week for claims filed on or after January 1, 2027. Claims filed in 2026 stay at the $530 maximum. Annual cost-of-living indexing begins in 2028."
      },
      {
        question: "How long can I receive benefits in Michigan?",
        answer: "Up to 26 weeks."
      },
      {
        question: "Can I file online in Michigan?",
        answer: "Yes. File through MiUI at michigan.gov/uia or call 1-866-500-0017."
      }
    ],
    tips: [
      { headline: "Certify every week, not every two weeks.", body: "Michigan replaced MiWAM with MiUI on November 9, 2026, and MiUI uses a weekly certification schedule. If you were used to the old two-week cycle, certify for every available week so you do not get a late-certification notice." },
      { headline: "Register with Michigan Works! the same day you file.", body: "Create your job seeker profile on Pure Michigan Talent Connect with your MILogin account, then meet with Michigan Works! staff, in person or virtually, so they can verify it and send the verification to UIA. Both steps must be done at least one business day before you certify for the first time, and skipping the meeting could keep you from being paid." },
      { headline: "Respond to UIA fact-finding requests.", body: "Michigan's UIA frequently mails fact-finding questionnaires with 10-day deadlines. Missing one suspends your claim." },
      { headline: "Existing claims moved over to MiUI.", body: "Your claim history was transferred from MiWAM, so you do not need to file a new claim. Log in to MiUI from Michigan.gov/UIA with your MILogin account." }
    ]
  },
  {
    name: "Minnesota",
    slug: "minnesota",
    abbreviation: "MN",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 983,
    maxWeeks: 26,
    waitingWeek: true,
    metaDescription: "Minnesota: $983/week max for accounts opened since Oct 25 2026, 26 weeks, 1-week wait. File at ui.mn.gov the week you separate.",
    filingUrl: "https://ui.mn.gov/",
    filingPhone: "1-651-296-3644",
    handbookUrl: "https://www.uimn.org/assets/22c_tcm1068-193111.pdf",
    stateJobsUrl: "https://mn.gov/careers",
    minEarnings: "You must have earned at least $3,900 in your base period (approximately 5.3% of the state average annual wage).",
    eligibility: [
      "You separated from your Minnesota job through no fault of your own",
      "You earned at least $3,900 in base period wages (about 5.3% of the state average annual wage)",
      "You are able and immediately available for full-time work",
      "You complete weekly work search activities and request payment through ui.mn.gov",
      "You look for work and keep a record of your work search each week"
    ],
    howToFile: [
      "Visit ui.mn.gov to file online",
      "Create an account",
      "Provide personal and employment information",
      "Submit your claim",
      "Request payment weekly"
    ],
    documentsNeeded: [
      "Social Security number",
      "Minnesota driver's license or state ID",
      "Employer information for every job in the past 18 months",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Forgetting to 'request payment' weekly, Minnesota uses this term, not 'certify'",
      "Not reporting partial-week earnings",
      "Not responding to MN UI requests for information"
    ],
    processingTime: "Claims typically take 2-3 weeks to process.",
    faq: [
      {
        question: "How much will I receive in Minnesota?",
        answer: "Minnesota pays up to $983 per week for benefit accounts established on or after October 25, 2026. Accounts opened before that date keep the old $948 maximum for their full benefit year. The maximum resets each year on the last Sunday in October."
      },
      {
        question: "How long can I receive benefits?",
        answer: "Up to 26 weeks."
      },
      {
        question: "Can I file online?",
        answer: "Yes. File at ui.mn.gov or call 1-651-296-3644."
      }
    ],
    tips: [
      { headline: "Use 'request payment', not 'certify'.", body: "Minnesota's ui.mn.gov portal phrases the weekly action as 'request payment.' Looking for 'certify' will leave you confused." },
      { headline: "Hit your work search minimum every week.", body: "Minnesota requires documented work search activities. Falling short disqualifies the entire week, not just reduces it." },
      { headline: "Read the MN UI Handbook before filing.", body: "Minnesota's claimant handbook explains the partial-earnings deduction rules clearly, important if you're working part-time while claiming." }
    ]
  },
  {
    name: "Mississippi",
    slug: "mississippi",
    abbreviation: "MS",
    serviceAlert: {
      headline: "Mississippi's unemployment system is offline after a cyberattack: file by phone",
      checkedAt: "2026-12-28",
      summary: "The Mississippi Department of Employment Security took its unemployment system offline after a coordinated cyberattack that hit unemployment systems across the country. The MDES website and its online services, including MSWorks and ReEmployMS, are down, and MDES has no timeline for bringing them back. Payments may be delayed, but MDES says your benefits will not be penalized because of the outage.",
      workarounds: [
        "File a new claim or your weekly certification by phone with MDES Unemployment Insurance Support at 601-493-9427 during normal business hours. Expect longer waits, and note the line is closed January 1.",
        "If the outage kept you from filing, you can ask to have your claim backdated. Call the same number, 601-493-9427.",
        "If MDES asked you for information and you couldn't respond on time, MDES says you won't miss out on benefits because of it and will send instructions later.",
        "You can still file an appeal by mail to MDES Appeals Department, 1235 Echelon Parkway, Jackson, MS 39213, or by email to appeals@mdes.ms.gov. Hearings already scheduled will still take place.",
      ],
      sourceUrl: "https://www.mdes.ms.gov/important-update",
      sourceLabel: "MDES Unemployment System Incident update",
    },
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 235,
    maxWeeks: 26,
    waitingWeek: true,
    beyondBaseline: {
      selfEmployment: {
        name: "Self-Employment Assistance Program",
        detail:
          "One of only five states running this. You draw your existing benefits while working 40 hours or more a week on your business, with no requirement to look for other work. Maximum 26 weeks, and it ends when your underlying benefits run out, so it adds no extra weeks. The useful asymmetry: earnings from your own business are not deducted from your weekly cheque, but any wages from someone else are. You need a business plan and must report progress.",
        url: "https://mdes.ms.gov/i-need-a-job/job-searching-resources/self-employment-assistance-program/",
      },
    },
    metaDescription: "Mississippi: $235/week max, 26 weeks, 1-week wait. Among the lowest caps nationally. File mdes.ms.gov the week you're laid off. Weekly certifications required.",
    filingUrl: "https://mdes.ms.gov/unemployment-claims/",
    filingPhone: "1-888-844-3577",
    handbookUrl: "https://mdes.ms.gov/unemployment-claims/benefit-information/",
    stateJobsUrl: "https://www.mspb.ms.gov/",
    minEarnings: "You must have earned at least $780 in your highest quarter with wages in at least two quarters of your base period.",
    eligibility: [
      "You separated from your Mississippi job through no fault of your own",
      "You earned at least $780 in your highest base period quarter",
      "You have wages in at least two quarters of the base period",
      "You are able and available for full-time Mississippi work",
      "You complete and report weekly work search activities through MDES"
    ],
    howToFile: [
      "Visit mdes.ms.gov to file online",
      "Create an account",
      "Provide personal and employment information",
      "Submit your claim",
      "File weekly certifications"
    ],
    documentsNeeded: [
      "Social Security number",
      "Mississippi driver's license or state ID",
      "Employer name, address, and dates for every job in the last 18 months",
      "Your MDES online account login",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Filing late, Mississippi only backdates a claim to the week you lost your job if you file at your first opportunity or show good cause within 7 days, otherwise it starts the week you file",
      "Missing the weekly certification on mdes.ms.gov",
      "Not reporting any wages or 1099 earnings",
      "Skipping MDES work registration, Mississippi regulations require it to receive benefits unless you qualify for an exception"
    ],
    processingTime: "Claims typically take 2-3 weeks to process.",
    faq: [
      {
        question: "How much will I receive in Mississippi?",
        answer: "Mississippi pays up to $235 per week, the lowest in the nation."
      },
      {
        question: "How long can I receive benefits?",
        answer: "Up to 26 weeks."
      },
      {
        question: "Can I file online?",
        answer: "Yes. File at mdes.ms.gov or call 1-888-844-3577."
      }
    ],
    tips: [
      { headline: "Plan finances around $235/week.", body: "Mississippi has the lowest maximum weekly benefit in the country. Reduce fixed costs aggressively from week one, there's almost no margin." },
      { headline: "Apply for SNAP and Medicaid right away.", body: "At $235/week, most claimants qualify for additional Mississippi benefit programs. Filing the same week you file UI maximizes the safety net." },
      { headline: "Register for work with MDES the same day.", body: "Mississippi regulations say you must be registered for work through MDES to receive unemployment benefits, unless you are on a temporary layoff of less than four weeks, in approved training, out because of a labor dispute, or have a specific return-to-work date. Complete the work registration steps MDES gives you when you file." },
      { headline: "Watch the mail for MDES notices.", body: "Mississippi sends critical monetary determinations and appeal notices by mail. Appeal windows start the date of the letter." }
    ]
  },
  {
    name: "Missouri",
    slug: "missouri",
    abbreviation: "MO",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 320,
    maxWeeks: 20,
    waitingWeek: true,
    metaDescription: "Missouri: $320/week max, only 20 weeks total. 1-week wait. One of the shorter durations nationally. File UInteract at labor.mo.gov the week you're laid off.",
    filingUrl: "https://labor.mo.gov/unemployed-workers",
    filingPhone: "1-800-320-2519",
    handbookUrl: "https://labor.mo.gov/media/22111/download",
    stateJobsUrl: "https://mocareers.mo.gov/",
    minEarnings: "You must have earned at least $2,250 in your base period, with at least $1,500 in one quarter and $750 in the remaining quarters. Total wages must be at least 1.5 times your highest quarter.",
    eligibility: [
      "You separated from your Missouri job through no fault of your own",
      "You earned at least $1,500 in one base period quarter and $750 across the remaining quarters",
      "Your total base period wages are at least 1.5 times your highest quarter",
      "You are able and available for full-time Missouri work",
      "You complete and report weekly work search activities through UInteract"
    ],
    howToFile: [
      "Visit labor.mo.gov to file online",
      "Create an account",
      "Provide personal and employment details",
      "Submit your claim",
      "File weekly certifications"
    ],
    documentsNeeded: [
      "Social Security number",
      "Missouri driver's license or state ID",
      "Employer information for every job in the past 18 months",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Filing late, a Missouri claim is effective the week you file it, not your last day worked, and an earlier start date is allowed only for good cause beyond your control",
      "Missing weekly certifications in UInteract",
      "Not visiting jobs.mo.gov at least once a month, Missouri lists it as a claimant requirement and failing to meet requirements may result in denial of benefits",
      "Not reporting partial-week earnings on UInteract"
    ],
    processingTime: "Claims typically take 2-3 weeks to process.",
    faq: [
      {
        question: "How much will I receive in Missouri?",
        answer: "Missouri pays up to $320 per week."
      },
      {
        question: "How long can I receive benefits?",
        answer: "Up to 20 weeks."
      },
      {
        question: "Can I file online?",
        answer: "Yes. File at labor.mo.gov or call 1-800-320-2519."
      }
    ],
    tips: [
      { headline: "Plan for 20 weeks max.", body: "Missouri's maximum duration is shorter than the national norm. Treat week one urgently, there's no extension if work doesn't materialize." },
      { headline: "Use UInteract for everything.", body: "Missouri consolidated UI into the UInteract portal, claims, certifications, messages. Bookmark it as your single source of truth." },
      { headline: "Visit jobs.mo.gov at least once a month.", body: "Missouri's claimant handbook lists visiting jobs.mo.gov at least once a month as a requirement, and failing to meet the listed requirements may result in denial of benefits. Setting up your MoJobs profile early also saves time if you are called to a Reemployment Services and Eligibility Assessment." },
      { headline: "Respond to UInteract messages quickly.", body: "Missouri sends fact-finding requests through UInteract, often with short deadlines. Check the portal weekly to avoid suspended payments." }
    ]
  },
  {
    name: "Montana",
    slug: "montana",
    abbreviation: "MT",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 805,
    maxWeeks: 24,
    waitingWeek: true,
    beyondBaseline: {
      trainingExtension: {
        name: "Training benefits for worker training program participants",
        detail:
          "Montana law provides additional benefits for people in approved training under MCA 39-51-2116. You must have exhausted regular benefits, be making satisfactory progress in state-approved or WIOA training necessary for reemployment, and have been separated from a declining occupation or a permanent reduction of operations. The statute itself sets no cap on weeks; ask the department what the current limit is. Not advertised, so ask by name.",
        url: "https://archive.legmt.gov/bills/mca/title_0390/chapter_0510/part_0210/section_0160/0390-0510-0210-0160.html",
      },
    },
    filingUrl: "https://uid.dli.mt.gov/",
    filingPhone: "1-406-444-2545",
    handbookUrl: "https://uid.dli.mt.gov/_docs/claims-processing/claimant-handbook.pdf",
    stateJobsUrl: "https://statecareers.mt.gov/",
    minEarnings: "You must have base period wages of at least 1.5 times your highest quarter wages and at least 7% of the state average annual wage.",
    eligibility: [
      "You separated from your Montana job through no fault of your own",
      "Your total base period wages equal at least 1.5 times your highest quarter",
      "Your earnings reach at least 7% of Montana's state average annual wage",
      "You are able and available for full-time Montana work",
      "You make work search contacts every week and report them when you request payment at uiclaimant.mt.gov"
    ],
    howToFile: [
      "Visit uiclaimant.mt.gov to file online",
      "Create an account",
      "Provide personal and employment information",
      "Submit your claim",
      "File weekly certifications"
    ],
    documentsNeeded: [
      "Social Security number",
      "Montana driver's license or state ID",
      "Employer details for every job in the last 18 months",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Filing late, a Montana claim is effective the Sunday of the week you file, and the department backdates only if you show good cause for the delay",
      "Missing weekly payment requests at uiclaimant.mt.gov",
      "Not reporting agricultural, ranch, or seasonal earnings",
    ],
    processingTime: "Claims typically take 2-3 weeks to process.",
    faq: [
      {
        question: "How much will I receive in Montana?",
        answer: "Montana pays up to $805 per week for benefit years starting July 1, 2026 through June 30, 2027."
      },
      {
        question: "How long can I receive benefits?",
        answer: "Up to 24 weeks."
      },
      {
        question: "Can I file online?",
        answer: "Yes. File at uid.dli.mt.gov or call 1-406-444-2545."
      }
    ],
    tips: [
      { headline: "Plan for 24 weeks max.", body: "Montana's duration is shorter than the national norm. Apply aggressively from week one and budget tightly." },
      { headline: "Report ranch and seasonal income.", body: "Montana's UI fund cross-references agricultural and ranch employer reports. Underreporting triggers fraud investigations." },
      { headline: "Request payment every week in the Claimant Center.", body: "Filing a claim is not the same as requesting payment. Each Sunday through Saturday, request payment for the prior week in the UI Claimant Center at uiclaimant.mt.gov. If you file a week late, you will be asked what prevented you from filing on time." }
    ]
  },
  {
    name: "Nebraska",
    slug: "nebraska",
    abbreviation: "NE",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 582,
    maxWeeks: 26,
    waitingWeek: true,
    beyondBaseline: {
      trainingExtension: {
        name: "Additional unemployment benefits",
        detail:
          "Nebraska law provides up to 26 additional weeks under section 48-628.17. You must be enrolled in approved or WIOA training no later than the end of your benefit year, have been separated from a declining occupation or a permanent reduction of operations, and be training for a high demand occupation. The statute requires the state to notify you of the enrolment requirement at your initial determination. Not advertised on the claimant pages, so ask by name.",
        url: "https://nebraskalegislature.gov/laws/statutes.php?statute=48-628.17",
      },
    },
    filingUrl: "https://dol.nebraska.gov/UIBenefits",
    filingPhone: "1-402-458-2500",
    handbookUrl: "https://dol.nebraska.gov/webdocs/Resources/Items/Updated%20English%20Handbook%20for%20Unemployed%20Workers.pdf",
    stateJobsUrl: "https://statejobs.nebraska.gov/",
    minEarnings: "You must have earned at least $5,440 in your base period, with at least $1,850 in one quarter and $800 in another.",
    eligibility: [
      "You separated from your Nebraska job through no fault of your own",
      "You earned at least $5,440 in base period wages, with $1,850 in one quarter and $800 in another",
      "You are able and available for full-time Nebraska work",
      "You complete weekly work search and report through NEworks",
      "You keep an online, searchable resume in NEworks.nebraska.gov, required to stay eligible"
    ],
    howToFile: [
      "Visit NEworks.nebraska.gov to file online",
      "Create an account",
      "Provide personal and employment information",
      "Submit your claim",
      "File weekly certifications"
    ],
    documentsNeeded: [
      "Social Security number",
      "Nebraska driver's license or state ID",
      "Employer information for every job in the past 18 months",
      "NEworks account credentials",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Leaving your NEworks resume offline, Nebraska requires an online, searchable resume in NEworks to stay eligible for benefits",
      "Filing late, Nebraska doesn't pay for weeks before the week you apply",
      "Missing weekly certifications on NEworks",
      "Not reporting partial earnings"
    ],
    processingTime: "Claims typically take 2-3 weeks to process.",
    faq: [
      {
        question: "How much will I receive in Nebraska?",
        answer: "Nebraska pays up to $582 per week."
      },
      {
        question: "How long can I receive benefits?",
        answer: "Up to 26 weeks."
      },
      {
        question: "Can I file online?",
        answer: "Yes. File at NEworks.nebraska.gov or call 1-402-458-2500."
      }
    ],
    tips: [
      { headline: "Use NEworks for everything.", body: "Nebraska consolidated UI and workforce services into NEworks. Filing, certification, work search, it all happens there." },
      { headline: "Put your NEworks resume online.", body: "Nebraska requires an online, searchable resume in NEworks to stay eligible for benefits. In Resume Builder, check that your resume shows as online, not offline." },
      { headline: "Document weekly job search activity.", body: "Nebraska DOL audits work search records. Keep a written log with date, employer, and contact method for every week claimed." },
      { headline: "Read the Nebraska Claimant Guide.", body: "Nebraska's official handbook explains the partial-earnings deduction formula clearly, important if you're working part-time while claiming." }
    ]
  },
  {
    name: "Nevada",
    slug: "nevada",
    abbreviation: "NV",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 657,
    maxWeeks: 26,
    waitingWeek: false,
    filingUrl: "https://nui.nv.gov/CSS/",
    filingPhone: "1-702-486-0350",
    handbookUrl: "https://detr.nv.gov/content/media/DETR_250032_001_Claimant_Handbook_EN_v3_8_2026.pdf",
    stateJobsUrl: "https://nvjobs.nv.gov/",
    minEarnings: "You must have earned at least $400 in your highest quarter. Total base period wages must be at least 1.5 times your highest quarter.",
    eligibility: [
      "You separated from your Nevada job through no fault of your own",
      "You earned at least $400 in your highest base period quarter",
      "Your total base period wages equal at least 1.5 times your highest quarter",
      "You are able and available for full-time Nevada work",
      "You complete weekly work search activities and report through Employ Nevada"
    ],
    howToFile: [
      "Visit nui.nv.gov and create a Claimant Self-Service (CSS) account",
      "Start a new claim; your claim takes effect the Sunday of the week you file",
      "Provide personal and employment information",
      "Filing registers Nevada residents with EmployNV automatically; out-of-state residents register with their local job service",
      "Submit a Weekly Certification each week to get paid"
    ],
    documentsNeeded: [
      "Social Security number",
      "Nevada driver's license or state ID",
      "Employer information for every job in the past 18 months",
      "EmployNV (employnv.gov) account credentials",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Missing your Weekly Certification on nui.nv.gov, no certification means no payment",
      "Not reporting tip income from Las Vegas hospitality jobs",
      "Filing late, Nevada claims start the Sunday of the week you file, and a claim can be predated no more than 2 weeks, only with good cause"
    ],
    processingTime: "Claims typically take 2-3 weeks to process.",
    faq: [
      {
        question: "How much will I receive in Nevada?",
        answer: "Nevada pays up to $657 per week for claims effective on or after July 1, 2026."
      },
      {
        question: "How long can I receive benefits?",
        answer: "Up to 26 weeks."
      },
      {
        question: "Can I file online?",
        answer: "Yes. File at nui.nv.gov through your Claimant Self-Service (CSS) account, or call 702-486-0350 (Southern Nevada), 775-684-0350 (Northern Nevada), or 888-890-8211 (rural and out of state)."
      }
    ],
    tips: [
      { headline: "No waiting week, file immediately.", body: "Nevada pays from your first eligible week, unlike most states. Your claim takes effect the Sunday of the week you file, so filing sooner starts your benefits sooner." },
      { headline: "Report all tip and gratuity income.", body: "Nevada's UI fund cross-references hospitality industry wage records. Underreporting tip income triggers overpayment investigations." },
      { headline: "Build out your EmployNV profile.", body: "Filing a Nevada claim registers you with EmployNV automatically if you live in Nevada. Posting a resume there is optional but helps employers find you. If you live out of state, register with your local job service." },
      { headline: "Use Benny and the how-to videos if you get stuck.", body: "The nui.nv.gov Claimant Self-Service portal has a built-in virtual assistant (Benny) and step-by-step how-to videos for filing, certifying, and appeals, available 24/7." }
    ]
  },
  {
    name: "New Hampshire",
    slug: "new-hampshire",
    abbreviation: "NH",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 427,
    maxWeeks: 26,
    waitingWeek: true,
    beyondBaseline: {
      selfEmployment: {
        name: "Pathway to Work",
        detail:
          "New Hampshire is one of only five states with self-employment assistance in law, where it is called Pathway to Work. You draw your existing benefits while working full time on a business, with work search waived. It adds no extra weeks. New Hampshire has the strictest entry in the country: you must apply within 60 days of your initial claim, have at least 18 weeks and 18 times your weekly amount left, and the programme is capped at 2.5 percent of claimants with a waiting list. We could not confirm from the state's website that it is currently enrolling, so call your local office and ask for Pathway to Work by name before you count on it.",
        url: "https://www.nhes.nh.gov",
      },
    },
    filingUrl: "https://www.nhes.nh.gov/individuals/file-unemployment-benefits",
    filingPhone: "1-603-271-7700",
    handbookUrl: "https://www.nhes.nh.gov/individuals/forms-publications-claimants",
    stateJobsUrl: "https://www.das.nh.gov/jobsearch/employment.aspx",
    minEarnings: "You must have earned at least $2,800 in your base period, with at least $1,400 in each of 2 calendar quarters.",
    eligibility: [
      "You separated from your New Hampshire job through no fault of your own",
      "You earned at least $2,800 in base period wages, with at least $1,400 in each of 2 quarters",
      "You are able and available for full-time New Hampshire work",
      "You complete weekly work search and report through NHES",
      "You serve a one-week unpaid waiting period before paid benefits begin"
    ],
    howToFile: [
      "Visit nhes.nh.gov to file online",
      "Create an account",
      "Provide personal and employment information",
      "Submit your claim",
      "File weekly certifications"
    ],
    documentsNeeded: [
      "Social Security number",
      "New Hampshire driver's license or state ID",
      "Employer details for every job in the past 18 months",
      "NH JobMatch account credentials",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Skipping NH JobMatch registration, from your third week NHES pays no benefits without an active job match registration",
      "Missing weekly certifications on nhes.nh.gov",
      "Not reporting partial earnings",
      "Filing late, New Hampshire doesn't backdate beyond your file week"
    ],
    processingTime: "Claims typically take 2-3 weeks to process.",
    faq: [
      {
        question: "How much will I receive in New Hampshire?",
        answer: "New Hampshire pays up to $427 per week. Note: New Hampshire has a one-week waiting period before benefits begin."
      },
      {
        question: "How long can I receive benefits?",
        answer: "Up to 26 weeks."
      },
      {
        question: "Can I file online?",
        answer: "Yes. File at nhes.nh.gov or call 1-603-271-7700."
      }
    ],
    tips: [
      { headline: "Register on NH JobMatch in your first two weeks.", body: "Your initial claim counts as your work registration for the first 2 weeks only. From the third week, NHES pays no benefits unless you have an active registration on the NH job match system, so set it up right after you file." },
      { headline: "Document weekly job search.", body: "NHES audits work search records. Keep a written log with date, employer, position, and method of contact for every week claimed." },
      { headline: "Read the NH UC Rights and Obligations book.", body: "New Hampshire's claimant handbook explains state-specific rules around partial earnings and severance, most first-time questions are answered there." },
      { headline: "Use nhes.nh.gov on desktop.", body: "New Hampshire's UI portal works best on a full browser. Mobile users have reported lost work mid-application." }
    ]
  },
  {
    name: "New Jersey",
    slug: "new-jersey",
    abbreviation: "NJ",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 937,
    maxWeeks: 26,
    waitingWeek: false,
    beyondBaseline: {
      trainingExtension: {
        name: "Additional Benefits During Training",
        detail:
          "New Jersey can add up to 26 weeks, but the gate is procedural and it is the strictest in the country. The state says plainly that you cannot be considered for Additional Benefits During Training, or for a training grant, if you enrol without working with a One-Stop career counsellor first. Enrolling on your own may also cost you the tuition funding and can jeopardise your ordinary benefits. Training must be for a labour demand occupation and must be full time.",
        url: "https://www.nj.gov/labor/myunemployment/jobseekers/training/index.shtml",
      },
    },
    filingUrl: "https://myunemployment.nj.gov/",
    filingPhone: "North NJ: 1-201-601-4100 | Central NJ: 1-732-761-2020 | South NJ: 1-856-507-2340",
    handbookUrl: "https://nj.gov/labor/myunemployment/assets/pdfs/PR-94.pdf",
    stateJobsUrl: "https://www.nj.gov/csc/jobs/",
    minEarnings: "You must have earned at least $319 per week for 20 or more weeks in covered employment during your base year, or a total of at least $16,000 (2027 figures).",
    eligibility: [
      "You separated from your New Jersey job through no fault of your own",
      "You earned at least $319 per week for 20 or more weeks during your base year, or $16,000 total",
      "You are able and immediately available for full-time work",
      "You complete weekly work search and report it to NJ DOL",
      "You register on the New Jersey Career Connections portal"
    ],
    howToFile: [
      "Visit myunemployment.nj.gov to file online",
      "Create an account",
      "Provide personal and employment information",
      "Submit your claim",
      "Certify weekly"
    ],
    documentsNeeded: [
      "Social Security number",
      "New Jersey driver's license or state ID",
      "Employer information for every job in the past 18 months",
      "USCIS alien registration number if you are not a US citizen",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Filing late, New Jersey has no waiting week, so filing immediately maximizes benefits",
      "Missing weekly certifications on myunemployment.nj.gov",
      "Not reporting partial earnings or 1099 work",
      "Skipping NJ Career Connections registration",
      "Filing an appeal after the deadline, NJ's appeal window is short and unforgiving"
    ],
    processingTime: "Claims typically take 2-3 weeks to process.",
    faq: [
      {
        question: "How much will I receive in New Jersey?",
        answer: "New Jersey pays up to $905 per week for claims filed in 2026 and up to $937 per week for claims filed on or after January 1, 2027. Dependency allowances cannot take you above that maximum. Your actual amount depends on your earnings during the base period."
      },
      {
        question: "How long can I receive benefits?",
        answer: "Up to 26 weeks. New Jersey has no waiting week, benefits begin immediately."
      },
      {
        question: "Can I file online?",
        answer: "Yes. File at myunemployment.nj.gov. You can also call: North NJ 201-601-4100, Central NJ 732-761-2020, or South NJ 856-507-2340."
      }
    ],
    tips: [
      { headline: "No waiting week, file the day you separate.", body: "New Jersey pays from your first eligible week. A delayed filing is pure money lost, no waiting period to absorb the gap." },
      { headline: "Use the right regional phone number.", body: "New Jersey routes UI calls by region: North 201-601-4100, Central 732-761-2020, South 856-507-2340. The wrong number bounces you and adds hold time." },
      { headline: "Claim your dependency allowance.", body: "New Jersey adds 7% of your weekly rate for the first dependent and 4% each for the next two, up to 15%, easy to miss. The allowance cannot push you above the state maximum." },
      { headline: "Watch the appeal deadline carefully.", body: "NJ's appeal window is short. If you miss it without a documented compelling reason, the case cannot be heard regardless of merits." }
    ]
  },
  {
    name: "New Mexico",
    slug: "new-mexico",
    abbreviation: "NM",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 598,
    maxWeeks: 26,
    waitingWeek: true,
    filingUrl: "https://www.dws.nm.gov/Unemployment",
    filingPhone: "1-877-664-6984",
    handbookUrl: "https://www.dws.nm.gov/Unemployment",
    stateJobsUrl: "https://careers.share.nm.gov/",
    minEarnings: "You must have wages in at least two quarters of your base period. Your weekly benefit amount is 53.5% of the average weekly wage in your highest quarter; check the New Mexico DWS site for the current minimum and maximum weekly benefit amounts.",
    eligibility: [
      "You separated from your New Mexico job through no fault of your own",
      "You have wages in at least two quarters of your base period",
      "You are able and available for full-time New Mexico employment",
      "You complete weekly work search activities and report through NM DWS",
      "You register for work separately on jobs.dws.nm.gov within 14 days of filing, or benefits are withheld until you do"
    ],
    howToFile: [
      "Visit jobs.dws.nm.gov to file online",
      "Create an account",
      "Provide personal and employment information",
      "Submit your claim",
      "File weekly certifications"
    ],
    documentsNeeded: [
      "Social Security number",
      "New Mexico driver's license or state ID",
      "Employer information for every job in the past 18 months",
      "NM Workforce Connection account credentials",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Filing late, your claim starts the Sunday of the week you file; you can request a backdate when you file, but it needs good cause, meaning circumstances beyond your control, and a fact-finding questionnaire",
      "Missing the weekly certification on jobs.dws.nm.gov",
      "Not reporting partial earnings",
      "Skipping NM Workforce Connection registration, you must register within 14 days or benefits are withheld"
    ],
    processingTime: "Claims typically take 2-3 weeks to process.",
    faq: [
      {
        question: "How much will I receive in New Mexico?",
        answer: "New Mexico pays up to $598 per week."
      },
      {
        question: "How long can I receive benefits?",
        answer: "Up to 26 weeks."
      },
      {
        question: "Can I file online?",
        answer: "Yes. File at jobs.dws.nm.gov or call 1-877-664-6984."
      }
    ],
    tips: [
      { headline: "Use jobs.dws.nm.gov for everything.", body: "New Mexico consolidated UI and workforce services into a single portal. Bookmark it for filing, certifying, and tracking work search." },
      { headline: "Document weekly job contacts.", body: "NM DWS audits work search records randomly. Keep a written log with date, employer, position, and contact method for every week claimed." },
      { headline: "Apply for SNAP if you qualify.", body: "At $598/week max, many New Mexico claimants also qualify for HSD assistance programs. Filing both the same week maximizes your safety net." },
      { headline: "Watch your jobs.dws.nm.gov inbox.", body: "New Mexico sends fact-finding requests through the portal, often with short deadlines. Check it weekly to avoid suspended payments." }
    ],
    metaDescription: "New Mexico: $598/week max, 26 weeks. 1-week unpaid wait. File jobs.dws.nm.gov same week. Benefit calculated from your highest-quarter wages."
  },
  {
    name: "New York",
    slug: "new-york",
    abbreviation: "NY",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 869,
    maxWeeks: 26,
    waitingWeek: true,
    beyondBaseline: {
      trainingExtension: {
        name: "Section 599",
        detail:
          "If your full-time training is approved before your regular benefits run out, New York can pay up to 26 additional weeks under Section 599.2. Two things to know. You must apply within the first 13 weeks of your claim to get the maximum, and the money is capped at $20 million a year with a live waiting list ordered by approval date. No retroactive payments are made, so if you finish your training before funds reach your date, you get nothing. Training must be at least 12 credit hours a semester or 12 classroom hours a week. This is not tuition assistance.",
        url: "https://dol.ny.gov/599-program",
      },
      selfEmployment: {
        name: "Self-Employment Assistance Program",
        detail:
          "New York is one of only five states running this. You work full time on a new business while drawing your existing benefits, with the work search requirement waived and your business income not deducted. It does not add weeks or money; you are spending the benefits you already had on your business instead of a job search. You need at least 13 weeks of benefits left when accepted, you can only do it once in your life, you cannot already own a business, and you must have written acceptance before you start trading.",
        url: "https://dol.ny.gov/SEAP",
      },
    },
    filingUrl: "https://dol.ny.gov/services/ui",
    filingPhone: "1-888-209-8124",
    handbookUrl: "https://dol.ny.gov/services/ui/P800-doc",
    stateJobsUrl: "https://statejobs.ny.gov/public/vacancytable.cfm",
    minEarnings: "You must have earned at least $3,400 in your highest quarter and total wages of at least 1.5 times your highest quarter.",
    eligibility: [
      "You separated from your New York job through no fault of your own",
      "You earned at least $3,400 in your highest base period quarter",
      "Your total base period wages equal at least 1.5 times your highest quarter",
      "You are ready, willing, and able to work, NY's specific availability standard",
      "You complete 3 weekly work search activities and document them"
    ],
    howToFile: [
      "Visit dol.ny.gov and select 'File a Claim'",
      "Create an NY.gov account if you don't have one",
      "Complete the online application",
      "Submit your claim",
      "Certify weekly through the online portal"
    ],
    documentsNeeded: [
      "Social Security number",
      "New York driver's license or state ID",
      "Complete employment history for the last 18 months",
      "Employer FEIN if available",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Missing the weekly certification on dol.ny.gov",
      "Not reporting freelance or gig work, NY requires reporting of all income",
      "Falling short of NY's required 3 work search activities per week"
    ],
    processingTime: "Claims are typically processed within 2-4 weeks.",
    faq: [
      {
        question: "Is New York's maximum unemployment benefit going up?",
        answer: "Not right now. It has been $869 a week since October 6, 2025, when it rose from $504 after six years frozen. Labor Law section 590 does schedule a further increase, to 50 percent of the state average weekly wage, starting the first Monday of October 2026. That did not happen. The same section blocks any scheduled increase unless the labor commissioner determines, on some day between April 1 and June 30, that the unemployment trust fund has reached thirty percent of what is called the average high cost multiple, a federal measure of how many years of high unemployment a state could pay for out of reserves. The 2025 state budget waived that condition for the October 2025 increase only. New York is nowhere near the threshold: the US Department of Labor put the state's multiple at 0.06 as of January 1, 2026, and the last year New York reached 1.0 was 1974. Paying off the roughly $7 billion federal loan in 2025 cleared the debt but did not build the reserve the statute asks for. Expect $869 to hold until that changes or the legislature carves out another exception."
      },
      {
        question: "What changed with New York's new unemployment system?",
        answer: "New York has launched an upgraded unemployment insurance system called Unemployment Services. Log in with your existing username and password to file a claim or certify for payments due to you. You still certify every week, in a window that opens on the Sunday that ends the week and runs through the following Saturday. New claims are now sent through ID.me for identity verification because the federal Social Security identity check is temporarily unavailable, so have your email, Social Security number and photo ID ready. NY DOL says some customers are seeing delays or certification issues and posts known issues and fixes at dol.ny.gov/services/ui/help. The phone claims line is still 1-888-209-8124."
      },
      {
        question: "How much will I receive in unemployment benefits in New York?",
        answer: "New York pays up to $869 per week as of October 2025. Your benefit amount is about half your average weekly wage, up to the maximum."
      },
      {
        question: "How long can I receive unemployment benefits in New York?",
        answer: "You can receive benefits for up to 26 weeks. New York has a 1-week unpaid waiting period: you are not paid for the first full week of your claim, but you must still claim it and stay eligible. File the week you separate so the waiting week starts right away."
      },
      {
        question: "Can I file for unemployment online in New York?",
        answer: "Yes. File at dol.ny.gov or call 1-888-209-8124. You can file any day of the week."
      }
    ],
    tips: [
      { headline: "New York moved to a new unemployment system: log in with your existing account.", body: "NY DOL has launched its upgraded Unemployment Services system. Log in with your existing username and password to file or certify for every payment due to you. NY DOL says some customers are seeing delays or certification issues; keep certifying each week, and if a week fails, certify it once NY posts a fix on its unemployment help page." },
      { headline: "New York has an unpaid waiting week, so file the day you separate.", body: "For claims filed since June 28, 2021, New York does not pay you for the first full week of your claim. You still have to claim that week and stay eligible. Filing immediately starts the waiting week sooner, so your first paid week comes sooner." },
      { headline: "Hit 3 work search activities each week.", body: "New York requires 3 documented work search activities. Falling short disqualifies the entire week, not just reduces it." },
      { headline: "Report all freelance and gig income.", body: "New York DOL cross-references 1099 records. Underreporting freelance income from platforms like Uber or Upwork triggers fraud investigations." },
      { headline: "New claims now verify identity through ID.me.", body: "NY DOL says all new claims are directed to ID.me because the federal SSA identity check is temporarily unavailable. Have your email, Social Security number, and photo ID ready, and finish ID.me promptly to avoid delays." }
    ],
    metaDescription: "New York: $869/week max, 26 weeks. 1-week unpaid wait. File dol.ny.gov the week you separate. Log in to the new Unemployment Services system with your existing username and password."
  },
  {
    name: "North Carolina",
    slug: "north-carolina",
    abbreviation: "NC",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 350,
    maxWeeks: 12,
    waitingWeek: true,
    filingUrl: "https://des.nc.gov/individuals/apply-unemployment",
    filingPhone: "1-888-737-0259",
    handbookUrl: "https://www.des.nc.gov/documents/guide-ui-benefits-english/open",
    stateJobsUrl: "https://oshr.nc.gov/work-nc",
    minEarnings: "You must have wages in at least two base period quarters totaling at least 6 times the state average weekly insured wage (an indexed figure set each year).",
    eligibility: [
      "You separated from your North Carolina job through no fault of your own",
      "You have wages in at least two base period quarters totaling at least 6 times the state average weekly insured wage",
      "You are able and available for full-time North Carolina work",
      "You complete weekly work search activities and record them in your MyNCUIBenefits account",
      "You serve a one-week unpaid waiting period before paid benefits begin"
    ],
    howToFile: [
      "Visit des.nc.gov to file online",
      "Create an account",
      "Provide personal and employment information",
      "Submit your claim",
      "File weekly certifications"
    ],
    documentsNeeded: [
      "Social Security number",
      "North Carolina driver's license or state ID",
      "Employer information for every job in the past 18 months",
      "NCWorks account credentials",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Plan for only 12 weeks, North Carolina ties Florida for the shortest duration in the nation",
      "Missing the weekly certification on des.nc.gov",
      "Skipping NCWorks.gov registration",
      "Filing late, DES only backdates a claim in narrow cases such as a natural disaster or an employer pressuring you not to file, so apply the same week you become unemployed"
    ],
    processingTime: "Claims typically take 2-3 weeks to process.",
    faq: [
      {
        question: "How much will I receive in North Carolina?",
        answer: "North Carolina pays up to $350 per week, the maximum set by G.S. 96-14.2."
      },
      {
        question: "How long can I receive benefits?",
        answer: "Up to 12 weeks, tied with Florida for the shortest in the nation."
      },
      {
        question: "Can I file online?",
        answer: "Yes. File at des.nc.gov or call 1-888-737-0259."
      }
    ],
    tips: [
      { headline: "Plan finances for 12 weeks max.", body: "North Carolina ties with Florida for the shortest duration in the country. Treat week one urgently, the runway is 12 weeks, period." },
      { headline: "Register on NCWorks the same day you file.", body: "DES says you must register at NCWorks.gov to get benefits, and if you do not register or keep the account active, your benefits may be delayed or denied. NCWorks is separate from DES, so your MyNCUIBenefits login does not cover it. If 90 days pass without logging in to NCWorks, log in again to reactivate it." },
      { headline: "Document weekly job search.", body: "NC DES audits work search records. Keep written records with date, employer, position, and method for every week claimed." },
      { headline: "Read the NC UI Benefits Guide.", body: "North Carolina's claimant guide is one of the clearer state handbooks, it covers filing, weekly certification, and work search requirements." }
    ],
    metaDescription: "North Carolina: $350/week max, 12 weeks. 1-week wait. One of the shortest UI caps in the US. File DES same week. NCWorks registration required."
  },
  {
    name: "North Dakota",
    slug: "north-dakota",
    abbreviation: "ND",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 800,
    maxWeeks: 26,
    waitingWeek: true,
    filingUrl: "https://www.jobsnd.com/unemployment-individuals/file-claim",
    filingPhone: "1-701-328-4995",
    handbookUrl: "https://www.jobsnd.com/sites/default/files/documents/jsnd-documents/UI/uiclaimantguidejsnd4003_0824%202026%20%283%29.pdf",
    stateJobsUrl: "https://www.omb.nd.gov/team-nd-careers/career-openings",
    minEarnings: "You must have wages in at least two base period quarters and total base period wages of at least 1.5 times your highest quarter. North Dakota uses a formula rather than a fixed dollar minimum.",
    eligibility: [
      "You separated from your North Dakota job through no fault of your own",
      "You have wages in at least two base period quarters totaling at least 1.5 times your highest quarter",
      "You are able and available for full-time North Dakota work",
      "You complete weekly work search activities and report through Job Service ND",
      "You post an online resume on jobsnd.com within 10 days of filing, unless you are returning to the employer that laid you off"
    ],
    howToFile: [
      "Visit jobsnd.com to file online",
      "Create an account",
      "Provide personal and employment information",
      "Submit your claim",
      "File weekly certifications"
    ],
    documentsNeeded: [
      "Social Security number",
      "North Dakota driver's license or state ID",
      "Employer details for every job in the past 18 months",
      "Job Service ND account credentials",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Skipping your jobsnd.com resume, you must post one within 10 days of filing and keep it active, or JSND puts a stop on your claim",
      "Filing late, North Dakota doesn't backdate beyond the Sunday of your file week",
      "Not reporting oil-field, agricultural, or seasonal earnings",
      "Missing weekly certifications on jobsnd.com"
    ],
    processingTime: "Claims typically take 2-3 weeks to process.",
    faq: [
      {
        question: "How much will I receive in North Dakota?",
        answer: "North Dakota pays up to $800 per week for claims on the July 5, 2026 to July 3, 2027 schedule."
      },
      {
        question: "How long can I receive benefits?",
        answer: "Up to 26 weeks."
      },
      {
        question: "Can I file online?",
        answer: "Yes. File at jobsnd.com or call 1-701-328-4995."
      }
    ],
    tips: [
      { headline: "Report oil-field and agricultural earnings.", body: "Report all gross earnings for each week you work, including oil-field, farm and seasonal jobs. Unreported wages can lead to an overpayment you have to pay back." },
      { headline: "Post your jobsnd.com resume within 10 days.", body: "Job Service ND puts a stop on your claim if you don't have an active online resume within 10 days of filing, unless you are returning to the employer that laid you off. Resumes expire after 90 days, so update yours to keep payments flowing." },
      { headline: "File during off-peak hours.", body: "North Dakota's jobsnd.com has occasional outages during peak filing periods. Early morning filings complete most reliably." },
      { headline: "Keep employer separation paperwork.", body: "If you worked seasonal oil-field jobs, Job Service North Dakota may request specific shutdown or layoff paperwork, keep it from the start." }
    ],
    metaDescription: "North Dakota: $800/week max, 26 weeks. 1-week unpaid wait. File at jobsnd.com the week you separate, no backdating. Post a resume within 10 days."
  },
  {
    name: "Ohio",
    slug: "ohio",
    abbreviation: "OH",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 648,
    maxWeeks: 26,
    waitingWeek: true,
    filingUrl: "https://unemployment.ohio.gov/",
    filingPhone: "1-877-644-6562",
    handbookUrl: "https://dam.assets.ohio.gov/image/upload/jfs.ohio.gov/EBS/Programs%20Rules%20and%20Resources/OUIO/Active_Work_Search_And_Reemployment_Activities.pdf",
    stateJobsUrl: "https://careers.ohio.gov/",
    minEarnings: "You must have worked at least 20 weeks and earned an average of at least $365 per week during your base period (2027 figure).",
    eligibility: [
      "You separated from your Ohio job through no fault of your own",
      "You worked at least 20 weeks during your base period",
      "You averaged at least $365 per week in base period earnings",
      "You are able and available for full-time Ohio work",
      "You complete weekly work search activities through OhioMeansJobs"
    ],
    howToFile: [
      "Visit unemployment.ohio.gov to file online",
      "Create an account",
      "Provide personal and employment information",
      "Submit your claim",
      "File weekly certifications"
    ],
    documentsNeeded: [
      "Social Security number",
      "Ohio driver's license or state ID",
      "Employer information for every job in the past 18 months",
      "OhioMeansJobs account credentials",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Skipping your OhioMeansJobs.com tasks, ODJFS denies benefits if you have not uploaded a searchable resume by week 4 or finished the Career Profile survey by week 8",
      "Missing weekly certifications on unemployment.ohio.gov",
      "Not reporting partial or 1099 earnings",
      "Filing late, Ohio doesn't backdate beyond your file week"
    ],
    processingTime: "Claims typically take 2-3 weeks to process.",
    faq: [
      {
        question: "How much will I receive in Ohio?",
        answer: "Ohio pays up to $600 per week (up to $842 with dependents) for claims filed in 2026. For claims filed in 2027 the maximums are $648 with no dependents, $786 with one or two, and $874 with three or more, and the minimum average weekly wage to qualify rises to $365."
      },
      {
        question: "How long can I receive benefits?",
        answer: "Up to 26 weeks."
      },
      {
        question: "Can I file online?",
        answer: "Yes. File at unemployment.ohio.gov or call 1-877-644-6562."
      }
    ],
    tips: [
      { headline: "Claim your dependents.", body: "Ohio's 2027 max is $786/week with one or two dependents and $874 with three or more, well above the $648 base. Don't miss listing every dependent at filing." },
      { headline: "Finish your OhioMeansJobs.com tasks early.", body: "ODJFS creates your OhioMeansJobs.com account automatically when you apply and sends you login details. You must upload a complete, searchable resume by week 4 and finish the Career Profile survey by week 8, or benefits are denied until you do." },
      { headline: "Document the 20-weeks-worked threshold.", body: "Ohio's eligibility requires at least 20 weeks of work in the base period. Have pay stubs ready in case ODJFS asks for verification." },
      { headline: "Watch your unemployment.ohio.gov inbox.", body: "Ohio sends fact-finding questionnaires through the portal, often with short deadlines. Missing one suspends your claim." }
    ],
    metaDescription: "Ohio: $648/week base (up to $874 with dependents), 26 weeks. 1-week wait. File at unemployment.ohio.gov the week you separate. Upload your OhioMeansJobs resume by week 4."
  },
  {
    name: "Oklahoma",
    slug: "oklahoma",
    abbreviation: "OK",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 703,
    maxWeeks: 16,
    waitingWeek: true,
    metaDescription: "Oklahoma unemployment: up to $703/week in 2027, 16 weeks max, 1-week wait. File at claimantportal.oesc.ok.gov the week you're laid off.",
    filingUrl: "https://claimantportal.oesc.ok.gov/",
    filingPhone: "1-405-525-1500",
    handbookUrl: "https://www.oklahoma.gov/content/dam/ok/en/oesc/documents/forms/OES-339.pdf",
    minEarnings: "You must have earned at least $1,500 in your base period, and your total base period wages must be at least one and a half times the wages in your highest quarter.",
    eligibility: [
      "You separated from your Oklahoma job through no fault of your own",
      "You earned at least $1,500 in base period wages, totaling at least one and a half times your highest quarter",
      "You are able and available for full-time Oklahoma work",
      "You complete weekly work search activities and report through OESC",
      "You register a job seeker account on EmployOklahoma and upload and publish your resume, required for benefits"
    ],
    howToFile: [
      "Visit claimantportal.oesc.ok.gov to file online",
      "Create an account",
      "Provide personal and employment information",
      "Submit your claim",
      "File weekly certifications"
    ],
    documentsNeeded: [
      "Social Security number",
      "Oklahoma driver's license or state ID",
      "Employer information for every job in the past 18 months",
      "An up-to-date resume to publish on EmployOklahoma",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Not publishing your resume on EmployOklahoma, failing to publish it stops benefits from being issued",
      "Filing late, Oklahoma doesn't backdate beyond your file week",
      "Missing weekly certifications on claimantportal.oesc.ok.gov",
      "Not reporting oil-field or agricultural earnings"
    ],
    processingTime: "Claims typically take 2-3 weeks to process.",
    faq: [
      {
        question: "How much will I receive in Oklahoma?",
        answer: "Oklahoma pays up to $649 per week in 2026. OESC has published a maximum of $703 per week for 2027."
      },
      {
        question: "How long can I receive benefits?",
        answer: "Up to 16 weeks."
      },
      {
        question: "Can I file online?",
        answer: "Yes. File at claimantportal.oesc.ok.gov or call 1-405-525-1500."
      }
    ],
    tips: [
      { headline: "Plan for 16 weeks max.", body: "Oklahoma's duration is shorter than the national norm. Treat week one with urgency, there's no extension if work doesn't materialize." },
      { headline: "Publish your resume on EmployOklahoma immediately.", body: "OESC requires a job seeker account on employoklahoma.gov with a published resume. Failing to publish it stops benefits from being issued, so do it the same day you file." },
      { headline: "Report oil-field and ag earnings.", body: "Report all gross earnings for each week you work, including oil-field, farm and seasonal jobs. Unreported wages can lead to an overpayment you have to pay back." },
      { headline: "Read OES-339 (the official handbook).", body: "Oklahoma's claimant handbook explains the partial-earnings deduction and base period rules in plain language." }
    ]
  },
  {
    name: "Oregon",
    slug: "oregon",
    abbreviation: "OR",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 902,
    maxWeeks: 26,
    waitingWeek: true,
    beyondBaseline: {
      trainingExtension: {
        name: "Training Unemployment Insurance, plus Supplemental Unemployment for Dislocated Workers",
        detail:
          "Approved full-time training waives your work search, and dislocated workers in it can then get up to 26 more weeks, or until the training ends, whichever comes first. Oregon is unusually welcoming about applying: its own guidance says to apply even if you are unsure whether you qualify. If you have been unemployed eight consecutive weeks you may count as dislocated. You still pay for the training yourself.",
        url: "https://unemployment.oregon.gov/tui",
      },
      selfEmployment: {
        name: "Self-Employment Assistance",
        detail:
          "One of only five states running this. You draw your existing benefits while working full time on a business, with work search waived. Oregon states plainly that it does not extend your claim or add funds, though its statute does allow a further period in lieu of extended benefits when those are payable. Within 45 days of acceptance you must supply a business identification number, a federal employer identification number and a business plan. Cannabis businesses are excluded.",
        url: "https://unemployment.oregon.gov/self-employment",
      },
    },
    metaDescription: "Oregon unemployment: up to $902/week, 26 weeks, 1-week wait. File Frances Online at unemployment.oregon.gov the week you separate.",
    filingUrl: "https://unemployment.oregon.gov/",
    filingPhone: "1-877-345-3484",
    handbookUrl: "https://unemployment.oregon.gov/uploads/docs/UIPUB350-EN.pdf",
    stateJobsUrl: "https://www.oregon.gov/jobs/pages/index.aspx",
    minEarnings: "You must have earned at least $1,000 in your base year, with total base year wages of at least one and a half times your highest quarter. If you do not meet that test, you can qualify by working at least 500 hours in the base year.",
    eligibility: [
      "You separated from your Oregon job through no fault of your own",
      "You earned at least $1,000 in base year wages and at least one and a half times your highest quarter, or worked at least 500 hours in the base year",
      "You are able and available for full-time Oregon work",
      "You complete weekly work search activities and report through Frances Online",
      "You register in iMatchSkills within 14 days of filing your claim, or in your home state's job system if you live outside Oregon"
    ],
    howToFile: [
      "Visit unemployment.oregon.gov to file online",
      "Create an account in Frances Online",
      "Provide personal and employment information",
      "Submit your claim",
      "File weekly certifications"
    ],
    documentsNeeded: [
      "Social Security number",
      "Oregon driver's license or state ID",
      "Employer information for every job in the past 18 months",
      "iMatchSkills account credentials",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Skipping iMatchSkills registration, OED requires you to complete it within 14 days of filing your claim to receive benefits",
      "Missing weekly certifications in Frances Online",
      "Not reporting partial or 1099 earnings",
      "Filing late, an Oregon claim starts the Sunday of the week you file, and OED only backdates it if you had documented contact with the department in the earlier week"
    ],
    processingTime: "Claims typically take 2-3 weeks to process.",
    faq: [
      {
        question: "How much will I receive in Oregon?",
        answer: "Oregon pays up to $902 per week."
      },
      {
        question: "How long can I receive benefits?",
        answer: "Up to 26 weeks."
      },
      {
        question: "Can I file online?",
        answer: "Yes. File at unemployment.oregon.gov or call 1-877-345-3484."
      }
    ],
    tips: [
      { headline: "Use Frances Online for your claim.", body: "Oregon unemployment claims are filed and managed in Frances Online at frances.oregon.gov. Bookmark unemployment.oregon.gov for official updates." },
      { headline: "Finish your iMatchSkills registration within 14 days.", body: "Filing your claim creates a partial iMatchSkills registration, but you must complete it and attend an orientation with WorkSource Oregon staff. OED requires this within 14 days of filing to receive benefits." },
      { headline: "Document weekly job search.", body: "Oregon audits work search records. Keep a written log with date, employer, position, and method for every week claimed." },
      { headline: "Watch your Frances Online inbox.", body: "Oregon sends fact-finding requests through Frances Online, often with short deadlines. Check the portal weekly." }
    ]
  },
  {
    name: "Pennsylvania",
    slug: "pennsylvania",
    abbreviation: "PA",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 605,
    maxWeeks: 26,
    waitingWeek: true,
    metaDescription: "Pennsylvania UC: $605/week max rate, but a 3.2% solvency reduction means $585 is the most actually paid. Up to 26 weeks. File a weekly certification.",
    filingUrl: "https://www.pa.gov/services/dli/apply-for-unemployment-compensation-benefits",
    filingPhone: "1-888-313-7284",
    handbookUrl: "https://www.pa.gov/content/dam/copapwp-pagov/en/dli/documents/uc/ucp-forms/ucp-1.pdf",
    stateJobsUrl: "https://careers.employment.pa.gov/",
    minEarnings: "You must have earned at least $116 per week for at least 18 credit weeks, with total base period wages of at least $2,718. At least 37% of wages must come from outside your highest quarter.",
    eligibility: [
      "You separated from your Pennsylvania job through no fault of your own",
      "You earned at least $116 per week for 18 or more credit weeks",
      "Your total base period wages are at least $2,718, with 37%+ outside your highest quarter",
      "You are able and available for full-time Pennsylvania work",
      "You register with PA CareerLink, including a Keystone ID and a resume, within 30 days of filing, unless you are exempt"
    ],
    howToFile: [
      "Visit uc.pa.gov to file online",
      "Create a Keystone ID account",
      "Provide personal and employment information",
      "Submit your claim",
      "File a weekly claim every week, Sunday through Saturday, for the week before"
    ],
    documentsNeeded: [
      "Social Security number",
      "Pennsylvania driver's license or state ID",
      "Employer information for every job in the past 18 months",
      "Keystone ID login credentials (a Pennsylvania state ID system)",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Missing a weekly claim: Pennsylvania claims are filed every week and are due by 11:59 PM Saturday",
      "Skipping PA CareerLink registration, if you have not registered with a resume within 30 days of filing you can be disqualified until you do",
      "Not reporting any earnings, including 1099 or temp work",
      "Letting your Keystone ID password expire, locked accounts cost days at exactly the wrong time"
    ],
    processingTime: "Claims typically take 2-4 weeks to process.",
    faq: [
      {
        question: "How much will I receive in Pennsylvania?",
        answer: "Pennsylvania's maximum weekly benefit rate is $605, plus a dependents allowance of $5 a week for one dependent or $8 for two or more. A trust fund benefit reduction, shown on your Notice of Financial Determination, can lower what is actually paid."
      },
      {
        question: "How long can I receive benefits?",
        answer: "Up to 26 weeks."
      },
      {
        question: "Can I file online?",
        answer: "Yes. File at uc.pa.gov or call 1-888-313-7284."
      }
    ],
    tips: [
      { headline: "File your weekly claim every week.", body: "Pennsylvania UC uses weekly claims. File during the week (Sunday through Saturday) right after the week you were unemployed, by 11:59 PM Saturday." },
      { headline: "Save your Keystone ID password.", body: "Pennsylvania uses Keystone ID across multiple state services. Account lockouts cost days, don't let your password expire mid-claim." },
      { headline: "Register on PA CareerLink right away.", body: "Pennsylvania requires you to register on PA CareerLink, with a Keystone ID and a resume, within 30 days of filing unless you are exempt. Miss it and you can be disqualified until you register, so do it the week you file." },
      { headline: "Track 18 credit weeks.", body: "Pennsylvania's eligibility requires 18 credit weeks of qualifying wages. Have pay stubs or W-2s ready in case UC requests verification." }
    ]
  },
  {
    name: "Rhode Island",
    slug: "rhode-island",
    abbreviation: "RI",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 777,
    maxWeeks: 26,
    waitingWeek: true,
    metaDescription: "Rhode Island: $777/week max before dependents, up to $971 with five. 26 weeks, 1-week wait. File at dlt.ri.gov the week you separate.",
    filingUrl: "https://dlt.ri.gov/individuals/unemployment-insurance",
    filingPhone: "1-401-415-6772",
    handbookUrl: "https://dlt.ri.gov/sites/g/files/xkgbur571/files/2025-11/FINAL%20UI%20Benefit%20Rights%20-%20Nov.%202025.pdf",
    stateJobsUrl: "https://www.ri.gov/employment/",
    minEarnings: "You must have earned at least $19,200 in your base period, or at least $3,200 in one quarter with total base period wages of at least 1.5 times your highest quarter and at least $6,400 overall.",
    eligibility: [
      "You separated from your Rhode Island job through no fault of your own",
      "You earned at least $19,200 in base period wages, or $3,200 in one quarter plus the alternative wage tests",
      "You are able and available for full-time Rhode Island work",
      "You complete weekly work search activities and report through DLT",
      "You are registered with reemployment services, which DLT does for you when you file if you live or commute to work in Rhode Island"
    ],
    howToFile: [
      "Visit dlt.ri.gov to file online",
      "Create an account",
      "Provide personal and employment information",
      "Submit your claim",
      "File weekly certifications"
    ],
    documentsNeeded: [
      "Social Security number",
      "Rhode Island driver's license or state ID",
      "Employer information for every job in the past 18 months",
      "Spouse and dependent information for the dependency allowance",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Filing late, Rhode Island's seven-day waiting period starts on the Sunday of the week you file, so file the day you separate",
      "Not claiming the dependency allowance, RI adds significant amounts per dependent",
      "Missing weekly certifications on dlt.ri.gov",
      "Missing a RESEA appointment, if DLT selects you, attending keeps your benefits uninterrupted"
    ],
    processingTime: "Claims typically take 2-3 weeks to process.",
    faq: [
      {
        question: "How much will I receive in Rhode Island?",
        answer: "Rhode Island pays up to $777 per week (up to $971 with dependents)."
      },
      {
        question: "How long can I receive benefits?",
        answer: "Up to 26 weeks."
      },
      {
        question: "Can I file online?",
        answer: "Yes. File at dlt.ri.gov or call 1-401-415-6772."
      }
    ],
    tips: [
      { headline: "Serve the waiting week early: file immediately.", body: "Rhode Island has a seven-day waiting period that begins on the Sunday of the week you file. Filing the day you separate starts it sooner." },
      { headline: "Claim every dependent.", body: "Rhode Island's max with dependents is $971/week. Without them, you cap at $777. Don't skip listing every dependent at filing." },
      { headline: "Watch for a RESEA appointment.", body: "DLT registers Rhode Island residents and commuters with reemployment services automatically when you file. If you are selected for a Reemployment Services and Eligibility Assessment appointment, attend it so your benefits continue uninterrupted." },
      { headline: "Read DLT's Benefit Rights guide.", body: "Rhode Island's Benefit Rights and Responsibilities guide covers who qualifies for a dependency allowance, how part-time earnings affect your benefit, and what you must do each week." }
    ]
  },
  {
    name: "South Carolina",
    slug: "south-carolina",
    abbreviation: "SC",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 350,
    maxWeeks: 20,
    waitingWeek: true,
    metaDescription: "South Carolina unemployment: $350/week max, up to 20 weeks, 1-week wait. File at dew.sc.gov the week you're laid off.",
    filingUrl: "https://dew.sc.gov/individuals/applying-benefits",
    filingPhone: "1-866-831-1724",
    handbookUrl: "https://dew.sc.gov/claimant-handbook",
    stateJobsUrl: "https://careers.sc.gov/",
    minEarnings: "You must have earned at least $1,092 in your highest base period quarter and at least $4,455 in total base period wages, with wages in at least two quarters and total wages of at least 1.5 times your highest quarter.",
    eligibility: [
      "You separated from your South Carolina job through no fault of your own",
      "You earned at least $1,092 in your highest base period quarter and at least $4,455 in total base period wages",
      "You are able and available for full-time South Carolina work",
      "You complete weekly work search activities through SC Works Online Services",
      "You serve a one-week unpaid waiting period before benefits begin"
    ],
    howToFile: [
      "Visit dew.sc.gov to file online",
      "Create an account",
      "Provide personal and employment information",
      "Submit your claim",
      "File weekly certifications"
    ],
    documentsNeeded: [
      "Social Security number",
      "South Carolina driver's license or state ID",
      "Employer information for every job in the past 18 months",
      "SC Works Online Services account credentials",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Skipping SC Works Online Services registration, DEW only releases payment once you certify and complete your two weekly work searches in SCWOS",
      "Missing weekly certifications on dew.sc.gov",
      "Falling short of the SC-required weekly work search activities",
      "Not reporting partial or 1099 earnings"
    ],
    processingTime: "Claims typically take 2-3 weeks to process.",
    faq: [
      {
        question: "How much will I receive in South Carolina?",
        answer: "South Carolina pays up to $350 per week."
      },
      {
        question: "How long can I receive benefits?",
        answer: "Up to 20 weeks."
      },
      {
        question: "Can I file online?",
        answer: "Yes. File at dew.sc.gov or call 1-866-831-1724."
      }
    ],
    tips: [
      { headline: "Plan for 20 weeks max.", body: "South Carolina's duration is shorter than the national norm. Apply aggressively from week one, there's no extension if work doesn't materialize." },
      { headline: "Register on SC Works Online Services.", body: "Create your SCWOS account at jobs.scworks.org right after you file. It is a separate account from MyBenefits, and DEW only releases each payment after you certify and log two work searches in SCWOS that week." },
      { headline: "Document weekly job search.", body: "SC DEW audits work search records. Keep a written log with date, employer, position, and method for every week claimed." },
      { headline: "Watch the dew.sc.gov inbox.", body: "South Carolina sends fact-finding requests through the DEW portal, often with short deadlines. Check it weekly to avoid suspended payments." }
    ]
  },
  {
    name: "South Dakota",
    slug: "south-dakota",
    abbreviation: "SD",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 575,
    maxWeeks: 26,
    waitingWeek: true,
    filingUrl: "https://dlr.sd.gov/ra/individuals/file_claim.aspx",
    filingPhone: "1-605-626-3179",
    handbookUrl: "https://dlr.sd.gov/ra/publications/ra-claimant-handbook.pdf",
    stateJobsUrl: "https://bhr.sd.gov/job-seekers/",
    minEarnings: "You must have earned at least $728 in your highest quarter of your base period.",
    eligibility: [
      "You separated from your South Dakota job through no fault of your own",
      "You earned at least $728 in your highest base period quarter",
      "You are able and available for full-time South Dakota work",
      "You complete weekly work search activities and report to SD DLR",
      "You are registered on SDWORKS automatically when you file, and you look for work each week"
    ],
    howToFile: [
      "Visit dlr.sd.gov to file online",
      "Create an account",
      "Provide personal and employment information",
      "Submit your claim",
      "File weekly certifications"
    ],
    documentsNeeded: [
      "Social Security number",
      "South Dakota driver's license or state ID",
      "Employer information for every job in the past 18 months",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Missing weekly certifications on dlr.sd.gov",
      "Not reporting agricultural or seasonal earnings",
      "Filing late, a South Dakota claim starts the Sunday of the week you file unless you can show good cause for an earlier date"
    ],
    processingTime: "Claims typically take 2-3 weeks to process.",
    faq: [
      {
        question: "How much will I receive in South Dakota?",
        answer: "South Dakota pays up to $575 per week for claims effective on or after July 5, 2026."
      },
      {
        question: "How long can I receive benefits?",
        answer: "Up to 26 weeks."
      },
      {
        question: "Can I file online?",
        answer: "Yes. File at dlr.sd.gov or call the Claims Call Center at 1-605-626-3179."
      }
    ],
    tips: [
      { headline: "SDWORKS registration is automatic.", body: "South Dakota claimants are registered with SDWORKS, the state job database, when the claim is filed. Log in and keep your profile current so employers can find you." },
      { headline: "Report agricultural earnings.", body: "South Dakota's UI fund cross-references farm and ranch employer reports. Underreporting triggers fraud investigations." },
      { headline: "Use dlr.sd.gov on desktop.", body: "South Dakota's UI portal works most reliably on a full browser. Mobile sessions have been known to drop mid-application." },
      { headline: "Read the official claimant handbook.", body: "South Dakota's claimant handbook explains the partial-earnings deduction and base period rules clearly." }
    ]
  },
  {
    name: "Tennessee",
    slug: "tennessee",
    abbreviation: "TN",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 325,
    maxWeeks: 12,
    waitingWeek: true,
    filingUrl: "https://www.jobs4tn.gov/",
    filingPhone: "1-844-224-5818",
    handbookUrl: "https://www.jobs4tn.gov/admin/gsipub/htmlarea/uploads/UIBenefitRightsInformation.pdf",
    stateJobsUrl: "https://www.tn.gov/careers.html",
    minEarnings: "You must have wages averaging at least $780.01 in each of your two highest base period quarters.",
    eligibility: [
      "You separated from your Tennessee job through no fault of your own",
      "You earned an average of at least $780.01 in each of your two highest base period quarters",
      "You are able and available for full-time Tennessee work",
      "You complete weekly work search activities and report through Jobs4TN",
      "You serve a one-week waiting week, which Tennessee pays back as a double payment once you are eligible for four consecutive weeks"
    ],
    howToFile: [
      "Visit jobs4tn.gov to file online",
      "Create an account",
      "Provide personal and employment information",
      "Submit your claim",
      "File weekly certifications"
    ],
    documentsNeeded: [
      "Social Security number",
      "Tennessee driver's license or state ID",
      "Employer information for every job in the past 18 months",
      "Jobs4TN account credentials",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Plan for 12 weeks max, Tennessee has one of the shortest durations in the country",
      "Missing weekly certifications on jobs4tn.gov",
      "Logging fewer than 4 work search activities a week, Tennessee has you report 4 on every Jobs4TN weekly certification",
      "Not reporting partial-week earnings"
    ],
    processingTime: "Claims typically take 2-3 weeks to process.",
    faq: [
      {
        question: "How much will I receive in Tennessee?",
        answer: "Tennessee pays up to $325 per week."
      },
      {
        question: "How long can I receive benefits?",
        answer: "Up to 12 weeks (may increase up to 20 weeks if the state unemployment rate rises above 5.5%)."
      },
      {
        question: "Can I file online?",
        answer: "Yes. File at jobs4tn.gov or call 1-844-224-5818."
      }
    ],
    tips: [
      { headline: "Plan finances for 12 weeks max.", body: "Tennessee ties Florida and North Carolina for shortest duration. Treat week one urgently, your runway is 12 weeks unless the state unemployment rate rises." },
      { headline: "Answer Jobs4TN questionnaires within 7 days.", body: "Your Tennessee claim lives in your Jobs4TN.gov Unemployment Claimant e-Services account. Fact-finding questionnaires show up there right after you file and are due by the date shown, usually within 7 days of filing." },
      { headline: "Document weekly job search.", body: "Tennessee audits work search. Keep a written log with date, employer, position, and method of contact for every week claimed." },
      { headline: "Watch your jobs4tn.gov inbox.", body: "Tennessee sends fact-finding requests through Jobs4TN, often with short deadlines. Missing one suspends your claim." }
    ]
  },
  {
    name: "Texas",
    slug: "texas",
    abbreviation: "TX",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 619,
    maxWeeks: 26,
    waitingWeek: true,
    filingUrl: "https://www.twc.texas.gov/services/apply-benefits",
    filingPhone: "1-800-939-6631",
    handbookUrl: "https://www.twc.texas.gov/sites/default/files/ui/docs/unemployment-benefits-handbook-twc.pdf",
    stateJobsUrl: "https://capps.taleo.net/careersection/ex/jobsearch.ftl",
    minEarnings: "You must have wages in at least two base period quarters and total base period wages of at least 37 times your weekly benefit amount.",
    eligibility: [
      "You separated from your Texas job through no fault of your own",
      "You have wages in at least two base period quarters totaling at least 37 times your weekly benefit amount",
      "You are physically able and available for full-time Texas work",
      "You complete weekly work search activities and report through TWC",
      "You register for work search on WorkInTexas.com within three business days of applying"
    ],
    howToFile: [
      "Visit twc.texas.gov and select 'Apply for Benefits'",
      "Log in or create an account",
      "Complete the online application with personal and employment details",
      "Submit your claim, your effective date is the Sunday of the week you apply",
      "Submit payment requests every two weeks to continue receiving benefits"
    ],
    documentsNeeded: [
      "Social Security number",
      "Texas driver's license or Texas ID number",
      "Last employer's name, address, phone number, and dates of employment",
      "Information for all employers in the last 18 months",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Filing late, TWC cannot pay benefits for weeks before your claim date",
      "Not submitting payment requests every two weeks, Texas uses biweekly, not weekly, certification",
      "Skipping WorkInTexas.com registration, TWC requires it within three business days of applying",
      "Not reporting earnings from part-time or gig work",
      "Ignoring TWC correspondence, respond to all requests promptly"
    ],
    processingTime: "Most claims are processed within 2-3 weeks. If an investigation is needed, it may take 4-6 weeks.",
    faq: [
      {
        question: "How much will I receive in unemployment benefits in Texas?",
        answer: "Texas pays up to $619 per week for claims effective on or after October 4, 2026, for up to 26 weeks. Your benefit amount is based on your earnings during the base period."
      },
      {
        question: "How long can I receive unemployment benefits in Texas?",
        answer: "You can receive benefits for up to 26 weeks. Texas has a waiting week. TWC holds the payment for your first payable week until you have been paid two times your weekly benefit amount and you either return to full-time work or use up your benefits. If you go back to full-time work, ask for it with Request Your Waiting Week in Unemployment Benefits Services or by calling Tele-Serv at 800-558-8321."
      },
      {
        question: "Can I file for unemployment online in Texas?",
        answer: "Yes. The fastest way is online at twc.texas.gov. You can also call 1-800-939-6631, but wait times can be long."
      },
      {
        question: "I was laid off due to business downturn, do I qualify in Texas?",
        answer: "Yes. Being laid off due to lack of work, downsizing, or business closure qualifies you for unemployment in Texas. You were separated through no fault of your own."
      },
      {
        question: "What if my employer contests my claim in Texas?",
        answer: "TWC will investigate and may schedule a phone hearing. You'll have a chance to explain your side. Continue filing while the investigation is pending."
      }
    ],
    tips: [
      { headline: "Submit payment requests every two weeks.", body: "Texas uses biweekly payment requests on your assigned filing day, and late requests can delay your payments. If you miss your filing day, TWC says to request payment Thursday through Saturday of the same week." },
      { headline: "Register on WorkInTexas.com within three business days.", body: "TWC requires work search registration on WorkInTexas.com within three business days of applying, and it is a separate step from your benefits application. Use your Social Security number so TWC can verify it." },
      { headline: "Respond to every TWC letter.", body: "TWC requires you to respond to every contact request by the date given. Not responding can affect your benefits or create an overpayment. Check your mail and your Electronic Correspondence mailbox often." },
      { headline: "Read the TWC handbook.", body: "Texas's UI handbook explains the work search log requirements and partial-earnings rules clearly, most questions are answered there." }
    ]
  },
  {
    name: "Utah",
    slug: "utah",
    abbreviation: "UT",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 806,
    maxWeeks: 26,
    waitingWeek: true,
    filingUrl: "https://jobs.utah.gov/ui/home/",
    filingPhone: "1-801-526-4400",
    handbookUrl: "https://jobs.utah.gov/ui/jobseeker/ClaimantGuide.pdf",
    stateJobsUrl: "https://www.utah.gov/employment/",
    minEarnings: "You must have earned at least $5,500 in total base period wages, with wages in at least two quarters and total wages of at least 1.5 times your highest quarter.",
    eligibility: [
      "You separated from your Utah job through no fault of your own",
      "You earned at least $5,500 in total base period wages with earnings in two or more quarters",
      "Your total base period wages equal at least 1.5 times your highest quarter",
      "You are able and available for full-time Utah work",
      "You complete weekly work search activities and report through jobs.utah.gov"
    ],
    howToFile: [
      "Visit jobs.utah.gov to file online",
      "Create an account",
      "Provide personal and employment information",
      "Submit your claim",
      "File weekly certifications"
    ],
    documentsNeeded: [
      "Social Security number",
      "Utah driver's license or state ID",
      "Employer information for every job in the past 18 months",
      "jobs.utah.gov account credentials",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Skipping the Register for Work step on jobs.utah.gov, Utah says not registering within 10 working days of applying can lead to a denial of benefits",
      "Missing weekly certifications on jobs.utah.gov",
      "Not reporting partial or 1099 earnings",
      "Filing late, a Utah claim starts the Sunday of the week you file, and an earlier week is allowed only if you can show good cause"
    ],
    processingTime: "Claims typically take 1-3 weeks to process.",
    faq: [
      {
        question: "How much will I receive in Utah?",
        answer: "Utah pays up to $806 per week for new claims effective January 1 through December 31, 2026. Note: Utah has a one-week waiting period before benefits begin."
      },
      {
        question: "How long can I receive benefits?",
        answer: "Up to 26 weeks."
      },
      {
        question: "Can I file online?",
        answer: "Yes. File at jobs.utah.gov or call 1-801-526-4400."
      }
    ],
    tips: [
      { headline: "Use jobs.utah.gov for everything.", body: "Utah DWS consolidated UI and workforce services into a single portal. Bookmark it for filing, certifying, and tracking work search." },
      { headline: "Document weekly job search.", body: "Utah audits work search records. Keep a written log with date, employer, position, and contact method for every week claimed." },
      { headline: "File during off-peak hours.", body: "Utah's portal has occasional outages during peak filing periods. Early morning or late evening sessions are most reliable." },
      { headline: "Read the Utah Claimant Guide.", body: "Utah's claimant handbook explains the partial-earnings deduction formula in plain language, important if you're working part-time while claiming." }
    ]
  },
  {
    name: "Vermont",
    slug: "vermont",
    abbreviation: "VT",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 751,
    maxWeeks: 26,
    waitingWeek: false,
    beyondBaseline: {
      trainingExtension: {
        name: "Training benefit program",
        detail:
          "Vermont law provides up to an additional 26 weeks under 21 V.S.A. section 1471. You must have exhausted your maximum benefit amount, be making satisfactory progress in approved or WIOA training, have been separated from a declining occupation or a permanent reduction of operations, and be training for a high demand occupation. Vermont does not advertise it, so ask by name.",
        url: "https://legislature.vermont.gov/statutes/section/21/017/01471",
      },
    },
    filingUrl: "https://labor.vermont.gov/unemployment-insurance/ui-claimants",
    filingPhone: "1-877-214-3330",
    handbookUrl: "https://labor.vermont.gov/document/unemployment-insurance-claimant-handbook",
    stateJobsUrl: "https://careers.vermont.gov/",
    minEarnings: "You must have wages in your highest quarter of at least Vermont's minimum quarterly amount (which changes each July), plus wages in your other quarters totaling at least 40% of your highest quarter. Your weekly benefit amount is the total of your two highest quarters divided by 45.",
    eligibility: [
      "You separated from your Vermont job through no fault of your own",
      "You have qualifying wages in your highest quarter plus at least 40% of that amount in your other quarters",
      "You are able and available for full-time Vermont work",
      "You complete weekly work search activities and report to VT DOL",
      "You register on Vermont JobLink, required for benefits"
    ],
    howToFile: [
      "Visit labor.vermont.gov to file online",
      "Create an account",
      "Provide personal and employment information",
      "Submit your claim",
      "File weekly certifications"
    ],
    documentsNeeded: [
      "Social Security number",
      "Vermont driver's license or state ID",
      "Employer information for every job in the past 18 months",
      "Vermont JobLink account credentials",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Filing late, a Vermont claim is effective the week you file and cannot be backdated to when you first became unemployed",
      "Missing weekly certifications on labor.vermont.gov",
      "Skipping Vermont JobLink registration",
      "Not reporting maple sugaring or seasonal earnings"
    ],
    processingTime: "Claims typically take 2-3 weeks to process.",
    faq: [
      {
        question: "How much will I receive in Vermont?",
        answer: "Vermont pays up to $751 per week, the current maximum. Vermont has no hold back week, so your first eligible week is payable."
      },
      {
        question: "How long can I receive benefits?",
        answer: "Up to 26 weeks."
      },
      {
        question: "Can I file online?",
        answer: "Yes. File at labor.vermont.gov or call 1-877-214-3330."
      }
    ],
    tips: [
      { headline: "No waiting week, so file the day you separate.", body: "Vermont has no hold back week. Your claim is effective the week you file, and if you wait you cannot go back to the date you first became unemployed." },
      { headline: "Register on Vermont JobLink the same day.", body: "VT DOL requires every claimant to register for work in Vermont JobLink. It is a separate account from your claim login, so set it up the same day you file. If you live outside Vermont, register with your own state's job service and send proof to the VT Claims Center within 10 days." },
      { headline: "Report seasonal earnings.", body: "Vermont's UI fund cross-references maple, ski-industry, and tourism employer reports. Underreporting triggers fraud investigations." },
      { headline: "Use labor.vermont.gov on desktop.", body: "Vermont's UI portal works best on a full browser. Mobile sessions have been known to drop mid-application." }
    ]
  },
  {
    name: "Virginia",
    slug: "virginia",
    abbreviation: "VA",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 478,
    maxWeeks: 26,
    waitingWeek: true,
    filingUrl: "https://www.vec.virginia.gov/unemployment",
    filingPhone: "1-866-832-2363",
    handbookUrl: "https://www.vec.virginia.gov/unemployed/Claimant-Handbook",
    stateJobsUrl: "https://www.jobs.virginia.gov/",
    minEarnings: "You must have earned a total of at least $3,000 in two quarters of your base period.",
    eligibility: [
      "You separated from your Virginia job through no fault of your own",
      "You earned a total of at least $3,000 in two quarters of your base period",
      "You are able and available for full-time Virginia work",
      "You complete weekly work search activities and report through VEC",
      "You register on Virginia Workforce Connection, required for benefits"
    ],
    howToFile: [
      "Visit vec.virginia.gov to file online",
      "Create an account",
      "Provide personal and employment information",
      "Submit your claim",
      "File weekly certifications"
    ],
    documentsNeeded: [
      "Social Security number",
      "Virginia driver's license or state ID",
      "Employer information for every job in the past 18 months",
      "Virginia Workforce Connection account credentials",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Skipping Virginia Workforce Connection registration, VEC requires it within 10 days of filing and you can be denied benefits without it",
      "Missing weekly certifications on vec.virginia.gov",
      "Not reporting partial or 1099 earnings",
      "Filing late, a Virginia claim starts the Sunday of the week you file, and VEC only allows an earlier date in narrow cases such as VEC's own error or misleading information"
    ],
    processingTime: "Claims typically take 2-3 weeks to process.",
    faq: [
      {
        question: "How much will I receive in Virginia?",
        answer: "Virginia pays up to $478 per week for new claims filed on or after July 5, 2026. Claims started before that date stay at the old $430 maximum."
      },
      {
        question: "How long can I receive benefits?",
        answer: "Up to 26 weeks."
      },
      {
        question: "Can I file online?",
        answer: "Yes. File at vec.virginia.gov or call 1-866-832-2363."
      }
    ],
    tips: [
      { headline: "Register on Virginia Workforce Connection.", body: "VEC requires you to fully register at vawc.virginia.gov within 10 days of filing your initial claim, or you can be denied benefits. Do it the same day you file so the deadline never sneaks up on you." },
      { headline: "Document weekly job search.", body: "VEC audits work search records randomly. Keep a written log with date, employer, position, and method for every week claimed." },
      { headline: "Read the VEC Claimant Handbook.", body: "Virginia's claimant handbook explains the partial-earnings deduction and base period rules in plain language." },
      { headline: "Watch your VEC inbox.", body: "Virginia sends fact-finding requests through the VEC portal, often with short deadlines. Check it weekly to avoid suspended payments." }
    ]
  },
  {
    name: "Washington",
    slug: "washington",
    abbreviation: "WA",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 1208,
    maxWeeks: 26,
    waitingWeek: true,
    beyondBaseline: {
      trainingExtension: {
        name: "Training Benefits",
        detail:
          "Washington can pay up to 52 times your weekly benefit amount in total, which is roughly 26 extra weeks on a full claim. Apply within 90 days of opening your claim and enrol within 120, though dislocated workers get until the end of the benefit year instead. Funding is capped at $20 million a year. Decisions can take up to 12 weeks, and while you wait you must keep searching for work and stay available, so turning down a suitable job because it clashes with school can cost you everything including the training benefits.",
        url: "https://esd.wa.gov/jobs-and-training/job-training-support/training-benefits-program",
      },
    },
    filingUrl: "https://esd.wa.gov/get-financial-help/unemployment-benefits",
    filingPhone: "1-800-318-6022",
    handbookUrl: "https://esd.wa.gov/get-financial-help/unemployment-benefits/unemployed-workers-handbook",
    stateJobsUrl: "https://careers.wa.gov/",
    minEarnings: "You must have earned at least 680 hours of work in your base period.",
    eligibility: [
      "You separated from your Washington job through no fault of your own",
      "You worked at least 680 hours during your base period",
      "You are able and available for full-time Washington work",
      "You complete 3 weekly job search activities and report them",
      "You register with WorkSource Washington"
    ],
    howToFile: [
      "Visit esd.wa.gov and create a SecureAccess Washington (SAW) account",
      "File your initial claim online through ESD",
      "Provide personal and employment information",
      "Submit your claim",
      "File weekly claims to continue receiving benefits"
    ],
    documentsNeeded: [
      "Social Security number",
      "Washington driver's license or state ID",
      "Employer details for every job in the past 18 months",
      "SecureAccess Washington (SAW) account credentials",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Filing late, a Washington claim normally starts the Sunday of the week you file; ESD only backdates for good cause like illness or injury, and you must file the first week that reason ends",
      "Missing weekly certifications on esd.wa.gov",
      "Falling short of 3 required weekly job search activities",
      "Not reporting partial-week earnings"
    ],
    processingTime: "Claims typically take 1-3 weeks to process.",
    faq: [
      {
        question: "How much will I receive in unemployment benefits in Washington?",
        answer: "Washington pays up to $1,208 per week, the highest base weekly maximum of any state. Massachusetts can pay slightly more to claimants who qualify for its dependent allowance."
      },
      {
        question: "How long can I receive unemployment benefits in Washington?",
        answer: "You can receive benefits for up to 26 weeks."
      },
      {
        question: "Can I file for unemployment online in Washington?",
        answer: "Yes. File at esd.wa.gov or call 1-800-318-6022."
      }
    ],
    tips: [
      { headline: "Track your 680-hour eligibility.", body: "Washington uses hours, not just dollars, to qualify. Have pay stubs ready in case ESD requests verification of your hours worked." },
      { headline: "Hit 3 weekly job search activities.", body: "Washington requires 3 documented activities. Falling short disqualifies the entire week, not just reduces it." },
      { headline: "Use SecureAccess Washington consistently.", body: "Washington uses SAW across multiple state services. Use the same login for ESD as for other state systems to avoid duplicate accounts." },
      { headline: "One of the highest maximums in the nation.", body: "Washington pays up to $1,208/week for 26 weeks = $31,408 max. Get every weekly payment by certifying on time and reporting accurately." }
    ]
  },
  {
    name: "West Virginia",
    slug: "west-virginia",
    abbreviation: "WV",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 662,
    maxWeeks: 26,
    waitingWeek: true,
    filingUrl: "https://workforcewv.org/unemployment-insurance-benefits/my-unemployment-claim/",
    filingPhone: "1-800-252-5627",
    handbookUrl: "https://workforcewv.org/wp-content/uploads/2024/07/WorkForce-West-Virginia-Claimant-Handbook-Rev.-07.24.pdf",
    stateJobsUrl: "https://personnel.wv.gov/empopp",
    minEarnings: "You must have earned at least $2,200 in your base period.",
    eligibility: [
      "You separated from your West Virginia job through no fault of your own",
      "You earned at least $2,200 in base period wages",
      "You are able and available for full-time West Virginia work",
      "You complete weekly work search activities and report through WorkForce WV",
      "You register on workforcewv.org, required for benefits"
    ],
    howToFile: [
      "Visit workforcewv.org to file online",
      "Create an account",
      "Provide personal and employment information",
      "Submit your claim",
      "File weekly certifications"
    ],
    documentsNeeded: [
      "Social Security number",
      "West Virginia driver's license or state ID",
      "Employer information for every job in the past 18 months",
      "WorkForce WV account credentials",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Skipping WorkForce WV job services registration, it is mandatory and must be done within 6 weeks of filing (online filers complete it as part of the application)",
      "Missing weekly certifications on workforcewv.org",
      "Not reporting mining or seasonal industry earnings",
      "Filing late, a West Virginia claim takes effect the Sunday of the week you file, so weeks before you file are not covered"
    ],
    processingTime: "Claims typically take 2-3 weeks to process.",
    faq: [
      {
        question: "How much will I receive in West Virginia?",
        answer: "West Virginia pays up to $662 per week."
      },
      {
        question: "How long can I receive benefits?",
        answer: "Up to 26 weeks."
      },
      {
        question: "Can I file online?",
        answer: "Yes. File at workforcewv.org or call 1-800-252-5627."
      }
    ],
    tips: [
      { headline: "Complete your job services registration.", body: "WorkForce WV requires job services registration within 6 weeks of filing. If you file online it is part of the application, so finish every step before you log off rather than leaving it for later." },
      { headline: "Report mining and energy industry earnings.", body: "West Virginia's UI fund cross-references mining and oil/gas employer reports. Underreporting triggers fraud investigations." },
      { headline: "Document weekly job search.", body: "WorkForce WV audits work search records. Keep a written log with date, employer, position, and contact method for every week claimed." },
      { headline: "File during off-peak hours.", body: "West Virginia's portal has occasional outages during peak filing periods. Early morning sessions are most reliable." }
    ]
  },
  {
    name: "Wisconsin",
    slug: "wisconsin",
    abbreviation: "WI",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 370,
    maxWeeks: 26,
    waitingWeek: true,
    filingUrl: "https://dwd.wisconsin.gov/ui/claimant/apply",
    filingPhone: "1-414-435-7069",
    handbookUrl: "https://dwd.wisconsin.gov/ui/claimant/handbook",
    stateJobsUrl: "https://wj.wi.gov/",
    minEarnings: "You must have wages in at least two base period quarters, total base period wages of at least 35 times your weekly benefit rate, and enough high-quarter wages to set a weekly rate of at least $54.",
    eligibility: [
      "You separated from your Wisconsin job through no fault of your own",
      "You have wages in at least two base period quarters and total base period wages of at least 35 times your weekly benefit rate",
      "You are able and available for full-time Wisconsin work",
      "You complete weekly work search activities and report to DWD",
      "You register on Job Center of Wisconsin, required for benefits"
    ],
    howToFile: [
      "Visit dwd.wisconsin.gov to file online",
      "Create an account",
      "Provide personal and employment information",
      "Submit your claim",
      "File weekly certifications"
    ],
    documentsNeeded: [
      "Social Security number",
      "Wisconsin driver's license or state ID",
      "Employer information for every job in the past 18 months",
      "Job Center of Wisconsin account credentials",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Skipping Job Center of Wisconsin registration, Wisconsin law makes you ineligible for any week you are not registered unless DWD waives it",
      "Missing weekly certifications on dwd.wisconsin.gov",
      "Not reporting partial or 1099 earnings",
      "Filing late, Wisconsin only covers a week if you file during that week or within 7 days after it ends; DWD backdates further only for exceptional circumstances like department error or an employer telling you not to file"
    ],
    processingTime: "Claims typically take 2-3 weeks to process.",
    faq: [
      {
        question: "How much will I receive in Wisconsin?",
        answer: "Wisconsin pays up to $370 per week."
      },
      {
        question: "How long can I receive benefits?",
        answer: "Up to 26 weeks."
      },
      {
        question: "Can I file online?",
        answer: "Yes. File at dwd.wisconsin.gov or call 1-414-435-7069."
      }
    ],
    tips: [
      { headline: "Register for work right away.", body: "Wisconsin law says you are only eligible for weeks when you have completed DWD's work registration, unless DWD waives it (for example, a layoff with a recall expected within 8 weeks). Do it the same day you file your claim." },
      { headline: "Read UCB-10 (Wisconsin's official handbook).", body: "Wisconsin's claimant handbook explains the partial-earnings deduction formula and base period rules clearly, most first-time questions are answered there." },
      { headline: "Document weekly job search.", body: "Wisconsin DWD audits work search records randomly. Keep a written log with date, employer, position, and contact method for every week claimed." },
      { headline: "Watch your DWD inbox.", body: "Wisconsin sends fact-finding requests through the portal, often with short deadlines. Check it weekly to avoid suspended payments." }
    ]
  },
  {
    name: "Wyoming",
    slug: "wyoming",
    abbreviation: "WY",
    lastReviewedAt: "2026-12-28",
    maxWeeklyBenefit: 671,
    maxWeeks: 26,
    waitingWeek: false,
    filingUrl: "https://dws.wyo.gov/dws-division/unemployment-insurance/claimants/filing-for-ui/",
    filingPhone: "1-307-473-3789",
    handbookUrl: "https://dws.wyo.gov/dws-division/unemployment-insurance/claimants/",
    stateJobsUrl: "https://ai.wyo.gov/for-job-seekers",
    minEarnings: "You must have earned at least 8% of the statewide average annual wage in your base period, with wages in at least two quarters and total wages of at least 1.4 times your highest quarter.",
    eligibility: [
      "You separated from your Wyoming job through no fault of your own",
      "You earned at least 8% of Wyoming's statewide average annual wage in the base period",
      "Your total base period wages equal at least 1.4 times your highest quarter, with earnings in two or more quarters",
      "You are able and available for full-time Wyoming work",
      "You register for work on HireWYO (hire.wyo.gov)"
    ],
    howToFile: [
      "File online at wyui.wyo.gov, the Wyoming Department of Workforce Services claims portal",
      "Create an account",
      "Provide personal and employment information",
      "Submit your claim",
      "File weekly certifications"
    ],
    documentsNeeded: [
      "Social Security number",
      "Wyoming driver's license or state ID",
      "Employer information for every job in the past 18 months",
      "HireWYO (hire.wyo.gov) account credentials",
      "Banking information for direct deposit"
    ],
    commonMistakes: [
      "Skipping HireWYO work registration",
      "Missing weekly certifications on dws.wyo.gov",
      "Not reporting oil-field, ranching, or seasonal earnings",
      "Filing late, DWS doesn't backdate beyond your file week"
    ],
    processingTime: "Claims typically take 2-3 weeks to process.",
    faq: [
      {
        question: "How much will I receive in Wyoming?",
        answer: "Wyoming pays up to $671 per week for claims filed on or after July 5, 2026."
      },
      {
        question: "How long can I receive benefits?",
        answer: "Up to 26 weeks."
      },
      {
        question: "Can I file online?",
        answer: "Yes. File online at wyui.wyo.gov or call 1-307-473-3789."
      }
    ],
    tips: [
      { headline: "Register on HireWYO.", body: "HireWYO (hire.wyo.gov) is Wyoming's job matching system, and DWS uses it for your work registration. Set it up the same day you file your claim." },
      { headline: "Report every dollar you earn.", body: "Wyoming DWS requires you to report all hours and gross earnings, including part-time, oil-field, ranch and seasonal work, for the week you did the work, not the week you were paid. Reporting wages incorrectly can lead to an overpayment or a fraud investigation." },
      { headline: "Read the Wyoming Claimant Guidebook.", body: "Wyoming's official handbook explains the base period rules and partial-earnings formulas in plain language, most first-time questions are answered there." },
      { headline: "Document weekly job search.", body: "Wyoming DWS audits work search records. Keep a written log with date, employer, position, and contact method for every week claimed." }
    ]
  }
];

export function getStateBySlug(slug: string): StateData | undefined {
  return states.find((s) => s.slug === slug);
}

export function getAllStateSlugs(): string[] {
  return states.map((s) => s.slug);
}
