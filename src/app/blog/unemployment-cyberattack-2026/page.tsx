import type { Metadata } from "next";
import Link from "next/link";
import { states } from "@/data/states";

const TITLE = "Unemployment Website Down? How to Get Paid During a Cyberattack or Outage";
const DESC =
  "What to do when your state unemployment system goes down: phone workarounds, backdating, work search, scams, identity theft and 1099-Gs. Plus live status for states hit by the December 2026 cyberattacks.";
const URL = "https://www.thelayoffguide.com/blog/unemployment-cyberattack-2026";
const IMG = "https://images.unsplash.com/photo-1450101499163-c8848c66ca85";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "unemployment cyberattack",
    "unemployment website down",
    "ReEmployCT down",
    "BEACON Maryland down",
    "Kansas unemployment down",
    "ReEmployME outage",
    "Mississippi unemployment down",
    "TWC UBS down",
    "unemployment website not working",
    "unemployment system outage",
  ],
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, type: "article", images: [`${IMG}?w=1200&q=80`] },
};

function fmt(d: string) {
  return new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}

const h2 = "text-2xl font-bold text-gray-900 mt-10 mb-4";
const a = "text-blue-700 hover:text-blue-900 underline";

export default function UnemploymentCyberattackPage() {
  const down = states.filter((s) => s.serviceAlert).sort((x, y) => x.name.localeCompare(y.name));
  const lastChecked = down.map((s) => s.serviceAlert!.checkedAt).sort().at(-1) ?? "2026-12-29";

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <nav className="mb-6 text-sm text-gray-600">
        <Link href="/" className="hover:text-blue-700">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/blog" className="hover:text-blue-700">Blog</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">Unemployment cyberattack</span>
      </nav>

      <div className="relative rounded-xl overflow-hidden mb-8 h-72 md:h-96">
        <img src={`${IMG}?w=1400&q=80`} alt="Person reading a notice letter at a desk" className="w-full h-full object-cover brightness-[0.75]" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 bg-gradient-to-t from-black/80 to-transparent">
          <span className="text-xs font-semibold tracking-widest uppercase text-teal-300">Live Update</span>
          <h1 className="text-2xl md:text-4xl font-bold text-white mt-2">{TITLE}</h1>
        </div>
      </div>

      <div className="flex items-center gap-3 mb-8 pb-6 border-b border-gray-200 text-sm text-gray-600">
        <div className="w-10 h-10 rounded-full bg-teal-600 flex items-center justify-center text-white font-semibold text-xs">TLG</div>
        <div>
          <div className="font-semibold text-gray-900">The Layoff Guide</div>
          <div>December 29, 2026 · State notices last checked {fmt(lastChecked)}</div>
        </div>
      </div>

      <article className="text-gray-800 text-lg leading-relaxed space-y-6">
        <p>
          If you are out of work in December 2026, this is about the worst timing there is. A wave of cyberattacks on state unemployment
          systems forced several states to pull their claim websites offline, some of them for weeks. If you have been refreshing a login
          page that will not load, you are not doing anything wrong, and in most states you can still get paid. It just takes a phone call
          instead of a website.
        </p>
        <p>
          Below is every state we know of that is still affected, with the phone numbers and workarounds each agency has published, followed
          by what everyone should do to protect their claim and their identity. Every detail comes from the state agency&apos;s own page, linked
          under each state.
        </p>

        <h2 className={h2}>What happened</h2>
        <p>
          The states describe it as one coordinated attack, not a string of separate problems. Maine&apos;s Department of Labor called its
          incident part of a nationwide attack on state unemployment systems, and Mississippi&apos;s said a coordinated cyberattack hit
          unemployment systems across the country. Maine says the U.S. Department of Labor&apos;s Office of Inspector General, the Cybersecurity
          and Infrastructure Security Agency (CISA) and the FBI are investigating. Kansas described the attack on its system as AI-driven.
        </p>
        <p>
          It is also slowing down new claims in states whose own websites are fine. Connecticut&apos;s labor department says new filers there
          cannot file yet because the Social Security Administration shut down the verification system states use to confirm a new
          claimant&apos;s identity.
        </p>
        <p>
          Some states were hit and have already recovered. On {fmt("2026-12-29")} we checked the unemployment sites for Georgia, Missouri, New
          Jersey, Pennsylvania, South Carolina and South Dakota and found them working with no outage notice posted.
        </p>

        <div className="border-l-4 border-amber-500 bg-amber-50 rounded-r-lg p-5 my-8">
          <p className="font-bold text-gray-900 mb-1">The most important thing</p>
          <p className="text-gray-900">
            Every affected state that has addressed it says you will not lose benefits you qualify for because its system was down. Missing a
            week online because the site was dead is not the same as missing a week because you forgot. Keep doing what you are supposed to
            do, keep records, and use the phone options below.
          </p>
        </div>

        <h2 className={h2}>State by state: who is still down and how to get paid</h2>
        <p>
          This list updates from the same data as our state pages. When an agency says its system is back, we take the state off.
        </p>

        {down.length === 0 && (
          <p className="border-2 border-green-600 bg-green-50 rounded-lg p-5 text-gray-900">
            As of our last check, every state affected by the December 2026 cyberattacks has said its system is back. If you are still
            having trouble, use the steps below and call your state&apos;s unemployment line.
          </p>
        )}
        <div className="space-y-6 not-prose">
          {down.map((s) => {
            const al = s.serviceAlert!;
            return (
              <section key={s.abbreviation} className="border-2 border-gray-300 rounded-lg p-5 bg-white">
                <h3 className="text-xl font-bold text-gray-900">{s.name}</h3>
                <p className="font-semibold text-gray-900 mt-1">{al.headline}</p>
                <p className="mt-2 text-base text-gray-800">{al.summary}</p>
                <ul className="list-disc list-outside ml-6 mt-3 space-y-2 text-base text-gray-800">
                  {al.workarounds.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
                <p className="mt-3 text-sm text-gray-700">
                  Source: <a href={al.sourceUrl} target="_blank" rel="noopener noreferrer" className={a}>{al.sourceLabel}</a>, checked {fmt(al.checkedAt)}.{" "}
                  <Link href={`/${s.slug}`} className={a}>Full {s.name} unemployment guide</Link>
                </p>
              </section>
            );
          })}
        </div>

        <h2 className={h2}>What to do if your state is affected</h2>

        <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">1. Use the phone, and keep a log</h3>
        <p>
          Phone lines are the workaround almost everywhere, and the waits are long. Every time you call, write down the date, the time, how
          long you waited, the name or ID of the person you talked to, and what they told you. If a payment or a week goes missing later, that
          log is your proof that you tried. Our guide to{" "}
          <Link href="/blog/calling-unemployment-office" className={a}>getting through to the unemployment office</Link> has more on surviving the hold queue.
        </p>

        <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">2. If you could not file, ask for backdating</h3>
        <p>
          If you lost your job while your state was down, your claim can usually start from when you would have filed. Kansas, Maryland and
          Mississippi have each said they will backdate claims for people the outage kept from filing. When you finally get through, say the
          words &ldquo;I want my claim backdated to [date], because the system was down.&rdquo;
        </p>

        <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">3. Keep doing your work search</h3>
        <p>
          The outage does not pause the requirement to look for work in most states. Keep logging your job applications and contacts each week
          the way you normally would, even if there is nowhere to enter them yet. Kansas has said so directly.
        </p>

        <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">4. Check your mail, not just your email</h3>
        <p>
          With online inboxes down, agencies are falling back on paper. Texas, for example, has been mailing deadline notices since
          December 10 to people who normally get them electronically. Open everything from your state labor department, and make sure it has
          your current address.
        </p>

        <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">5. Assume any call, text or link about your claim could be a scam</h3>
        <p>
          A well-publicized outage is a gift to scammers. They will text you a &ldquo;restore your benefits&rdquo; link or call claiming to
          be the state. The U.S. Department of Labor&apos;s advice is never to click links from anyone claiming to be a state unemployment
          agency and to go to the official state website yourself instead. Connecticut says it never handles claims by text or social media
          and lists the only three numbers it calls from. Never give your Social Security number, bank login or ID.me code to someone who
          contacted you first.
        </p>

        <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">6. If your information may have been exposed, lock down your credit</h3>
        <p>
          Kansas says anyone who filed a claim there between July 1, 2018 and December 9, 2026 may have had personal information accessed, and
          Connecticut is mailing letters to people whose information was exposed. Whether or not you get a letter, the Department of
          Labor recommends these steps:
        </p>
        <ul className="list-disc list-outside ml-6 space-y-2">
          <li>Pull your free credit reports from Equifax, Experian and TransUnion at <a href="https://www.annualcreditreport.com" target="_blank" rel="noopener noreferrer" className={a}>AnnualCreditReport.com</a> (or call 877-322-8228). You can get them every week.</li>
          <li>Consider freezing your credit with all three bureaus. The Department of Labor calls it the best way to protect against new accounts being opened in your name.</li>
          <li>If you see accounts or inquiries you do not recognize, report it at <a href="https://www.identitytheft.gov" target="_blank" rel="noopener noreferrer" className={a}>IdentityTheft.gov</a>.</li>
          <li>If someone filed an unemployment claim in your name, report it to that state&apos;s unemployment agency. The Department of Labor keeps a <a href="https://www.dol.gov/agencies/eta/UIIDtheft" target="_blank" rel="noopener noreferrer" className={a}>state-by-state directory</a> of where to report it.</li>
        </ul>

        <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">7. Watch for a fake 1099-G in January</h3>
        <p>
          States mail Form 1099-G, which reports unemployment benefits for taxes, in January. If you get one for benefits you never received,
          or more than you received, that is a sign of identity fraud. Report it to the state. The Department of Labor says the state will send
          a corrected form, and that you should report only the income you actually received, without waiting for the corrected form or for
          the investigation to finish. More on{" "}
          <Link href="/blog/unemployment-and-taxes" className={a}>unemployment and taxes</Link>.
        </p>

        <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">8. If payments are late, call your creditors before you miss a bill</h3>
        <p>
          A delayed check can turn into a missed rent or car payment fast. Lenders and landlords are far more flexible before a payment is
          late than after. Our guide to{" "}
          <Link href="/blog/negotiate-with-creditors-after-layoff" className={a}>negotiating with creditors</Link> walks through the calls to make.
        </p>

        <h2 className={h2}>If there is no way to file at all</h2>
        <p>
          Sometimes an agency has no phone or paper option yet, as Connecticut and Maryland did for new claims during this outage. You
          cannot file what the agency will not accept, but you can make sure the gap is not held against you later:
        </p>
        <ul className="list-disc list-outside ml-6 space-y-2">
          <li>Take a screenshot each time the site fails, with the date and time showing. Keep your call log too.</li>
          <li>Keep checking the agency&apos;s own website for its outage page. That is where reopening dates and special instructions appear first.</li>
          <li>The day filing reopens, file, and ask for your claim to be backdated to the date you first tried. Bring up the outage and your screenshots.</li>
          <li>
            If you are later denied for filing late or missing a week, appeal. Your screenshots and call log are your evidence. Our guide to{" "}
            <Link href="/blog/appeal-unemployment-denial" className={a}>appealing an unemployment denial</Link> explains how, and appeal deadlines are short, so do not wait.
          </li>
        </ul>

        <h2 className={h2}>Be ready for the next outage</h2>
        <p>
          State systems go down for cyberattacks, overloads and maintenance. If you are claiming now, a few minutes of prep makes the next one
          much less stressful:
        </p>
        <ul className="list-disc list-outside ml-6 space-y-2">
          <li>Write down your state&apos;s unemployment phone number and your claim or confirmation numbers somewhere that is not the state website. Your <Link href="/" className={a}>state&apos;s page here</Link> has the phone number.</li>
          <li>Screenshot or print the confirmation each time you file a weekly certification.</li>
          <li>Keep your own work search log in a notebook or spreadsheet, not only inside the state portal.</li>
          <li>Keep paper or PDF copies of every determination letter you get.</li>
          <li>Bookmark the official site from your state&apos;s page instead of searching for it each week. Lookalike sites and scam ads show up in search results.</li>
          <li>If you can, keep a small cushion for a payment that shows up a week or two late.</li>
        </ul>

        <h2 className={h2}>If your state is not on this list</h2>
        <p>
          Your state&apos;s system is working as far as we know, but delays from the Social Security verification problem can still slow down
          new claims. File as soon as you can, keep proof that you filed, and check your state&apos;s page on this site for current amounts,
          the filing link and the phone number. You can find yours on the <Link href="/" className={a}>home page</Link>.
        </p>

        <div className="mt-10 pt-8 border-t border-gray-200 text-sm text-gray-700">
          <p><strong>Sources:</strong></p>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            {down.map((s) => (
              <li key={s.abbreviation}>
                {s.name}: <a href={s.serviceAlert!.sourceUrl} target="_blank" rel="noopener noreferrer" className={a}>{s.serviceAlert!.sourceLabel}</a>
              </li>
            ))}
            <li>U.S. Department of Labor, Report Unemployment Identity Fraud: <a href="https://www.dol.gov/agencies/eta/UIIDtheft" target="_blank" rel="noopener noreferrer" className={a}>dol.gov/agencies/eta/UIIDtheft</a></li>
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
            dateModified: lastChecked,
            author: { "@type": "Person", "@id": "https://www.thelayoffguide.com/about#patrick", name: "Patrick", url: "https://www.thelayoffguide.com/about" },
            publisher: { "@type": "Organization", name: "The Layoff Guide", url: "https://www.thelayoffguide.com" },
            mainEntityOfPage: { "@type": "WebPage", "@id": URL },
          }),
        }}
      />
    </div>
  );
}
