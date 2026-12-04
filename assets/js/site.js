/* Ajeet Kumar portfolio – page renderer.
   All images live under assets/work/<type>/<project>/ ; the résumé lives in assets/docs/.
   shell.js (loaded after this file) adds the shared header, footer and breadcrumbs. */
var root = window.SITE_ROOT || ".";
var W = root + "/assets/work";
var PROFILE = {
  name: "Ajeet Kumar",
  role: "UI/UX Design Manager",
  email: "a2jeet@gmail.com",
  phone: "+91 99716 75324",
  phoneHref: "+919971675324",
  location: "Greater Noida West, U.P., India",
  linkedin: "https://www.linkedin.com/in/a2jeet/",
  resume: root + "/assets/docs/Ajeet-Kumar-Resume.pdf"
};

var CASES = [
  { slug: "yoda", title: "Yoda Airport Mobility", type: "Mobility · Consumer + operations app",
    line: "Parking, shuttle, peer-to-peer rental and QR-led valet connected into one airport journey – for travellers and attendants.",
    tags: ["Service design", "Dual-role IA", "Mobile UI"], img: W + "/uiux/yoda/thumbnail.jpg" },
  { slug: "medc", title: "Nama Services – Electricity Self-service", type: "Utilities · Mobile app & portal",
    line: "Bills, payments, multi-account access and a five-step new-connection application – usable without an office visit.",
    tags: ["Guest-first flows", "Long-form UX", "Mobile"], img: W + "/uiux/nama-services/thumbnail.png" },
  { slug: "colina", title: "Colina Insurance Customer Portal", type: "Insurance · Customer self-service",
    line: "Life, health, auto, home and marine policies organised into one calm account experience with claims and service requests.",
    tags: ["Insurance UX", "Information architecture", "Web app"], img: W + "/uiux/colina-portal/thumbnail.jpg" },
  { slug: "ahi", title: "AHI Legacy Modernization", type: "Enterprise · Legacy modernization",
    line: "A cross-platform Microsoft UWP redesign of a legacy ration-management system, with clearer navigation and onboarding.",
    tags: ["Enterprise UX", "Modernization", "Desktop"], img: W + "/uiux/ahi/thumbnail.png" },
  { slug: "bambucorn", title: "Bambucorn Crowdfunding", type: "FinTech · Regulated onboarding",
    line: "Role-based investor and fundraiser journeys with identity verification, risk acknowledgement and deal commitment.",
    tags: ["FinTech", "Compliance UX", "Prototyping"], img: W + "/uiux/bambucorn/thumbnail.png" },
  { slug: "bfc", title: "BFC Warehouse Mobility", type: "Logistics · Android handheld",
    line: "A scan-first picking flow for food-distribution warehouses: lot control, catch weights and clear progress in motion.",
    tags: ["Operational UX", "Handheld", "Scanning"], img: W + "/uiux/bfc/thumbnail.jpg" }
];

var CATEGORIES = [
  { key: "uiux", title: "UI/UX & product design", count: "6 case studies", img: W + "/uiux/nama-services/banner.png",
    text: "Mobility, utilities, insurance, FinTech, warehouse operations and enterprise modernization." },
  { key: "website", title: "Website design", count: "5 websites", img: W + "/website/damco/website-collection.webp",
    text: "Corporate, insurance, Salesforce and EV-mobility websites built for clarity, trust and conversion." },
  { key: "social", title: "Social & campaign creative", count: "30 posts · 9 carousels", img: W + "/social/posts/post-03.jpg",
    text: "Campaign systems, thought-leadership carousels and performance-driven social creative." },
  { key: "video", title: "Video & motion", count: "4 videos", img: W + "/video/video-01.jpg",
    text: "Product videos and launch teasers that turn features into a story." },
  { key: "print", title: "Brochures & print", count: "5 brochures", img: W + "/print/brochure-1.webp",
    text: "Brochures and datasheets that make dense B2B content easy to scan." },
  { key: "event", title: "Event & experiential", count: "6 event systems", img: W + "/event/event-1.webp",
    text: "Booth graphics, backdrops and signage that work from a distance and up close." }
];

function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function caseHref(slug) { return root + "/projects/" + slug + "/index.html"; }
function resumeBtn(cls) { return '<a class="btn ' + (cls || "") + '" href="' + PROFILE.resume + '" target="_blank" rel="noopener">Download résumé (PDF)</a>'; }

function statStrip() {
  var s = [["17+", "Years in UI/UX, web & brand design"], ["~10", "Designers led at Damco Solutions"],
           ["6", "Industries: insurance, FinTech, healthcare, travel, eCommerce, SaaS"], ["30-yr", "Impact Award at Damco's 30-year celebration"]];
  return '<div class="ak-stats">' + s.map(function (x) { return '<div><strong>' + x[0] + '</strong><span>' + x[1] + '</span></div>'; }).join("") + '</div>';
}

function caseCard(c, i) {
  return '<article class="ak-case reveal"><a href="' + caseHref(c.slug) + '"><div class="ak-case-img"><img src="' + c.img + '" alt="' + esc(c.title) + ' – project preview" loading="lazy" decoding="async"></div>' +
    '<div class="ak-case-body"><small>' + esc(c.type) + '</small><h3>' + esc(c.title) + '</h3><p>' + esc(c.line) + '</p>' +
    '<ul class="ak-tags">' + c.tags.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + '</ul><span class="ak-link">Read case study →</span></div></a></article>';
}

