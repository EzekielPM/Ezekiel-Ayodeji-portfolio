import type { Metadata } from "next";
import Image from "next/image";
import { pageMeta } from "../../seo";
import "../../v2/redesign/redesign.css";
import "./qlcs.css";
import RdHeader from "../../v2/redesign/Header";
import RdMotion from "../../v2/redesign/Motion";
import RdFooter from "../../v2/redesign/Footer";
import { FloatingContact } from "../../v2/PortfolioControls";
import Screens from "./Screens";
import { DEMO, steps, features, screens, compare, faq } from "./qlData";

export const metadata: Metadata = pageMeta({
  title: "QueueLite case study | Olusola Ayodeji Ezekiel",
  description: "QueueLite, a lightweight digital queue for restaurants: why I built it, how it was built, what it does, the screens, the business case and close competitors.",
  path: "/case-studies/queuelite",
  image: "/og/queuelite.jpg",
  alt: "QueueLite case study",
  article: true,
});

const ext = { target: "_blank", rel: "noreferrer" } as const;
const THINKING = "/case-studies/queuelite/product-thinking";

export default function QueueLiteCaseStudy() {
  return (
    <div className="rd" id="top">
      <RdMotion />
      <RdHeader base="/" />
      <main id="main" className="qlcs-band">
        <div className="qlcs">
          <p className="qc-crumb"><a href="/work">My work</a> / QueueLite</p>

          {/* Hero */}
          <header className="qc-hero" data-reveal>
            <div>
              <span className="qc-pill"><span className="qc-dot" aria-hidden="true" /> Independent build · Restaurants and food businesses</span>
              <h1>QueueLite</h1>
              <p className="qc-tag">Less waiting around. <em>More clarity.</em></p>
              <p className="qc-d">A lightweight digital queue for restaurants. Guests scan a QR code and track their place on their phone, with no app and no account. Staff run the queue from one calm dashboard, and a TV by the door shows who&apos;s being called.</p>
              <div className="qc-btns">
                <a className="qc-b1" href={DEMO} {...ext}>Try the live demo <span aria-hidden="true">↗</span></a>
                <a className="qc-b2" href={THINKING}>Read the product thinking</a>
              </div>
            </div>
            <div className="qc-shot" aria-hidden="true">
              <Image className="qc-s1" src="/portfolio/queuelite/dash.jpg" alt="" width={720} height={958} sizes="300px" priority />
              <Image className="qc-s2" src="/portfolio/queuelite/join.jpg" alt="" width={720} height={958} sizes="230px" priority />
            </div>
          </header>

          <div className="qc-stats" data-reveal>
            <div className="qc-stat"><b>3</b><span>Views: guest phone, staff dashboard, TV display</span></div>
            <div className="qc-stat"><b>0</b><span>Apps to install or accounts for guests</span></div>
            <div className="qc-stat"><b>7</b><span>Staff actions: call, call again, seat, complete, skip, restore, cancel</span></div>
            <div className="qc-stat"><b>2</b><span>Modes: a browser-only demo and a live database version</span></div>
          </div>

          {/* The story */}
          <section className="qc-blk" data-reveal aria-labelledby="qc-why">
            <div className="qc-two">
              <div>
                <p className="qc-k">The story</p>
                <h2 className="qc-t" id="qc-why">Why I built it</h2>
                <div className="qc-who">
                  <Image src="/portfolio/bio-portrait.webp" alt="" width={88} height={88} />
                  <span><b>Olusola Ayodeji Ezekiel</b><small>Product manager, and the person who built it</small></span>
                </div>
              </div>
              <article className="qc-letter">
                <h3>Waiting shouldn&apos;t be the hardest part of eating out.</h3>
                <p>I built QueueLite because waiting in a busy restaurant is frustrating on both sides of the door. Guests stand around, keep asking how long it will be, and check again and again to see if their turn is close. Meanwhile, staff are trying to serve people while remembering who arrived first.</p>
                <p>I wanted a simpler way to run that moment, without asking guests to download another app or giving staff a complicated system to learn. Guests join by scanning a QR code, staff can add walk-ins themselves, and everyone follows the queue in a browser.</p>
                <p>I treated it as a practical product problem: make joining easy, make progress visible, and keep queue management straightforward for staff. What&apos;s built today is a starting point. The next step is to test it in real restaurants, learn from how it&apos;s actually used, and find out whether it solves a problem businesses will pay for.</p>
                <p className="qc-sign">Olusola</p>
              </article>
            </div>
            <div className="qc-think qc-glow">
              <div><h4>The problem</h4><p>Crowded doorways, paper lists and no idea how long the wait is.</p></div>
              <div><h4>Who it&apos;s for</h4><p>Restaurant hosts, their guests, and the people waiting at the door.</p></div>
              <div><h4>What success looks like</h4><p>Guests know their place; staff never lose a party.</p></div>
              <a className="qc-go" href={THINKING}>My product thinking <span aria-hidden="true">→</span></a>
            </div>
          </section>

          {/* How I built it */}
          <section className="qc-blk" id="how-built" data-reveal aria-labelledby="qc-how">
            <h2 className="qc-t" id="qc-how">How I built it</h2>
            <p className="qc-sub">From queue rules on paper to a hosted app, tested locally and verified for public access.</p>
            <div className="qc-howcard">
              <ol className="qc-steps">
                {steps.map((s, i) => (
                  <li className="qc-st" key={s.n} style={{ ["--i" as string]: i }}>
                    <i>{s.n}</i>
                    <b>{s.title}</b>
                    <p>{s.text}</p>
                    <small>{s.when}</small>
                  </li>
                ))}
              </ol>
              <p className="qc-note qc-hownote">Local automated testing: 124/124 unit tests and 401/401 database tests passed. Hosted public-access verification: 20/20 checks passed. Full staff-authenticated end-to-end testing against the hosted app has not been completed; it is pending Owner-account access.</p>
            </div>
          </section>

          {/* What it does */}
          <section className="qc-blk" data-reveal aria-labelledby="qc-what">
            <h2 className="qc-t" id="qc-what">What it does</h2>
            <div className="qc-feat">
              {features.map((f, i) => (
                <div className="qc-fc" key={f.title}>
                  <span className="qc-n">{i + 1}</span>
                  <b>{f.title}</b>
                  <p>{f.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Screens */}
          <section className="qc-blk" data-reveal aria-labelledby="qc-screens">
            <h2 className="qc-t" id="qc-screens">Screens</h2>
            <p className="qc-sub">From the live demo of The Green Table, a fictional restaurant in Lagos. Use the tabs or arrows to look around.</p>
            <Screens items={screens} />
          </section>

          {/* Business case + close competitors */}
          <section className="qc-panel" data-reveal aria-labelledby="qc-biz">
            <div className="qc-biz">
              <div>
                <h2 className="qc-t" id="qc-biz">The business case</h2>
                <p className="qc-sub">Who I&apos;d serve first, what they use today, and how QueueLite could pay its way.</p>
                <p className="qc-note"><span className="qc-tag-built">Built</span> marks what exists today. <span className="qc-tag-hyp">Hypothesis</span> marks a proposal that still needs testing. No restaurant has been charged, and no price has been validated.</p>
              </div>
              <div className="qc-bizc">
                <div className="qc-fc">
                  <span className="qc-tag-hyp">Hypothesis</span>
                  <b>Who it&apos;s for first</b>
                  <p>Independent restaurants, cafés and quick-service food businesses in Lagos that:</p>
                  <ul>
                    <li>run one location</li>
                    <li>serve walk-in customers regularly</li>
                    <li>get busy at lunch, dinner or weekends</li>
                    <li>manage waiting guests verbally, on paper or informally</li>
                    <li>want a simple queue, not a full restaurant system</li>
                  </ul>
                </div>
                <div className="qc-fc">
                  <b style={{ marginTop: 0 }}>Not first: large chains</b>
                  <p>Their integration and operational needs would slow early adoption. They may fit later, once single-location use is proven.</p>
                  <b>What they use now</b>
                  <p>A paper list, a host&apos;s memory, or a WhatsApp message.</p>
                </div>
                <div className="qc-fc">
                  <span className="qc-tag-hyp">Price hypothesis</span>
                  <b>QueueLite Starter</b>
                  <p className="qc-price">₦5,000 <small>per month, per restaurant location</small></p>
                  <ul>
                    <li>QR-code queue joining</li>
                    <li>Staff-assisted guest registration</li>
                    <li>Queue status tracking in the guest&apos;s browser</li>
                    <li>Staff queue management</li>
                    <li>One restaurant location</li>
                  </ul>
                </div>
                <div className="qc-fc">
                  <span className="qc-tag-hyp">Proposed offer</span>
                  <b>Free two-week pilot</b>
                  <p>For selected restaurants, before any payment.</p>
                  <p className="qc-note">₦5,000 is a starting point, chosen to test whether smaller food businesses find it affordable and are willing to pay.</p>
                  <p className="qc-src"><a href={`${THINKING}#pilot`}>See the pilot plan →</a></p>
                </div>
              </div>
            </div>

            <div className="qc-divider" />

            <h2 className="qc-t">Close competitors</h2>
            <p className="qc-sub">What existing queue tools already offer, checked on their own websites on 3 Dec 2026.</p>
            <div className="qc-tw">
              <table className="qc-cmp">
                <thead>
                  <tr><th scope="col">What matters</th><th scope="col" className="qc-us">QueueLite <span className="qc-tag-built">Built</span></th><th scope="col">eWait · Nigeria</th><th scope="col">Waitwhile · International</th><th scope="col">TablesReady · International</th></tr>
                </thead>
                <tbody>
                  {compare.map((r) => (
                    <tr key={r.row}>
                      <th scope="row">{r.row}</th>
                      <td className="qc-us">{r.ql}</td>
                      <td className={r.naEwait ? "qc-na" : undefined}>{r.ewait}</td>
                      <td>{r.waitwhile}</td>
                      <td>{r.tablesready}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="qc-src">
              Sources: <a href="https://www.ewait.ai/" {...ext}>ewait.ai</a> (the eWait site for Nigeria; ewait.com.ng didn&apos;t respond) · <a href="https://waitwhile.com/pricing/" {...ext}>waitwhile.com/pricing</a> · <a href="https://waitwhile.com/features/waitlist/" {...ext}>waitwhile.com/features/waitlist</a> · <a href="https://tablesready.com/pricing" {...ext}>tablesready.com/pricing</a> · <a href="https://www.tablesready.com/features/waitlist/" {...ext}>tablesready.com/features/waitlist</a>
            </p>
            <div className="qc-fit">
              <div className="qc-fc">
                <b style={{ marginTop: 0 }}>What this tells me</b>
                <p>QR joining and live tracking in the browser aren&apos;t unique. eWait, Waitwhile and TablesReady already offer both, and all three have a free way in. QueueLite also has no SMS alerts yet, which the others do.</p>
              </div>
              <div className="qc-fc">
                <span className="qc-tag-hyp">Hypothesis</span>
                <b>Where QueueLite could fit</b>
                <p>A straightforward queue tool for smaller restaurants that want a quick setup, not a restaurant management platform. The question to test: can a simpler staff workflow, easy guest access and a naira price suit small Nigerian food businesses better?</p>
              </div>
            </div>
          </section>

          {/* Try it */}
          <div className="qc-cta" data-reveal>
            <div>
              <span className="qc-ck">Live demo</span>
              <h3>Want to try it?</h3>
              <p>Open the guest view and the TV display side by side and watch them stay in sync.</p>
            </div>
            <a className="qc-go" href={DEMO} {...ext}>Open the demo <span aria-hidden="true">↗</span></a>
          </div>

          {/* Roadmap */}
          <section className="qc-blk" data-reveal aria-labelledby="qc-road">
            <h2 className="qc-t" id="qc-road">Roadmap</h2>
            <p className="qc-sub">What&apos;s done, what&apos;s next, and what comes later. Taken from the launch record.</p>
            <div className="qc-road">
              <div className="qc-col">
                <h3>Now</h3>
                <div className="qc-item">Hosted deployment and public-access verification (20/20)<br /><small className="qc-done">Done</small></div>
                <div className="qc-item">Full staff-authenticated hosted E2E testing<br /><small className="qc-prog">Blocked · pending Owner-account access</small></div>
              </div>
              <div className="qc-col">
                <h3>Next</h3>
                <div className="qc-item">Automatic 90-day data clean-up<br /><small className="qc-plan">Planned</small></div>
                <div className="qc-item">Migration-history tidy-up and backup verification<br /><small className="qc-plan">Planned</small></div>
              </div>
              <div className="qc-col">
                <h3>Later</h3>
                <div className="qc-item">CAPTCHA on joining, if abuse appears<br /><small className="qc-idea">Considered</small></div>
                <div className="qc-item">A custom domain<br /><small className="qc-idea">Considered</small></div>
              </div>
            </div>
          </section>

          {/* Built for you */}
          <div className="qc-cta" data-reveal>
            <div>
              <h3>Want something like this built for you?</h3>
              <p>Tell me what you have in mind. I reply to every message.</p>
            </div>
            <a className="qc-go" href="/book">Book a call <span aria-hidden="true">→</span></a>
          </div>

          {/* Questions */}
          <section className="qc-blk qc-faq" data-reveal aria-labelledby="qc-faq">
            <h2 className="qc-t" id="qc-faq">Questions</h2>
            {faq.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </section>

          {/* Closing band */}
          <div className="qc-band" data-reveal>
            <div>
              <h3>Less waiting around.</h3>
              <p>A calm door, a clear queue, and guests who know where they stand.</p>
            </div>
            <a className="qc-b1" href={DEMO} {...ext}>Try the live demo <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </main>
      <RdFooter base="/" />
      <FloatingContact />
    </div>
  );
}
