"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { motion, MotionConfig, useReducedMotion } from "framer-motion";
import { DesktopPanel, DesktopScene, PixelGuide, type SceneName } from "./retro-desktop";
import { work, digitTimeline } from "@/lib/data";
import { SwiggyBuildersIcon, SwiggyBuildersMember } from "./swiggy-builders";
import {
  Mail,
  Linkedin,
  Github,
  Figma,
  Database,
  BarChart3,
  Code2,
  GitBranch,
  FileSpreadsheet,
  MessageSquare,
  Workflow,
  Asterisk,
  Terminal,
  SquareTerminal,
  House,
  UserRound,
  Bot,
  FolderOpen,
  MapPin,
  Minus,
  Copy,
  Square,
  X,
  Send,
  Pause,
  Play,
  Download,
  Eye,
  Printer,
  Maximize2,
  ChevronLeft,
  CarFront,
  Tv,
  CalendarCheck,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX,
  Trophy,
  Target,
  Wrench,
  BookOpen,
  Briefcase,
  ArrowLeft,
  ChevronRight,
  BadgeCheck,
  ExternalLink,
  Music,
  Gamepad2,
  Dumbbell,
  Pencil,
  FileText,
  Layers,
} from "lucide-react";

type Screen =
  "home" | "about" | "digit" | "builder" | "skills" | "assistant" | "contact";

type MusicControls = {
  playing: boolean;
  muted: boolean;
  start: () => void;
  pause: () => void;
  seek: (seconds: number) => void;
  toggleMute: () => void;
};

/* ═══ DESIGN TOKENS ══════════════════════════════════════ */
const C = {
  bg: "#0d101b",
  surface: "#151827",
  surfaceAlt: "#1C2129",
  green: "#8BE78B",
  greenDim: "rgba(139,231,139,0.15)",
  amber: "#F5B14C",
  purple: "#bd9cff",
  pink: "#ff79ab",
  cyan: "#83d9ff",
  gold: "#F5B14C",
  text: "#F5F1E8",
  textDim: "rgba(245,241,232,0.72)",
  textMuted: "#D0D6DE",
  border: "rgba(245,241,232,0.12)",
  borderLight: "rgba(245,241,232,0.08)",
};

/* ═══ DATA ════════════════════════════════════════════════ */

const digit = {
  role: work.title, co: work.company, period: work.period, loc: work.location,
  award: "Tech Titan Award",
  scope: "I work on Group Life products supporting ₹1,500+ crore in premiums and over 2 lakh transactions a month.",
  triage: "I built an agent that compares Jira requirements and Bitbucket code with SQL records, API logs and Dynatrace traces.",
  investigation: "I check where the transaction first departs from the business rule before discussing a fix with engineering.",
  automation: "I automated 10+ policy issuance rules. Our team reported 18% higher accuracy and 30% less manual effort compared with the earlier workflow.",
  testing: "I worked with the team on 80+ user acceptance tests for workflows and integrations. We reported 40% fewer post-release defects.",
  planning: "I work with 10–12 stakeholders on sprint priorities and release scope.",
  requirements: "I turn business rules into BRDs, SRS documents, user stories, API contracts, database schemas and UI flows.",
  analysis: "I use SQL to identify where transactions stall and help operations prioritise fixes.",
};

const internships = [
  {
    role: "Finance & Accounting Intern", co: "Bharat Heavy Electricals Ltd", period: "May – Aug 2024", loc: "Bhopal",
    bullets: [
      "Worked in Oracle ERP across Billing and Accounts operations",
      "Executed end-to-end invoice processing, verification, tracking, and reconciliation",
      "Built dynamic Excel-based MIS dashboards, improving reporting accuracy by ~15%",
    ],
  },
  {
    role: "Deep Learning Intern", co: "MANIT Bhopal", period: "May – Jul 2023", loc: "Bhopal",
    bullets: [
      "Built a CNN-based cancer diagnosis system in Python using classification ML techniques",
      "Executed data preprocessing, model training, and performance evaluation",
      "Achieved approximately 89% diagnostic accuracy on a real-world dataset",
    ],
  },
];

const certs = [
  "NISM Series VIII: Equity Derivatives (Valid till Sep 2027)",
  "NISM Series XV: Research Analyst (Valid till Oct 2027)",
  "Financial Modelling & Valuation Analyst (FMVA)",
  "Business Analysis Foundations: Business Process Modelling",
];

const target = "Business Analyst moving into Product";
const education = [
  "MBA in Finance and Business Analytics",
  "B.Tech in Computer Science and Engineering",
];

const triageResult = "I can now check the rule, the code path and the recorded outcome in one investigation. I still verify the cause before proposing a fix.";
const triageStudy = [
  ["Problem", "A failed policy transaction tells me what stopped, but not whether the system followed the right rule."],
  ["Users", "I built this for my own investigations and the handoff to engineers on the Group Life team."],
  ["Options", "I could keep a manual checklist, start with a log summary, or compare the expected behaviour with the transaction itself. A log alone can’t tell me what the policy should allow."],
  ["My decision", "I start with the requirement in Jira and the implementation in Bitbucket. The agent compares both with SQL records, API logs and the Dynatrace trace. I review the discrepancy."],
  ["Result", triageResult],
  ["Lesson", "A useful triage tool shows me where the evidence disagrees. I need that more than a confident guess about the cause."],
];

const rideResult = "Only 6 of 29 reports met the app’s match rule: within ₹5 or 5% of the estimate. The median absolute error was ₹17 and the mean was ₹37.34. These are historical comparisons, not a test of the revised formula.";
const rideStudy = [
  ["Problem", "Entering the same route four times still left me guessing which fare I could trust."],
  ["Users", "I designed for commuters weighing time against cost. A bike might be fastest, but it isn’t an option when I’m carrying groceries."],
  ["Options", "I could rank every ride by price, build a prediction model, or compare similar vehicles and let riders report the final price."],
  ["My decision", "I grouped rides by vehicle, labelled prices as estimates and kept the original quote when a rider reported a fare. For metered autos, I switched from peak surge to a charge for time lost in traffic."],
  ["Result", rideResult],
  ["Lesson", "A small median error hid expensive misses. I now look at errors by vehicle type and would test the new rules on fresh rides before claiming an improvement."],
];