function ctaBand() {
  return '<section class="ak-cta"><div class="container"><div><div class="eyebrow">Open to senior design leadership roles</div><h2>Looking for a design leader who still sweats the details?</h2><p>I’m happy to walk through any of these projects, how I run design reviews, or how I’ve scaled a design team’s quality and pace.</p></div><div class="ak-cta-actions"><a class="btn accent" href="mailto:' + PROFILE.email + '?subject=Design%20leadership%20opportunity">Email me</a>' + resumeBtn("ghost") + '<a class="ak-text-link" href="' + PROFILE.linkedin + '" target="_blank" rel="noopener">LinkedIn ↗</a></div></div></section>';
}

function home() {
  return '<main class="ak-home">' +
  '<section class="ak-hero"><div class="container"><div class="ak-hero-grid"><div>' +
    '<div class="chips"><span class="chip">UI/UX Design Manager</span><span class="chip">17+ years</span><span class="chip">Greater Noida, India</span></div>' +
    '<h1>I lead design teams that make complex products feel simple.</h1>' +
    '<p class="ak-lead">I’m Ajeet Kumar – a design manager leading a multidisciplinary team of ~10 designers at Damco Solutions. I shape enterprise UX, design systems and design operations across insurance, FinTech, healthcare, travel, eCommerce and SaaS.</p>' +
    '<div class="ak-actions"><a class="btn accent" href="#case-studies">View case studies</a>' + resumeBtn("ghost") + '</div>' +
    '<p class="ak-contact-line"><a href="mailto:' + PROFILE.email + '">' + PROFILE.email + '</a><span>·</span><a href="' + PROFILE.linkedin + '" target="_blank" rel="noopener">LinkedIn ↗</a></p>' +
  '</div><a class="ak-hero-visual" href="' + caseHref("yoda") + '" aria-label="Open the Yoda Airport Mobility case study"><img src="' + W + '/uiux/yoda/app-screens.png" alt="Yoda airport mobility app screens" fetchpriority="high"><span>Featured · Yoda Airport Mobility</span></a></div>' + statStrip() + '</div></section>' +
  '<section class="section" id="case-studies"><div class="container"><div class="ak-head"><div><div class="eyebrow">Selected case studies</div><h2 class="section-title">Product work, from problem to shipped interface</h2></div><p>Each story covers the context, how I framed the problem, the structure and system decisions, and the final screens.</p></div><div class="ak-case-grid">' + CASES.map(caseCard).join("") + '</div><p class="ak-more"><a class="ak-text-link" href="' + root + '/work/index.html">Browse all work – websites, campaigns, video, print & events →</a></p></div></section>' +
  '<section class="section soft"><div class="container"><div class="ak-head"><div><div class="eyebrow">What I bring</div><h2 class="section-title">Leadership, product craft and brand range</h2></div></div><div class="ak-pillars">' +
    pillar("01", "Design leadership & operations", ["Lead and mentor a ~10-person multidisciplinary team", "Own planning, creative reviews and quality standards", "Hiring, capability building and design governance", "Partner with Product, Marketing, Presales & Engineering"]) +
    pillar("02", "Enterprise UX & design systems", ["Information architecture, interaction design, prototyping", "Reusable UI patterns, component libraries and handoff", "Accessibility (WCAG) and inclusive design", "Usability research and journey mapping"]) +
    pillar("03", "Brand, marketing & AI-enabled workflows", ["Websites, campaigns, social and executive decks", "Print, event and experiential design", "Performance-driven creative (CRO)", "Figma AI, Firefly, Gemini & ChatGPT – always human-reviewed"]) +
  '</div></div></section>' +
  '<section class="section"><div class="container"><div class="ak-head"><div><div class="eyebrow">Beyond product</div><h2 class="section-title">Explore by discipline</h2></div><p>Different formats, same goal: make the message clearer and the experience stronger.</p></div><div class="ak-cat-grid">' + CATEGORIES.map(catCard).join("") + '</div></div></section>' +
  '<section class="section dark"><div class="container"><div class="eyebrow">How I work</div><h2 class="section-title">Good design is a team sport.</h2><div class="testimonials"><div class="quote reveal"><h3>Start with the problem</h3><p>A beautiful screen cannot rescue a confused brief. I spend time getting the question right before jumping into the answer.</p></div><div class="quote reveal"><h3>Make complexity visible</h3><p>Flows, constraints and systems become easier to solve when the team can see – and challenge – them together.</p></div><div class="quote reveal"><h3>Stay close to the craft</h3><p>Leadership matters, but I still care about the spacing, the words, the transitions and the final experience people actually use.</p></div></div></div></section>' +
  ctaBand() + '</main>';
}

function pillar(n, t, items) { return '<article class="ak-pillar reveal"><b>' + n + '</b><h3>' + t + '</h3><ul>' + items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + '</ul></article>'; }
function catCard(c) {
  return '<a class="ak-cat reveal" href="' + root + '/work/' + c.key + '/index.html"><div class="ak-cat-img"><img src="' + c.img + '" alt="' + esc(c.title) + ' – sample work" loading="lazy" decoding="async"></div><div class="ak-cat-body"><small>' + c.count + '</small><h3>' + esc(c.title) + '</h3><p>' + esc(c.text) + '</p><span class="ak-link">Explore →</span></div></a>';
}

