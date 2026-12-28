// Portfolio data layer — all factual claims preserved without invented metrics.
import profile from "./assets/profile.png";

// Existing project preview assets
import projectImage1 from "./assets/projects/project1.jpg";
import projectImage2 from "./assets/projects/project2.jpg";
import projectImage3 from "./assets/projects/project3.jpg";
import projectImage4 from "./assets/projects/project4.jpg";

export const personalDetails = {
  name: "Nirbhay Yadav",
  role: "Full-Stack, 3D Web & AI/ML Engineer",
  tagline: "Software Developer & Computer Science Student",
  location: "Rampur, Uttar Pradesh, India",
  availability: "Open to paid internships (Remote US/EU/India) & freelance builds",
  resumeUrl:
    "https://docs.google.com/document/d/1Be1oPa24m73iAP7isVZEFyYMBhtxnuNRsrEHiWs9xp4/edit?tab=t.0",
  siteUrl: "https://nirbhay-dev.vercel.app",
  img: profile,
  about: `I am a Computer Science student at Invertis University specializing in full-stack web engineering, real-time 3D web applications with Three.js and TypeScript, and C++ Data Structures & Algorithms. I build systems from architecture and data modeling through deployment — pairing clean interfaces with reliable backends and practical AI/ML workflows.`,
};

export const socialMediaUrl = {
  linkedin: "https://www.linkedin.com/in/nirbhay-yadav-202535ys/",
  github: "https://github.com/nirbhaycodess",
  leetcode: "https://leetcode.com/u/nirbhaycodeess/",
  twitter: "https://twitter.com/",
  instagram: "https://www.instagram.com/nirbhay.yadav_/",
};

export const eduDetails = [
  {
    Position: "Bachelor in Technology of Computer Science",
    Company: "Invertis University",
    Location: "Bareilly",
    Type: "Full Time",
    Duration: "2025 - 2028",
  },
  {
    Position: "Secondary Education",
    Company: "St. Paul's School",
    Location: "Rampur",
    Type: "Completed",
    Duration: "2021 - 2023",
  },
];