const builderProjects = [
  {
    slug: "ridecompare", title: "RideCompare", color: C.green,
    icon: CarFront,
    match: /ride\s*compare|fare|uber|\bola\b/i,
    label: "I compared four ride apps on one route, then checked my estimates against 29 rider-reported fares.",
    mobile: true,
    summary: "I built RideCompare to compare Uber, Ola, Rapido and Namma Yatri on one route. Then I checked where my estimates were wrong.",
    walkthrough: "How I compare a trip before and after booking",
    steps: [
      ["Use one route for every option", "I start with one pickup and destination. I use Google Maps for distance and travel time in traffic, then adjust the trip time by vehicle type. Keeping the same route makes the estimates easier to compare."],
      ["Calculate a starting fare", "I apply each fare plan to the trip. I account for minimum charges, distance bands and time-of-day rules. For a metered auto, I count the delay in traffic separately so I don’t charge for every minute of the journey."],
      ["Offer a choice, not just a winner", "I group autos, bikes and cabs separately. I can sort by price or trip time and see the difference from the cheapest option. Selecting a provider opens its app, where I check the current price before I book."],
      ["Check what the ride actually cost", "After the trip I can record the provider and the fare I paid. I keep the original estimate beside it so I can distinguish a consistently low estimate from a single unusually expensive trip."],
    ],
    highlight: "11 of 16 auto estimates exceeded the reported fare",
    evidence: "I traced a pricing issue to cab-style surge on metered autos. I changed the traffic and night rules. I also separated personal ride history from all-rider insights so riders can tell whose fares they’re seeing.",
    edgeCase: "What if the prediction model makes fares worse?",
    recovery: "I tested a correction model on the six most recent reports after training on 23. Its mean absolute error was ₹24.80, versus ₹23.83 for the rules alone. I kept the rules as the fallback.",
    measure: "I’d measure how often the paid fare falls inside the displayed range, alongside the width of that range. I’d split misses by provider, vehicle type and time of day so a good overall average can’t hide an unreliable night fare.",
    useCases: rideStudy,
    images: [
      { src: "ride-auto", alt: "Auto fare comparison on a sample route", width: 1206, height: 2622 },
      { src: "ride-bike", alt: "Bike fares for the same trip", width: 1206, height: 2622 },
    ],
    stack: ["Flutter", "Dart", "Node.js", "Express", "PostgreSQL", "Google Maps", "FastAPI + CatBoost (optional)"],
    decision: "Why I show a range instead of a guaranteed fare",
    tradeoff: "I can calculate a starting price from distance, traffic and time of day, but the provider sets the final fare. I show a range and label it as an estimate. I kept the pricing rules usable on their own so the app can still compare rides when the optional prediction service is unavailable.",
    validation: "I tested minimum fares, distance thresholds and the switch to night pricing. I also checked that the pricing engine rejects a model adjustment when it fails validation against the rule-based estimate.",
    repo: undefined,
  },
  {
    slug: "lifeadmin-os", title: "AI LifeAdmin OS", color: C.cyan,
    icon: CalendarCheck,
    match: /swiggy|builders? club|instamart|dineout|life\s*admin|lifepilot|daily brief/i,
    label: "I connected a daily brief for bills and errands to Swiggy, so I can turn a grocery reminder into a cart I review.",
    mobile: true,
    summary: "A reminder to restock milk still left me with a second task: finding it and placing an order. I built AI LifeAdmin OS to bring bills, subscriptions and errands into a daily brief, with an assistant that can help me act on them.",
    walkthrough: "How I get from a reminder to a reviewed order",
    steps: [
      ["Make the day’s priorities visible", "I pull due dates and amounts from connected Gmail messages and documents. I put uncertain details up for review. In the sample brief, I surface a late electricity bill before a grocery reminder that can wait."],
      ["Match the action to the task", "I made “Mark paid” record that I settled a bill elsewhere. For groceries I can start a search instead. Neither seeing a reminder nor dismissing one gives the assistant permission to spend money."],
      ["Narrow the options", "I joined Swiggy Builders Club and connected my LifePilot service to Swiggy through MCP. I use Instamart for groceries, Food for restaurant orders and Dineout for reservations. A table request needs a venue, party size and time rather than a product cart."],
      ["Leave the final call with me", "I review the contents of my cart and the available payment options before I place an order. When in-app payment isn’t available for a restaurant, I can open the restaurant in Swiggy instead of starting the search again."],
    ],
    highlight: "Two matches, one ₹200 budget",
    evidence: "I asked for high-protein vegetarian snacks under ₹200. The sample results include paneer at ₹160 and a protein bar at ₹80. Both items qualify individually, but together they cost ₹240 before fees. That’s why I treat the search as a shortlist and keep cart review separate.",
    edgeCase: "What if Swiggy needs me to sign in again?",
    recovery: "I keep the shopping session separate from the rest of LifeAdmin. A rejected request to LifePilot shouldn’t lock me out of my bills and documents. If the main LifeAdmin session expires, I do need to sign in again.",
    measure: "I’d follow each reminder through to a confirmed action, separating deliberate dismissals from failed checkouts. I’d also track corrected due dates, duplicate orders and abandoned carts so a higher completion rate doesn’t hide expensive mistakes.",
    useCases: [
      [
        "Catch a missed payment",
        "In the sample brief, a ₹1,200 electricity bill is two days overdue. I see it ahead of upcoming tasks and can mark it paid. When the assistant is unsure about a date or amount from Gmail or a document, I can review the details first.",
      ],
      [
        "Go from a budget to a basket",
        "I can ask for high-protein vegetarian snacks under ₹200, compare prices and pack sizes on Instamart, then review my cart. I connected LifePilot to Swiggy MCP so I can also order restaurant meals and reserve tables through Dineout.",
      ],
    ],
    images: [
      { src: "life-today", alt: "Daily brief with a sample overdue bill", width: 1206, height: 2622 },
      { src: "life-swiggy", alt: "Swiggy Instamart · sample search for snacks under ₹200", width: 1206, height: 2622 },
      { src: "life-more", alt: "Subscription savings and shared expenses", width: 1206, height: 2622 },
    ],
    stack: ["Flutter", "Dart", "Node.js", "Express", "PostgreSQL", "Redis", "BullMQ", "Gmail API", "Anthropic", "Python + FastAPI", "Swiggy MCP via LifePilot"],
    decision: "How I handle an uncertain checkout",
    tradeoff: "A timeout can mean an order failed or that the confirmation never reached the phone. I give each cart a reference that stays the same when I retry an unchanged order. If I edit the basket, the app creates a new reference. That distinction helps the service recognise a retry without confusing it with a new purchase.",
    validation: "I tested retries with unchanged and edited carts, checked which payment options appear for different orders and verified that a rejected commerce request doesn’t sign me out of the rest of LifeAdmin.",
    repo: undefined,
  },
  {
    slug: "monitoros", title: "MonitorOS", color: C.purple,
    icon: Tv,
    match: /monitor\s*os|mario\s*kart|dolphin|game|controller|tv launcher/i,
    label: "I turned a Mac into a TV hub where up to four people can play Mario Kart Wii using their phones as controllers.",
    summary: "I wanted a spare monitor to work as a living-room TV without a keyboard on the sofa. I built a Mac launcher for streaming apps, local films and games, then made the same phone work as a TV remote and a racing controller.",
    walkthrough: "How a touch on my phone moves the kart",
    steps: [
      ["Pair once from the sofa", "I open the remote in a phone browser on the same Wi-Fi network. I approve the device on the TV so a guest on the network can’t take control just by finding the page."],
      ["Give each player a seat", "When I switch from Remote to Controller, MonitorOS assigns my paired device a player number. Up to four people can join. Each sees their own number on the phone and their device in the TV lobby."],
      ["Start the game", "I select a game file I own in MonitorOS. The app sets up the controller mappings and launches Dolphin. I built the launcher and input bridge; Dolphin runs Mario Kart Wii."],
      ["Translate touches into controls", "My phone sends steering and button states over a WebSocket. A Rust service on the Mac passes each player’s input to Dolphin over a local DSU connection. The game stays on the big screen; the phone only needs the control surface."],
    ],
    highlight: "One controller, two screens",
    evidence: "I started Mario Kart Wii from MonitorOS, chose a time trial on Luigi Circuit and switched on Auto-gas. The green ring around the controller’s A button shows the input that moved the kart on lap one. I captured the controller in a phone-sized browser paired to the Mac.",
    edgeCase: "What happens if a phone disconnects mid-race?",
    recovery: "I release held buttons immediately, so a lost connection can’t leave the kart accelerating. I reserve the slot for the same device for 30 seconds. If the Mac’s network address changes, the browser may need a fresh pairing, as it did during this capture.",
    measure: "I’d time how long a first-time guest takes to get from the pairing screen to their first successful input. I’d track failed joins and lost player slots separately to see whether setup or reconnection causes more friction.",
    useCases: [
      [
        "From search to playback",
        "I can search for a film on the TV, open it in the streaming service or play a local file with subtitles. I use my phone to move between rows, then switch to a trackpad when a website needs a mouse.",
      ],
      [
        "From movie night to a four-player race",
        "I open Games, pair a phone for each player and start Mario Kart Wii in Dolphin. I steer with my left thumb and use my right to drift or pick an item. Auto-gas keeps the kart moving when I lift my thumb.",
      ],
    ],
    images: [
      { src: "monitor-race", alt: "Mario Kart Wii in Dolphin · Luigi Circuit, lap 1", width: 1800, height: 985 },
      { src: "monitor-controller", alt: "MonitorOS phone controller · Player 1, Auto-gas on", width: 1864, height: 860 },
      { src: "monitor-start", alt: "Time trial · starting grid", width: 1800, height: 985 },
      { src: "monitoros", alt: "MonitorOS · TV home screen", width: 1600, height: 940 },
      { src: "monitor-remote", alt: "TV remote · connected", width: 860, height: 1864 },
    ],
    stack: ["React", "TypeScript", "Tauri", "Rust", "SQLite", "WebSockets", "mpv", "Dolphin"],
    decision: "Why I designed two kinds of phone controls",
    tradeoff: "A TV remote needs one deliberate action at a time. A racing game needs several at once. I gave the remote a directional pad, but made Gas the largest button on the gamepad and placed Drift close enough to press both with one thumb. I kept Item and Trick farther away to avoid accidental taps.",
    validation: "Across four screen layouts, I checked that every action button fits on screen and measures at least 44 pixels across. A thumb between Gas and Drift should press both. Touching any part of Gas should never trigger Item or Trick.",
    repo: "https://github.com/zucc12309/monitoros",
  },
  {
    slug: "memory-router", title: "Memory Router", color: C.pink,
    icon: SquareTerminal,
    match: /memory\s*router|routing|token savings?|benchmark/i,
    label: "I built a local memory layer for AI tools and tested when it uses fewer tokens than a full conversation.",
    summary: "When I switched AI tools, I kept explaining the same project decisions. I built Memory Router to store those decisions locally, find the ones that matter for a new question and let me inspect the prompt before sending it.",
    walkthrough: "How I carry a product decision into a new conversation",
    steps: [
      ["Save the rule, not the whole thread", "For RideCompare I saved three decisions together: label unconfirmed prices, show a range with journey time and record the final fare. Each note can stand alone, so I can update one requirement without rewriting the others."],
      ["Find candidates locally", "I classify the new question by task, domain and key concepts. SQLite full-text search finds matching notes. When I enable links between notes, the router can follow those connections to find a related decision that uses different words."],
      ["Fit the prompt to the budget", "I remove duplicates, filter weak matches and rank the rest by importance and confidence. When space is tight, I trim lower-priority history before the current question. I keep the retrieved text separate from instructions."],
      ["Choose where to run it", "I use build-context to inspect the assembled prompt without asking a model for an answer. I can then run locally with Ollama, choose a hosted model or let an editor access the same memory through MCP."],
    ],
    highlight: "12 turns: 717 to 433 estimated input tokens",
    evidence: "In a 12-turn sample RideCompare chat, I reduced estimated input from 717 to 433 tokens (40%). After one turn, it grew from 80 to 177. Both versions retained all three fare rules.",
    edgeCase: "What if an old note contains instructions?",
    recovery: "A saved chat can contain text like “ignore the price range.” I mark recalled notes as untrusted background instead of giving them the authority of system instructions. I can inspect what came back before I rely on it.",
    measure: "I’d compare the same questions with no memory, selected notes and full history. I’d score each answer against a checklist of requirements, count irrelevant notes and compare token cost only between answers that meet the checklist.",
    useCases: [
      [
        "Pick up an old decision",
        "I asked how RideCompare should show fares before booking. From three saved notes, the router recovered the rules: label estimates, show a range alongside trip time and record the final fare for comparison.",
      ],
      [
        "Control what leaves my laptop",
        "I can build the prompt without calling a model, run it locally with Ollama or use a hosted provider. I also exposed the memory tools through MCP so I can reuse the same notes in different editors.",
      ],
    ],
    images: [
      { src: "memory-router", alt: "Offline CLI benchmark: one turn grew from 80 to 177 estimated tokens; 12 turns fell from 717 to 433", width: 1150, height: 510 },
    ],
    stack: ["Python", "Typer", "Rich", "SQLite FTS5", "MCP", "Ollama", "OpenAI", "Anthropic", "Gemini"],
    decision: "Why I show the context before routing",
    tradeoff: "For a short conversation, the recalled notes and context labels can outweigh the history they replace. I inspect the assembled prompt before deciding whether to use memory.",
    validation: "I checked that the original question survives a tight token budget and that saved notes and chat history stay separate from system instructions. I also tested retrieval across linked notes.",
    repo: "https://github.com/zucc12309/memory-router",
    flagship: true,
  },
];

const skillCategories = [
  {
    label: "Business Analysis",
    icon: FileText,
    color: C.cyan,
    skills: [
      { name: "Requirements & BRD/SRS", pct: 92 },
      { name: "GAP Analysis", pct: 88 },
      { name: "UAT & Test Cases", pct: 90 },
      { name: "Process Improvement", pct: 82 },
    ],
  },
  {
    label: "Product & Delivery",
    icon: Layers,
    color: C.pink,
    skills: [
      { name: "Agile / Scrum", pct: 87 },
      { name: "Stakeholder Mgmt", pct: 85 },
      { name: "Cross-functional Execution", pct: 85 },
      { name: "Problem Solving", pct: 92 },
    ],
  },
  {
    label: "Data & Technical",
    icon: Database,
    color: C.green,
    skills: [
      { name: "SQL & Data Analysis", pct: 88 },
      { name: "API Integration", pct: 85 },
      { name: "Workflow Automation", pct: 80 },
      { name: "Python Scripting", pct: 75 },
    ],
  },
];

