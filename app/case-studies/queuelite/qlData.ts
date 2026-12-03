// Content for the QueueLite case study and its product thinking page.

export const DEMO = "https://queuelite-case-study-preview.vercel.app";

export const steps = [
  { n: "1", title: "Queue rules", text: "Defined every status and what can move to what.", when: "Step 1" },
  { n: "2", title: "Demo mode", text: "Built the whole flow in the browser, no server.", when: "Step 2" },
  { n: "3", title: "Live mode", text: "Moved it to a real database with locked-down access.", when: "Step 3" },
  { n: "4", title: "Local testing", text: "Automated tests: unit 124/124 and database 401/401 passed.", when: "Step 4" },
  { n: "5", title: "Hosted verification", text: "Public-access checks 20/20 passed. Staff E2E pending.", when: "2 Dec 2026" },
  { n: "6", title: "Case study", text: "Public demo with a fictional Lagos restaurant.", when: "Dec 2026" },
];

export const features = [
  { title: "Scan and join", text: "Guests scan the QR code at the door, enter a first name and party size, and get a ticket like G-014." },
  { title: "A live ticket", text: "Their place in line, parties ahead and an indicative wait update while the page is open. They can leave with one tap." },
  { title: "One staff dashboard", text: "Call next, seat, complete, skip and restore. Walk-ins join the same list, and staff can open or close the queue." },
  { title: "A TV by the door", text: "Shows who's being called, the next five numbers and a QR code to join. Ticket numbers only, no names." },
  { title: "Start a new service", text: "Numbering restarts for lunch or dinner. Seated parties carry over, so nobody is marked finished by mistake." },
  { title: "Private by design", text: "Guests join without an account, staff can't sign up publicly, and names are set to be removed after 90 days." },
];

export const screens = [
  { tab: "Home", src: "/portfolio/queuelite/landing.jpg", caption: "The landing page: one promise, two ways in." },
  { tab: "Join", src: "/portfolio/queuelite/join.jpg", caption: "Joining takes a first name and party size. No account." },
  { tab: "Staff dashboard", src: "/portfolio/queuelite/dash.jpg", caption: "The staff dashboard: live counts and one list for QR and walk-in guests." },
  { tab: "Join QR", src: "/portfolio/queuelite/qr.jpg", caption: "The join QR code, ready to print or show at the entrance." },
  { tab: "TV display", src: "/portfolio/queuelite/tv.jpg", caption: "The TV display: now calling, next up, and scan to join." },
];

export const compare: { row: string; ql: string; ewait: string; waitwhile: string; tablesready: string; naEwait?: boolean }[] = [
  { row: "Who it's for", ql: "Restaurants and food businesses", ewait: "Walk-in businesses: clinics, salons, banks, restaurants, service centres", waitwhile: "Many industries, from retail and healthcare to events", tablesready: "Restaurants first (\"the waitlist app for busy restaurants\"), plus other industries" },
  { row: "QR-code joining", ql: "Yes", ewait: "Yes", waitwhile: "Yes, plus web, kiosk, NFC tag and SMS", tablesready: "Yes, plus text-to-join, website, kiosk and Google" },
  { row: "Guest tracks their place", ql: "Yes, live in the browser while the page is open", ewait: "Yes, a status page with live position and wait estimate", waitwhile: "Yes, a link to track the wait on their phone", tablesready: "Yes, a public page with their live place in line" },
  { row: "Notifications", ql: "None: no SMS or background alerts", ewait: "SMS when they're next", waitwhile: "SMS and email; free plan includes a $2 SMS credit", tablesready: "SMS; two-way chat from Starter; WhatsApp listed" },
  { row: "Staff queue management", ql: "Call, seat, complete, skip, restore, walk-ins, open or close the queue", ewait: "Live staff controls, call next, public display", waitwhile: "Staff dashboard, team roles, TV display", tablesready: "Host waitlist, waiting-area TV; table management on Business" },
  { row: "Restaurant-specific features", ql: "Party size, \"Seated\" status, TV display, Start New Service", ewait: "None described", waitwhile: "Not restaurant-specific", tablesready: "Reservations, Reserve with Google, table management (Business)" },
  { row: "Published pricing", ql: "Not launched. ₦5,000/month is a hypothesis", ewait: "Homepage says a free plan is available. Paid prices could not be verified because the pricing page didn't load", naEwait: true, waitwhile: "Free: $0, up to 50 visits/month. Starter: from $31/month. Business: from $55/month. Annual billing saves 20%", tablesready: "Free: $0, 150 messages and 100 parties/month. Starter: $39/month, billed annually. Business: $79/month, billed annually. 14-day free trial on paid plans" },
];

export const metrics = [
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

export const faq = [
  ["Is The Green Table a real restaurant?", "No. It's a fictional restaurant in Lagos, set up for this case study."],
  ["Do guests need to download anything?", "No. They scan a QR code and use their phone's browser. No app and no account."],
  ["How accurate are the wait times?", "They're indicative, based on average table turnover. A guide, not a promise."],
  ["Does it send notifications?", "No. The ticket page updates live while it's open; there are no background notifications."],
  ["What happens to guests' names?", "The design removes names and phone numbers after 90 days and keeps only the statistics."],
];


export const stories = [
  ["guest", "to join by scanning a code", "I don't have to crowd the door"],
  ["guest", "to see my place and wait", "I can step away and come back"],
  ["host", "to call the next party in one tap", "the door keeps moving"],
  ["host", "to restore a skipped guest to their place", "nobody is treated unfairly"],
  ["manager", "to start a new service", "lunch and dinner numbering stay separate"],
  ["owner", "guests' names removed after a while", "we keep only what we need"],
];
