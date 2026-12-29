import type { Metadata } from "next";
import Link from "next/link";
import { states } from "@/data/states";

const TITLE = "Get Paid to Retrain: Keep Your Unemployment and Get Your Training Paid For";
const DESC =
  "Federal law lets you keep collecting unemployment while you are in approved training, and WIOA can pay the tuition with no income test for laid-off workers. How it works, the deadlines, and which states add extra weeks.";
const URL = "https://www.thelayoffguide.com/blog/get-paid-to-retrain";
const IMG = "https://images.unsplash.com/photo-1522071820081-009f0129c71c";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: ["unemployment while in school", "approved training unemployment", "WIOA dislocated worker", "free job training unemployed", "Workforce Pell Grant", "retrain after layoff"],
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, type: "article", images: [`${IMG}?w=1200&q=80`] },
};

const h2 = "text-2xl font-bold text-gray-900 mt-10 mb-4";
const h3 = "text-xl font-bold text-gray-900 mt-6 mb-2";
const a = "text-blue-700 hover:text-blue-900 underline";

export default function GetPaidToRetrainPage() {
  const ext = states.filter((s) => s.beyondBaseline?.trainingExtension).sort((x, y) => x.name.localeCompare(y.name));

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <nav className="mb-6 text-sm text-gray-600">
        <Link href="/" className="hover:text-blue-700">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/blog" className="hover:text-blue-700">Blog</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">Get paid to retrain</span>
      </nav>

      <div className="relative rounded-xl overflow-hidden mb-8 h-72 md:h-96">
        <img src={`${IMG}?w=1400&q=80`} alt="Adults working together in a training class" className="w-full h-full object-cover brightness-[0.75]" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 bg-gradient-to-t from-black/80 to-transparent">
          <span className="text-xs font-semibold tracking-widest uppercase text-teal-300">New Career</span>
          <h1 className="text-2xl md:text-4xl font-bold text-white mt-2">{TITLE}</h1>
        </div>
      </div>

      <div className="flex items-center gap-3 mb-8 pb-6 border-b border-gray-200 text-sm text-gray-600">
        <div className="w-10 h-10 rounded-full bg-teal-600 flex items-center justify-center text-white font-semibold text-xs">TLG</div>
        <div>
          <div className="font-semibold text-gray-900">The Layoff Guide</div>
          <div>December 29, 2026 · 8 min read</div>
        </div>
      </div>

      <article className="text-gray-800 text-lg leading-relaxed space-y-6">
        <p>
          Most people think going back to school means giving up their unemployment check. It does not have to. Two federal rules,
          working together, mean a laid-off worker can often keep collecting benefits while in a short training program, and have the
          tuition paid by someone else. Very few people use them, mostly because nobody tells them.
        </p>
        <p>
          This is how it works, in order, with the deadlines that trip people up. If you have not picked a career yet, start with our list
          of <Link href="/fast-track-careers" className={a}>careers you can train for in weeks, not years</Link>.
        </p>

        <h2 className={h2}>Rule 1: Your state cannot cut you off for being in approved training</h2>
        <p>
          Federal unemployment law (26 U.S.C. 3304(a)(8)) says a state cannot deny you benefits for any week because you are in training
          approved by the state agency. It also says the state&apos;s rules on being available for work, actively searching for work, and
          accepting job offers cannot be used against you for those weeks. Every state has to follow this to keep its federal funding.
        </p>
        <p>In plain terms: once your training is approved, you can go to class instead of job hunting, and keep getting your weekly check.</p>

        <div className="border-l-4 border-amber-500 bg-amber-50 rounded-r-lg p-5 my-8">
          <p className="font-bold text-gray-900 mb-1">The word that matters is &ldquo;approved&rdquo;</p>
          <p className="text-gray-900">
            The protection only covers training your state unemployment agency has approved. Enrolling on your own and telling them later
            can cost you weeks of benefits, and some states will not approve training after you have started. Ask your state agency
            first, get the approval in writing, then enroll.
          </p>
        </div>

        <h2 className={h2}>Rule 2: WIOA can pay your tuition, and there is no income test for laid-off workers</h2>
        <p>
          Unemployment benefits do not pay tuition. That is a separate program: the Workforce Innovation and Opportunity Act (WIOA)
          Dislocated Worker program, run through your local American Job Center.
        </p>
        <ul className="list-disc list-outside ml-6 space-y-2">
          <li>
            <strong>No income test.</strong> WIOA&apos;s priority for low-income people applies only to its adult program. Federal rules
            (20 CFR 680.610) say dislocated worker funds are not subject to it. If you were laid off, your income is not the question.
          </li>
          <li>
            <strong>They pay the school directly</strong> through an Individual Training Account (20 CFR 680.300). You pick the program
            with a career planner.
          </li>
          <li>
            <strong>The school has to be on your state&apos;s Eligible Training Provider List.</strong> Pick one that is not and WIOA
            cannot pay. Ask the American Job Center for the list before you choose.
          </li>
          <li>
            <strong>Expect them to check for grants first.</strong> WIOA has to coordinate with other money such as Pell Grants (20 CFR
            680.230), so you may be asked to apply for those too. That is normal, not a denial.
          </li>
        </ul>
        <p>
          Find your nearest center with the{" "}
          <a href="https://www.careeronestop.org/LocalHelp/AmericanJobCenters/american-job-centers.aspx" target="_blank" rel="noopener noreferrer" className={a}>American Job Center finder</a>{" "}
          from the U.S. Department of Labor&apos;s CareerOneStop.
        </p>

        <h2 className={h2}>New in 2026: Workforce Pell Grants for short programs</h2>
        <p>
          Starting with the 2026 to 2027 award year, Pell Grants can pay for short job training programs, not just college degrees.
          Under the law (20 U.S.C. 1070a(k) and 1088(b)(3)), a program qualifies only if it:
        </p>
        <ul className="list-disc list-outside ml-6 space-y-2">
          <li>Runs at least 150 but fewer than 600 clock hours of instruction (or the credit-hour equivalent),</li>
          <li>Lasts at least 8 weeks but fewer than 15 weeks,</li>
          <li>Is not a correspondence course, and</li>
          <li>Has been approved by the governor of the state as training for in-demand jobs.</li>
        </ul>
        <p>
          The grant is prorated to the length of the program. The law rules out people who already have a graduate degree, so a
          bachelor&apos;s degree on its own does not stop you. The catch is that each program has to be approved individually, so many
          schools will not have one yet. Ask the school&apos;s financial aid office whether a specific program is Workforce Pell eligible,
          and fill out the FAFSA.
        </p>

        <h2 className={h2}>The 13-week deadline almost nobody mentions</h2>
        <p>
          WIOA can also make &ldquo;needs-related payments,&rdquo; a cash stipend for people in training after their unemployment runs out.
          To qualify, a dislocated worker must be enrolled in WIOA training by the end of the 13th week after the layoff (20 CFR 680.950).
          Ask whether your area offers them. Either way, if you wait until month four to start looking into training, you lose the
          option entirely. Call the American Job Center in your first few weeks, even if you are not sure you want training.
        </p>

        <h2 className={h2}>Some states add extra weeks while you train</h2>
        <p>
          A handful of states go further than federal law and pay additional weeks of benefits to people in approved training, usually up
          to 26 more. The rules are strict, and the deadlines are often early in your claim. These are the ones we have confirmed in the
          state&apos;s own law or agency guidance. If yours is not listed, that means we have not confirmed one, not that it does not exist.
        </p>
        <div className="space-y-4">
          {ext.map((s) => {
            const t = s.beyondBaseline!.trainingExtension!;
            return (
              <div key={s.abbreviation} className="border-2 border-gray-300 rounded-lg p-5 bg-white">
                <h3 className="text-lg font-bold text-gray-900">
                  {s.name}: {t.name}
                </h3>
                <p className="mt-2 text-base text-gray-800">{t.detail}</p>
                <p className="mt-2 text-sm text-gray-700">
                  {t.url && (
                    <>
                      <a href={t.url} target="_blank" rel="noopener noreferrer" className={a}>Official source</a>
                      {" · "}
                    </>
                  )}
                  <Link href={`/${s.slug}`} className={a}>{s.name} unemployment guide</Link>
                </p>
              </div>
            );
          })}
        </div>

        <h2 className={h2}>What about TAA?</h2>
        <p>
          A lot of older layoff advice points people to Trade Adjustment Assistance, which paid for retraining when jobs were lost to
          foreign trade. Under federal law, assistance under that program ended after June 30, 2022 except for workers already covered.
          Unless Congress brings it back, it is not an option for a new layoff. Use WIOA instead.
        </p>

        <h2 className={h2}>Your step-by-step plan</h2>
        <ol className="list-decimal list-outside ml-6 space-y-3">
          <li><strong>Week 1 or 2:</strong> file for unemployment if you have not, and call your local American Job Center. Say you are a dislocated worker interested in training.</li>
          <li><strong>Pick a target job</strong> with real openings. Our <Link href="/fast-track-careers" className={a}>fast-track careers list</Link> shows training length, pay and job openings from the Bureau of Labor Statistics.</li>
          <li><strong>Choose a program on the Eligible Training Provider List</strong>, and ask the school whether it is Workforce Pell eligible.</li>
          <li><strong>Ask your state unemployment agency to approve the training</strong> before you enroll. Get it in writing. If your state has an extension program, ask about that by name at the same time.</li>
          <li><strong>Enroll, then report it</strong> on your weekly certification the way your state tells you to. Keep attending: approval usually depends on making progress.</li>
          <li><strong>If your benefits will run out mid-program</strong>, ask the American Job Center about needs-related payments well before they do.</li>
        </ol>

        <h2 className={h2}>Related on this site</h2>
        <ul className="list-disc list-outside ml-6 space-y-2 text-base">
          <li><Link href="/fast-track-careers" className={a}>Fast-track careers: training in weeks, not years</Link></li>
          <li><Link href="/blog/working-part-time-on-unemployment" className={a}>Working part-time while on unemployment</Link></li>
          <li><Link href="/blog/long-term-unemployment-rising" className={a}>Long-term unemployment playbook</Link></li>
        </ul>

        <div className="mt-10 pt-8 border-t border-gray-200 text-sm text-gray-700">
          <p><strong>Sources (checked December 29, 2026):</strong></p>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>26 U.S.C. 3304(a)(8): <a href="https://www.law.cornell.edu/uscode/text/26/3304" target="_blank" rel="noopener noreferrer" className={a}>law.cornell.edu/uscode/text/26/3304</a></li>
            <li>20 CFR 680.230, 680.300, 680.610, 680.950: <a href="https://www.ecfr.gov/current/title-20/chapter-V/part-680" target="_blank" rel="noopener noreferrer" className={a}>ecfr.gov, 20 CFR Part 680</a></li>
            <li>Workforce Pell, 20 U.S.C. 1070a(k): <a href="https://www.law.cornell.edu/uscode/text/20/1070a" target="_blank" rel="noopener noreferrer" className={a}>law.cornell.edu/uscode/text/20/1070a</a>; program rules, 20 U.S.C. 1088(b)(3): <a href="https://www.law.cornell.edu/uscode/text/20/1088" target="_blank" rel="noopener noreferrer" className={a}>law.cornell.edu/uscode/text/20/1088</a></li>
            <li>TAA termination note, 19 U.S.C. 2271: <a href="https://www.law.cornell.edu/uscode/text/19/2271" target="_blank" rel="noopener noreferrer" className={a}>law.cornell.edu/uscode/text/19/2271</a></li>
            <li>State training extensions: linked under each state above.</li>
          </ul>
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
