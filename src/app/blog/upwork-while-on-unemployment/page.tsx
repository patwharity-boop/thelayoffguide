import type { Metadata } from "next";
import Link from "next/link";
import { states } from "@/data/states";

const TITLE = "Freelancing on Upwork While on Unemployment: Fees, Getting Paid, and Keeping Your Benefits";
const DESC =
  "How to pick up contract work on Upwork after a layoff without losing your unemployment: what Upwork really charges, when the money lands, how to avoid scams, and how to report it to your state.";
const URL = "https://www.thelayoffguide.com/blog/upwork-while-on-unemployment";
const IMG = "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: ["upwork while on unemployment", "freelance while collecting unemployment", "upwork fees", "upwork connects", "contract work after layoff", "1099 income unemployment"],
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, type: "article", images: [`${IMG}?w=1200&q=80`] },
};

const h2 = "text-2xl font-bold text-gray-900 mt-10 mb-4";
const h3 = "text-xl font-bold text-gray-900 mt-6 mb-2";
const a = "text-blue-700 hover:text-blue-900 underline";

export default function UpworkWhileOnUnemploymentPage() {
  const sea = states.filter((s) => s.beyondBaseline?.selfEmployment).sort((x, y) => x.name.localeCompare(y.name));

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <nav className="mb-6 text-sm text-gray-600">
        <Link href="/" className="hover:text-blue-700">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/blog" className="hover:text-blue-700">Blog</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">Upwork while on unemployment</span>
      </nav>

      <div className="relative rounded-xl overflow-hidden mb-8 h-72 md:h-96">
        <img src={`${IMG}?w=1400&q=80`} alt="A laptop on a desk set up for freelance work" className="w-full h-full object-cover brightness-[0.75]" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 bg-gradient-to-t from-black/80 to-transparent">
          <span className="text-xs font-semibold tracking-widest uppercase text-teal-300">Working &amp; Earnings</span>
          <h1 className="text-2xl md:text-4xl font-bold text-white mt-2">{TITLE}</h1>
        </div>
      </div>

      <div className="flex items-center gap-3 mb-8 pb-6 border-b border-gray-200 text-sm text-gray-600">
        <div className="w-10 h-10 rounded-full bg-teal-600 flex items-center justify-center text-white font-semibold text-xs">TLG</div>
        <div>
          <div className="font-semibold text-gray-900">The Layoff Guide</div>
          <div>December 29, 2026 · 9 min read</div>
        </div>
      </div>

      <article className="text-gray-800 text-lg leading-relaxed space-y-6">
        <p>
          Picking up contract work after a layoff is one of the smartest things you can do. It brings in money, keeps your skills sharp,
          gives you something current to talk about in interviews, and sometimes turns into a job offer. Upwork is the biggest
          marketplace for it.
        </p>
        <p>
          It also has costs most people do not see until they sign up, and it interacts with your unemployment claim in ways that can
          turn into an overpayment if you are not careful. This guide covers both. Every Upwork number below comes from Upwork&apos;s own
          help center, checked on December 29, 2026.
        </p>

        <div className="border-l-4 border-amber-500 bg-amber-50 rounded-r-lg p-5 my-8">
          <p className="font-bold text-gray-900 mb-1">The one rule that protects your benefits</p>
          <p className="text-gray-900">
            Report every hour and every dollar of Upwork work on your weekly certification, for the week you did the work, not the week
            the money arrived. Most states reduce your benefit for that week instead of cutting you off. Hiding the work is what gets people in trouble.
          </p>
        </div>

        <h2 className={h2}>Part 1: How freelancing affects your unemployment</h2>
        <p>
          We cover the unemployment side in depth in{" "}
          <Link href="/blog/working-part-time-on-unemployment" className={a}>Working Part-Time While on Unemployment</Link>. The short
          version for Upwork:
        </p>
        <ul className="list-disc list-outside ml-6 space-y-2">
          <li>
            <strong>Your claim comes from your old job, not from Upwork.</strong> If you were laid off from a regular W-2 job, your claim
            stands. Freelance income does not build a new unemployment claim, so if Upwork becomes your main income and then dries up,
            it will not qualify you for benefits on its own.
          </li>
          <li>
            <strong>Your weekly benefit is reduced, not cancelled.</strong> Most states let you earn some amount before they cut your
            check, then reduce it based on the rest. Each state uses its own formula, so check yours on{" "}
            <Link href="/states" className={a}>your state&apos;s page</Link> before you count on a number.
          </li>
          <li>
            <strong>Keep your own daily log.</strong> Upwork&apos;s billing week runs Monday to Sunday, which may not match your state&apos;s
            benefit week (New York&apos;s does match). Write down the hours you worked and what you earned each day so you can report
            the right amount for the right week.
          </li>
          <li>
            <strong>Ask your state which dollar figure it wants.</strong> Upwork takes its fee before you see the money (more on that
            below). States differ on whether they want what the client paid or what you kept for self-employment income. Ask, write
            down the answer, and use it every week. If you cannot get an answer, report the larger number.
          </li>
          <li>
            <strong>Stay &ldquo;able and available&rdquo; for a full-time job.</strong> If freelancing grows so big that you are not
            really looking for or available for full-time work, your state can decide you are not eligible at all. Treat Upwork as a
            bridge during your search, not a replacement for it, unless your state has the program below.
          </li>
        </ul>

        {sea.length > 0 && (
          <>
            <h3 className={h3}>States that let you build a business instead of job hunting</h3>
            <p>
              A handful of states run Self-Employment Assistance. If you are accepted, you can work full time on your own business while
              you draw your existing benefits, with the job search requirement waived. It does not add weeks or money, and you have to
              apply and be accepted before you start. These are the states we have confirmed:
            </p>
            <div className="space-y-4 my-6">
              {sea.map((s) => {
                const se = s.beyondBaseline!.selfEmployment!;
                return (
                  <div key={s.slug} className="rounded-lg border-2 border-gray-300 bg-white p-5">
                    <p className="font-bold text-gray-900">
                      {s.name}: {se.name}
                    </p>
                    <p className="text-base text-gray-900 mt-1">{se.detail}</p>
                    <p className="text-base mt-2">
                      {se.url && (
                        <>
                          <a href={se.url} target="_blank" rel="noopener noreferrer" className={a}>
                            Official page
                          </a>
                          <span className="mx-2 text-gray-500">·</span>
                        </>
                      )}
                      <Link href={`/states/${s.slug}`} className={a}>
                        {s.name} unemployment guide
                      </Link>
                    </p>
                  </div>
                );
              })}
            </div>
          </>
        )}

        <h2 className={h2}>Part 2: What Upwork actually costs</h2>

        <h3 className={h3}>The Freelancer Service Fee: 0% to 15% per contract</h3>
        <p>
          Upwork takes a cut of what you earn. According to Upwork, the fee ranges from 0% to 15% per contract and is set by Upwork, not by
          you. You see the exact percentage before you submit a proposal or accept an offer, and once a contract starts the fee is locked
          for that contract. Upwork says it offers no regular discounts.
        </p>
        <p>
          Price with the fee in mind. Upwork&apos;s own example: to take home $20 an hour with a 10% fee, you need to charge about $22.22
          an hour. The built-in rate calculator shows your take-home before you bid.
        </p>

        <h3 className={h3}>Connects: what it costs to apply</h3>
        <p>
          Most proposals cost Connects, Upwork&apos;s tokens for applying to jobs. The current details from Upwork:
        </p>
        <ul className="list-disc list-outside ml-6 space-y-2">
          <li>Connects cost $0.15 each and are sold in bundles. You buy them in a web browser, not the mobile app.</li>
          <li>Each job post shows how many Connects it takes to apply, and that number can change while the job is live.</li>
          <li>Responding to a client&apos;s invitation, accepting a direct offer, and working on an existing contract cost no Connects.</li>
          <li>Some new freelancers must buy Connects or join the paid Freelancer Plus plan before they can submit any proposal.</li>
          <li>Unused Connects roll over, but every Connect expires one year after it was issued, and Upwork does not warn you first.</li>
          <li>Boosting a proposal or your profile spends extra Connects and is optional. Upwork says Connects never guarantee a client will look at you.</li>
        </ul>
        <p>
          On a tight budget, spend Connects only on jobs that closely match what you have done before. Ten careful proposals beat fifty
          generic ones, and you keep the money you did not spend.
        </p>

        <h3 className={h3}>Getting your money out</h3>
        <p>Before you can withdraw anything, Upwork requires your tax information and a withdrawal method. Then:</p>
        <ul className="list-disc list-outside ml-6 space-y-2">
          <li>
            <strong>Hourly contracts:</strong> hours are billed weekly, Monday through Sunday, and the money becomes available about ten
            days later, on the following Wednesday.
          </li>
          <li>
            <strong>Fixed-price contracts:</strong> money is released five days after the client approves a milestone.
          </li>
          <li>
            <strong>New withdrawal methods</strong> take three calendar days to become active, so set one up before you need it.
          </li>
          <li>
            <strong>Withdrawal fees for U.S. freelancers:</strong> direct to a U.S. bank is free, Instant Pay is $2.00 per transfer, and a
            U.S. dollar wire is $50.00 per transfer.
          </li>
        </ul>
        <p>
          Budget for the gap. Between the first proposal, the client&apos;s approval and Upwork&apos;s holding period, your first payout
          can be weeks away. That is one more reason not to stop certifying for unemployment.
        </p>

        <h2 className={h2}>Part 3: Avoiding scams</h2>
        <p>
          Laid-off workers are a favorite target. Upwork&apos;s own list of red flags is worth memorizing:
        </p>
        <ul className="list-disc list-outside ml-6 space-y-2">
          <li>Pay that seems too good to be true, or a vague job description.</li>
          <li>A client who pushes you to talk off Upwork before a contract starts. That breaks Upwork&apos;s terms.</li>
          <li>Requests for free work up front, even when it is called a &ldquo;test.&rdquo;</li>
          <li>Any offer to pay you outside Upwork. You lose Upwork&apos;s payment protection.</li>
        </ul>
        <p>
          To stay covered by Upwork&apos;s payment protection, track hourly work with the Upwork desktop app, and on fixed-price jobs do
          not start until the milestone is funded. Never send money to a client, buy equipment for a client, or share your bank login.
          Those are scams on any platform.
        </p>

        <h2 className={h2}>Part 4: Landing your first contract</h2>
        <ol className="list-decimal list-outside ml-6 space-y-3">
          <li>
            <strong>Pick one skill you were already paid for.</strong> The work you did at your last job, such as bookkeeping, writing,
            design, data entry, project coordination or customer support, is your strongest pitch. Clients hire proof, not potential.
          </li>
          <li>
            <strong>Fill out your whole profile.</strong> A clear headline (&ldquo;Payroll and bookkeeping for small businesses&rdquo;
            beats &ldquo;Hard worker&rdquo;), a real photo, two or three portfolio samples, and your past employers. Upwork also offers an
            identity verification badge for 35 Connects.
          </li>
          <li>
            <strong>Write short, specific proposals.</strong> Open with the client&apos;s problem in your own words, say how you have
            solved it before, and ask one good question. A free AI assistant like ChatGPT, Claude or Gemini can help you tighten a draft.
            Do not paste in AI text without editing it. Clients can tell.
          </li>
          <li>
            <strong>Start a little lower, then raise your rate.</strong> Your first few reviews matter more than your first few dollars.
            Once you have them, raise your rate on new contracts.
          </li>
          <li>
            <strong>Keep your full-time search going.</strong> Put your Upwork work on your resume as contract work. It fills the gap and
            shows you stayed active.
          </li>
        </ol>

        <h2 className={h2}>Part 5: Taxes</h2>
        <p>
          Two separate tax facts catch people at filing time. First, your unemployment benefits are taxable income. Second, according to
          the IRS, income from gig and freelance work must be reported on your tax return even if it was part-time and even if you never
          received a 1099 or other form for it.
        </p>
        <p>
          Freelance income also carries self-employment tax. The IRS says you owe it if your net self-employment earnings are $400 or
          more for the year, at a rate of 15.3% for Social Security and Medicare, and you may need to make quarterly estimated payments.
          Set aside part of every payout in a separate account so April does not surprise you.
        </p>
        <p>
          Keep records of your expenses, such as the Upwork fee, Connects you bought, and software. They can reduce your taxable profit.
          If you are unsure, a free IRS VITA tax site or a tax professional can help.
        </p>

        <h2 className={h2}>Your checklist</h2>
        <ul className="list-disc list-outside ml-6 space-y-2">
          <li>Keep certifying for unemployment every week, and report all Upwork hours and earnings for the week you did the work.</li>
          <li>Ask your state whether it wants the gross or the after-fee amount, and write down the answer.</li>
          <li>Keep a daily hours log separate from Upwork&apos;s.</li>
          <li>Check the fee on every offer before you accept, and price to cover it.</li>
          <li>Spend Connects only on close-fit jobs. Remember they expire after a year.</li>
          <li>Set up a free U.S. bank withdrawal before your first payout.</li>
          <li>Never work or get paid off-platform. Never pay a client.</li>
          <li>Set aside money for taxes from every payout.</li>
        </ul>

        <h2 className={h2}>Related on this site</h2>
        <ul className="list-disc list-outside ml-6 space-y-2 text-base">
          <li><Link href="/blog/working-part-time-on-unemployment" className={a}>Working part-time while on unemployment</Link></li>
          <li><Link href="/blog/get-paid-to-retrain" className={a}>Get paid to retrain</Link></li>
          <li><Link href="/fast-track-careers" className={a}>Fast-track careers: training in weeks, not years</Link></li>
        </ul>

        <div className="mt-10 pt-8 border-t border-gray-200 text-sm text-gray-700">
          <p><strong>Sources (checked December 29, 2026):</strong></p>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Upwork, Learn about the Freelancer Service Fee: <a href="https://support.upwork.com/hc/en-us/articles/211062538" target="_blank" rel="noopener noreferrer" className={a}>support.upwork.com</a></li>
            <li>Upwork, About Connects: costs, uses, balances, and expiration: <a href="https://support.upwork.com/hc/en-us/articles/211062898" target="_blank" rel="noopener noreferrer" className={a}>support.upwork.com</a></li>
            <li>Upwork, How to get paid on Upwork: <a href="https://support.upwork.com/hc/en-us/articles/211060918" target="_blank" rel="noopener noreferrer" className={a}>support.upwork.com</a></li>
            <li>Upwork, Recognize red flags and avoid scams: <a href="https://support.upwork.com/hc/en-us/articles/35088484250003" target="_blank" rel="noopener noreferrer" className={a}>support.upwork.com</a></li>
            <li>IRS, Gig Economy Tax Center: <a href="https://www.irs.gov/businesses/gig-economy-tax-center" target="_blank" rel="noopener noreferrer" className={a}>irs.gov</a></li>
            <li>IRS, Self-Employment Tax: <a href="https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes" target="_blank" rel="noopener noreferrer" className={a}>irs.gov</a></li>
            <li>State self-employment programs: linked under each state above.</li>
          </ul>
          <p className="mt-3">Upwork&apos;s fees and rules change. Check the numbers on Upwork before you rely on them. This site has no relationship with Upwork and earns nothing from it.</p>
        </div>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: TITLE,
            description: DESC,
            image: `${IMG}?w=1200&q=80`,
            url: URL,
            datePublished: "2026-12-29",
            dateModified: "2026-12-29",
            author: { "@type": "Person", "@id": "https://www.thelayoffguide.com/about#patrick", name: "Patrick", url: "https://www.thelayoffguide.com/about" },
            publisher: { "@type": "Organization", name: "The Layoff Guide", url: "https://www.thelayoffguide.com" },
            mainEntityOfPage: { "@type": "WebPage", "@id": URL },
          }),
        }}
      />
    </div>
  );
}