function about() {
  var jobs = [
    ["2014 – Present", "Manager – UI/UX Design Leadership", "Damco Solutions Pvt. Ltd., Noida", [
      "Lead a multidisciplinary team of ~10 designers; own planning, creative reviews, quality standards, capability building and delivery across enterprise products, websites and marketing experiences.",
      "Drive end-to-end UI/UX for major initiatives in Insurance, FinTech, Healthcare, eCommerce and SaaS – from information architecture and interaction design to prototyping and developer handoff.",
      "Establish and govern reusable UI patterns, design standards, review frameworks and QA practices that improve consistency, reduce rework and increase delivery predictability.",
      "Partner with Product, Marketing, Presales, Sales and Engineering to turn complex business requirements into scalable, user-centred experiences.",
      "Integrate selective AI tools (Figma AI, Adobe Firefly, Gemini, ChatGPT) into ideation and production with human review, accelerating concept-to-delivery while protecting quality.",
      "Oversee high-visibility campaigns, executive presentations, sales collateral and large-scale event experiences – recognised with the Impact Award at Damco’s 30-year celebration."]],
    ["2011 – 2014", "Senior Visual & Web Designer", "Tangence Solutions India Pvt. Ltd., Noida", [
      "Designed high-end website layouts, interfaces, landing pages, banners and custom icon systems for global B2B technology audiences.",
      "Created integrated marketing assets – emailers, newsletters, brochures, datasheets and multi-channel campaigns – supporting lead generation.",
      "Designed booth graphics, event branding and exhibition collateral for international technology events, plus executive PowerPoint makeovers."]],
    ["2008 – 2011", "Web & UI Designer", "Porteck India Infoservices Pvt. Ltd., Noida", [
      "Designed website layouts, iconography suites and UI components for proprietary healthcare platforms.",
      "Authored interactive rich-media presentations, product demos and computer-based training (CBT) modules.",
      "Worked with developers using HTML/CSS standards to ensure accurate visual execution."]]
  ];
  var comp = [
    ["Creative leadership", ["Design leadership & mentoring", "Design operations & governance", "Stakeholder & cross-functional alignment", "Talent development & hiring", "Brand governance & visual language"]],
    ["UI/UX & design systems", ["Enterprise UX & interaction design", "Design systems & component libraries", "Prototyping & design handoff", "Accessibility (WCAG) & inclusive design", "Usability research & journey mapping"]],
    ["Marketing & brand", ["Campaign & social creative", "Executive presentations & decks", "Print, event & experiential design", "Performance-driven creative (CRO)", "Selective AI-augmented workflows"]]
  ];
  var tools = [
    ["UI/UX & digital", "Figma, Adobe XD, FigJam, prototyping, design systems"],
    ["Visual & brand", "Adobe Photoshop, Illustrator, InDesign"],
    ["Motion & presentation", "Premiere Pro, After Effects, PowerPoint / Keynote"],
    ["Collaboration & ops", "Jira, Miro, Notion, Agile/Scrum, DAM workflows"],
    ["AI-augmented", "Figma AI, Adobe Firefly, Gemini, ChatGPT (human-in-the-loop)"]
  ];
  function list(a) { return "<ul>" + a.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>"; }
  return '<main class="ak-about">' +
  '<section class="section"><div class="container ak-about-hero"><div><div class="eyebrow">About me</div><h1>I make complex things feel simpler – and help design teams do their best work.</h1>' +
    '<p class="ak-lead">Design Manager and UI/UX leader with 17+ years across enterprise product design, design systems and design operations. Today I lead a multidisciplinary team of ~10 designers at Damco Solutions, partnering with Product, Marketing, Presales and Engineering to deliver scalable digital experiences.</p>' +
    '<p>I’m known for design-system governance, mentoring, quality frameworks and selectively using AI to speed up delivery without lowering the bar. I still enjoy being close to the craft – the spacing, the words and the final experience people actually use.</p>' +
    '<div class="ak-actions">' + resumeBtn("accent") + '<a class="btn ghost" href="' + root + '/contact/index.html">Get in touch</a></div></div>' +
    '<aside class="ak-profile"><div class="ak-monogram" aria-hidden="true">AK</div><h2>Ajeet Kumar</h2><p class="ak-profile-role">UI/UX Design Manager</p><p class="ak-profile-sub">Design leadership · Enterprise UX · Design systems</p><dl><div><dt>Based in</dt><dd>Greater Noida West, India</dd></div><div><dt>Currently</dt><dd>Damco Solutions</dd></div><div><dt>Looking for</dt><dd>Senior design leadership roles</dd></div></dl><div class="ak-profile-links"><a href="mailto:' + PROFILE.email + '">Email</a><a href="' + PROFILE.linkedin + '" target="_blank" rel="noopener">LinkedIn ↗</a></div></aside></div><div class="container">' + statStrip() + '</div></section>' +
  '<section class="section soft"><div class="container"><div class="eyebrow">Experience</div><h2 class="section-title">17+ years, three companies, one direction: better products.</h2><div class="ak-timeline">' +
    jobs.map(function (j) { return '<article class="ak-job reveal"><time>' + j[0] + '</time><div><h3>' + j[1] + '</h3><b>' + j[2] + '</b>' + list(j[3]) + '</div></article>'; }).join("") +
  '</div></div></section>' +
  '<section class="section"><div class="container"><div class="eyebrow">Core competencies</div><h2 class="section-title">Where I add the most value</h2><div class="ak-pillars">' +
    comp.map(function (c, i) { return '<article class="ak-pillar reveal"><b>0' + (i + 1) + '</b><h3>' + c[0] + '</h3>' + list(c[1]) + '</article>'; }).join("") +
  '</div></div></section>' +
  '<section class="section soft"><div class="container ak-two"><div><div class="eyebrow">Technical toolkit</div><h2>Tools I work in every day</h2><dl class="ak-tools">' +
    tools.map(function (t) { return '<div><dt>' + t[0] + '</dt><dd>' + t[1] + '</dd></div>'; }).join("") +
  '</dl></div><div><div class="eyebrow">Education & certifications</div><h2>Learning never stops</h2><ul class="ak-edu"><li><b>M.B.A., Information Technology</b><span>Sikkim Manipal University</span></li><li><b>B.I.T., Bachelor in Information Technology</b><span>IGNOU</span></li><li><b>Interaction Design</b><span>Interaction Design Foundation (IxDF)</span></li><li><b>User Experience: The Beginner’s Guide</b><span>Interaction Design Foundation (IxDF)</span></li><li><b>AI for Designers</b><span>Interaction Design Foundation (IxDF)</span></li></ul></div></div></section>' +
  ctaBand() + '</main>';
}

function work() {
  return '<main><section class="page-hero"><div class="container"><div class="eyebrow">Selected work</div><h1>Design across products, brands and experiences.</h1><p>Six product case studies, five websites, and a broad archive of campaign, video, print and event work – all real client and in-house projects.</p></div></section>' +
  '<section class="section soft"><div class="container"><div class="ak-head"><div><div class="eyebrow">Start here</div><h2 class="section-title">Product case studies</h2></div><p>The most detailed stories: problem, process, structure, system and final screens.</p></div><div class="ak-case-grid">' + CASES.map(caseCard).join("") + '</div></div></section>' +
  '<section class="section"><div class="container"><div class="ak-head"><div><div class="eyebrow">Archive</div><h2 class="section-title">Explore by discipline</h2></div></div><div class="ak-cat-grid">' + CATEGORIES.map(catCard).join("") + '</div></div></section>' + ctaBand() + '</main>';
}

function contact() {
  return '<main class="contact-page ak-contact"><section class="section"><div class="container contact-grid"><div><div class="eyebrow">Contact</div><h1>Have a role, project or idea worth discussing?</h1><p>I’m always happy to talk about design leadership, product experience, design systems or a challenging brief that needs a thoughtful pair of eyes.</p>' +
  '<form id="contactForm" novalidate><div class="form-field"><label for="cf-name">Your name *</label><input id="cf-name" name="name" required autocomplete="name"></div><div class="form-field"><label for="cf-email">Your email *</label><input id="cf-email" name="email" type="email" required autocomplete="email"></div><div class="form-field"><label for="cf-subject">Subject *</label><input id="cf-subject" name="subject" required></div><div class="form-field"><label for="cf-msg">Message *</label><textarea id="cf-msg" name="message" required></textarea></div><button class="btn accent" type="submit">Open in my email app</button><p id="formStatus" role="status"></p></form></div>' +
  '<aside><h2>Direct contact</h2><ul class="ak-direct"><li><small>Email</small><a href="mailto:' + PROFILE.email + '">' + PROFILE.email + '</a></li><li><small>Phone</small><a href="tel:' + PROFILE.phoneHref + '">' + PROFILE.phone + '</a></li><li><small>LinkedIn</small><a href="' + PROFILE.linkedin + '" target="_blank" rel="noopener">linkedin.com/in/a2jeet ↗</a></li><li><small>Location</small><span>' + PROFILE.location + '</span></li></ul><div class="ak-actions">' + resumeBtn("accent") + '</div><div class="contact-note">Based in India (IST, UTC+5:30). Happy to set up a call at a time that suits you.</div></aside></div></section></main>';
}

/* ---------- Case studies rendered from JS ---------- */

function yoda(){return `<main class="yoda-case">
<section class="yoda-hero dark"><div class="container yoda-hero-grid"><div><div class="breadcrumbs">Work / UI/UX Design / <b>Yoda</b></div><div class="eyebrow">Airport mobility ecosystem</div><h1>PARK. FLY.<br><i>KEEP MOVING.</i></h1><p>One connected experience for airport parking, shuttle transfers, peer-to-peer car rental and QR-led valet operations.</p><div class="hero-actions"><a class="btn accent" href="#experience">Explore the experience</a><a class="text-link" href="#process">View process ↓</a></div></div><div class="xd-hero-screens"><img class="xd-screen xd-screen-back" src="${W}/uiux/yoda/screens/trip-ongoing.png" alt="Yoda ongoing trip overview"><img class="xd-screen xd-screen-front" src="${W}/uiux/yoda/screens/parking-reserved.png" alt="Yoda parking reservation confirmation"></div></div></section>
<nav class="case-nav"><div class="container"><a href="#context">Context</a><a href="#research">Discovery</a><a href="#architecture">Architecture</a><a href="#wireframes">Wireframes</a><a href="#system">Design system</a><a href="#experience">Experience</a><a href="#testing">Validation</a><a href="#impact">Impact</a></div></nav>
<section class="case-block" id="context"><div class="container"><div class="case-intro-grid"><div><div class="eyebrow">01 – Context & problem</div><h2 class="section-title">Airport parking is not a single task. It is a chain of anxious handoffs.</h2></div><div><p>Travellers need certainty before a flight: a reserved space, a reliable ride to the terminal, a safe way to leave or rent their car, and a predictable return journey. Operators need an equally clear chain of custody for every vehicle and key.</p><p>The design challenge was to bring these related tasks into a coherent journey while keeping traveller decisions separate from the operational detail attendants need.</p></div></div><div class="problem-grid"><article><b>01</b><h3>Fragmented booking</h3><p>Parking, shuttle and rental decisions happen in separate journeys.</p></article><article><b>02</b><h3>Low trust</h3><p>Travellers lose visibility once their vehicle enters valet custody.</p></article><article><b>03</b><h3>Manual operations</h3><p>Attendants rely on memory and paper to track cars and keys.</p></article><article><b>04</b><h3>Idle inventory</h3><p>Parked cars and unused spaces remain underutilised.</p></article></div></div></section>
<section class="case-block soft" id="research"><div class="container"><div class="eyebrow">02 – Discovery & UX strategy</div><div class="split"><div><h2 class="section-title">Designing for two kinds of confidence.</h2><p>The experience is organised around two user perspectives: travellers managing a time-sensitive trip, and attendants coordinating vehicle handoffs. Mapping their tasks reveals where information must stay connected–reservation details, terminal transfers, vehicle identity and return status.</p></div><aside class="research-note"><span>DESIGN PRINCIPLE</span><b>Make the next step clear. Keep the trip in context.</b><p>Show the information needed for the current task, with a clear route to supporting details. Validate these priorities with travellers and parking teams.</p></aside></div><div class="insight-row"><div><strong>Traveller</strong><h3>Clarity under time pressure</h3><p>Status, time, place and responsibility must remain visible.</p></div><div><strong>Attendant</strong><h3>Accuracy at every handoff</h3><p>Scan-led steps aim to reduce manual entry and make vehicle, key and location checks explicit.</p></div><div><strong>Business</strong><h3>Connected service discovery</h3><p>Introduce parking, shuttle and rental options in the context of the trip, without competing with the primary task.</p></div></div></div></section>
<section class="case-block dark" id="architecture"><div class="container"><div class="eyebrow">03 – Information architecture</div><h2 class="section-title">One platform. Two role-based experiences.</h2><p class="light-copy">The commuter journey handles planning and trust. The operations journey handles custody and traceability. QR scans connect both.</p><div class="ia-map"><div class="ia-root">YODA PLATFORM<small>Trip context · bookings · service status</small></div><div class="ia-branches"><div class="ia-column"><b>COMMUTER APP</b><span>Plan trip</span><span>Book parking</span><span>Reserve shuttle</span><span>Offer car for rent</span><span>Rent at destination</span><span>Track valet status</span></div><div class="ia-bridge"><i>QR</i><span>Vehicle</span><span>Key</span><span>Location</span></div><div class="ia-column"><b>ATTENDANT APP</b><span>Accept handoff</span><span>Scan vehicle key</span><span>Assign parking bay</span><span>Store key</span><span>Retrieve vehicle</span><span>Complete return</span></div></div></div></div></section>
<section class="case-block" id="process"><div class="container"><div class="eyebrow">Core user flow</div><h2 class="section-title">A continuous journey, built around critical handoffs.</h2><div class="flow-track"><div><b>01</b><span>Book</span><small>Parking + shuttle</small></div><i>→</i><div><b>02</b><span>Arrive</span><small>Valet check-in</small></div><i>→</i><div><b>03</b><span>Scan</span><small>Car + key custody</small></div><i>→</i><div><b>04</b><span>Travel</span><small>Rent at destination</small></div><i>→</i><div><b>05</b><span>Return</span><small>Vehicle ready</small></div></div></div></section>
<section class="case-block yoda-wireframes" id="wireframes"><div class="container"><div class="eyebrow">04 – Wireframes</div><h2 class="section-title">Give every screen a clear job.</h2><p class="yoda-section-lead">The wireframes focus on information hierarchy, navigation and task progression–keeping trip details visible while giving each screen a clear primary action.</p><div class="yoda-wire-layout"><aside class="yoda-design-notes"><article><span>01 / INFORMATION HIERARCHY</span><h3>Trip context comes first.</h3><p>Group flight, destination and parking details so travellers can orient themselves before taking action.</p></article><article><span>02 / TASK PRIORITY</span><h3>One next step at a time.</h3><p>Make actions such as managing a trip, confirming a location or requesting a shuttle easy to identify.</p></article><article><span>03 / REUSABLE PATTERNS</span><h3>Recognition over recall.</h3><p>Use familiar navigation, recurring trip cards and consistent action placement across related journeys.</p></article><a class="text-link" href="${W}/uiux/yoda/wireframe.png" target="_blank" rel="noopener">View full-size wireframes ↗</a></aside><figure class="yoda-wire-showcase"><a href="${W}/uiux/yoda/wireframe.png" target="_blank" rel="noopener" aria-label="Open the Yoda wireframe sheet at full size"><img src="${W}/uiux/yoda/wireframe.png" width="1408" height="3048" alt="Yoda wireframe sheet showing trip management, sign-in, parking, location and shuttle screen layouts" loading="lazy" decoding="async"></a><figcaption>Screen structure across the airport mobility journey.</figcaption></figure></div></div></section>
<section class="case-block" id="system"><div class="container"><div class="eyebrow">05 – Visual design system</div><h2 class="section-title">A consistent interface language, from booking to handoff.</h2><p class="yoda-section-lead">The original product palette distinguishes primary actions and confirmation states. Card grouping, typographic hierarchy and repeated controls bring consistency to information-dense screens. Pair colour with text or icons so status remains understandable.</p><div class="design-system"><div class="pattern-summary"><small>PRODUCT PATTERNS</small><h3>Recognisable actions. Consistent feedback.</h3><p>The original product palette is preserved in the screenshots. Labels, icons and recurring layouts carry meaning alongside colour.</p></div><div class="type-sample yoda-type"><small>PRIMARY TYPEFACE / PROXIMA NOVA</small><b>Aa</b><h3>Parking, travel and custody in one system.</h3><small>SEMIBOLD / ACTIONS & STATUS</small><p>Book parking · Call shuttle · Scan key · Retrieve car</p></div><div class="component-sample xd-components"><b class="sample-action">Take Me There</b><span>✓ Parking reserved</span><div><b>Primary action hierarchy</b><small>Consistent placement and clear labels</small></div></div></div></div></section>
<section class="case-block yoda-experience" id="experience"><div class="container"><div class="eyebrow">06 – High-fidelity experience</div><div class="case-intro-grid"><h2 class="section-title">From planning a trip to completing a handoff.</h2><p>The interface brings booking details, shuttle actions and operational queues into a shared visual language. Clear status cues, grouped information and prominent actions help users understand where they are and what to do next.</p></div><figure class="yoda-app-showcase"><a href="${W}/uiux/yoda/app-screens.png" target="_blank" rel="noopener" aria-label="View the Yoda app showcase at full size"><img src="${W}/uiux/yoda/app-screens.png" width="1448" height="1086" alt="Yoda app showcase with trip overview, onboarding, attendant dashboard, parking confirmation, QR handoff and shuttle screens" loading="lazy" decoding="async"></a></figure><div class="yoda-experience-notes"><article><h3>Traveller confidence</h3><p>Keep itinerary, reservation and shuttle details close to the actions they support.</p></article><article><h3>Operational clarity</h3><p>Separate vehicle queues and make scan progress visible during handoffs.</p></article><article><h3>Consistent interactions</h3><p>Repeat card, status and button patterns across the two role-based experiences.</p></article></div></div></section>
<section class="case-block" id="testing"><div class="container"><div class="eyebrow">07 – Usability & validation</div><h2 class="section-title">Remove doubt at the moments that matter.</h2><div class="iteration-table"><div class="iteration-head"><span>Risk to validate</span><span>Design response to test</span><span>Success measure</span></div><div><span>Travellers may not understand how the shuttle connects to their parking reservation.</span><span>Present shuttle options alongside parking confirmation and retain trip context.</span><span>Task completion, booking time and transfer comprehension.</span></div><div><span>Travellers may be unsure who holds their car and what happens on return.</span><span>Test clear custody status, location details and return instructions.</span><span>Status comprehension and requests for assistance.</span></div><div><span>Attendants may miss a scan or associate a key with the wrong location.</span><span>Test step-by-step scan prompts, confirmation feedback and recovery paths.</span><span>Scan completion, mismatch frequency and recovery time.</span></div></div><p class="method-note">Validation plan: run task-based sessions covering a parking reservation, a shuttle request and a vehicle handoff. Observe completion, hesitation and recovery before testing in live parking conditions.</p></div></section>
<section class="case-block soft" id="impact"><div class="container"><div class="eyebrow">08 – Design outcomes & success measures</div><h2 class="section-title">A connected experience, with clear measures of success.</h2><p class="yoda-section-lead">The design connects traveller-facing services with the attendant workflow through a shared trip model. The next step is to evaluate whether this continuity improves task completion, confidence and operational accuracy.</p><div class="metrics"><div class="metric"><strong>↓ Time</strong>Booking-to-terminal journey</div><div class="metric"><strong>↑ Trust</strong>Custody status comprehension</div><div class="metric"><strong>↓ Errors</strong>Car and key location mismatches</div><div class="metric"><strong>↑ Yield</strong>Parking and rental utilisation</div></div><p class="method-note">These are target outcomes for validation; production performance data is not available.</p></div></section>
<section class="case-block reflection"><div class="container split"><div><div class="eyebrow">09 – Reflection</div><h2 class="section-title">The strongest feature is not booking. It is continuity.</h2></div><div><p>Yoda’s value comes from connecting moments that airports usually treat as separate services. Designing that system required balancing consumer ease with operational control.</p><p>The next phase would test scan workflows in live parking conditions, including poor connectivity, damaged QR labels, accessibility and exception recovery.</p><a class="btn" href="${root}/work/uiux/index.html">Back to UI/UX work</a></div></div></section>
</main>`}

function medc(){
var S = W + "/uiux/nama-services/screens/";
var SCREENS = [
  ["service-dashboard.png","Service dashboard","Account, consumption, bills and e-services at a glance."],
  ["know-your-tariff-registered-users.png","Tariff discovery","A focused route to tariff information."],
  ["notification-center.png","Notification centre","Service updates and messages kept together."],
  ["1-new-connection-customer-details.png","New connection · customer details","Step 1 of a five-step guided application."],
  ["3-new-connection-connection-details.png","New connection · meter details","Only the fields relevant to the chosen connection."],
  ["5-new-connection-upload-document.png","New connection · documents","Clear upload states for every required document."],
  ["mobile-login-screen.png","Sign in","Mobile-number sign-in with guest access kept visible."],
  ["mobile-hamburger-menu.png","Navigation menu","Every service reachable in two taps."],
  ["multi-account-page-1a.png","Customer selection","Choose between accounts linked to one identity."],
  ["multi-account-page-1b.png","Account list","Multiple meters and premises in one place."],
  ["multi-account-page-1c.png","Selected account","Confirmed account with service address."],
  ["2-new-connection-connection-details.png","New connection · connection details","Premises, load and tariff type."],
  ["4-new-connection-contractor-details.png","New connection · contractor","Electrical contractor information."],
  ["know-your-tariff-blank.png","Know your tariff","Guest entry without registration."],
  ["know-your-tariff-otp.png","Tariff · verification","OTP only when the service needs it."],
  ["know-your-tariff-detail-option-1.png","Tariff details · option A","Bilingual result layout."],
  ["know-your-tariff-detail-option-2.png","Tariff details · option B","Alternative, more compact layout."],
  ["know-your-tariff-detail-option-2-1.png","Tariff details · option B (expanded)","Expanded state of option B."]
];
var WIRE = [SCREENS[3], SCREENS[4], SCREENS[0], SCREENS[15]];
function gallery(items){return items.map(function(x){return `<figure class="medc-shot reveal"><div class="medc-device"><img src="${S}${x[0]}" alt="${x[1]} screen from the Nama Services app" loading="lazy" decoding="async"></div><figcaption><b>${x[1]}</b><span>${x[2]}</span></figcaption></figure>`}).join("")}
function study(x){return `<figure class="screen-study"><a class="screen-zoom" href="${S}${x[0]}" aria-label="Enlarge ${x[1]}"><img src="${S}${x[0]}" width="375" alt="Nama Services: ${x[1]}" loading="lazy" decoding="async"><span class="zoom-label">View full screen ↗</span></a><figcaption><h3>${x[1]}</h3><p>${x[2]}</p></figcaption></figure>`}
function showcase(){return `<section class="case-block" id="experience"><div class="container"><div class="eyebrow">07 – Interface showcase</div><h2>One service ecosystem. Clear, focused tasks.</h2><p>Original app screens, grouped around service discovery and connection requests. Select a screen for a closer look.</p><div class="project-screen-grid mobile-screens">${SCREENS.slice(0,6).map(study).join("")}</div><details class="screen-library"><summary>Explore ${SCREENS.length-6} more screens <span>+</span></summary><div class="project-screen-grid mobile-screens">${SCREENS.slice(6).map(study).join("")}</div></details></div></section>`}
return `<main class="medc-case">
<section class="medc-hero dark"><div class="container medc-hero-grid"><div><div class="breadcrumbs">Work / UI/UX Design / <b>Nama Services</b></div><div class="eyebrow">Electricity self-service ecosystem</div><h1>Everyday services.<br><i>Less waiting.</i></h1><p>A unified mobile and responsive digital gateway for electricity consumption, billing, payments, account updates and new-connection requests–designed for registered and guest users.</p><div class="hero-actions"><a class="btn accent" href="#experience">Explore the screens</a><a class="text-link" href="#journeys">View user journeys ↓</a></div></div></div></section><section class="project-showcase"><div class="container"><figure><img src="${W}/uiux/nama-services/banner.png" width="1920" height="960" alt="Nama Services interface showcase" fetchpriority="high"><figcaption>Service discovery, account information and everyday requests</figcaption></figure></div></section>
<nav class="case-nav"><div class="container"><a href="#context">Context</a><a href="#strategy">Strategy</a><a href="#architecture">Architecture</a><a href="#journeys">Journeys</a><a href="#wireframes">Wireframes</a><a href="#system">Design system</a><a href="#experience">Screens</a><a href="#outcome">Outcome</a></div></nav>
<section class="case-block" id="context"><div class="container"><div class="case-intro-grid"><div><div class="eyebrow">01 – Context & challenge</div><h2 class="section-title">A utility relationship should not depend on an office visit.</h2></div><div><p>Muscat Electricity Distribution Company–now part of Nama Services–needed a clearer digital environment for customers managing everyday electricity services.</p><p>The experience had to bring scattered, high-frequency tasks into one predictable system: reviewing consumption, checking bills, paying, updating account records and applying for a new connection.</p></div></div><div class="problem-grid medc-problems"><article><b>01</b><h3>Fragmented access</h3><p>Customers needed one gateway for account, meter and service information.</p></article><article><b>02</b><h3>Office dependency</h3><p>Record changes and connection requests created avoidable physical visits.</p></article><article><b>03</b><h3>Registration friction</h3><p>Mandatory sign-up would block occasional users from simple tasks.</p></article><article><b>04</b><h3>Complex forms</h3><p>New connections require personal, premises, meter, contractor and document data.</p></article></div></div></section>
<section class="case-block soft" id="strategy"><div class="container"><div class="eyebrow">02 – Experience strategy</div><h2 class="section-title">Design around intent, not account status.</h2><div class="medc-principles"><article><span>01</span><h3>Guest-first access</h3><p>Let users view relevant services and initiate meter-related requests without creating an account first.</p></article><article><span>02</span><h3>Progressive verification</h3><p>Ask for mobile, account or OTP verification only when the selected service requires it.</p></article><article><span>03</span><h3>Account visibility</h3><p>Keep balance, consumption, payment and active service information visible at a glance.</p></article><article><span>04</span><h3>Guided completion</h3><p>Break long applications into named steps with clear progress, validation and upload states.</p></article></div><div class="research-note medc-note"><span>CASE-STUDY BASIS</span><b>Reconstructed from the supplied product brief and the original interface screens.</b><p>The process narrative describes the design rationale visible in the source. It does not claim unpublished research or production analytics.</p></div></div></section>
<section class="case-block dark" id="architecture"><div class="container"><div class="eyebrow">03 – Information architecture</div><h2 class="section-title">Two entry modes. One service ecosystem.</h2><p class="light-copy">Guest access removes the first barrier; registered access adds personalised account history and multi-meter management.</p><div class="medc-ia"><div class="medc-ia-root"><b>NAMA SERVICES</b><span>Mobile app · responsive portal</span></div><div class="medc-ia-columns"><article><b>GUEST</b><span>Know your tariff</span><span>Meter enquiry</span><span>New connection</span><span>Register / sign in</span></article><article><b>REGISTERED USER</b><span>Consumption</span><span>Bills & payments</span><span>Multiple accounts</span><span>Notifications</span></article><article><b>SHARED SERVICES</b><span>Account verification</span><span>Record updates</span><span>Request tracking</span><span>Help & call back</span></article></div></div></div></section>
<section class="case-block" id="journeys"><div class="container"><div class="eyebrow">04 – Core user journeys</div><h2 class="section-title">Short paths for routine tasks. Guided paths for complex ones.</h2><div class="medc-journey"><div><b>01</b><strong>Enter</strong><span>Guest or registered</span></div><i>→</i><div><b>02</b><strong>Identify</strong><span>Mobile / account</span></div><i>→</i><div><b>03</b><strong>Verify</strong><span>OTP when needed</span></div><i>→</i><div><b>04</b><strong>Act</strong><span>Pay, review or apply</span></div><i>→</i><div><b>05</b><strong>Confirm</strong><span>Status and next step</span></div></div><div class="medc-flow-grid"><article><small>NEW CONNECTION</small><h3>Five steps, one visible application.</h3><p>Customer details → connection details → meter details → contractor details → documents.</p></article><article><small>ACCOUNT ACCESS</small><h3>Verify once, switch with confidence.</h3><p>Mobile number → OTP → customer selection → account or service address.</p></article><article><small>TARIFF LOOKUP</small><h3>Answer a question without registration.</h3><p>Meter or account reference → verification → tariff category and details.</p></article></div></div></section>
<section class="case-block soft" id="wireframes"><div class="container"><div class="case-intro-grid"><div><div class="eyebrow">05 – Interface structure</div><h2 class="section-title">Make long forms easier to follow.</h2></div><p>These interface views show how field grouping, action placement and clear progression help organise complex service requests.</p></div><div class="medc-wire-grid">${gallery(WIRE)}</div></div></section>
<section class="case-block" id="system"><div class="container"><div class="eyebrow">06 – Visual system</div><h2 class="section-title">Calm surfaces for essential services.</h2><div class="design-system medc-system"><div class="pattern-summary"><small>PRODUCT PATTERNS</small><h3>Familiar across every service.</h3><p>Consistent field groups, clear labels and visible next steps make long applications easier to follow. Original brand colours remain in the screen gallery.</p></div><div class="type-sample medc-type"><small>HIERARCHY</small><b>Aa</b><h3>Clear labels, quiet support text and decisive actions.</h3><p>Compact typography supports data-dense utility workflows on narrow screens.</p></div><div class="component-sample medc-components"><b class="sample-action">Proceed →</b><span>✓ Account verified</span><div><b>Step progress</b><small>Persistent orientation for long applications</small></div><div><b>Service cards</b><small>Scannable tasks and live account states</small></div></div></div></div></section>
${showcase()}<section class="case-block soft" id="outcome"><div class="container"><div class="eyebrow">08 – Outcome</div><h2 class="section-title">A digital front door for everyday electricity services.</h2><div class="metrics medc-outcomes"><div class="metric"><strong>Anytime</strong>Account and meter information online</div><div class="metric"><strong>Remote</strong>New-connection and record-update requests</div><div class="metric"><strong>Flexible</strong>Guest and registered-user journeys</div><div class="metric"><strong>Responsive</strong>Mobile and laptop access</div></div><p class="method-note">Outcomes describe the delivered service capability; no unverified performance figures are presented.</p></div></section>
<section class="case-block reflection"><div class="container split"><div><div class="eyebrow">09 – Reflection</div><h2 class="section-title">Good utility UX makes complexity feel ordinary.</h2></div><div><p>The design challenge was not simply digitising forms. It was deciding when identity is necessary, keeping multiple accounts understandable, and turning a long connection application into a sequence customers can confidently finish.</p><p>A future validation phase should measure application completion, payment success, repeat guest usage, accessibility, Arabic-language behaviour and recovery from failed OTP or uploads.</p><a class="btn" href="${root}/work/uiux/index.html">Back to UI/UX work</a></div></div></section>
</main>`}
/* ---------- Boot ---------- */
var page = document.body.dataset.page;
var renderers = { home: home, about: about, work: work, contact: contact, yoda: yoda, medc: medc };
var app = document.getElementById("app");
if (app && renderers[page]) app.innerHTML = renderers[page]();
if ("IntersectionObserver" in window) {
  var observer = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("visible"); observer.unobserve(e.target); } }); }, { threshold: .1 });
  document.querySelectorAll(".reveal").forEach(function (x) { observer.observe(x); });
} else { document.querySelectorAll(".reveal").forEach(function (x) { x.classList.add("visible"); }); }
var form = document.getElementById("contactForm");
if (form) form.addEventListener("submit", function (e) {
  e.preventDefault();
  var status = document.getElementById("formStatus");
  if (!form.checkValidity()) { status.textContent = "Please complete every field with a valid email address."; form.reportValidity(); return; }
  var d = new FormData(form);
  var body = d.get("message") + "\n\n– " + d.get("name") + " (" + d.get("email") + ")";
  window.location.href = "mailto:" + PROFILE.email + "?subject=" + encodeURIComponent(d.get("subject")) + "&body=" + encodeURIComponent(body);
  status.textContent = "Your email app should open with the message ready to send. If it doesn’t, write to " + PROFILE.email + ".";
});
