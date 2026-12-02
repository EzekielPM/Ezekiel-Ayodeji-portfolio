import type { Metadata } from "next";
import { pageMeta } from "../../seo";
import "../../v2/redesign/redesign.css";
import RdHeader from "../../v2/redesign/Header";
import RdMotion from "../../v2/redesign/Motion";
import RdFooter from "../../v2/redesign/Footer";
import { FloatingContact } from "../../v2/PortfolioControls";
import { CaseMyPart, CaseNext } from "../../v2/redesign/CaseBits";

export const metadata: Metadata = pageMeta({
  title: "QueueLite case study | Olusola Ayodeji Ezekiel",
  description: "A restaurant queue-management product case study covering MVP strategy, customer and staff workflows, queue logic, privacy and AI-assisted development.",
  path: "/case-studies/queuelite",
  image: "/og/work.jpg",
  alt: "QueueLite product case study",
  article: true,
});

const previewLinks = [
  { title: "Customer experience", note: "Join the queue and track a ticket", href: "https://queuelite-case-study-preview-2ziswcbjv.vercel.app/r/the-green-table/join" },
  { title: "Staff dashboard", note: "Register walk-ins and manage tickets", href: "https://queuelite-case-study-preview-2ziswcbjv.vercel.app/dashboard/the-green-table" },
  { title: "Public queue display", note: "See the waiting-area display", href: "https://queuelite-case-study-preview-2ziswcbjv.vercel.app/display/the-green-table" },
];