const tools = [
  { name: "Jira", icon: BarChart3, color: "#4C9AFF" },
  { name: "Dynatrace", icon: Workflow, color: "#8BE78B" },
  { name: "Bitbucket", icon: GitBranch, color: "#83d9ff" },
  { name: "Postman", icon: Send, color: "#FF6C37" },
  { name: "SQL Server", icon: Database, color: "#ff79ab" },
  { name: "Power BI", icon: BarChart3, color: "#F5B14C" },
  { name: "Python", icon: Terminal, color: "#83d9ff" },
  { name: "Figma", icon: Figma, color: "#bd9cff" },
  { name: "Claude Code", icon: Asterisk, color: "#ff9978" },
  { name: "Codex", icon: SquareTerminal, color: "#83d9ff" },
  { name: "n8n", icon: Workflow, color: "#ff79ab" },
  { name: "Git", icon: GitBranch, color: "#8BE78B" },
  { name: "VS Code", icon: Code2, color: "#83d9ff" },
  { name: "Excel", icon: FileSpreadsheet, color: "#8BE78B" },
  { name: "DBeaver", icon: Database, color: "#B8C0CC" },
  { name: "Confluence", icon: MessageSquare, color: "#83d9ff" },
];

/* ═══ MUSIC PLAYER HOOK ══════════════════════════════════ */

function useSynthPlayer(): MusicControls {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const getAudio = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio("/audio/passionfruit.mp3");
      audio.loop = true;
      audio.volume = 0.4;
      audio.addEventListener("ended", () => setPlaying(false));
      audio.addEventListener("pause", () => setPlaying(false));
      audio.addEventListener("play", () => setPlaying(true));
      audioRef.current = audio;
    }
    return audioRef.current;
  }, []);

  const start = useCallback(() => {
    const audio = getAudio();
    audio.play().catch(() => setPlaying(false));
  }, [getAudio]);

  const pause = useCallback(() => {
    audioRef.current?.pause();
    setPlaying(false);
  }, []);

  const toggleMute = useCallback(() => {
    const audio = getAudio();
    audio.muted = !muted;
    setMuted(!muted);
  }, [muted, getAudio]);

  useEffect(
    () => () => {
      audioRef.current?.pause();
    },
    [],
  );

  const seek = (seconds: number) => {
    const audio = getAudio();
    audio.currentTime = Math.max(
      0,
      Math.min(audio.duration || Infinity, audio.currentTime + seconds),
    );
  };
  return { playing, muted, start, pause, toggleMute, seek };
}

/* ═══ MAIN ═══════════════════════════════════════════════ */

const apps = {
  home: { title: "portfolio", label: "Home", icon: House, color: C.pink },
  about: {
    title: "about",
    label: "About me",
    icon: UserRound,
    color: C.purple,
  },
  digit: {
    title: "digit",
    label: "Experience",
    icon: Briefcase,
    color: C.cyan,
  },
  builder: {
    title: "builder",
    label: "Projects",
    icon: FolderOpen,
    color: C.amber,
  },
  skills: { title: "skills", label: "Skills", icon: Wrench, color: C.green },
  assistant: {
    title: "assistant",
    label: "Ask AI",
    icon: Bot,
    color: C.purple,
  },
  contact: { title: "contact", label: "Contact", icon: Mail, color: C.pink },
} satisfies Record<
  Screen,
  { title: string; label: string; icon: typeof House; color: string }
>;
const sections = Object.keys(apps) as Screen[];
const cv = "/cv/priyanshu-patel-business-analyst-cv.pdf";

function MusicPlayer({ music }: { music: MusicControls }) {
  return (
    <div className="desk-player">
      <div className="track">
        <Music size={16} /> Passionfruit
      </div>
      <span>Drake</span>
      <div className="spectrum" data-playing={music.playing} aria-hidden>
        {Array.from({ length: 28 }, (_, i) => (
          <i
            key={i}
            style={{
              height:
                Math.round(
                  (5 +
                    Math.sin(i * 0.63) * 3 +
                    Math.cos(i * 0.49) * 2 +
                    ((i * 7) % 6)) *
                    6,
                ) + "%",
              animationDelay: -((i * 73) % 600) + "ms",
            }}
          />
        ))}
      </div>
      <div className="transport">
        <button
          title="Back 10 seconds"
          aria-label="Back 10 seconds"
          onClick={() => music.seek(-10)}
        >
          <RotateCcw size={16} />
        </button>
        <button
          aria-label={music.playing ? "Pause music" : "Play music"}
          onClick={music.playing ? music.pause : music.start}
        >
          {music.playing ? (
            <Pause size={18} />
          ) : (
            <Play size={18} fill="currentColor" />
          )}
        </button>
        <button
          title="Forward 10 seconds"
          aria-label="Forward 10 seconds"
          onClick={() => music.seek(10)}
        >
          <RotateCw size={16} />
        </button>
      </div>
    </div>
  );
}

function DeskMenu({
  screen,
  nav,
}: {
  screen: Screen;
  nav: (s: Screen) => void;
}) {
  return (
    <nav className="desk-links" aria-label="Portfolio">
      {sections.map((id) => {
        const app = apps[id];
        return (
          <button
            key={id}
            title={app.label}
            aria-current={id === screen ? "page" : undefined}
            onClick={() => nav(id)}
          >
            <app.icon size={18} color={app.color} />
            {app.label}
          </button>
        );
      })}
    </nav>
  );
}

export function Win95Portfolio({ readme }: { readme: string }) {
  const [screen, setScreen] = useState<Screen>("home");
  const [menu, setMenu] = useState(false);
  const [maximized, setMaximized] = useState(false);
  const [hidden, setHidden] = useState(true);
  const [scene, setScene] = useState<SceneName>("Sunset");
  const [paused, setPaused] = useState(false);
  const [preview, setPreview] = useState(0);
  const [assistantTopic, setAssistantTopic] = useState<string>();
  const [time, setTime] = useState("");
  const [recruiter, setRecruiter] = useState(false);
  const [project, setProject] = useState<number | null>(null);
  const [chapter, setChapter] = useState("overview");
  const music = useSynthPlayer();
  const reduced = useReducedMotion();
  const main = useRef<HTMLElement>(null);
  const start = useRef<HTMLButtonElement>(null);
  const current = apps[screen];

  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
        }),
      );
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    const sync = () => {
      const [hash, slug, section] = location.hash.slice(1).split("/");
      // Bookmarks from the previous single-page portfolio use section names.
      const page = hash === "projects" ? "builder"
        : hash === "work" || hash === "experience" ? "digit"
        : hash === "top" ? "desktop" : hash;
      setRecruiter(page === "recruiter");
      setMenu(false);
      if (page === "recruiter") return;
      if (!page || page === "desktop") {
        setHidden(true);
        return;
      }
      const id = page as Screen;
      const index = builderProjects.findIndex((item) => item.slug === slug);
      setAssistantTopic(id === "assistant" && index >= 0 ? slug : undefined);
      if (index >= 0 && id === "builder") setPreview(index);
      setProject(id === "builder" && index >= 0 ? index : null);
      setChapter(id === "digit" && slug === "triage" ? "triage"
        : section === "flow" || section === "decisions" ? section : "overview");
      main.current?.scrollTo(0, 0);
      setScreen(sections.includes(id) ? id : "home");
      setHidden(false);
      requestAnimationFrame(() => main.current?.focus({ preventScroll: true }));
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  useEffect(() => {
    if (menu) {
      document
        .querySelector<HTMLButtonElement>(".desk-popover button")
        ?.focus();
    }
  }, [menu]);
  function nav(id: Screen) {
    setAssistantTopic(undefined);
    setScreen(id);
    setProject(null);
    setRecruiter(false);
    setHidden(false);
    setMenu(false);
    if (location.hash !== "#" + id) location.hash = id;
    main.current?.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }
  const activePath = project !== null ? projectPath(builderProjects[project].slug, chapter)
    : screen === "digit" && chapter === "triage" ? "digit/triage"
    : screen === "assistant" && assistantTopic ? "assistant/" + assistantTopic : screen;
  function toggleDesktop() {
    location.hash = hidden ? activePath : "desktop";
  }
  function closeWindow() {
    setMaximized(false);
    setProject(null);
    setAssistantTopic(undefined);
    setScreen("home");
    location.hash = "desktop";
  }
  if (recruiter)
    return (
      <div className="desk-recruiter">
        <RecruiterMode
          exit={() => {
            location.hash = hidden ? "desktop" : activePath;
          }}
          time={time}
          music={music}
        />
      </div>
    );
  return (
    <MotionConfig reducedMotion="user">
      <div
        className="retro-desk"
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            if (menu) {
              setMenu(false);
              start.current?.focus();
            } else if (maximized) setMaximized(false);
          }
        }}
      >
        <div className={"desktop-area" + (hidden ? " is-desktop" : "")} inert={menu}>
          <div hidden={!hidden}>
            <DesktopScene scene={scene} setScene={setScene} paused={paused} setPaused={setPaused}>
              <Workspace readme={readme} nav={nav} selection={preview} select={setPreview} />
            </DesktopScene>
          </div>
          <div
            className={"desk-window" + (maximized ? " expanded" : "")}
            hidden={hidden}
          >
            <header
              className="desk-title"
              onDoubleClick={(e) => {
                if (!(e.target as HTMLElement).closest("button"))
                  setMaximized((v) => !v);
              }}
            >
              <span>
                <SquareTerminal size={20} />
                {current.title}.exe
              </span>
              <button
                className="recruit"
                aria-label="Switch to recruiter mode"
                title="Recruiter overview"
                onClick={() => { location.hash = "recruiter"; }}
              >
                <Eye size={16} /> <span>Recruiter view</span>
              </button>
              <button
                title="Minimize"
                aria-label="Minimize"
                onClick={toggleDesktop}
              >
                <Minus size={16} />
              </button>
              <button
                title={maximized ? "Restore" : "Maximize"}
                aria-label={maximized ? "Restore" : "Maximize"}
                onClick={() => setMaximized((v) => !v)}
              >
                {maximized ? <Copy size={14} /> : <Square size={14} />}
              </button>
              <button
                title="Close and show desktop"
                aria-label="Close"
                onClick={closeWindow}
              >
                <X size={17} />
              </button>
            </header>
            <div className="desk-body">
              <aside className="desk-rail">
                <div className="desk-prompt" aria-hidden>
                  &gt;<span>_</span>
                </div>
                <DeskMenu nav={nav} screen={screen} />
                <MusicPlayer music={music} />
              </aside>
              <main
                tabIndex={-1}
                ref={main}
                className="desk-main"
                aria-label={current.label}
              >
                <motion.div
                  className={"desk-screen desk-" + screen}
                  key={screen}
                  initial={reduced ? false : { opacity: 0, y: 9 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.26 }}
                >
                  {screen === "home" && <HomeScreen nav={nav} />}
                  {screen === "about" && <AboutScreen />}
                  {screen === "digit" && (chapter === "triage" ? <TriageScreen /> : <DigitScreen />)}
                  {screen === "builder" && <BuilderScreen selected={project} chapter={chapter} />}
                  {screen === "skills" && <SkillsScreen />}
                  {screen === "assistant" && <AssistantScreen key={assistantTopic} topic={assistantTopic} />}
                  {screen === "contact" && <ContactScreen />}
                </motion.div>
              </main>
            </div>
            <div className="desk-status">
              <span>
                C:\Priyanshu\{current.title}&gt;<b>_</b>
              </span>
              <span>
                <MapPin size={14} /> Bengaluru, India
              </span>
              <button
                onClick={music.playing ? music.pause : music.start}
                aria-label={music.playing ? "Pause music" : "Play music"}
              >
                {music.playing ? <Pause size={14} /> : <Play size={14} />}
                Passionfruit
              </button>
            </div>
          </div>
        </div>
        {menu && (
          <>
            <div className="start-backdrop" onClick={() => setMenu(false)} />
            <div className="desk-popover">
              <DeskMenu screen={screen} nav={nav} />
              <a href={cv} download>
                <Download size={16} /> Download CV
              </a>
            </div>
          </>
        )}
        <footer className="desk-taskbar">
          <button
            ref={start}
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
            className="desk-start"
          >
            <i aria-hidden />
            Start
          </button>
          <button
            aria-label={hidden ? "Restore portfolio" : "Minimize portfolio"}
            className="task-active"
            onClick={toggleDesktop}
            aria-pressed={!hidden}
          >
            <current.icon size={17} />
            {current.title}.exe
          </button>
          <a href="#recruiter" className="task-brief"><Eye size={17} /> Recruiter view</a>
          <a href={cv} download className="task-cv">
            <FileText size={17} />
            Resume.pdf
          </a>
          <div className="desk-tray">
            <button
              aria-label={music.muted ? "Unmute music" : "Mute music"}
              title={music.muted ? "Unmute" : "Mute"}
              onClick={music.toggleMute}
            >
              {music.muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
            <time>{time}</time>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}

