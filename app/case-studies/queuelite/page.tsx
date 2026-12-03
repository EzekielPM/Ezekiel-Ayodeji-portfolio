import type { Metadata } from "next";
import Image from "next/image";
import { pageMeta } from "../../seo";
import "../../v2/redesign/redesign.css";
import RdHeader from "../../v2/redesign/Header";
import RdMotion from "../../v2/redesign/Motion";
import RdFooter from "../../v2/redesign/Footer";
import { FloatingContact } from "../../v2/PortfolioControls";
import { CaseMyPart, CaseNext } from "../../v2/redesign/CaseBits";

export const metadata: Metadata = pageMeta({
  title: "QueueLite case study | Olusola Ayodeji Ezekiel",
  description: "QueueLite, a lightweight digital queue for restaurants: why I built it, how it was built, the screens, the business case, close competitors and the proposed Lagos pilot.",
  path: "/case-studies/queuelite",
  image: "/og/queuelite.jpg",
  alt: "QueueLite case study",
  article: true,
});

const DEMO = "https://queuelite-case-study-preview.vercel.app";

const steps = [
  { n: "1", title: "Queue rules", text: "Defined every status and what can move to what.", when: "Step 1" },
  { n: "2", title: "Demo mode", text: "Built the whole flow in the browser, no server.", when: "Step 2" },
  { n: "3", title: "Live mode", text: "Moved it to a real database with locked-down access.", when: "Step 3" },
  { n: "4", title: "Testing", text: "Unit, database and end-to-end tests, run locally.", when: "Step 4" },
  { n: "5", title: "Hosted launch", text: "Security checks passed on the hosted database.", when: "2 Dec 2026" },
  { n: "6", title: "Case study", text: "Public demo with a fictional Lagos restaurant.", when: "Dec 2026" },
];

const features = [
  { title: "Scan and join", text: "Guests scan the QR code at the door, enter a first name and party size, and get a ticket like G-014." },
  { title: "A live ticket", text: "Their place in line, parties ahead and an indicative wait update while the page is open. They can leave with one tap." },
  { title: "One staff dashboard", text: "Call next, seat, complete, skip and restore. Walk-ins join the same list, and staff can open or close the queue." },
  { title: "A TV by the door", text: "Shows who's being called, the next five numbers and a QR code to join. Ticket numbers only, no names." },
  { title: "Start a new service", text: "Numbering restarts for lunch or dinner. Seated parties carry over, so nobody is marked finished by mistake." },
  { title: "Private by design", text: "Guests join without an account, staff can't sign up publicly, and names are set to be removed after 90 days." },
];

const screens = [
  { src: "/portfolio/queuelite/landing.jpg", label: "The landing page: one promise, two ways in." },
  { src: "/portfolio/queuelite/join.jpg", label: "Joining takes a first name and party size. No account." },
  { src: "/portfolio/queuelite/dash.jpg", label: "The staff dashboard: live counts and one list for QR and walk-in guests." },
  { src: "/portfolio/queuelite/qr.jpg", label: "The join QR code, ready to print or show at the entrance." },
  { src: "/portfolio/queuelite/tv.jpg", label: "The TV display: now calling, next up, and scan to join." },
];