// Flagship case studies with architecture diagrams, trade-offs, and failure modes fixed
export const flagshipCaseStudies = [
  {
    slug: "escape-room",
    index: "01",
    title: "Escape_Room",
    subtitle: "5-Floor 3D Multiplayer Horror Web Game",
    category: "3D Web & Multiplayer",
    year: "2025–2026",
    role: "Lead Developer & 3D Systems Engineer",
    summary:
      "A browser-based 5-floor 3D multiplayer horror game built with Three.js and TypeScript, featuring asymmetric role architecture, lobby matchmaking, randomized spawns, a .glb asset pipeline, and responsive mobile/tablet controls.",
    techstack: ["Three.js", "TypeScript", "WebGL", "GLB/GLTF", "Socket.io", "Touch Controls"],
    previewLink: "https://key-to-escaperoom.vercel.app/",
    mobileSupported: true,
    mobileLabel: "Mobile / Tablet Web Controls",
    githubLink: "https://github.com/nirbhaycodess",
    repoLabel: "github.com/nirbhaycodess",
    highlights: [
      "Asymmetric role architecture separating survivor objectives, hunter capabilities, and lobby state authority.",
      "Lobby matchmaking flow handling room creation, join codes, player slot readiness, and role assignment before match start.",
      "Randomized spawn system distributing players, objectives, and interactive entities across five distinct vertical floors.",
      "Optimized .glb asset pipeline with staged loading, disposal hygiene, and cross-device mobile/tablet virtual joystick and look controls.",
    ],
    architecture: {
      caption: "Client-Server Matchmaking & 5-Floor 3D Scene Pipeline",
      lanes: [
        {
          label: "Presentation & Input",
          nodes: [
            { title: "Desktop Controls", detail: "Pointer Lock + WASD" },
            { title: "Mobile / Tablet", detail: "Virtual Joystick + Touch Look" },
          ],
        },
        {
          label: "3D Engine (Three.js + TS)",
          nodes: [
            { title: "GLB Asset Loader", detail: "5-Floor geometry + disposal" },
            { title: "Scene & Collision", detail: "Floor bounds + spawn anchoring" },
          ],
        },
        {
          label: "Multiplayer State",
          nodes: [
            { title: "Lobby Matchmaking", detail: "Rooms, ready state, role lock" },
            { title: "Match Sync Layer", detail: "Randomized spawns + role rules" },
          ],
        },
      ],
    },
    tradeoffs: [
      {
        decision: "Three.js + TypeScript over a heavy game engine export",
        why: "Keeps the initial browser bundle manageable and grants direct control over WebGL lifecycle, pointer lock, and custom touch input layers.",
        cost: "Required building custom collision bounds, camera smoothing, and asset disposal utilities instead of relying on an editor runtime.",
      },
      {
        decision: ".glb binary assets over runtime procedural geometry alone",
        why: "Allows richer architectural detail across all 5 floors with single-file texture/material packing and faster parsing in WebGL.",
        cost: "Demanded careful staging, scale normalization, and explicit geometry/material cleanup on floor transitions or match resets.",
      },
      {
        decision: "Role-gated lobby start before scene spawn",
        why: "Prevents partial or mismatched entity spawning when players connect asynchronously or switch devices.",
        cost: "Adds a brief lobby coordination step prior to entering active gameplay.",
      },
    ],
    failureModes: [
      {
        issue: "Duplicate or invalid spawn overlap on match restart",
        rootCause: "Client state retained prior floor spawn markers when re-entering a new match instance.",
        fix: "Centralized spawn shuffling per match seed and cleared prior entity pools before binding new player roles.",
      },
      {
        issue: "Unplayable camera drag & movement conflicts on tablet/DeX viewports",
        rootCause: "Desktop pointer-lock handlers intercepted touch events and lacked separate joystick/look touch zones.",
        fix: "Isolated touch-zone identifiers so left-thumb movement and right-thumb camera look operate independently without triggering browser scroll.",
      },
      {
        issue: "Memory growth across repeated floor/session reloads",
        rootCause: "Un-disposed Three.js geometries, materials, and animation frame listeners persisting after unmount.",
        fix: "Added deterministic scene traversal disposal and canceled active animation loops cleanly on route or match exit.",
      },
    ],
    codeNote: {
      language: "TypeScript",
      snippet: `// Deterministic role + spawn assignment per floor
export function assignSpawns(players: Player[], spawnPool: SpawnPoint[]) {
  const shuffled = [...spawnPool].sort(() => Math.random() - 0.5);
  return players.map((player, index) => ({
    ...player,
    spawn: shuffled[index % shuffled.length],
  }));
}`,
    },
  },
  {
    slug: "project-cafe",
    index: "02",
    title: "Project_cafe",
    subtitle: "Campus Cafeteria Pre-Ordering Platform",
    category: "Full-Stack & Mobile",
    year: "2025–2026",
    role: "Full-Stack & Mobile Engineer",
    summary:
      "A campus cafeteria pre-ordering platform combining a React Native (Expo) mobile client, a Node.js/Express backend API hosted on Render, and role-based dashboards to streamline student ordering and kitchen fulfillment.",
    techstack: ["React Native", "Expo", "Node.js", "Express", "MongoDB", "Render"],
    previewLink: "https://cafeteria-web-git-main-nirbhaycodess-projects.vercel.app/",
    mobileSupported: true,
    mobileLabel: "Expo Mobile Client",
    githubLink: "https://github.com/nirbhaycodess",
    repoLabel: "github.com/nirbhaycodess",
    highlights: [
      "React Native (Expo) mobile experience built for quick campus menu browsing, cart management, and pre-order placement.",
      "Node.js + Express REST API deployed on Render powering authentication, menu state, and order lifecycle transitions.",
      "Role-based dashboards separating student order views from cafeteria staff queue and fulfillment controls.",
      "Structured order status state machine preventing invalid transitions between placed, preparing, ready, and completed orders.",
    ],
    architecture: {
      caption: "Mobile Client, REST API & Role-Based Fulfillment Flow",
      lanes: [
        {
          label: "Clients",
          nodes: [
            { title: "Student App (Expo)", detail: "Browse menu, pre-order, track" },
            { title: "Staff Dashboard", detail: "Queue triage, status updates" },
          ],
        },
        {
          label: "API Layer (Render)",
          nodes: [
            { title: "Node.js + Express", detail: "Auth, validation, RBAC guards" },
            { title: "Order Controller", detail: "Lifecycle transitions & history" },
          ],
        },
        {
          label: "Data & Reliability",
          nodes: [
            { title: "Persistent Store", detail: "Users, menu items, orders" },
            { title: "Health & Error Layer", detail: "Render cold-start & retry states" },
          ],
        },
      ],
    },
    tradeoffs: [
      {
        decision: "React Native with Expo over separate native iOS/Android apps",
        why: "Single TypeScript/JS codebase speeds up iteration and simplifies testing directly on student devices.",
        cost: "Must stay mindful of Expo SDK compatibility and native dependency constraints during builds.",
      },
      {
        decision: "Hosting Express API on Render free/starter tier",
        why: "Straightforward Git-connected deployment with zero infrastructure overhead for a campus platform.",
        cost: "Cold-start wake delays require defensive loading indicators and graceful retry logic in the client.",
      },
      {
        decision: "Role-based route guards on API endpoints rather than UI-only hiding",
        why: "Ensures order state mutations can only be triggered by authorized staff accounts.",
        cost: "Requires maintaining explicit role claims across login tokens and client navigation stacks.",
      },
    ],
    failureModes: [
      {
        issue: "Silent request failures during Render API cold starts",
        rootCause: "Client fetch timeouts expired before the sleeping backend instance finished booting.",
        fix: "Introduced clearer loading/waking UI feedback, explicit error messaging, and safe retry actions instead of silent drops.",
      },
      {
        issue: "Stale order status visible after switching screens",
        rootCause: "Local component state cached the previous order snapshot without re-syncing on focus.",
        fix: "Triggered fresh order-list re-validation on screen focus and after each status mutation response.",
      },
      {
        issue: "Build/deploy environment mismatches",
        rootCause: "Hardcoded local API URLs broke production builds on external devices.",
        fix: "Moved base API URLs to environment configuration with explicit fallback guards for dev vs. deployed Render endpoints.",
      },
    ],
    codeNote: {
      language: "JavaScript",
      snippet: `// Explicit RBAC guard for cafeteria staff actions
export const requireRole = (...allowedRoles) => (req, res, next) => {
  if (!req.user || !allowedRoles.includes(req.user.role)) {
    return res.status(403).json({ error: "Insufficient role permissions" });
  }
  return next();
};`,
    },
  },
  {
    slug: "packinspect-ai",
    index: "03",
    title: "SIH 2026 — PackInspect AI",
    subtitle: "Packaging Inspection & Recommendation Architecture",
    category: "AI/ML & Systems",
    year: "2026",
    role: "System Architect & Full-Stack Lead",
    summary:
      "Smart India Hackathon 2026 concept and system architecture focused on structured packaging inspection and automated recommendation workflows — framing operational inputs cleanly into explainable packaging decisions.",
    techstack: ["System Design", "AI/ML Workflow", "OCR", "FastAPI", "Oracle Cloud"],
    previewLink: "https://packinspect.vercel.app/login",
    githubLink: "https://github.com/nirbhaycodess/SIH034",
    repoLabel: "github.com/nirbhaycodess/SIH034",
    highlights: [
      "Problem framing converting ambiguous packaging requirements into structured inspection criteria and constraint inputs.",
      "End-to-end recommendation workflow separating ingestion, visual/attribute inspection, rule scoring, and human-readable output.",
      "Modular API-ready architecture allowing ML inference components to be iterated independently from the review interface.",
      "Explainability-first output design so operators see why a packaging configuration was flagged or recommended.",
    ],
    architecture: {
      caption: "PackInspect AI — Problem Framing to Recommendation Pipeline",
      lanes: [
        {
          label: "1. Ingestion & Framing",
          nodes: [
            { title: "Product Profile", detail: "Fragility, weight, dimensions" },
            { title: "Media / Input Capture", detail: "Packaging image & label meta" },
          ],
        },
        {
          label: "2. Inspection Engine",
          nodes: [
            { title: "Feature Extraction", detail: "Surface & compliance checks" },
            { title: "Constraint Scoring", detail: "Cost, durability, sustainability" },
          ],
        },
        {
          label: "3. Recommendation Output",
          nodes: [
            { title: "Ranked Spec", detail: "Suggested material & box type" },
            { title: "Rationale Log", detail: "Traceable reasons per rule" },
          ],
        },
      ],
    },
    tradeoffs: [
      {
        decision: "Hybrid rule-engine + ML inspection instead of pure black-box scoring",
        why: "Hard constraints (dimensions, compliance limits, fragility rules) remain deterministic and auditable while ML assists with unstructured cues.",
        cost: "Requires maintaining clean boundaries between deterministic rule schemas and model outputs.",
      },
      {
        decision: "Structured JSON contract between inspection and UI layers",
        why: "Allows frontend workflow and backend inference to evolve independently during hackathon and prototyping cycles.",
        cost: "Extra upfront schema definition before connecting live model endpoints.",
      },
    ],
    failureModes: [
      {
        issue: "Ambiguous or incomplete operator inputs causing invalid recommendations",
        rootCause: "Early workflow prototypes lacked strict input validation before invoking downstream scoring.",
        fix: "Added explicit schema validation gates that surface missing attributes before recommendation generation runs.",
      },
      {
        issue: "Unexplainable pass/fail outputs eroding reviewer trust",
        rootCause: "Returning only a final label hid which packaging constraint triggered the decision.",
        fix: "Structured outputs to attach per-check rationale notes alongside every final recommendation.",
      },
    ],
    codeNote: {
      language: "TypeScript",
      snippet: `// Structured inspection contract keeping UI & ML decoupled
interface InspectionResult {
  status: "pass" | "review" | "fail";
  recommendedSpec: string;
  rationale: { check: string; outcome: string; detail: string }[];
}`,
    },
  },
];