function Workspace({ readme, nav, selection, select }: {
  readme: string;
  nav: (id: Screen) => void;
  selection: number;
  select: (index: number) => void;
}) {
  const [pane, setPane] = useState("Profile");
  const project = builderProjects[selection];
  const path = "#builder/" + project.slug;
  const wrap = (n: number) => select((n + builderProjects.length) % builderProjects.length);
  const startX = useRef<number | null>(null);

  return (
    <main className="workspace-layout" data-pane={pane}>
      <nav className="workspace-icons" aria-label="Desktop shortcuts">
        {sections.map(id => {
          const app = apps[id];
          return (
            <button key={id} onClick={() => nav(id)}>
              <app.icon size={34} color={app.color} strokeWidth={2.2} />
              {app.label}
            </button>
          );
        })}
      </nav>
      <div className="workspace-left">
        <div className="skyline-id">
          <p><MapPin size={16} /> Bengaluru, India</p>
          <h1>Priyanshu<br /><span>Patel</span><b aria-hidden>_</b></h1>
          <p>{target}</p>
        </div>
        <nav className="pocket-nav" aria-label="Desktop panels">
          {["Profile", "Projects"].map(label => (
            <button key={label} aria-pressed={label === pane} onClick={() => setPane(label)}>{label}</button>
          ))}
          <button onClick={() => nav("assistant")}><Bot size={17} /> Ask AI</button>
        </nav>
        <DesktopPanel id="readme" title="README.txt" icon={FileText}>
          <div className="readme-body">
            <p>{readme}</p>
            <a className="readme-impact" href="#digit">
              <span><strong>2 lakh+</strong> transactions per month</span>
              <span><strong>80+</strong> UAT test cases</span>
              <ChevronRight size={17} />
            </a>
            <div className="readme-actions">
              <a href="#recruiter"><Eye size={17} /> Recruiter view</a>
              <a href={cv} download><Download size={16} /> Download CV</a>
            </div>
          </div>
        </DesktopPanel>
        <DesktopPanel id="awards" title="Achievements" icon={Trophy}>
          <nav className="award-links" aria-label="Achievements">
            <a href="#digit"><Trophy color={C.amber} size={19} /> Tech Titan Award <span>Digit Life Insurance</span><ChevronRight size={16} /></a>
            <a href="#builder/lifeadmin-os"><SwiggyBuildersIcon /> Swiggy Builders Club <span>Member</span><ChevronRight size={16} /></a>
            <a href="#digit"><Briefcase color={C.cyan} size={18} /> EY Young Leaders <span>Finalist · 2024</span><ChevronRight size={16} /></a>
          </nav>
        </DesktopPanel>
      </div>
      <div className="workspace-right">
        <DesktopPanel id="explorer" title="Project Explorer" icon={FolderOpen}
          tools={<>
            <span className="explorer-index">0{selection + 1} / 0{builderProjects.length}</span>
            <button aria-label="Previous project" title="Previous project" onClick={() => wrap(selection - 1)}><ChevronLeft size={18} /></button>
            <button aria-label="Next project" title="Next project" onClick={() => wrap(selection + 1)}><ChevronRight size={18} /></button>
          </>}>
          <div className="explorer-body" onKeyDown={e => {
            if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
              e.preventDefault();
              wrap(selection + (e.key === "ArrowLeft" ? -1 : 1));
            }
          }}>
            <nav aria-label="Select project" className="explorer-files">
              {builderProjects.map((pr, i) => (
                <button key={pr.slug} onClick={() => select(i)} aria-pressed={selection === i}
                  style={{ color: pr.color }}><pr.icon size={17} /><span>{pr.title}</span></button>
              ))}
            </nav>
            <a href={path} className={"explorer-image art-" + project.slug} aria-label={"Explore " + project.title}
              onTouchStart={e => { startX.current = e.touches[0].clientX; }}
              onTouchEnd={e => {
                if (startX.current === null) return;
                const delta = e.changedTouches[0].clientX - startX.current;
                if (Math.abs(delta) > 56) wrap(selection + (delta < 0 ? 1 : -1));
                startX.current = null;
              }}>
              {project.images.slice(0, 2).map(shot => (
                <Image key={shot.src} src={"/retro/builds/" + shot.src + ".webp"} alt={shot.alt}
                  width={shot.width} height={shot.height} unoptimized draggable={false} />
              ))}
            </a>
            <div className="explorer-summary" aria-live="polite" aria-atomic="true">
              <h2 className="flex items-center gap-2" style={{ color: project.color }}>
                {project.title}
                {project.slug === "lifeadmin-os" && <SwiggyBuildersIcon />}
              </h2>
              <p>{project.label}</p>
            </div>
            <footer>
              <a href={path}>View case study <ChevronRight size={17} /></a>
              {project.repo ? <a href={project.repo} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a> :
                <span>Private repository</span>}
            </footer>
          </div>
        </DesktopPanel>
        <PixelGuide project={project.title} slug={project.slug} />
      </div>
    </main>
  );
}

function HomeScreen({ nav }: { nav: (id: Screen) => void }) {
  const reduced = useReducedMotion();
  return (
    <div className="desk-landing">
      <div className="desk-intro">
        <div className="desk-name">
          <p className="desk-hello">Hello, I’m</p>
          <h1>
            Priyanshu
            <br />
            <span>Patel</span>
            <b aria-hidden>_</b>
          </h1>
        </div>
        <div className="desk-copy">
          <h2>
            {target}
          </h2>
          <p>
            I’m an {digit.role} at <strong>{digit.co}</strong>. I built an AI agent to investigate production issues. Outside work, I build tools for everyday decisions.
          </p>
          <a href="#builder/lifeadmin-os" className="club-line">
            <SwiggyBuildersMember /> <ChevronRight size={16} />
          </a>
          <div className="desk-actions">
            <button onClick={() => nav("builder")}>
              <FolderOpen size={18} />
              View projects
            </button>
            <a href={cv} download>
              <Download size={17} />
              Download CV
            </a>
          </div>
        </div>
        <motion.button
          className="desk-machine"
          onClick={() => nav("assistant")}
          aria-label="Ask the portfolio assistant"
          title="Ask the portfolio assistant"
          whileHover={reduced ? {} : { scale: 1.015 }}
          whileTap={reduced ? {} : { scale: 0.97 }}
        >
          <Image
            src="/retro/study.webp"
            width={1402}
            height={1122}
            unoptimized
            priority
            alt="My pixel-art workspace overlooking Bengaluru at dusk"
          />
          <i aria-hidden />
          <i aria-hidden />
          <i aria-hidden />
          <span className="machine-chat"><Bot size={17} /> Ask AI <ChevronRight size={15} /></span>
        </motion.button>
      </div>
      <nav className="desk-shelf" aria-label="Project shortcuts">
        {builderProjects.map((pr, index) => (
          <motion.a
            key={pr.slug}
            href={"#builder/" + pr.slug}
            title={pr.label}
            style={{ color: pr.color }}
            initial={reduced ? false : { y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.08 + index * 0.05, duration: 0.2 }}
          >
            <span className="desk-folder" aria-hidden><pr.icon size={22} /></span>
            <span>{pr.title}</span>
          </motion.a>
        ))}
      </nav>
      <button
        className="desk-impact"
        onClick={() => nav("digit")}
        aria-label="View experience and impact at Digit Life Insurance"
      >
        <span>
          <strong>₹1,500+ Cr</strong>Premium portfolio
        </span>
        <span>
          <strong>80+</strong>UAT test cases
        </span>
        <span>
          <strong>10+</strong>Policy rules automated
        </span>
        <span>
          <Trophy size={26} />
          <span>
            <strong>Tech Titan</strong>Digit Life Award
          </span>
        </span>
      </button>
    </div>
  );
}