export default function QueueLiteCaseStudy() {
  return (
    <div className="rd" id="top">
      <RdMotion />
      <RdHeader base="/" />
      <main id="main" className="rd-case">
        <a className="rd-case-back" href="/work">← All projects</a>

        <header className="rd-case-hero" data-reveal>
          <p className="rd-case-kicker">Product case study · Restaurant operations · Queue management</p>
          <h1>QueueLite: making restaurant queues easier to manage</h1>
          <p className="rd-case-lead">One queue. Three perspectives. One coordinated experience. QueueLite brings customer queue joining, staff operations and public queue visibility into one browser-based product.</p>
          <dl className="rd-case-facts">
            <div><dt>Role</dt><dd>Product Manager · Independent build</dd></div>
            <div><dt>Platform</dt><dd>Web application</dd></div>
            <div><dt>Domain</dt><dd>Restaurant operations</dd></div>
            <div><dt>Status</dt><dd><span className="rd-chip">Functional demo · Backend review</span></dd></div>
          </dl>
        </header>

        <section className="rd-case-block" data-reveal>
          <span className="rd-case-n">01</span>
          <div>
            <h2>The problem</h2>
            <p>In a busy restaurant, managing a queue involves more than knowing who arrived first. Customers need clarity about their place in line, staff need a dependable way to coordinate service, and the waiting area needs a shared view of queue progress.</p>
            <p>Without a coordinated process, customers are left uncertain while staff spend time keeping everyone informed.</p>
          </div>
        </section>

        <section className="rd-case-block" data-reveal>
          <span className="rd-case-n">02</span>
          <div>
            <h2>Discovery &amp; product thinking</h2>
            <p>The problem definition came from product observation and analysis of the restaurant queue experience, rather than formal customer or staff interviews.</p>
            <ul>
              <li><b>Customers</b> need a simple way to join and track their place in line.</li>
              <li><b>Staff</b> need to register walk-ins and manage ticket progress.</li>
              <li><b>The waiting area</b> needs a clear public view without exposing customer names.</li>
            </ul>
            <p>The product principle became clear: these are not three separate tools. They are three views of the same live queue.</p>
          </div>
        </section>

        <section className="rd-case-block rd-case-highlight rd-case-highlight-navy" data-reveal>
          <span className="rd-case-n">03</span>
          <div>
            <h2>MVP strategy: complete the core queue journey</h2>
            <p>I kept the first release focused on the capabilities needed to move a customer from arrival to service.</p>
            <ul>
              <li>QR-code queue joining and digital ticket tracking.</li>
              <li>Staff-assisted walk-in registration.</li>
              <li>Ticket actions: call, recall, seat, complete, skip, restore and cancel.</li>
              <li>A TV-friendly public display showing called tickets and the next customers.</li>
              <li>Explicit queue rules and validation to keep ticket transitions consistent.</li>
            </ul>
            <p>The scope deliberately stays focused on queue management rather than expanding into a full restaurant-management system.</p>
          </div>
        </section>

        <section className="rd-case-block" data-reveal>
          <span className="rd-case-n">04</span>
          <div>
            <h2>Three connected experiences</h2>
            <p><b>Customer:</b> scan a QR code, join through the browser, receive a ticket and check queue position, estimated wait and status.</p>
            <p><b>Staff:</b> register walk-ins and manage tickets as customers move through the queue.</p>
            <p><b>Public display:</b> show called ticket numbers and the next customers in a large-format view, without displaying names.</p>
          </div>
        </section>

        <section className="rd-case-block" data-reveal>
          <span className="rd-case-n">05</span>
          <div>
            <h2>Key product decisions</h2>
            <ul>
              <li><b>No app installation:</b> customers can join through a browser.</li>
              <li><b>Two entry paths:</b> QR self-service and staff-assisted walk-ins.</li>
              <li><b>Explicit ticket states:</b> queue actions follow defined transitions.</li>
              <li><b>Privacy by design:</b> the public display uses ticket numbers, not names.</li>
              <li><b>Honest wait estimates:</b> waiting time is indicative, not a service guarantee.</li>
              <li><b>Recoverable skips:</b> staff can restore a skipped ticket when appropriate.</li>
            </ul>
          </div>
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
              team="QueueLite is an independent build. The implementation is being developed and reviewed as a product, with demo behaviour kept distinct from production backend readiness."
            />
          </div>
        </section>

        <section className="rd-case-block" data-reveal>
          <span className="rd-case-n">07</span>
          <div>
            <h2>Technical direction &amp; quality</h2>
            <p>The current demo uses browser-local storage. It demonstrates the core experience, but its data is not shared across devices and should not be mistaken for a production deployment.</p>
            <p>The planned Supabase mode separates persistent data, authentication and realtime updates from the queue rules. Database access policies, validation and multi-device behaviour remain part of the integration and security review.</p>
            <p>Testing focuses on queue ordering, ticket transitions, validation, duplicate submissions, configuration, data mapping and integration scenarios. The emphasis is on reliable behaviour behind the screens, not just visual completion.</p>
          </div>
        </section>

        <section className="rd-case-block" data-reveal>
          <span className="rd-case-n">08</span>
          <div>
            <h2>Current status</h2>
            <p>The functional demo covers customer queue joining, staff queue management and the public display. Supabase integration and its security review are still in progress.</p>
            <p>The next milestone is to verify persistent, secure, multi-device queue behaviour before describing QueueLite as production-ready.</p>
          </div>
        </section>

        <section className="rd-case-block" data-reveal>
          <span className="rd-case-n">09</span>
          <div>
            <h2>Explore the demo</h2>
            <p>Open each experience in the temporary preview environment. These are working product routes, not illustrative mock-ups.</p>
            <div className="rd-case-actions">
              {previewLinks.map((item) => (
                <a key={item.href} className="rd-btn rd-btn-ghost" href={item.href} target="_blank" rel="noreferrer">
                  {item.title} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="rd-case-block" data-reveal>
          <span className="rd-case-n">10</span>
          <div>
            <h2>What this project reinforced</h2>
            <p>A queue-management product is more than a ticketing screen. The value comes from connecting customer clarity, staff control and public visibility through one consistent set of queue rules.</p>
            <ul>
              <li>Start with the operational problem, not a list of features.</li>
              <li>Prioritise complete journeys over disconnected screens.</li>
              <li>Make edge cases, privacy and system limitations part of product decisions.</li>
              <li>Be precise about what a functional demo proves and what production still needs.</li>
            </ul>
          </div>
        </section>

        <CaseNext href="/case-studies/siiqo" label="Siiqo: building trust into a marketplace" />
      </main>
      <RdFooter base="/" />
      <FloatingContact />
    </div>
  );
}