// Existing shipped projects preserved with real links and assets
export const projectDetails = [
  {
    slug: "speakup-invertians",
    title: "SpeakUp Invertians",
    image: projectImage1,
    description:
      "Campus web app where students sign in with Google, verify ID card via OCR, and submit campus-only complaints with images.",
    techstack: "MERN, Google OAuth, OCR",
    previewLink: "https://speakup-invertians.vercel.app/",
    githubLink: "https://github.com/nirbhaycodess/Speakup_invertians",
  },
  {
    slug: "ac-services-booking",
    title: "AC Services Booking",
    image: projectImage2,
    description:
      "A booking platform to request AC repairs, track booking status, and let technicians update progress (approve / cancel / done).",
    techstack: "MERN, JavaScript",
    previewLink: "https://ac-services-booking.vercel.app/",
    githubLink: "https://github.com/nirbhaycodess/Ac-services-booking",
  },
  {
    slug: "portfolio",
    title: "Portfolio_",
    image: projectImage3,
    description:
      "This engineering portfolio rebuilt with a dark-first editorial system, lazy-loaded Three.js depth canvas, case-study drawers, and SEO schema.",
    techstack: "React, Tailwind CSS, Three.js",
    previewLink: "https://nirbhay-dev.vercel.app",
    githubLink: "https://github.com/nirbhaycodess/Portfolio_",
  },
  {
    slug: "packinspect",
    title: "PackInspect",
    image: projectImage4,
    description:
      "PackInspect streamlines audits of packaged-product labels against India's Legal Metrology Rules. Upload a package image to extract declarations with OCR, review compliance checks and violations, and generate inspection reports. The backend uses FastAPI and an Ollama-hosted Hermes 3 AI agent on Oracle Cloud.",
    techstack: "React, TypeScript, OCR, FastAPI, Ollama (Hermes 3), Oracle Cloud",
    previewLink: "https://packinspect.vercel.app/login",
    githubLink: "https://github.com/nirbhaycodess/SIH034",
  },
];