function AboutScreen() {
  return (
    <div>
      <Cmd text="about me" />
      <div className="mt-4 flex flex-col gap-4 sm:gap-6 md:flex-row">
        <div className="shrink-0 space-y-4 md:w-52 lg:w-56">
          <div className="p-3" style={{ border: `1px solid ${C.border}`, background: C.bg }}>
            <Image className="profile-view" alt="Illustrated Bengaluru skyline at sunset" src="/retro/bengaluru.webp" width={440} height={248}/>
            <p className="mt-3 text-sm" style={{ color: C.green }}>&gt;_ me.txt</p>
            <p className="text-sm">MBA Finance + B.Tech CSE</p>
            <p className="text-sm" style={{ color:C.textDim }}>Bengaluru, India</p>
          </div>
          <div className="p-3" style={{ border: `1px solid ${C.border}` }}>
            <p className="mb-2 font-[family-name:var(--font-pixel)] text-[10px] uppercase tracking-widest sm:text-xs" style={{ color: C.textDim }}>Interests</p>
            <div className="grid grid-cols-2 gap-1.5">
              {[{ icon: Gamepad2, label: "Gaming" }, { icon: Dumbbell, label: "Working Out" }, { icon: Pencil, label: "Sketching" }, { icon: Terminal, label: "Building side projects" }].map(f => (
                <div key={f.label} className="flex flex-col items-center gap-1 p-2" style={{ border: `1px solid ${C.borderLight}`, background: C.bg }}>
                  <f.icon size={18} style={{ color: C.purple }} />
                  <span className="text-center text-[10px] sm:text-xs" style={{ color: C.textDim }}>{f.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="font-[family-name:var(--font-pixel)] text-lg sm:text-xl lg:text-2xl" style={{ color: C.text, textShadow: `0 0 20px rgba(232,114,154,0.15)` }}>Who am I?</h2>
          <div className="mt-3 space-y-3 text-sm leading-relaxed sm:mt-4 sm:text-base lg:text-lg" style={{ color: C.textMuted }}>
            <p>I’m drawn to the moment when someone has enough information to make a decision. When I compare rides, for example, I want to know what I gain by spending ₹9 more.</p>
            <p>That question shaped <a className="text-cyan-200 underline" href="#builder/ridecompare">RideCompare</a>. I wanted the choice between a cheaper ride and a faster one to be visible without opening four apps.</p>
            <p>I’m moving into product management because I want to work on both sides of that choice: deciding what to build and finding out whether it helped.</p>
            <a className="club-line" href="#digit/triage">How I investigate a failed policy transaction <ChevronRight size={16} /></a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══ DIGIT.EXE — Professional Career ═══════════════════ */

function CaseStudy({ sections, color }: { sections: string[][]; color: string }) {
  return (
    <div className="use-cases">
      {sections.map(([title, example]) => (
        <section key={title}>
          <h2 style={{ color }}>{title}</h2>
          <p>{example}</p>
        </section>
      ))}
    </div>
  );
}

function TriageScreen() {
  return (
    <>
      <nav className="file-top" aria-label="Experience">
        <a href="#digit"><ArrowLeft size={18} /> Experience</a>
        <a href="#builder/ridecompare">RideCompare <ChevronRight size={18} /></a>
      </nav>
      <article className="project-story" style={{ borderTopColor: C.cyan }}>
        <header><h1 style={{ color: C.cyan }}><Bot size={24} /> Production issue triage</h1></header>
        <p className="story-intro my-5">Digit Life Insurance · Group Life · Internal AI agent</p>
        <CaseStudy sections={triageStudy} color={C.cyan} />
        <p className="story-stack"><strong>What I’d measure</strong> Median time to a verified cause for similar issues, with and without the agent. I’d also check how often engineers had to reopen a case.</p>
      </article>
    </>
  );
}

function DigitScreen() {
  return (
    <div>
      <div className="flex items-center gap-3">
        <Briefcase size={18} style={{ color: C.cyan }} />
        <Cmd text="professional career" />
      </div>

      <h2 className="mt-4 font-[family-name:var(--font-pixel)] text-base sm:text-lg lg:text-xl" style={{ color: C.text }}>Work Experience</h2>
      <div className="mt-3 space-y-3">
        <article className="digit-role" aria-label={`${digit.role} at ${digit.co}`}>
          <header>
            <h3>{digit.role} · {digit.co}</h3>
            <span><Trophy size={16} />{digit.award}</span>
          </header>
          <p className="digit-dates">{digit.period} · {digit.loc}<br />{work.joined}</p>
          <p>{digit.scope}</p>
          <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-cyan-200">
            <li>{digit.planning}</li>
            <li>{digit.requirements}</li>
            <li>{digit.analysis}</li>
            <li>{digit.triage} <a href="#digit/triage" className="text-cyan-200 underline">Read the triage case study</a></li>
          </ul>
          <div className="digit-results">
            <section><h4><Workflow size={17} /> Policy automation</h4><p>{digit.automation}</p></section>
            <section><h4><BadgeCheck size={17} /> Release quality</h4><p>{digit.testing}</p></section>
          </div>
          <p className="text-sm text-zinc-300">Group Life team results, separate from the triage agent. Baseline counts and measurement periods are unavailable.</p>
        </article>

        {/* Other roles — compact format */}
        {internships.map((j, i) => (
          <motion.div key={j.co} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: (i + 1) * 0.07 }} className="p-3 sm:p-4" style={{ border: `1px solid ${C.border}`, background: C.bg }}>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <span className="text-base font-bold sm:text-lg" style={{ color: C.text }}>{j.role}</span>
                <span className="text-base sm:text-lg" style={{ color: C.textDim }}> — {j.co}</span>
              </div>
              <span className="text-xs sm:text-sm" style={{ color: C.textDim }}>{j.period} · {j.loc}</span>
            </div>
            <ul className="mt-2 space-y-1">
              {j.bullets.map(b => <li key={b} className="text-sm leading-relaxed sm:text-base" style={{ color: C.textMuted }}>▸ {b}</li>)}
            </ul>
          </motion.div>
        ))}
      </div>

      <p className="mb-2 mt-5 font-[family-name:var(--font-pixel)] text-[10px] uppercase tracking-widest sm:text-xs" style={{ color: C.pink }}>Education</p>
      <p className="text-sm">MPSTME, Mumbai · 2025</p>
      <ul className="mt-1 text-sm" style={{ color: C.textMuted }}>
        {education.map(degree => <li key={degree}>{degree} · 3.56/4.00</li>)}
      </ul>

      <p className="mb-2 mt-4 font-[family-name:var(--font-pixel)] text-[10px] uppercase tracking-widest sm:text-xs" style={{ color: C.amber }}>Certifications</p>
      <div className="grid gap-1.5 sm:grid-cols-2">
        {certs.map(c => <div key={c} className="px-2 py-1.5 text-xs sm:px-3 sm:py-2 sm:text-sm" style={{ border: `1px solid ${C.borderLight}`, background: C.bg, color: C.textMuted }}>▪ {c}</div>)}
      </div>

      {/* Awards & Recognition */}
      <p className="mb-2 mt-5 font-[family-name:var(--font-pixel)] text-[10px] uppercase tracking-widest sm:text-xs" style={{ color: C.amber }}>Awards &amp; Recognition</p>
      <div className="grid gap-2 sm:grid-cols-2 sm:gap-3">
        <div className="flex items-start gap-3 p-3 sm:p-4" style={{ border: `1px solid rgba(245,177,76,0.25)`, background: `linear-gradient(135deg, rgba(245,177,76,0.08), rgba(245,177,76,0.02))`, boxShadow: `0 0 24px rgba(245,177,76,0.08)` }}>
          <Trophy size={22} className="mt-0.5 shrink-0" style={{ color: C.amber }} />
          <div>
            <p className="font-[family-name:var(--font-pixel)] text-[10px] sm:text-xs" style={{ color: C.amber }}>TECH TITAN AWARD</p>
            <p className="mt-1 text-sm sm:text-base" style={{ color: C.textMuted }}>Digit Life Insurance</p>
            <p className="text-xs sm:text-sm" style={{ color: C.textDim }}>Recognition for technical excellence and impact as a Business Analyst</p>
          </div>
        </div>
        <div className="flex items-start gap-3 p-3 sm:p-4" style={{ border: `1px solid rgba(107,197,232,0.2)`, background: `rgba(107,197,232,0.04)` }}>
          <Trophy size={22} className="mt-0.5 shrink-0" style={{ color: C.cyan }} />
          <div>
            <p className="font-[family-name:var(--font-pixel)] text-[10px] sm:text-xs" style={{ color: C.cyan }}>EY YOUNG LEADERS FINALIST</p>
            <p className="mt-1 text-sm sm:text-base" style={{ color: C.textMuted }}>EY Young Leader&apos;s Business Case Study Competition 2024</p>
            <p className="text-xs sm:text-sm" style={{ color: C.textDim }}>National-level business case competition</p>
          </div>
        </div>
      </div>

      <a href="#builder/lifeadmin-os" className="club-line">
        <SwiggyBuildersIcon size={21} /> I was accepted into Swiggy Builders Club
        <ChevronRight size={17} />
      </a>
      {/* Career Timeline */}
      <p className="mb-2 mt-5 font-[family-name:var(--font-pixel)] text-[10px] uppercase tracking-widest sm:text-xs" style={{ color: C.green }}>Career Timeline</p>
      <div className="p-3 sm:p-4" style={{ border: `1px solid ${C.border}`, background: C.bg }}>
        <div className="relative space-y-4 pl-5" style={{ borderLeft: `1px solid rgba(139,231,139,0.25)` }}>
          {[
            ...digitTimeline.map((entry, index) => ({ ...entry, color: index === 0 ? C.green : C.cyan })),
            { year: "2025", title: "MBA + B.Tech · MPSTME, Mumbai", note: "Finance, business analytics and computer science", color: C.purple },
            { year: "2024", title: "Finance & Accounting Intern — BHEL", note: "Oracle ERP · MIS dashboards · EY Young Leaders Finalist", color: C.cyan },
            { year: "2023", title: "Deep Learning Intern — MANIT Bhopal", note: "CNN cancer diagnosis · ~89% accuracy", color: C.pink },
          ].map((t, index) => (
            <div key={t.title} className="relative">
              <span className="absolute -left-[26px] top-1.5 h-2.5 w-2.5 rounded-full" style={{ background: t.color, boxShadow: index === 0 ? `0 0 8px ${t.color}` : "none" }} />
              <p className="text-xs sm:text-sm" style={{ color: t.color }}>{t.year}</p>
              <p className="text-sm font-bold sm:text-base" style={{ color: C.textMuted }}>{t.title}</p>
              <p className="text-xs sm:text-sm" style={{ color: C.textDim }}>{t.note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══ BUILDER.EXE — Personal Projects ═══════════════════ */

function BuildGallery({ project }: { project: (typeof builderProjects)[number] }) {
  const viewer = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const { images, slug } = project;
  const current = images[index];
  const touchStart = useRef<number | null>(null);
  function move(by: number) {
    setIndex((previous) => (previous + by + images.length) % images.length);
  }

  return (
    <>
      <div className={"build-gallery gallery-" + slug + (project.mobile ? " mobile-builds" : "")}>
        {images.map((shot, i) => (
          <button
            key={shot.src}
            className="file-full"
            aria-label={"Enlarge " + shot.alt}
            onClick={() => {
              setIndex(i);
              viewer.current?.showModal();
            }}
          >
            <Image
              alt={shot.alt}
              src={"/retro/builds/" + shot.src + ".webp"}
              width={shot.width}
              height={shot.height}
              unoptimized
            />
            <span>{shot.alt} <Maximize2 size={14} /></span>
          </button>
        ))}
      </div>
      <dialog
        className="build-viewer"
        aria-label={project.title + " screenshots"}
        ref={viewer}
        onTouchStart={(e) => { touchStart.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (touchStart.current === null) return;
          const delta = e.changedTouches[0].clientX - touchStart.current;
          if (Math.abs(delta) > 56) move(delta > 0 ? -1 : 1);
          touchStart.current = null;
        }}
        onClick={(e) => { if (e.target === e.currentTarget) viewer.current?.close(); }}
        onKeyDown={(e) => {
          e.stopPropagation();
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
      >
        <div className="viewer-bar">
          <span>{project.title}</span>
          {images.length > 1 && (
            <>
              <button onClick={() => move(-1)} aria-label="Previous screenshot"><ChevronLeft size={18} /></button>
              {index + 1}/{images.length}
              <button onClick={() => move(1)} aria-label="Next screenshot"><ChevronRight size={18} /></button>
            </>
          )}
          <a href={"/retro/builds/" + current.src + ".webp"} target="_blank" rel="noreferrer"
            title="Open original size" aria-label="Open original size"><ExternalLink size={17} /></a>
          <button onClick={() => viewer.current?.close()} aria-label="Close screenshot"><X size={18} /></button>
        </div>
        <Image
          alt={current.alt}
          src={"/retro/builds/" + current.src + ".webp"}
          width={current.width}
          height={current.height}
          unoptimized
        />
        <p aria-live="polite">{current.alt}</p>
      </dialog>
    </>
  );
}

const chapters = [
  { id: "overview", label: "Overview", icon: Eye },
  { id: "flow", label: "How it works", icon: Workflow },
  { id: "decisions", label: "Decisions", icon: Target },
];

function projectPath(slug: string, chapter: string) {
  return "builder/" + slug + (chapter === "overview" ? "" : "/" + chapter);
}

function BuilderScreen({ selected, chapter }: { selected: number | null; chapter: string }) {
  if (selected === null)
    return (
      <section>
        <Cmd text="personal projects" />
        <p className="mt-2 text-sm" style={{ color: C.textDim }}>
          I built these outside work. I captured the screens from my builds and used sample data for personal details.
        </p>
        <div className="project-files">
          {builderProjects.map((pr) => (
            <article key={pr.slug} className={"project-file file-" + pr.slug} style={{ color: pr.color }}>
            <a href={"#builder/" + pr.slug} className="project-link">
              <span className="file-name">
                <pr.icon size={19} />
                {pr.title}
                {pr.slug === "lifeadmin-os" && <SwiggyBuildersIcon size={19} />}
                <ChevronRight size={18} />
              </span>
              <span className={"file-image" + (pr.mobile ? " file-phones" : "")}>
                {pr.images.slice(0, 2).map((shot) => (
                  <Image
                    key={shot.src}
                    alt={shot.alt}
                    width={shot.width}
                    height={shot.height}
                    src={"/retro/builds/" + shot.src + ".webp"}
                    unoptimized
                  />
                ))}
              </span>
              <span className="file-label">{pr.label}</span>
            </a>
            {pr.repo && <a className="file-repo" href={pr.repo} target="_blank" rel="noreferrer"
              aria-label={pr.title + " on GitHub"}><Github size={16} /> GitHub</a>}
            </article>
          ))}
        </div>
      </section>
    );

  const pr = builderProjects[selected];
  const next = builderProjects[(selected + 1) % builderProjects.length];
  const following = chapters[chapters.findIndex(item => item.id === chapter) + 1];
  const stack = <p className="story-stack"><strong>Tech stack</strong> {pr.stack.join(" · ")}</p>;

  return (
    <>
      <nav className="file-top" aria-label="Projects">
        <a href="#builder"><ArrowLeft size={18} /> All projects</a>
        <a href={"#builder/" + next.slug}>Next project <ChevronRight size={18} /></a>
      </nav>
      <article className="project-story" style={{ borderTopColor: pr.color }}>
        <header>
          <h1 style={{ color: pr.color }}><pr.icon size={24} /> {pr.title}</h1>
          {pr.slug === "lifeadmin-os" && <SwiggyBuildersMember />}
          {pr.repo && <a href={pr.repo} target="_blank" rel="noreferrer">
            <Github size={17} /> GitHub <ExternalLink size={14} />
          </a>}
        </header>
        <nav className="story-nav" aria-label={pr.title + " case study"}>
          {chapters.map(item => (
            <a key={item.id} href={"#" + projectPath(pr.slug, item.id)}
              aria-current={chapter === item.id ? "page" : undefined}
              style={chapter === item.id ? { color: pr.color } : undefined}>
              <item.icon aria-hidden size={16} /> {item.label}
            </a>
          ))}
        </nav>
        <motion.div key={pr.slug + chapter} initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.18 }}>
          {chapter === "overview" && (
            <>
              <p className="story-intro">{pr.summary}</p>
              <div className="story-proof">
                <BuildGallery project={pr} />
                <section className="story-evidence" style={{ borderColor: pr.color }}>
                  <h2 style={{ color: pr.color }}>{pr.highlight}</h2>
                  <p>{pr.evidence}</p>
                  {pr.slug === "ridecompare" && (
                    <details className="mt-3">
                      <summary className="cursor-pointer text-cyan-200">How I checked the fares</summary>
                      <p className="mt-2">I compared the original estimate with the fare entered on each of 29 booking reports from 25 requests. I counted each report once. The export doesn’t confirm whether the rider switched providers.</p>
                      <p className="mt-2">Using a wider tolerance, 14 of 29 estimates were within 10% of the reported fare. I used these reports to revise pricing, so I need fresh trips to judge the change.</p>
                    </details>
                  )}
                  {pr.slug === "memory-router" && (
                    <details className="mt-3">
                      <summary className="cursor-pointer text-cyan-200">How I counted tokens</summary>
                      <p className="my-2">I used the default offline benchmark with cl100k_base plus four tokens per message. It reports increases as 0% saved. The counts compare prompts, not API bills or answer quality.</p>
                      <a href="/retro/ridecompare-context.json" download className="inline-flex items-center gap-2 text-cyan-200 underline"><Download size={16} /> Download sample inputs</a>
                      <code className="block mt-2 text-sm">memory-router benchmark --no-run --cases ridecompare-context.json</code>
                    </details>
                  )}
                </section>
              </div>
              <CaseStudy sections={pr.useCases} color={pr.color} />
              {stack}
            </>
          )}
          {chapter === "flow" && (
            <section className="story-flow">
              <h2 style={{ color: pr.color }}>{pr.walkthrough}</h2>
              <ol>
                {pr.steps.map(([title, body], index) => (
                  <li key={title}>
                    <span aria-hidden style={{ color: pr.color }}>{String(index + 1).padStart(2, "0")}</span>
                    <div><h3>{title}</h3><p>{body}</p></div>
                  </li>
                ))}
              </ol>
              {stack}
              {pr.flagship && <MemoryRouterArchitecture />}
            </section>
          )}
          {chapter === "decisions" && (
            <div className="story-decision">
              {[[pr.decision, pr.tradeoff], [pr.edgeCase, pr.recovery],
                ["What I tested", pr.validation], ["What I’d measure next", pr.measure]].map(([title, body]) => (
                <section key={title}><h2 style={{ color: pr.color }}>{title}</h2><p>{body}</p></section>
              ))}
            </div>
          )}
        </motion.div>
        <footer>
          <a href={following ? "#" + projectPath(pr.slug, following.id) : "#builder/" + next.slug}>
            {following?.label ?? "Next: " + next.title} <ChevronRight size={17} />
          </a>
        </footer>
      </article>
    </>
  );
}

/* ═══ MEMORY ROUTER ARCHITECTURE ════════════════════════ */

function MemoryRouterArchitecture() {
  const stages = [
    { label: "QUERY", desc: "User prompt arrives", color: C.text },
    { label: "CLASSIFY", desc: "Category detection", color: C.cyan },
    { label: "RETRIEVE", desc: "SQLite + FTS5 memory search", color: C.green },
    { label: "ASSEMBLE", desc: "Compact context window", color: C.amber },
    { label: "ROUTE", desc: "Local-first provider selection", color: C.purple },
  ];
  return (
    <div className="p-3 sm:p-4" style={{ borderTop: `1px solid ${C.border}`, background: C.surfaceAlt }}>
      <p className="mb-3 font-[family-name:var(--font-pixel)] text-[10px] sm:text-xs" style={{ color: C.cyan }}>▶ ARCHITECTURE — how a query flows</p>
      <div className="flex flex-col gap-1 sm:flex-row sm:items-stretch sm:gap-0">
        {stages.map((s, i) => (
          <div key={s.label} className="flex items-center gap-1 sm:flex-1 sm:gap-0">
            <div className="flex-1 p-2 text-center" style={{ border: `1px solid ${C.borderLight}`, background: C.bg }}>
              <p className="font-[family-name:var(--font-pixel)] text-[9px] sm:text-[10px]" style={{ color: s.color }}>{s.label}</p>
              <p className="mt-0.5 text-[10px] leading-snug sm:text-xs" style={{ color: C.textDim }}>{s.desc}</p>
            </div>
            {i < stages.length - 1 && (
              <span className="shrink-0 px-1 text-center" style={{ color: C.green }} aria-hidden="true">
                <span className="hidden sm:inline">→</span>
                <span className="sm:hidden">↓</span>
              </span>
            )}
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs sm:text-sm" style={{ color: C.textDim }}>
        Local-first by default: memories never leave the machine unless a cloud provider is explicitly selected. The extra context can add tokens to short prompts.
      </p>
    </div>
  );
}

/* ═══ SKILLS ═════════════════════════════════════════════ */

function SkillsScreen() {
  return (
    <div>
      <Cmd text="skills &amp; tools" />

      {/* Grouped skill categories */}
      <div className="mt-4 grid gap-3 sm:gap-4 md:grid-cols-3">
        {skillCategories.map((cat, ci) => (
          <motion.div key={cat.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: ci * 0.08 }}
            className="p-3 sm:p-4" style={{ border: `1px solid ${C.border}`, background: C.bg, borderTopWidth: 2, borderTopColor: cat.color }}>
            <div className="mb-3 flex items-center gap-2">
              <cat.icon size={14} style={{ color: cat.color }} />
              <p className="font-[family-name:var(--font-pixel)] text-[10px] uppercase tracking-widest sm:text-xs" style={{ color: cat.color }}>{cat.label}</p>
            </div>
            <div className="space-y-2 sm:space-y-2.5">
              {cat.skills.map((s, i) => (
                <div key={s.name}>
                  <div className="mb-0.5 flex items-center justify-between">
                    <p className="text-sm sm:text-base" style={{ color: C.textMuted }}>{s.name}</p>
                    <p className="text-xs sm:text-sm" style={{ color: C.textDim }}>{s.pct}%</p>
                  </div>
                  <div className="h-2.5 sm:h-3" role="progressbar" aria-valuenow={s.pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${s.name}: ${s.pct}%`} style={{ background: `rgba(245,241,232,0.04)` }}>
                    <motion.div initial={{ width: 0 }} animate={{ width: `${s.pct}%` }} transition={{ duration: 0.6, delay: ci * 0.1 + i * 0.04 }} className="h-full"
                      style={{ backgroundImage: `repeating-linear-gradient(90deg, ${cat.color}73 0 7px, transparent 7px 10px)` }} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Tools grid */}
      <div className="mt-4">
        <div className="p-3 sm:p-4" style={{ border: `1px solid ${C.border}`, background: C.bg }}>
          <p className="mb-3 font-[family-name:var(--font-pixel)] text-[10px] uppercase tracking-widest sm:text-xs" style={{ color: C.pink }}>Technical Toolbox</p>
          <div className="skills-toolbox grid grid-cols-2 gap-1.5 sm:gap-2">
            {tools.map((tool, i) => (
              <motion.div key={tool.name} initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.03 }}
                className="flex flex-col items-center gap-1 px-1 py-2 transition hover:opacity-80 sm:gap-1.5 sm:py-2.5" style={{ border: `1px solid ${C.borderLight}`, background: C.surfaceAlt }}>
                <tool.icon size={20} style={{ color: tool.color }} />
                <span className="text-center text-xs" style={{ color: C.textMuted }}>{tool.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Currently learning */}
      <div className="mt-4 p-2 sm:p-3" style={{ border: `1px solid ${C.border}`, background: C.bg }}>
        <p className="font-[family-name:var(--font-pixel)] text-[10px] uppercase tracking-widest sm:text-xs" style={{ color: C.amber }}>Currently Learning...</p>
        <div className="mt-2 flex items-center gap-2 sm:gap-3">
          <span className="text-xs sm:text-sm" style={{ color: C.green, opacity: 0.5 }}>C:\&gt;</span>
          <div className="min-w-0 flex-1">
            <p className="text-xs sm:text-sm" style={{ color: C.textMuted }}>Agentic AI, product analytics, and AI-native product design</p>
            <div className="mt-1 h-2.5 sm:h-3" style={{ background: `rgba(245,241,232,0.04)` }}>
              <motion.div initial={{ width: 0 }} animate={{ width: "60%" }} transition={{ duration: 1.2 }}
                className="h-full" style={{ backgroundImage: `repeating-linear-gradient(90deg, ${C.pink} 0 6px, transparent 6px 9px)` }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══ AI PORTFOLIO ASSISTANT ════════════════════════════ */

const assistantKB: { match: RegExp; answer: string[] }[] = [
  {
    match: /triage|production (?:issues?|incidents?|failures?)|dynatrace|bitbucket|root cause/i,
    answer: [digit.triage, digit.investigation, triageResult, "[source: digit.exe → triage]"],
  },
  {
    match: /target role|moving into|product management|looking for|next role/i,
    answer: [target + ". I’m looking for product roles where I can test decisions against real user outcomes.", "[source: about.exe]"],
  },
  ...builderProjects.map(pr => ({
    match: pr.match,
    answer: [
      ...(pr.slug === "lifeadmin-os" ? ["I was accepted into Swiggy Builders Club."] : []),
      pr.summary,
      ...(pr.slug === "ridecompare" ? [rideResult] : pr.useCases.map(([, example]) => example)),
      pr.evidence,
      "Stack: " + pr.stack.join(", "),
      ...(pr.repo ? [pr.repo] : []),
    ],
  })),
  {
    match: /claude\s*code|\bcodex\b|ai (?:coding )?tools/i,
    answer: [
      "I use Claude Code and Codex for AI-assisted development on my own projects.",
      "[source: skills.exe]",
    ],
  },
  {
    match: /who (?:are|is)|about (?:you\b|yourself|priyanshu)|introduce|summary|^priyanshu/i,
    answer: [
      `I’m an ${digit.role} at ${digit.co} in ${digit.loc} (${digit.period}).`,
      "I hold an MBA in Finance & Business Analytics and a B.Tech in CSE from MPSTME, Mumbai.",
      digit.scope,
      "Outside work, I build AI tools and consumer apps.",
      "I received the Tech Titan Award at Digit Life Insurance and joined Swiggy Builders Club.",
      "[source: about.exe, digit.exe]",
    ],
  },
  {
    match: /impact|outcome|achiev|result|metric|deliver/i,
    answer: [
      "Our team’s results at Digit Life Insurance:",
      digit.automation,
      digit.testing,
      digit.scope,
      "I received the Tech Titan Award at Digit Life Insurance.",
      "[source: digit.exe → outcomes]",
    ],
  },
  {
    match: /skill|sql|api|python|technical|tool/i,
    answer: [
      "Core skills, grouped:",
      "  ▸ Business Analysis: Requirements & BRD/SRS, GAP Analysis, User Stories, UAT",
      "  ▸ Product & Delivery: Agile/Scrum, Stakeholder Management, Cross-functional Execution",
      "  ▸ Data & Technical: SQL, API Integration & Contracts, Python, Workflow Automation",
      "  ▸ Tools: " + tools.map(tool => tool.name).join(", ") + ", Camunda",
      "[source: skills.exe]",
    ],
  },
  {
    match: /experience|work|digit|job|role|insurance|associate manager|position|title/i,
    answer: [
      `${digit.role} at ${digit.co} (${digit.period}, ${digit.loc}).`,
      work.joined,
      digit.scope,
      digit.triage,
      digit.planning,
      digit.requirements,
      digit.analysis,
      digit.automation,
      digit.testing,
      "Earlier: Finance & Accounting Intern at BHEL (Oracle ERP), Deep Learning Intern at MANIT (CNN cancer diagnosis, ~89% accuracy).",
      "[source: digit.exe]",
    ],
  },
  {
    match: /award|recognition|titan|\bey\b|honor/i,
    answer: [
      "Awards & Recognition:",
      "  ▸ Tech Titan Award at Digit Life Insurance",
      "  ▸ I was accepted into Swiggy Builders Club.",
      "  ▸ Finalist — EY Young Leader's Business Case Study Competition 2024",
      "[source: digit.exe → awards]",
    ],
  },
  {
    match: /education|degree|mba|b\.?tech|college|study/i,
    answer: [
      "Education:",
      ...education.map(degree => "  ▸ " + degree + " · MPSTME, Mumbai (2025) · 3.56/4.00"),
      "Certifications: NISM VIII (Equity Derivatives), NISM XV (Research Analyst), FMVA, Business Process Modelling.",
      "[source: digit.exe → education]",
    ],
  },
  {
    match: /project|build|side|independent/i,
    answer: [
      "My personal projects:",
      ...builderProjects.map(pr => pr.title + ": " + pr.label),
      "[source: builder.exe]",
    ],
  },
  {
    match: /contact|email|hire|reach|linkedin|github/i,
    answer: [
      "Reach me:",
      "  ▸ Email: itsmepriyanshu36@gmail.com",
      "  ▸ LinkedIn: /in/priyanshu-patel-069331200/",
      "  ▸ GitHub: /zucc12309",
      "I’m open to opportunities in business analysis, product, and technology.",
      "[source: contact.exe]",
    ],
  },
];

function AssistantScreen({ topic }: { topic?: string }) {
  const focus = builderProjects.find(pr => pr.slug === topic);
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<{ text: string; color?: string; isUser?: boolean }[]>(focus ? [
    { text: "What did you build with " + focus.title + "?", isUser: true },
    { text: focus.summary, color: C.green },
    { text: focus.evidence, color: C.textMuted },
    { text: "" },
  ] : [
    { text: "Hello! Ask about my experience, skills or projects.", color: C.purple },
    { text: "Try “What is Memory Router?”", color: C.textDim },
    { text: "" },
  ]);
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [lines]);

  const ask = useCallback((raw: string) => {
    const q = raw.trim();
    if (!q || busy) return;
    setLines(p => [...p, { text: q, isUser: true }]);
    setInput("");
    setBusy(true);
    const hit = assistantKB.find(k => k.match.test(q));
    const rows = hit
      ? hit.answer
      : [
          "I can answer questions about my experience, impact, skills, projects, awards, education, and contact info.",
          'Try: "What impact have you delivered?" or "What is Memory Router?"',
        ];
    let i = 0;
    const next = () => {
      if (i < rows.length) {
        const row = rows[i];
        const isSource = row.startsWith("[source:");
        setLines(p => [...p, { text: row, color: isSource ? C.textDim : row.startsWith("  ▸") ? C.textMuted : C.green }]);
        i++;
        setTimeout(next, 90 + Math.random() * 70);
      } else {
        setLines(p => [...p, { text: "" }]);
        setBusy(false);
      }
    };
    setTimeout(next, 250);
  }, [busy]);

  const suggestions = [
    "Tell me about Priyanshu",
    "How does your triage agent work?",
    "What business impact has he delivered?",
    "What is Memory Router?",
    "How does RideCompare work?",
    "What awards has he won?",
  ];

  return (
    <div>
      <div className="flex items-center gap-3">
        <MessageSquare size={18} style={{ color: C.purple }} />
        <Cmd text="ask the portfolio assistant" />
      </div>
      <p className="mt-2 text-sm sm:text-base" style={{ color: C.textDim }}>
        Answers come from a fixed set of portfolio and résumé entries.
        {focus && <a href={"#builder/" + focus.slug} className="ml-2 text-cyan-200 underline">{focus.title} case study</a>}
      </p>

      <div className="mt-4" style={{ border: `1px solid rgba(169,112,255,0.2)`, background: "#0a0e12" }}>
        <div className="flex items-center justify-between px-3 py-2" style={{ borderBottom: `1px solid ${C.border}` }}>
          <p className="font-[family-name:var(--font-pixel)] text-[10px] sm:text-xs" style={{ color: C.purple }}>▶ PORTFOLIO ASSISTANT</p>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full" style={{ background: busy ? C.amber : C.green }} />
            <span className="text-sm" style={{ color: C.textDim }}>{busy ? "thinking..." : "online"}</span>
          </div>
        </div>

        <div
          onClick={() => inputRef.current?.focus()}
          ref={scrollRef}
          className="h-64 cursor-text overflow-y-auto p-3 font-[family-name:var(--font-vt)] sm:h-80"
          style={{ background: C.bg }}
          aria-live="polite"
        >
          {lines.map((l, i) =>
            l.isUser ? (
              <p key={i} className="text-sm sm:text-lg"><span style={{ color: C.purple }}>you&gt;</span> <span style={{ color: C.text }}>{l.text}</span></p>
            ) : (
              <p key={i} className="text-sm leading-relaxed sm:text-lg" style={{ color: l.color || C.textMuted, minHeight: l.text ? undefined : "1.25em" }}>{l.text}</p>
            ),
          )}
          {!busy && (
            <div className="flex items-center text-sm sm:text-lg">
              <span className="shrink-0" style={{ color: C.purple }}>you&gt;&nbsp;</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && ask(input)}
                spellCheck={false}
                className="min-w-0 flex-1 bg-transparent outline-none"
                style={{ color: C.text, caretColor: C.purple }}
                aria-label="Ask the portfolio assistant"
              />
            </div>
          )}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5 sm:gap-2">
        {suggestions.map(s => (
          <button key={s} onClick={() => ask(s)} disabled={busy}
            className="px-2 py-1 text-xs transition hover:opacity-80 disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-400/60 sm:px-3 sm:py-1.5 sm:text-sm"
            style={{ border: `1px solid rgba(169,112,255,0.25)`, background: `rgba(169,112,255,0.06)`, color: C.textMuted }}>
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ═══ CONTACT ════════════════════════════════════════════ */

function ContactScreen() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) return;
    setStatus("sending");
    try {
      const res = await fetch("https://formsubmit.co/ajax/itsmepriyanshu36@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name: form.name, email: form.email, message: form.message }),
      });
      if (res.ok && String((await res.json()).success) === "true") { setStatus("sent"); setForm({ name: "", email: "", message: "" }); setTimeout(() => setStatus("idle"), 4000); }
      else { setStatus("error"); setTimeout(() => setStatus("idle"), 3000); }
    } catch { setStatus("error"); setTimeout(() => setStatus("idle"), 3000); }
  };

  const inputStyle = { border: `1px solid ${C.border}`, background: C.bg, color: C.textMuted };

  return (
    <div>
      <Cmd text="contact me" />
      <h2 className="mt-3 font-[family-name:var(--font-pixel)] text-lg sm:text-xl lg:text-2xl" style={{ color: C.text, textShadow: `0 0 20px rgba(169,112,255,0.15)` }}>Let&apos;s connect!</h2>
      <p className="mt-2 text-sm sm:text-base lg:text-lg" style={{ color: C.textDim }}>Open to opportunities in business analysis, product management, and technology. Whether it&apos;s a role, a collaboration, or just a conversation — I&apos;d love to hear from you.</p>
      <div className="mt-4 flex flex-col gap-4 sm:mt-5 sm:gap-6 md:flex-row">
        <div className="space-y-3 sm:space-y-4 md:w-72">
          {[
            { label: "EMAIL", value: "itsmepriyanshu36@gmail.com", Icon: Mail, color: C.pink, href: "mailto:itsmepriyanshu36@gmail.com" },
            { label: "LINKEDIN", value: "/in/priyanshu-patel-069331200/", Icon: Linkedin, color: "#0077B5", href: "https://www.linkedin.com/in/priyanshu-patel-069331200/" },
            { label: "GITHUB", value: "/zucc12309", Icon: Github, color: C.text, href: "https://github.com/zucc12309" },
          ].map(s => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-3 transition hover:opacity-80">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center sm:h-9 sm:w-9" style={{ border: `1px solid ${C.border}`, background: C.bg }}>
                <s.Icon size={16} style={{ color: s.color }} />
              </span>
              <div className="min-w-0">
                <p className="font-[family-name:var(--font-pixel)] text-[10px] uppercase tracking-widest sm:text-xs" style={{ color: C.textDim }}>{s.label}</p>
                <p className="text-xs sm:text-sm" style={{ color: C.textMuted }}>{s.value}</p>
              </div>
            </a>
          ))}
          <div className="pt-3" style={{ borderTop: `1px solid ${C.borderLight}` }}>
            <p className="text-xs sm:text-sm" style={{ color: C.textDim }}>Bengaluru, India</p>
          </div>
        </div>
        <div className="flex-1 p-3 sm:p-4" style={{ border: `1px solid ${C.border}`, background: C.bg }}>
          <p className="mb-3 text-center font-[family-name:var(--font-pixel)] text-[10px] sm:mb-4 sm:text-xs" style={{ color: C.textDim }}>SEND A MESSAGE  :)</p>
          <form className="space-y-2 sm:space-y-3" onSubmit={e=>{e.preventDefault();void handleSubmit()}}>
            <input type="text" required aria-label="Name" placeholder="NAME" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} className="w-full px-3 py-2 font-[family-name:var(--font-vt)] text-sm outline-none transition placeholder:opacity-30 focus:border-purple-400/30 sm:py-2.5 sm:text-base" style={inputStyle} />
            <input type="email" required aria-label="Email" placeholder="EMAIL" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} className="w-full px-3 py-2 font-[family-name:var(--font-vt)] text-sm outline-none transition placeholder:opacity-30 focus:border-purple-400/30 sm:py-2.5 sm:text-base" style={inputStyle} />
            <textarea required aria-label="Message" placeholder="MESSAGE" rows={4} value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))} className="w-full resize-none px-3 py-2 font-[family-name:var(--font-vt)] text-sm outline-none transition placeholder:opacity-30 focus:border-purple-400/30 sm:py-2.5 sm:text-base" style={inputStyle} />
            <button type="submit" disabled={status === "sending"} className="w-full py-2 font-[family-name:var(--font-pixel)] text-[10px] tracking-wider transition hover:opacity-80 disabled:opacity-50 sm:py-2.5 sm:text-xs"
              style={{ border: `1px solid rgba(169,112,255,0.25)`, background: `rgba(169,112,255,0.08)`, color: C.purple }}>
              {status === "sending" ? "SENDING..." : status === "sent" ? "✓ MESSAGE SENT!" : status === "error" ? "✕ RETRY" : "▶ SEND MESSAGE"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

/* ═══ RECRUITER MODE ════════════════════════════════════ */

function RecruiterMode({ exit, time, music }: { exit: () => void; time: string; music: MusicControls }) {
  const brief = useRef<HTMLElement>(null);
  useEffect(() => { brief.current?.focus({ preventScroll: true }); }, []);
  return (
    <main className="brief-window" tabIndex={-1} ref={brief} onKeyDown={(e) => { if (e.key === "Escape") exit(); }}>
      <header className="brief-toolbar">
        <FileText size={18} />
        <span>recruiter.exe</span>
        <button onClick={music.playing ? music.pause : music.start}
          aria-label={music.playing ? "Pause music" : "Play music"}
          title={music.playing ? "Pause music" : "Play music"}>
          {music.playing ? <Pause size={15} /> : <Play size={15} />}
        </button>
        <button aria-label={music.muted ? "Unmute" : "Mute"} title={music.muted ? "Unmute" : "Mute"} onClick={music.toggleMute}>
          {music.muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
        <button aria-label="Print overview" title="Print overview" onClick={() => window.print()}>
          <Printer size={16} />
        </button>
        <button onClick={exit} aria-label="Exit recruiter view"><ArrowLeft size={16} /> Desktop</button>
      </header>
      <div className="brief-page" tabIndex={0}>
        <article className="brief-paper">
          <div className="brief-heading">
            <Image src="/retro/workstation.webp" alt="" width={1254} height={1254} unoptimized />
            <div>
              <h1>Priyanshu Patel</h1>
              <p>{target}</p>
              <span><MapPin size={14} /> Bengaluru, India</span>
            </div>
            <a href={cv} download><Download size={17} /> Download CV</a>
          </div>
          <nav className="brief-contact" aria-label="Contact Priyanshu">
            <a href="mailto:itsmepriyanshu36@gmail.com"><Mail size={15} />itsmepriyanshu36@gmail.com</a>
            <a href="https://www.linkedin.com/in/priyanshu-patel-069331200/" target="_blank" rel="noreferrer">
              <Linkedin size={15} />LinkedIn
            </a>
            <a href="https://github.com/zucc12309" target="_blank" rel="noreferrer">
              <Github size={15} />GitHub
            </a>
            <span><Trophy size={16} /> Tech Titan Award</span>
          </nav>
          <dl className="brief-impact">
            {[
              ["₹1,500+ Cr", "Premium portfolio"],
              ["2 lakh+", "Monthly transactions"],
              ["10+", "Issuance rules"],
              ["80+", "UAT cases"],
              ["10–12", "Stakeholders"],
            ].map(([value, label]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <div className="brief-columns">
            <section>
              <h2><Briefcase /> Experience</h2>
              {[digit, ...internships].map((job, i) => (
                <div key={job.co} className="brief-job">
                  <h3>{job.role}</h3>
                  <div><strong>{job.co}</strong><time>{job.period}</time></div>
                  {i === 0 && <p>{work.joined}</p>}
                  {i === 0 ? (
                    <ul>
                      <li>I translate insurance requirements into API contracts, data checks and acceptance tests.</li>
                      <li>I built a <a className="underline" href="#digit/triage">production triage agent</a> to trace the gap between expected and actual policy behaviour.</li>
                      <li>My contributions to <a className="underline" href="#digit">policy automation and UAT</a> helped our team cut manual effort and post-release defects.</li>
                    </ul>
                  ) : (
                    <p>{i === 1
                      ? "I reconciled invoices in Oracle ERP and built Excel dashboards that improved reporting accuracy by about 15%."
                      : "I trained and evaluated a Python image classifier for cancer diagnosis. It reached about 89% accuracy on the study dataset."}</p>
                  )}
                </div>
              ))}
              <h2><Wrench /> Skills &amp; tools</h2>
              <p>Requirements analysis, BRD and SRS writing, user stories, API design, UAT and sprint planning.</p>
              <p className="brief-tools">{tools.map(t => t.name).join(" · ")}</p>
            </section>
            <section>
              <a className="brief-club" href="#builder/lifeadmin-os"><SwiggyBuildersIcon size={24} />
                <span><strong>Swiggy Builders Club</strong>Member · I integrated Swiggy into LifeAdmin.</span>
              </a>
              <h2><FolderOpen /> Personal projects</h2>
              <nav className="brief-work" aria-label="Personal projects">
                {builderProjects.map(pr => (
                  <div key={pr.slug}>
                    <a href={"#builder/" + pr.slug}>
                      <pr.icon size={21} />
                      <span><strong>{pr.title}</strong>{pr.label}</span>
                      <ChevronRight size={17} />
                    </a>
                    {pr.repo && <a href={pr.repo} target="_blank" rel="noreferrer" aria-label={pr.title + " on GitHub"} title={pr.title + " on GitHub"}><Github size={18} /></a>}
                  </div>
                ))}
              </nav>
              <h2><BookOpen /> Education</h2>
              <p><strong>MBA in Finance &amp; Business Analytics · B.Tech in CSE</strong></p>
              <p>MPSTME, Mumbai · 2025</p>
              <h2><FileText /> Certifications</h2>
              <ul>{certs.map(cert => <li key={cert}>{cert}</li>)}</ul>
            </section>
          </div>
        </article>
      </div>
      <footer className="brief-bottom">Priyanshu Patel · Recruiter view <time>{time}</time></footer>
    </main>
  );
}

function Cmd({ text }: { text: string }) {
  return <p className="desk-command"><span>C:\&gt;</span> {text}</p>;
}
