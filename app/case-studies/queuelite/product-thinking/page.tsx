import type { Metadata } from "next";
import Image from "next/image";
import { pageMeta } from "../../../seo";
import "../../../v2/redesign/redesign.css";
import "../qlcs.css";
import RdHeader from "../../../v2/redesign/Header";
import RdMotion from "../../../v2/redesign/Motion";
import RdFooter from "../../../v2/redesign/Footer";
import { FloatingContact } from "../../../v2/PortfolioControls";
import { metrics, stories } from "../qlData";

export const metadata: Metadata = pageMeta({
  title: "QueueLite: the product thinking | Olusola Ayodeji Ezekiel",
  description: "The problem QueueLite solves, who it is for, what success looks like, the proposed Lagos pilot and the user stories it was built from.",
  path: "/case-studies/queuelite/product-thinking",
  image: "/og/queuelite.jpg",
  alt: "QueueLite product thinking",
  article: true,
});

export default function QueueLiteThinking() {
  return (
    <div className="rd" id="top">
      <RdMotion />
      <RdHeader base="/" />
      <main id="main" className="qlcs">
        <p className="qc-crumb"><a href="/work">My work</a> / <a href="/case-studies/queuelite">QueueLite</a> / Product thinking</p>

        <article className="qc-pt" data-reveal>
          <h1>QueueLite: the product thinking</h1>
          <p className="qc-sub">The problem, who it&apos;s for, what success looks like, and the stories I built it from.</p>
          <div className="qc-who">
            <Image src="/portfolio/bio-portrait.webp" alt="" width={88} height={88} />
            <span><b>Olusola Ayodeji Ezekiel</b><small>Product manager, and the person who built it</small></span>
          </div>

          <div className="qc-vision">
            <small>Vision</small>
            <h2>Every guest knows where they stand, and no party gets lost at the door.</h2>
          </div>

          <div className="qc-g2">
            <section>
              <h2>The problem</h2>
              <ul>
                <li>Doorways get crowded and lists live on paper.</li>
                <li>Guests don&apos;t know how long they&apos;ll wait, so they keep asking.</li>
                <li>Walk-ins and no-shows get mixed up, and people are skipped by mistake.</li>
              </ul>
            </section>
            <section>
              <h2>Who it is for</h2>
              <div className="qc-card">Restaurant hosts<small>Running the door during a busy service</small></div>
              <div className="qc-card">Guests<small>Waiting for a table without standing in the doorway</small></div>
              <div className="qc-card">Owners<small>Who want simple numbers on waits and covers</small></div>
            </section>
          </div>

          <div className="qc-g2">
            <section>
              <h2>Objectives</h2>
              <ul>
                <li>Join in seconds, with no app or account.</li>
                <li>One list for QR and walk-in guests.</li>
                <li>Nobody lost: skipped guests can be restored to their place.</li>
                <li>Keep guests&apos; data to the minimum.</li>
              </ul>
            </section>
            <section>
              <h2>What success looks like</h2>
              <ul>
                <li>Guests stop asking &quot;how long?&quot; at the door.</li>
                <li>Hosts run a full service from one screen.</li>
                <li>The TV and the guest&apos;s phone always agree.</li>
              </ul>
            </section>
          </div>

          <section className="qc-pilot" id="pilot" aria-labelledby="qc-pilot-h">
            <span className="qc-tag-hyp">Proposed · not run yet</span>
            <h2 id="qc-pilot-h">Pilot plan</h2>
            <p className="qc-sub" style={{ fontSize: 15 }}>The plan to test usability, guest adoption, reliability and willingness to pay. There are no results yet.</p>
            <div className="qc-pfacts">
              <div><b>Lagos, Nigeria</b>Location</div>
              <div><b>3–5 restaurants</b>Participants</div>
              <div><b>Two weeks</b>Duration, free to the restaurant</div>
              <div><b>₦5,000/month</b>Price to test afterwards</div>
            </div>
            <div className="qc-tw" style={{ marginTop: 16 }}>
              <table className="qc-cmp qc-met">
                <thead><tr><th scope="col">Metric</th><th scope="col">How it&apos;s measured</th></tr></thead>
                <tbody>
                  {metrics.map(([m, how]) => (
                    <tr key={m}><th scope="row">{m}</th><td>{how}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3>Success targets <span className="qc-tag-hyp">Targets, not results</span></h3>
            <ul>
              <li>At least 3 restaurants complete the pilot.</li>
              <li>At least 70% of observed waiting parties are captured in QueueLite.</li>
              <li>At least 90% of queue updates appear correctly within five seconds.</li>
              <li>Most participating staff say the workflow is easier than their previous method.</li>
              <li>At least 2 restaurants say they&apos;d continue at ₦5,000 per month.</li>
            </ul>
            <p className="qc-note"><b style={{ color: "var(--ink)" }}>One important distinction:</b> QueueLite can make the waiting process clearer and easier to manage, but it can&apos;t make the kitchen prepare food faster. During the pilot, I&apos;d measure three things separately: how customers feel about the wait, how long they actually wait, and how well staff manage the queue. I would only claim that QueueLite reduces waiting time if the pilot results prove it.</p>
          </section>

          <section style={{ marginTop: 32 }} aria-labelledby="qc-stories">
            <h2 className="qc-h" id="qc-stories">User stories</h2>
            <div className="qc-stories">
              {stories.map(([who, want, why]) => {
                const to = want.startsWith("to ");
                return (
                  <p key={want}>As {who === "owner" ? "an" : "a"} <b>{who}</b>, I want {to ? "to " : ""}<b>{to ? want.slice(3) : want}</b>, so that {why}.</p>
                );
              })}
            </div>
          </section>

          <section style={{ marginTop: 32 }} aria-labelledby="qc-part">
            <h2 className="qc-h" id="qc-part">My part</h2>
            <ul className="rd-mypart">
              <li><b>Defined</b> the problem framing, product scope and MVP priorities.</li>
              <li><b>Mapped</b> the customer, staff and public-display journeys, including queue states and edge cases.</li>
              <li><b>Directed</b> the product experience and acceptance criteria across the core workflows.</li>
              <li><b>Used</b> AI-assisted development to accelerate implementation, then reviewed the product behaviour against the intended workflows.</li>
            </ul>
          </section>

          <div className="qc-cta" style={{ marginTop: 32 }}>
            <div>
              <h3>Want to talk about it?</h3>
              <p>Happy to walk through the decisions behind QueueLite.</p>
            </div>
            <a className="qc-go" href="/book">Book a call <span aria-hidden="true">→</span></a>
          </div>
          <a className="qc-back" href="/case-studies/queuelite">← Back to QueueLite</a>
        </article>
      </main>
      <RdFooter base="/" />
      <FloatingContact />
    </div>
  );
}
