const currentTitle = "Associate Manager, Business Analyst";

export const profile = {
  name: "Priyanshu Patel",
  first: "Priyanshu",
  last: "Patel",
  role: currentTitle,
  title: currentTitle,
  company: "Digit Life Insurance",
  location: "Bengaluru, India",
  timezone: "Asia/Kolkata",
  email: "itsmepriyanshu36@gmail.com",
  github: "https://github.com/zucc12309",
  linkedin: "https://www.linkedin.com/in/priyanshu-patel-069331200/",
  resume: "/cv/priyanshu-patel-business-analyst-cv.pdf",
  positioning: "Business Analyst · AI Product Builder",
  intro:
    `I’m an ${currentTitle} at Digit Life Insurance. I translate business needs into requirements and test changes with the Group Life team. Outside work, I build AI products to sharpen my product judgement.`,
};

export const impact = [
  { value: "₹1,500+ Cr", label: "Premium portfolio I support", detail: "Group Life products at Digit Life Insurance, 2L+ transactions a month." },
  { value: "−40%", label: "Post-release defects", detail: "I worked with the team on 80+ end-to-end UAT cases." },
  { value: "−30%", label: "Manual effort", detail: "By automating workflows with 10+ business rules." },
  { value: "+18%", label: "Data accuracy", detail: "From validation logic built into policy issuance." },
];

export const work = {
  company: profile.company,
  title: profile.title,
  period: "Jun 2026 – Present",
  joined: "I joined Digit as a Business Analyst in June 2025.",
  location: "Bengaluru",
  headline: "I work on Group Life products that support a ₹1,500+ Cr premium portfolio.",
  context:
    "Group Life insurance for enterprise clients: 2L+ monthly transactions that depend on precise business rules, cross-functional coordination and continuous delivery.",
  approach: [
    "Worked with the Group Life team on requirements, gap analysis, API and schema design, UAT and releases",
    "Defined API contracts (request / response, error handling), database schemas and UI workflows aligned with Figma",
    "Analysed high-volume transaction data in SQL to find inefficiencies, edge cases and failure patterns",
    "Worked with 10–12 stakeholders to agree on sprint priorities and plan releases",
  ],
  outcomes: [
    "10+ automated business rules → accuracy +18%, manual effort −30%",
    "80+ case UAT → post-release defects −40%",
    "BRDs, SRS and user stories with clear cross-module impact",
    "RCA from API logs and database analysis with engineering and cloud / infra teams",
  ],
  capabilities: ["Policy issuance", "Underwriting journeys", "API integrations", "Production issue resolution", "SQL investigation", "UAT", "SDLC", "Stakeholder management"],
};

export const digitTimeline = [
  { year: work.period, title: `${work.title} · ${work.company}`, note: "Group Life products" },
  { year: "Jun 2025", title: `Business Analyst · ${work.company}`, note: "Joined the Group Life team" },
];

export const timeline = [
  ...digitTimeline,
  { year: "2025", title: "MBA (Finance) + B.Tech (CSE), MPSTME Mumbai", note: "3.56 / 4.00" },
  { year: "2024", title: "Finance & Accounting Intern, BHEL", note: "Oracle ERP billing & reconciliation · MIS dashboards, ~15% better reporting accuracy" },
  { year: "2023", title: "Deep Learning Intern, MANIT Bhopal", note: "CNN cancer-diagnosis classifier, ~89% accuracy" },
];

/** How I work — the three districts of the sculpture, left to right. */
export const approach = [
  {
    id: "analysis",
    title: "Analysis",
    text: "I start with the data and the people. SQL investigations into failure patterns, GAP analysis of existing systems, and conversations with the 10–12 stakeholders who own the process.",
    capabilities: ["SQL & data analysis", "GAP analysis", "Root-cause analysis", "Stakeholder discovery"],
  },
  {
    id: "requirements",
    title: "Requirements",
    text: "I turn findings into things engineers can build and testers can verify: BRDs, SRS, user stories, API contracts, business rules — and the UAT that proves them.",
    capabilities: ["BRD / SRS & user stories", "API contracts", "Business rules", "UAT & release"],
  },
  {
    id: "products",
    title: "AI products",
    text: "Outside work I build AI products end to end to practise product judgement by shipping: memory and model routing, approval-gated agents, commerce and fintech experiments.",
    capabilities: ["LLMs & MCP", "Agents with guardrails", "Prototyping to release", "Product decisions"],
  },
];

export const recognition = [
  { title: "Tech Titan Award", org: "Digit Life Insurance", note: "Recognised for contribution to technology and product delivery." },
  { title: "Finalist", org: "EY Young Leaders Business Case Competition 2024", note: "" },
];

export const certifications = [
  "NISM Series VIII — Equity Derivatives (valid till Sep 2027)",
  "NISM Series XV — Research Analyst (valid till Oct 2027)",
  "Financial Modelling & Valuation Analyst (FMVA)",
  "Business Analysis Foundations: Business Process Modelling",
];