// Filterable Stack Matrix — zero fake percentage bars
export const stackMatrixGroups = [
  {
    id: "fullstack",
    label: "Full-Stack & Mobile",
    summary: "End-to-end web and mobile product engineering from schema to deployed UI.",
    items: [
      { name: "React", context: "SPAs, hooks, lazy code-splitting, accessible drawers", tag: "Primary" },
      { name: "TypeScript", context: "Typed state machines, API contracts, 3D scene safety", tag: "Primary" },
      { name: "JavaScript (ES6+)", context: "Async flows, DOM/browser APIs, tooling", tag: "Primary" },
      { name: "Node.js & Express", context: "REST APIs, RBAC middleware, Render deployments", tag: "Backend" },
      { name: "React Native (Expo)", context: "Cross-platform campus ordering client (Project_cafe)", tag: "Mobile" },
      { name: "MongoDB", context: "Document schemas, MERN persistence", tag: "Database" },
      { name: "Tailwind CSS", context: "Responsive design systems across mobile, tablet, DeX", tag: "UI" },
      { name: "HTML5 & CSS3", context: "Semantic markup, accessible layouts, responsive grids", tag: "Web" },
      { name: "Socket.io / WebSockets", context: "Real-time bidirectional event patterns for lobbies", tag: "Realtime" },
      { name: "Google OAuth & OCR", context: "Campus verification flow in SpeakUp Invertians", tag: "Auth/IO" },
    ],
  },
  {
    id: "3d",
    label: "3D & Graphics",
    summary: "Real-time browser 3D scenes, asset pipelines, and input ergonomics.",
    items: [
      { name: "Three.js", context: "Scene graphs, lighting, camera rigs, disposal hygiene", tag: "Engine" },
      { name: "WebGL", context: "GPU-conscious rendering, pause-offscreen lifecycle", tag: "Graphics" },
      { name: ".glb / glTF Pipeline", context: "Multi-floor asset loading and scale normalization", tag: "Assets" },
      { name: "Pointer Lock & Touch", context: "Desktop WASD + mobile/tablet virtual joystick look", tag: "Input" },
      { name: "GPU-Only Motion", context: "transform/opacity transitions & reduced-motion guards", tag: "Perf" },
    ],
  },
  {
    id: "systems",
    label: "Systems & C++ DSA",
    summary: "Algorithmic rigor, complexity analysis, and deployment tooling.",
    items: [
      { name: "C++", context: "Primary language for DSA practice and problem solving", tag: "Core" },
      { name: "C", context: "Systems & CS fundamentals coursework", tag: "Core" },
      { name: "Python", context: "Scripting, prototyping & ML workflow exploration", tag: "Scripting" },
      { name: "Data Structures & Algorithms", context: "Arrays, graphs, DP, trees, sliding window on LeetCode", tag: "Core" },
      { name: "Git", context: "Branching workflows and version history", tag: "Tooling" },
      { name: "GitHub", context: "Repositories, code review, and collaboration", tag: "Tooling" },
      { name: "Vercel", context: "Frontend hosting, SPA rewrites, asset caching", tag: "Deploy" },
      { name: "Render", context: "Node.js / Express API hosting (Project_cafe)", tag: "Deploy" },
      { name: "Docker", context: "Containerization fundamentals for consistent environments", tag: "Infra" },
    ],
  },
  {
    id: "ml",
    label: "ML Fundamentals",
    summary: "Practical workflow framing and explainable AI system design.",
    items: [
      { name: "Problem Framing", context: "Converting operational specs into structured ML inputs", tag: "Design" },
      { name: "OCR Integration", context: "ID-card text extraction pipeline in SpeakUp Invertians", tag: "Applied" },
      { name: "Hybrid Rule + ML Pipelines", context: "Deterministic constraints paired with inference (PackInspect AI)", tag: "Architecture" },
      { name: "Explainable Outputs", context: "Rationale logs alongside automated recommendations", tag: "Quality" },
    ],
  },
];

export const inquiryPresets = [
  {
    id: "internship",
    label: "Internship",
    subject: "Internship Opportunity — Full-Stack / 3D / AI-ML",
    template:
      "Hi Nirbhay, we have a paid engineering internship opening that aligns with your full-stack, 3D web, or AI/ML projects. Here are the team details and next steps:",
  },
  {
    id: "freelance",
    label: "Freelance Web App",
    subject: "Freelance Project — Web / Mobile Application",
    template:
      "Hi Nirbhay, I'm looking to build a web or mobile application. Here is a quick overview of the scope, timeline, and goals:",
  },
  {
    id: "3d-interactive",
    label: "3D / Interactive",
    subject: "3D Web / Interactive Experience Inquiry",
    template:
      "Hi Nirbhay, we'd love to discuss an interactive Three.js / WebGL build. Here's what we're envisioning:",
  },
];

export const contactDetails = {
  email: "nirbhayyadav64152@gmail.com",
  phone: "+91 9389504493",
};
