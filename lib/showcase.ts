export const builderProjects = [
  {
    id: "01",
    title: "MEMORY ROUTER",
    status: "Active" as const,
    problem:
      "LLM workflows resend too much context, lose durable memory, and force users to choose between privacy and capability.",
    solution:
      "A local-first memory and routing layer that retrieves relevant knowledge, assembles a compact prompt, and sends it to the right provider.",
    stack: ["Python", "SQLite", "FTS5", "MCP", "Ollama"],
    learnings: [
      "AI products need strong defaults before more controls",
      "Local-first infrastructure changes the trust story of personal AI tools",
      "Routing is a product surface, not just an optimization technique",
    ],
    repo: "https://github.com/zucc12309/memory-router",
    flagship: true,
  },
  {
    id: "02",
    title: "RIDECOMPARE",
    status: "Complete" as const,
    problem:
      "Ride pricing is fragmented across Uber, Ola, Rapido, and Namma Yatri. Users waste time checking providers manually without knowing which option is actually best.",
    solution:
      "A cross-platform Flutter app with a Node.js + PostgreSQL fare engine (slab pricing, night surcharges), Google Maps APIs proxied through the backend, one-tap deep links into the cheapest ride app, and actual-vs-estimated fare tracking. Shipped with CI/CD and 160+ automated test cases.",
    stack: ["Flutter", "Node.js", "PostgreSQL", "Google Maps API", "CI/CD"],
    learnings: [
      "Consumer AI has to earn trust through clear comparisons",
      "Pricing systems need feedback loops, not static formulas",
      "Mobile UX improves when recommendations explain the tradeoff",
    ],
    repo: undefined,
  },
  {
    id: "03",
    title: "AI LIFEADMIN OS",
    status: "Active" as const,
    problem:
      "Life administration is scattered across email, documents, subscriptions, and payment reminders — creating missed renewals and hidden work.",
    solution:
      "An iOS-first life-admin assistant that extracts obligations from Gmail and documents (on-device OCR), scores extraction confidence, and routes low-confidence items to a human review queue before anything is trusted.",
    stack: ["Flutter", "Node.js", "PostgreSQL", "Anthropic API", "Gmail OAuth"],
    learnings: [
      "The inbox is the best entry point for personal automation",
      "Agent products need review queues and confidence states",
      "Premium UX matters more when the product touches money and documents",
    ],
    repo: undefined,
  },
  {
    id: "04",
    title: "CRM WORKFLOW",
    status: "Complete" as const,
    problem:
      "CRM export data requires manual cleaning, formatting, and reporting before it becomes useful for stakeholders and dashboards.",
    solution:
      "A workflow layer that orchestrates CRM actions, tracks outcomes, and gives operators visibility into process performance.",
    stack: ["n8n", "Python", "Power BI", "Gmail API"],
    learnings: [
      "Automation is only valuable when it fits the process owner's mental model",
      "Reporting should explain bottlenecks, not just count activity",
      "The best workflow products make handoffs visible",
    ],
    repo: "https://github.com/zucc12309/CRM-workflow-automation",
  },
];

export const skillCategories = [
  {
    label: "Business Analysis",

    skills: [
      { name: "Requirements & BRD/SRS", pct: 92 },
      { name: "GAP Analysis", pct: 88 },
      { name: "UAT & Test Cases", pct: 90 },
      { name: "Process Improvement", pct: 82 },
    ],
  },
  {
    label: "Product & Delivery",

    skills: [
      { name: "Agile / Scrum", pct: 87 },
      { name: "Stakeholder Mgmt", pct: 85 },
      { name: "Cross-functional Execution", pct: 85 },
      { name: "Problem Solving", pct: 92 },
    ],
  },
  {
    label: "Data & Technical",

    skills: [
      { name: "SQL & Data Analysis", pct: 88 },
      { name: "API Integration", pct: 85 },
      { name: "Workflow Automation", pct: 80 },
      { name: "Python Scripting", pct: 75 },
    ],
  },
];

export const tools = [
  { name: "Jira" },
  { name: "Postman" },
  { name: "SQL Server" },
  { name: "Power BI" },
  { name: "Python" },
  { name: "Figma" },
  { name: "n8n" },
  { name: "Git" },
  { name: "VS Code" },
  { name: "Excel" },
  { name: "DBeaver" },
  { name: "Confluence" },
];
export const featuredSlugs = [
  "memory-router",
  "ridecompare",
  "ai-lifeadmin-os",
  "crm-workflow-automation",
];