/** Rule-based assistant: answers only from this portfolio's content. No LLM calls. */
export const assistantKB: { match: RegExp; answer: string[]; source: string }[] = [
  {
    match: /impact|outcome|achiev|result|metric|deliver|numbers/i,
    answer: [
      "Measurable impact at Digit Life Insurance:",
      "• 10+ automated business rules → accuracy +18%, manual effort −30%",
      "• I worked with the team on 80+ UAT cases. We reduced post-release defects by 40%.",
      "• Supports a ₹1,500+ Cr premium portfolio with 2L+ monthly transactions",
      "• Tech Titan Award recipient",
    ],
    source: "Work · Impact",
  },
  {
    match: /memory\s*router|flagship|routing|token/i,
    answer: [
      "Memory Router is his flagship open-source project — a local-first context-optimisation layer and LLM router.",
      "It stores structured memory locally (SQLite + FTS5), retrieves only relevant context, builds a compact prompt and routes to Ollama, OpenAI, Anthropic or Gemini with automatic fallback.",
    ],
    source: "Projects · Memory Router",
  },

  {
    match: /ride\s*compare|fare|uber|ola|mobile app|flutter/i,
    answer: [
      "RideCompare is a Flutter app comparing fares across Uber, Ola, Rapido and Namma Yatri, with one-tap deep links into the cheapest app.",
      "• Node.js + PostgreSQL fare engine with slab pricing and night surcharges",
      "• Google Maps / Places proxied through the backend",
      "• Tracks estimated vs actually-paid fares · 160+ automated tests · CI/CD",
    ],
    source: "Projects · RideCompare",
  },
  {
    match: /project|build|lifeadmin|crm|automation|independent/i,
    answer: [
      "I build four independent products with AI assistance: Memory Router, RideCompare, AI LifeAdmin OS and CRM Workflow Automation.",
      "LifeAdmin uses on-device OCR to find obligations and sends uncertain items to review. My CRM workflow combines n8n, Python and Power BI to turn email exports into reporting."
    ],
    source:"Independent projects",
  },
  {
    match: /skill|sql|api|python|technical|tool|stack|how .*work/i,
    answer: [
      "• Analysis: SQL investigations, GAP analysis, root-cause analysis, stakeholder discovery",
      "• Requirements: BRD / SRS, user stories, API contracts, business rules, UAT",
      "• AI products: LLMs and MCP, agents with guardrails, prototyping to release",
      "• Day-to-day tools at Digit: Jira, Confluence, Postman, DBeaver, Camunda",
    ],
    source: "How I work · Work",
  },
  {
    match: /contact|email|hire|reach|linkedin|github|available|open to/i,
    answer: [
      "He's open to Business Analyst, Product and AI Product roles.",
      "• Email: itsmepriyanshu36@gmail.com",
      "• LinkedIn and GitHub are linked in the Contact section.",
    ],
    source: "Contact",
  },
  {
    match: /experience|work|digit|job|role|insurance|intern|associate manager|position|title/i,
    answer: [
      `${work.title} at ${work.company} (${work.period}, ${work.location}). ${work.joined}`,
      "I work with the Group Life team on requirements, API contracts, SQL investigations, UAT and root cause analysis.",
      "Earlier: Finance & Accounting Intern at BHEL (Oracle ERP) and Deep Learning Intern at MANIT (CNN cancer diagnosis, ~89% accuracy).",
    ],
    source: "Work",
  },
  {
    match: /award|recognition|titan|\bey\b|honou?r/i,
    answer: ["• Tech Titan Award — Digit Life Insurance", "• Finalist — EY Young Leaders Business Case Study Competition 2024"],
    source: "Recognition",
  },
  {
    match: /education|degree|mba|b\.?tech|college|study|certif/i,
    answer: [
      "• MBA / PGDM Finance — MPSTME, Mumbai (2025) · 3.56 / 4.00",
      "• B.Tech CSE — MPSTME, Mumbai (2025) · 3.56 / 4.00",
      "Certifications: NISM VIII, NISM XV, FMVA, Business Process Modelling.",
    ],
    source: "Recognition · Education",
  },
  {
    match: /ai[- ]assisted|how.*built|vibe|code himself|write code/i,
    answer: [
      "He designs his products end to end — problem, product decisions, architecture, data model, tests — and builds them with AI-assisted development.",
      "The repos (memory-router and CRM-workflow-automation) are public if you want to judge the output directly.",
    ],
    source: "About",
  },
  {
    match: /who|about|tell me|introduce|priyanshu|summary|yourself/i,
    answer: [
      `I’m an ${work.title} at ${work.company} in ${work.location} (${work.period}).`,
      "I work with the Group Life team on requirements, testing and releases for products supporting a ₹1,500+ Cr portfolio. Outside work, I build AI tools and consumer apps.",
      "MBA (Finance) + B.Tech (CSE) from MPSTME Mumbai · Tech Titan Award recipient.",
    ],
    source: "About",
  },
];

export const assistantSuggestions = ["What impact has he delivered?", "Tell me about Memory Router", "What's his experience?", "Is he open to roles?"];