const compare: { row: string; ql: string; ewait: string; waitwhile: string; tablesready: string; naEwait?: boolean }[] = [
  { row: "Who it's for", ql: "Restaurants and food businesses", ewait: "Walk-in businesses: clinics, salons, banks, restaurants, service centres", waitwhile: "Many industries, from retail and healthcare to events", tablesready: "Restaurants first (\"the waitlist app for busy restaurants\"), plus other industries" },
  { row: "QR-code joining", ql: "Yes", ewait: "Yes", waitwhile: "Yes, plus web, kiosk, NFC tag and SMS", tablesready: "Yes, plus text-to-join, website, kiosk and Google" },
  { row: "Guest tracks their place", ql: "Yes, live in the browser while the page is open", ewait: "Yes, a status page with live position and wait estimate", waitwhile: "Yes, a link to track the wait on their phone", tablesready: "Yes, a public page with their live place in line" },
  { row: "Notifications", ql: "None: no SMS or background alerts", ewait: "SMS when they're next", waitwhile: "SMS and email; free plan includes a $2 SMS credit", tablesready: "SMS; two-way chat from Starter; WhatsApp listed" },
  { row: "Staff queue management", ql: "Call, seat, complete, skip, restore, walk-ins, open or close the queue", ewait: "Live staff controls, call next, public display", waitwhile: "Staff dashboard, team roles, TV display", tablesready: "Host waitlist, waiting-area TV; table management on Business" },
  { row: "Restaurant-specific features", ql: "Party size, \"Seated\" status, TV display, Start New Service", ewait: "None described", waitwhile: "Not restaurant-specific", tablesready: "Reservations, Reserve with Google, table management (Business)" },
  { row: "Published pricing", ql: "Not launched. ₦5,000/month is a hypothesis", ewait: "Homepage says a free plan is available. Paid prices could not be verified because the pricing page didn't load", naEwait: true, waitwhile: "Free: $0, up to 50 visits/month. Starter: from $31/month. Business: from $55/month. Annual billing saves 20%", tablesready: "Free: $0, 150 messages and 100 parties/month. Starter: $39/month, billed annually. Business: $79/month, billed annually. 14-day free trial on paid plans" },
];

const metrics = [
  ["Restaurant onboarding", "Time to set up each restaurant"],
  ["Queue adoption", "Waiting parties recorded in QueueLite ÷ all waiting parties observed"],
  ["Joining method", "QR-code registrations vs staff-assisted registrations"],
  ["Joining completion", "Successful registrations ÷ visits to the QR join page"],
  ["Waiting time", "Time from joining the queue to being served"],
  ["Queue abandonment", "Guests who leave before being served"],
  ["Staff adoption", "Shifts where staff actively use QueueLite"],
  ["System reliability", "Failed registrations, and delayed or missing queue updates"],
  ["Guest experience", "Short feedback collected after waiting"],
  ["Willingness to pay", "Pilot restaurants willing to continue at ₦5,000 per month"],
];

const faq = [
  ["Is The Green Table a real restaurant?", "No. It's a fictional restaurant in Lagos, set up for this case study."],
  ["Do guests need to download anything?", "No. They scan a QR code and use their phone's browser. No app and no account."],
  ["How accurate are the wait times?", "They're indicative, based on average table turnover. A guide, not a promise."],
  ["Does it send notifications?", "No. The ticket page updates live while it's open; there are no background notifications."],
  ["What happens to guests' names?", "The design removes names and phone numbers after 90 days and keeps only the statistics."],
];

export default function QueueLiteCaseStudy() {
  return (
    <div className="rd" id="top">
      <RdMotion />
      <RdHeader base="/" />
      <main id="main" className="rd-case rd-ql">
        <a className="rd-case-back" href="/work">← All projects</a>

        <header className="rd-case-hero" data-reveal>
          <p className="rd-case-kicker">Independent build · Restaurants and food businesses</p>
          <h1>QueueLite: less waiting around, more clarity</h1>
          <p className="rd-case-lead">A lightweight digital queue for restaurants. Guests scan a QR code and track their place on their phone, with no app and no account. Staff run the queue from one calm dashboard, and a TV by the door shows who&apos;s being called.</p>
          <dl className="rd-case-facts">
            <div><dt>Role</dt><dd>Product manager, and the person who built it</dd></div>
            <div><dt>Platform</dt><dd>Web app: guest phone, staff dashboard, TV</dd></div>
            <div><dt>Market</dt><dd>Restaurants in Lagos</dd></div>
            <div><dt>Status</dt><dd><span className="rd-chip rd-chip-live">Live demo · Pilot planned</span></dd></div>
          </dl>
          <div className="rd-case-actions" style={{ marginTop: 20 }}>
            <a className="rd-btn rd-btn-accent" href={DEMO} target="_blank" rel="noreferrer">Try the live demo <span aria-hidden="true">↗</span></a>
            <a className="rd-btn rd-btn-ghost" href="#how-built">How I built it <span aria-hidden="true">↓</span></a>
          </div>
        </header>

        <figure className="rd-case-figure" data-reveal>
          <Image src="/portfolio/full/queuelite-guest-staff.jpg" alt="QueueLite guest join screen and staff queue dashboard" width={1600} height={1200} sizes="(max-width: 900px) 100vw, 860px" priority />
          <figcaption>The guest join screen and the staff dashboard, from the demo of The Green Table, a fictional restaurant in Lagos.</figcaption>
        </figure>

        <dl className="rd-case-results rd-ql-stats" data-reveal>
          <div><dt>Views</dt><dd>3</dd><dd className="rd-res-note">guest phone, staff dashboard, TV display</dd></div>
          <div><dt>Apps or accounts for guests</dt><dd>0</dd><dd className="rd-res-note">join from the phone&apos;s browser</dd></div>
          <div><dt>Staff actions</dt><dd>7</dd><dd className="rd-res-note">call, call again, seat, complete, skip, restore, cancel</dd></div>
          <div><dt>Modes</dt><dd>2</dd><dd className="rd-res-note">a browser-only demo and a live database version</dd></div>
        </dl>

        <section className="rd-case-block" data-reveal>
          <span className="rd-case-n">01</span>
          <div className="rd-ql-letter">
            <h2>Why I built it</h2>
            <p>I built QueueLite because waiting in a busy restaurant is frustrating on both sides of the door. Guests stand around, keep asking how long it will be, and check again and again to see if their turn is close. Meanwhile, staff are trying to serve people while remembering who arrived first.</p>
            <p>I wanted a simpler way to run that moment, without asking guests to download another app or giving staff a complicated system to learn. Guests join by scanning a QR code, staff can add walk-ins themselves, and everyone follows the queue in a browser.</p>
            <p>I treated it as a practical product problem: make joining easy, make progress visible, and keep queue management straightforward for staff. What&apos;s built today is a starting point. The next step is to test it in real restaurants, learn from how it&apos;s actually used, and find out whether it solves a problem businesses will pay for.</p>
            <p className="rd-ql-sign">Olusola</p>
          </div>
        </section>

        <section className="rd-case-block" data-reveal>
          <span className="rd-case-n">02</span>
          <div>
            <h2>The problem</h2>
            <ul>
              <li>Doorways get crowded and lists live on paper.</li>
              <li>Guests don&apos;t know how long they&apos;ll wait, so they keep asking.</li>
              <li>Walk-ins and no-shows get mixed up, and people are skipped by mistake.</li>
            </ul>
            <h3>Who it&apos;s for</h3>
            <ul>
              <li><b>Restaurant hosts</b> running the door during a busy service.</li>
              <li><b>Guests</b> waiting for a table without standing in the doorway.</li>
              <li><b>Owners</b> who want simple numbers on waits and covers.</li>
            </ul>
            <h3>Objectives</h3>
            <ul>
              <li>Join in seconds, with no app or account.</li>
              <li>One list for QR and walk-in guests.</li>
              <li>Nobody lost: skipped guests can be restored to their place.</li>
              <li>Keep guests&apos; data to the minimum.</li>
            </ul>
          </div>
        </section>

        <section className="rd-case-block" data-reveal id="how-built">
          <span className="rd-case-n">03</span>
          <div>
            <h2>How I built it</h2>
            <p>From queue rules on paper to a hosted, security-checked app.</p>
            <ol className="rd-ql-steps">
              {steps.map((s) => (
                <li key={s.n}>
                  <span className="rd-ql-step-n">{s.n}</span>
                  <b>{s.title}</b>
                  <span>{s.text}</span>
                  <small>{s.when}</small>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="rd-case-block" data-reveal>
          <span className="rd-case-n">04</span>
          <div>
            <h2>What it does</h2>
            <div className="rd-ql-feats">
              {features.map((f, i) => (
                <div key={f.title}>
                  <span className="rd-ql-step-n">{i + 1}</span>
                  <b>{f.title}</b>
                  <p>{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="rd-case-block" data-reveal>
          <span className="rd-case-n">05</span>
          <div>
            <h2>Screens</h2>
            <p>From the live demo of The Green Table, a fictional restaurant in Lagos.</p>
          </div>
        </section>
        <section className="rd-ql-shots" data-reveal aria-label="QueueLite screens">
          {screens.map((s) => (
            <a key={s.src} href={s.src} target="_blank" rel="noreferrer">
              <Image src={s.src} alt={s.label} width={720} height={958} sizes="(max-width: 720px) 70vw, 240px" />
              <span>{s.label}</span>
            </a>
          ))}
        </section>

        <section className="rd-case-block" data-reveal>
          <span className="rd-case-n">06</span>
          <div>
            <CaseMyPart
              owned={[
                { verb: "Defined", text: "the problem framing, product scope and MVP priorities." },
                { verb: "Mapped", text: "the customer, staff and public-display journeys, including queue states and edge cases." },
                { verb: "Directed", text: "the product experience and acceptance criteria across the core workflows." },
                { verb: "Used", text: "AI-assisted development to accelerate implementation, then reviewed the product behaviour against the intended workflows." },
              ]}
              team="QueueLite is an independent build. The demo runs in the browser; the live version runs on a hosted database whose security checks passed on 2 Dec 2026."
            />
          </div>
        </section>

        <section className="rd-case-block rd-case-highlight rd-case-highlight-navy" data-reveal>
          <span className="rd-case-n">07</span>
          <div>
            <h2>The business case</h2>
            <p><span className="rd-ql-tag rd-ql-built">Built</span> marks what exists today. <span className="rd-ql-tag">Hypothesis</span> marks a proposal that still needs testing. No restaurant has been charged, and no price has been validated.</p>
            <h3>Who it&apos;s for first <span className="rd-ql-tag">Hypothesis</span></h3>
            <p>Independent restaurants, cafés and quick-service food businesses in Lagos that:</p>
            <ul>
              <li>run one location</li>
              <li>serve walk-in customers regularly</li>
              <li>get busy at lunch, dinner or weekends</li>
              <li>manage waiting guests verbally, on paper or informally</li>
              <li>want a simple queue, not a full restaurant system</li>
            </ul>
            <p style={{ marginTop: 12 }}><b>Not first: large chains.</b> Their integration and operational needs would slow early adoption. They may fit later, once single-location use is proven. Today, most of these restaurants use a paper list, a host&apos;s memory, or a WhatsApp message.</p>
            <h3>QueueLite Starter: ₦5,000 per month, per restaurant location <span className="rd-ql-tag">Price hypothesis</span></h3>
            <ul>
              <li>QR-code queue joining</li>
              <li>Staff-assisted guest registration</li>
              <li>Queue status tracking in the guest&apos;s browser</li>
              <li>Staff queue management</li>
              <li>One restaurant location</li>
            </ul>
            <h3>Free two-week pilot <span className="rd-ql-tag">Proposed offer</span></h3>
            <p>For selected restaurants, before any payment. ₦5,000 is a starting point, chosen to test whether smaller food businesses find it affordable and are willing to pay. The pilot below is how I&apos;d find out.</p>
          </div>
        </section>

        <section className="rd-case-block" data-reveal>
          <span className="rd-case-n">08</span>
          <div>
            <h2>Close competitors</h2>
            <p>What existing queue tools already offer, checked on their own websites on 3 Dec 2026.</p>
            <div className="rd-ql-tw">
              <table className="rd-ql-cmp">
                <thead>
                  <tr><th>What matters</th><th>QueueLite</th><th>eWait · Nigeria</th><th>Waitwhile · International</th><th>TablesReady · International</th></tr>
                </thead>
                <tbody>
                  {compare.map((r) => (
                    <tr key={r.row}>
                      <th scope="row">{r.row}</th>
                      <td className="rd-ql-us">{r.ql}</td>
                      <td className={r.naEwait ? "rd-ql-na" : undefined}>{r.ewait}</td>
                      <td>{r.waitwhile}</td>
                      <td>{r.tablesready}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="rd-ql-src">
              Sources: <a href="https://www.ewait.ai/" target="_blank" rel="noreferrer">ewait.ai</a> (the eWait site for Nigeria; ewait.com.ng didn&apos;t respond) · <a href="https://waitwhile.com/pricing/" target="_blank" rel="noreferrer">waitwhile.com/pricing</a> · <a href="https://waitwhile.com/features/waitlist/" target="_blank" rel="noreferrer">waitwhile.com/features/waitlist</a> · <a href="https://tablesready.com/pricing" target="_blank" rel="noreferrer">tablesready.com/pricing</a> · <a href="https://www.tablesready.com/features/waitlist/" target="_blank" rel="noreferrer">tablesready.com/features/waitlist</a>
            </p>
            <h3>What this tells me</h3>
            <p>QR joining and live tracking in the browser aren&apos;t unique. eWait, Waitwhile and TablesReady already offer both, and all three have a free way in. QueueLite also has no SMS alerts yet, which the others do.</p>
            <h3>Where QueueLite could fit <span className="rd-ql-tag">Hypothesis</span></h3>
            <p>A straightforward queue tool for smaller restaurants that want a quick setup, not a restaurant management platform. The question to test: can a simpler staff workflow, easy guest access and a naira price suit small Nigerian food businesses better?</p>
          </div>
        </section>

        <section className="rd-case-block" data-reveal>
          <span className="rd-case-n">09</span>
          <div>
            <h2>Pilot plan <span className="rd-ql-tag">Proposed · not run yet</span></h2>
            <p>The plan to test usability, guest adoption, reliability and willingness to pay. There are no results yet.</p>
            <dl className="rd-case-results rd-ql-stats">
              <div><dt>Location</dt><dd>Lagos</dd></div>
              <div><dt>Participants</dt><dd>3–5</dd><dd className="rd-res-note">restaurants</dd></div>
              <div><dt>Duration</dt><dd>2 weeks</dd><dd className="rd-res-note">free to the restaurant</dd></div>
              <div><dt>Price to test</dt><dd>₦5,000</dd><dd className="rd-res-note">per month, afterwards</dd></div>
            </dl>
            <div className="rd-ql-tw" style={{ marginTop: 16 }}>
              <table className="rd-ql-cmp rd-ql-met">
                <thead><tr><th>Metric</th><th>How it&apos;s measured</th></tr></thead>
                <tbody>
                  {metrics.map(([m, how]) => (
                    <tr key={m}><th scope="row">{m}</th><td>{how}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3>Success targets <span className="rd-ql-tag">Targets, not results</span></h3>
            <ul>
              <li>At least 3 restaurants complete the pilot.</li>
              <li>At least 70% of observed waiting parties are captured in QueueLite.</li>
              <li>At least 90% of queue updates appear correctly within five seconds.</li>
              <li>Most participating staff say the workflow is easier than their previous method.</li>
              <li>At least 2 restaurants say they&apos;d continue at ₦5,000 per month.</li>
            </ul>
            <p className="rd-case-note" style={{ marginTop: 14 }}>One distinction I&apos;d keep: QueueLite can make waiting more organised without making the kitchen any faster. So I&apos;d measure how the wait feels, how long it actually is, and how smoothly staff work as three separate things, and I wouldn&apos;t claim shorter waits unless the pilot shows them.</p>
          </div>
        </section>

        <section className="rd-case-block" data-reveal>
          <span className="rd-case-n">10</span>
          <div>
            <h2>Roadmap</h2>
            <p>What&apos;s done, what&apos;s next, and what comes later. Taken from the launch record.</p>
            <div className="rd-ql-road">
              <div><h3>Now</h3><ul><li>Hosted launch with security checks passed <em>Done</em></li><li>Staff account and full end-to-end test on the hosted app <em>In progress</em></li></ul></div>
              <div><h3>Next</h3><ul><li>Switch on automatic 90-day data clean-up <em>Planned</em></li><li>Tidy migration history and confirm backups <em>Planned</em></li></ul></div>
              <div><h3>Later</h3><ul><li>CAPTCHA on joining, if abuse appears <em>Considered</em></li><li>A custom domain <em>Considered</em></li></ul></div>
            </div>
          </div>
        </section>

        <section className="rd-case-block" data-reveal>
          <span className="rd-case-n">11</span>
          <div>
            <h2>Questions</h2>
            <div className="rd-ql-faq">
              {faq.map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <div className="rd-case-actions" data-reveal>
          <a className="rd-btn rd-btn-accent" href={DEMO} target="_blank" rel="noreferrer">Try the live demo <span aria-hidden="true">↗</span></a>
          <a className="rd-btn rd-btn-ghost" href="/book">Book a call <span aria-hidden="true">→</span></a>
        </div>

        <CaseNext href="/case-studies/siiqo" label="Siiqo: building trust into a marketplace" />
      </main>
      <RdFooter base="/" />
      <FloatingContact />
    </div>
  );
}
