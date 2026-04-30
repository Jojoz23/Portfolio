import type { Experience, Education, Contact, Project, TechCategory } from "@/types"

export const experienceData: Experience[] = [
  {
    id: "1",
    position: "Software Developer Engineer",
    company: "Saturday Accounting Forum Inc.",
    type: "Part-time",
    location: "Mississauga, ON",
    startDate: new Date("2025-09-01"),
    endDate: null,
    description:
      "Overview: As the sole SDE at Saturday Accounting Forum, I own end-to-end delivery across internal accounting automation and client-facing software. The work is production-oriented and tied directly to real bookkeeping/compliance workflows. What I built: I built and deployed Bookeepifier as a two-stage pipeline (PDF -> Excel extraction/categorization -> IIF export) with standardized multi-bank/card support (TD, Scotia, Tangerine, CIBC, National Bank, RBC, BMO, Meridian; TD Visa, Scotia Visa, RBC Mastercard, BMO CC, NB Company CC, AMEX). I productionized Random Forest + Neural Network classifiers using TF-IDF transaction text and engineered date/amount features, shipped confidence-scored outputs for review-first workflows, and added export safety controls including account normalization, transfer de-duplication, and GST/HST handling. I also built and deployed a private Django Shareholder Agreement Maker on Render with dynamic intake validation (including 100% ownership checks), modular Jinja2 clause generation, python-docx output formatting, and Postgres-backed deployment/migration workflows. Beyond these systems, I designed and maintained company/sister-company websites with Next.js, TypeScript, React, Tailwind, and Vercel. Architecture/Delivery: I manage full-lifecycle execution including architecture decisions, implementation, production hardening, bug triage, validation/testing passes, and deployment environment setup across services. Impact: These systems reduced repetitive manual effort, improved monthly operational consistency, and expanded SAF's software capability across internal operations and client deliverables.",
    image: "/images/saf.jpeg"
  },
  {
    id: "2",
    position: "Accounting Assistant",
    company: "Saturday Accounting Forum Inc.",
    type: "Part-time",
    location: "Oakville, ON",
    startDate: new Date("2024-08-01"),
    endDate: null,
    description:
      "Overview: I managed core accounting operations for federal and Ontario corporations with a focus on deadline-sensitive compliance and clean month-end records. Responsibilities: I handled full-cycle bookkeeping and month-end cleanup, annual and zero-filing submissions, director/corporate profile updates, corporate revivals, personal tax preparation, and child-tax/benefit form support. Operations: I served as a direct CRA communication point for notices/queries/follow-ups, coordinated end-to-end client document collection and status updates, issued invoices, tracked receivables, and maintained Excel work trackers for due dates, document state, and completion history across clients. Delivery approach: The role required high-detail execution across parallel files while maintaining low error rates and consistent turnaround. Impact: This improved filing reliability, reduced missed-deadline risk and follow-up delays, and built a stronger operational baseline for later automation workflows.",
    image: "/images/saf.jpeg"
  },
  {
    id: "3",
    position: "Volunteer",
    company: "Saturday Accounting Forum Inc.",
    type: "Internship",
    location: "Oakville, ON",
    startDate: new Date("2024-07-01"),
    endDate: new Date("2024-08-01"),
    description:
      "Overview: Initial volunteer/internship phase focused on onboarding into day-to-day accounting operations and client-service workflows. Responsibilities: Supported document organization, data-entry cleanup, and process documentation for recurring filing/bookkeeping tasks. Growth: Built familiarity with SAF's internal systems and compliance rhythms, then transitioned into paid roles with expanding accounting ownership and later software engineering responsibilities. Impact: Helped reduce administrative friction during onboarding periods and created continuity between operations support and future process/automation work.",
    image: "/images/saf.jpeg"
  }
]

export const educationData: Education[] = [
  {
    id: "1",
    institution: "University of Toronto Mississauga",
    degree: "Bachelor of Science",
    field: "Computer Science",
    location: "Mississauga, ON",
    startDate: new Date("2022-09-01"),
    endDate: new Date("2026-06-01"),
    description: "CGPA: 3.6. Coursework includes Machine Learning, Neural Networks and Deep Learning, Reinforcement Learning, AI, Compilers, Robotics, Operating Systems, Computer Security, and Algorithms.",
    image: "/images/uoft.png"
  },
  {
    id: "2",
    institution: "University of Waterloo",
    degree: "Master of Data Science and Artificial Intelligence",
    field: "Data Science and Artificial Intelligence (MDSAI)",
    location: "Waterloo, ON",
    startDate: new Date("2026-09-01"),
    endDate: new Date("2027-12-01"),
    description: "Incoming MDSAI program focused on applied AI systems, machine learning, and production-oriented data science.",
    image: "/images/uw.png"
  },
]

export const contactData: Contact[] = [
  {
    id: "1",
    email: "zuhayrfaizan@gmail.com",
    phone: "+1 (647) 764-9933",
    location: "Mississauga, ON",
    website: "https://zuhayrfahmed.vercel.app/",
    github: "https://github.com/Jojoz23",
    linkedin: "https://linkedin.com/in/zuhayr-f-ahmed",
  },
]

export const techStackData: TechCategory[] = [
  {
    name: "Core Highlights",
    skills: [
      { name: "System Design", description: "End-to-end architecture, state flow, and integration decisions", icon: "🧩" },
      { name: "Agentic Systems", description: "Multi-agent orchestration with routing, checkpoints, and recovery", icon: "🧠" },
      { name: "AWS Serverless", description: "Lambda + API Gateway + DynamoDB + cache-backed realtime architecture", icon: "☁️" },
      { name: "Production AI Workflows", description: "Practical AI pipelines with reliability and review safeguards", icon: "🚀" },
      { name: "FastAPI + Next.js", description: "Full-stack product builds across Python services and modern frontend", icon: "⚙️" },
      { name: "Realtime Systems", description: "WebSocket lifecycle design and low-latency shared state handling", icon: "🔄" },
    ],
  },
  {
    name: "Frontend and UX",
    skills: [
      { name: "Next.js", description: "App Router, server rendering, and route-level data flows", icon: "▲" },
      { name: "TypeScript", description: "Type-safe frontend and shared interface modeling", icon: "🔷" },
      { name: "React", description: "Interactive UI patterns with hooks and shared state", icon: "⚛️" },
      { name: "Tailwind CSS", description: "Utility-first styling, themes, and responsive layout", icon: "🎨" },
      { name: "JavaScript", description: "Async browser logic, API wiring, and client behavior", icon: "🟡" },
      { name: "WebSockets", description: "Bidirectional realtime communication and sync behavior", icon: "🔗" },
      { name: "HTML5", description: "Semantic structure, form workflows, and accessibility basics", icon: "🌐" },
      { name: "CSS3", description: "Responsive layout with Grid/Flexbox and motion polish", icon: "🎨" },
      { name: "react-konva", description: "Canvas rendering and interaction for whiteboard-style UI", icon: "🖌️" },
      { name: "Web Speech API", description: "Browser speech capture and voice-first interactions", icon: "🎙️" },
      { name: "Axios", description: "HTTP client flows with interceptors and error handling", icon: "📡" },
      { name: "jsPDF", description: "Client-side PDF generation and export flows", icon: "📄" },
      { name: "pdfjs-dist", description: "PDF rendering and extraction support in the browser", icon: "📑" },
    ],
  },
  {
    name: "Backend and Cloud",
    skills: [
      { name: "Python", description: "API services, automation, and ML/data pipelines", icon: "🐍" },
      { name: "AWS Lambda", description: "Event-driven serverless function handlers", icon: "λ" },
      { name: "Amazon API Gateway (WebSocket)", description: "Managed WebSocket routing in AWS", icon: "📡" },
      { name: "FastAPI", description: "Async APIs with validation and structured schemas", icon: "🚀" },
      { name: "Node.js", description: "Service runtime for gateways, sockets, and tooling", icon: "🟢" },
      { name: "WebSockets", description: "Bidirectional realtime communication and sync behavior", icon: "🔗" },
      { name: "Redis/Valkey", description: "Low-latency operational state and connection tracking", icon: "🧰" },
      { name: "DynamoDB", description: "Durable state/event persistence for cloud services", icon: "🧱" },
      { name: "VPC / NAT Gateway", description: "Private-public subnet design and controlled egress", icon: "🛡️" },
      { name: "Express", description: "Gateway/proxy APIs and routing middleware", icon: "🛣️" },
      { name: "Firebase", description: "Authentication and app identity workflows", icon: "🔥" },
      { name: "Supabase", description: "Persisted project state and backend data integration", icon: "🗄️" },
      { name: "Amazon S3", description: "Static asset/object storage", icon: "🪣" },
      { name: "CloudFront", description: "CDN delivery for globally served static content", icon: "🌍" },
      { name: "EC2", description: "VM-based deployment baseline and migration source", icon: "🖥️" },
      { name: "Google Compute Engine", description: "VM deployment and networking in GCP", icon: "☁️" },
      { name: "Render", description: "Backend deployment and environment management", icon: "🚢" },
      { name: "Vercel", description: "Frontend deployment for Next.js applications", icon: "▲" },
      { name: "JWT / PyJWT", description: "Token auth, protected routes, and session control", icon: "🔐" },
      { name: "Bcrypt", description: "Password hashing and auth hardening", icon: "🔒" },
    ],
  },
  {
    name: "AI, ML, and Robotics",
    skills: [
      { name: "PyTorch", description: "Research experimentation and model evaluation workflows", icon: "🔥" },
      { name: "TensorFlow", description: "Neural-network model training and inference", icon: "🧠" },
      { name: "Scikit-learn", description: "Classical ML models, feature pipelines, and evaluation", icon: "📚" },
      { name: "LangGraph", description: "Graph-based orchestration of specialized agents", icon: "🕸️" },
      { name: "LangChain", description: "LLM chains, tools, and agent integration patterns", icon: "🔗" },
      { name: "Gemini API", description: "Structured generation and multi-step LLM workflows", icon: "💡" },
      { name: "Llama 3", description: "LLM-backed recommendation and generation workflows", icon: "🦙" },
      { name: "Pandas", description: "Data cleaning, transformation, and analysis workflows", icon: "📊" },
      { name: "Matplotlib", description: "Experiment visualization and metrics reporting", icon: "📈" },
      { name: "TF-IDF", description: "Text feature engineering for classification pipelines", icon: "🔤" },
      { name: "RoboMimic", description: "Policy training/evaluation benchmarks in robotics tasks", icon: "🤖" },
      { name: "RoboSuite", description: "Robot simulation environments and task wrappers", icon: "🦾" },
      { name: "MuJoCo", description: "Physics simulation for embodied control experiments", icon: "⚙️" },
      { name: "Imitation Learning", description: "Behavior cloning and policy evaluation workflows", icon: "🎯" },
      { name: "Prompt Engineering", description: "Task-specific prompting for reliable structured outputs", icon: "✍️" },
      { name: "Pydantic", description: "Typed validation for model and API payloads", icon: "✅" },
      { name: "Mistral", description: "Open-weight LLM experimentation", icon: "🌀" },
      { name: "Hugging Face", description: "Transformer experimentation and model integration", icon: "🤗" },
      { name: "OpenAI Whisper", description: "Speech-to-text transcription pipelines", icon: "🎤" },
      { name: "Helsinki-NLP", description: "Translation-focused NLP model usage", icon: "🌍" },
      { name: "Google Cloud Vertex AI", description: "Managed ML inference/training platform usage", icon: "☁️" },
    ],
  },
  {
    name: "Data, Databases, and Domain Workflows",
    skills: [
      { name: "PostgreSQL", description: "Schema design, relational modeling, and query tuning", icon: "🐘" },
      { name: "Data Processing", description: "Normalization and transformation for messy source data", icon: "🧹" },
      { name: "QuickBooks IIF", description: "Import-safe accounting export generation", icon: "📒" },
      { name: "Prisma", description: "Type-safe DB access patterns in full-stack apps", icon: "🔷" },
      { name: "MySQL", description: "Relational SQL operations and transactional logic", icon: "🐬" },
      { name: "SQLite", description: "Lightweight local persistence for tools and prototyping", icon: "📦" },
      { name: "QuickBooks", description: "Operational bookkeeping and accounting workflows", icon: "💼" },
      { name: "Microsoft Excel", description: "Reconciliation, cleanup, and reporting operations", icon: "📊" },
      { name: "CLI Automation", description: "Repeatable batch workflows and script-based tooling", icon: "⌨️" },
      { name: "Pixabay API", description: "Media retrieval and enrichment endpoint integration", icon: "🖼️" },
    ],
  },
  {
    name: "Engineering Tools and Delivery",
    skills: [
      { name: "Docker", description: "Containerized local and deployment workflows", icon: "🐳" },
      { name: "Docker Compose", description: "Multi-service orchestration in dev and deploy", icon: "📦" },
      { name: "Git", description: "Branching strategy, review flow, and release hygiene", icon: "🔄" },
      { name: "Postman", description: "API testing, request collections, and debugging", icon: "📬" },
      { name: "Bash", description: "Automation scripts and reproducible run pipelines", icon: "🖥️" },
      { name: "Nginx", description: "Reverse proxying and HTTPS routing", icon: "🌐" },
      { name: "Certbot", description: "TLS certificate issuance and renewal automation", icon: "🔒" },
      { name: "DuckDNS", description: "DNS routing for self-hosted service endpoints", icon: "🌐" },
      { name: "Jira", description: "Sprint planning, issue tracking, and team coordination", icon: "📋" },
      { name: "Visual Studio Code", description: "Primary editor for day-to-day development", icon: "📝" },
      { name: "PyCharm", description: "Python-specific debugging and refactoring support", icon: "🐍" },
      { name: "IntelliJ IDEA", description: "Java project development and refactor support", icon: "☕" },
      { name: "Eclipse", description: "Legacy Java coursework and plugin-based tooling", icon: "☕" },
      { name: "Jupyter Notebook", description: "Experiment notebooks and iterative analysis", icon: "📓" },
      { name: "LaTeX", description: "Technical reports, papers, and presentation artifacts", icon: "📄" },
      { name: "Compiler Design", description: "Lexing, parsing, IR, optimization, and codegen workflows", icon: "🧮" },
      { name: "Three-Address Code (TAC)", description: "Intermediate representation and reconstruction logic", icon: "🧱" },
      { name: "Abstract Syntax Trees", description: "AST transforms, semantic checks, and code generation paths", icon: "🌳" },
      { name: "Mermaid", description: "Architecture and ER diagram authoring", icon: "📈" },
    ],
  },
]

export const projectsData: Project[] = [
  {
    id: "1",
    title: "Agentic Mentor",
    shortDescription: "Turns rough product ideas into requirements, architecture, plans, and exports in one workspace.",
    fullDescription:
      "Overview: Agentic Mentor is a multi-agent planning workspace designed to turn rough product ideas into aligned planning artifacts in one place, rather than fragmented outputs across separate tools. It supports requirement clarification, architecture generation, execution planning, mockup support, and export workflows, with a focus on consistency between stages as a project evolves. Architecture: The system uses a LangGraph-based orchestrator pattern where a master router coordinates specialist agents over shared project state. The frontend is built with Next.js/React, backend logic is served through FastAPI/Render, and project/auth state is managed with Supabase + Firebase integrations. Diagram generation relies on Mermaid pipelines and structured prompts, while export and project settings are persisted per workspace for continuity across sessions. What I built: I worked heavily on orchestration reliability and state correctness by improving routing loops, retry/failure behavior, checkpoint semantics, and merge logic for multi-agent writes to the same project record. I improved architecture-generation quality by tightening prompt structure, introducing better failure-recovery paths, and reducing malformed diagram output rates. I also shipped model settings and verification UX so users can configure and trust per-project LLM behavior without manual debugging. Challenges: The hardest engineering problem was preserving consistency across asynchronous agent steps where partial failures and retries could produce conflicting state updates. Another challenge was maintaining stable architecture outputs under noisy or incomplete requirement inputs while avoiding brittle one-shot prompting. Outcome: The platform became materially more stable during iterative project sessions, with fewer orchestration dead-ends, better state continuity after retries, and more reliable architecture artifacts that remained aligned with downstream planning outputs.",
    technologies: ["TypeScript", "Next.js", "React", "FastAPI", "LangGraph", "LangChain", "Mermaid", "Supabase", "Firebase", "Render", "Vercel"],
    image: "/images/agentic.png",
    liveUrl: "https://agenticmentor-winter2026.vercel.app/",
    githubUrl: "https://github.com/CSC392-CSC492-Building-AI-ML-systems/AgenticMentor-Winter2026",
  },
  {
    id: "2",
    title: "AI-Powered Bank Statement Processor (Bookeepifier)",
    shortDescription: "Automates bookkeeping from statement PDFs to QuickBooks-ready IIF with review safeguards.",
    fullDescription:
      "Overview: Bookeepifier is an end-to-end bookkeeping automation pipeline that transforms raw statement PDFs into accountant-reviewable categorized data and then into QuickBooks-ready IIF imports. The product goal is to reduce repetitive manual coding while preserving a review-first workflow suitable for real accounting operations. Architecture: The pipeline is split into two stages: PDF -> Excel extraction/categorization and Excel -> IIF export. Core logic is shared between CLI batch runs and the Streamlit interface so web and script outputs remain consistent. Extraction modules handle multiple bank/card layouts, the ML layer predicts accounts using transaction text/features, and the export layer enforces accounting-safe constraints before final file generation. What I built: I implemented and iterated statement normalization across banks/cards, including date/description cleanup, sign handling, and edge-case behavior for multiline/cross-period rows. I productionized account prediction using a Random Forest baseline and Neural Network path, then added confidence-guided review cues so low-certainty transactions are surfaced for human validation. On export, I added transfer de-duplication, account/type normalization, and GST/HST-aware handling to reduce duplicate postings and tax-related correction work. Challenges: Major challenges were format heterogeneity across institutions, reliability under imperfect PDF text extraction, and making automation safe enough for accounting workflows where incorrect exports are costly. Maintaining consistent behavior between CLI and Streamlit flows while still moving fast on feature changes was another non-trivial engineering constraint. Outcome: The system significantly reduced manual effort in recurring bookkeeping cycles, improved month-end consistency across mixed bank/card inputs, and cut correction loops through safer export controls and confidence-aware review prioritization.",
    technologies: ["Python", "Scikit-learn", "TensorFlow", "TF-IDF", "Streamlit", "Pandas", "QuickBooks IIF", "CLI Automation", "Data Processing"],
    image: "/images/bookeepifier.png",
    liveUrl: "https://bookeepifier.streamlit.app/",
    githubUrl: "https://github.com/Jojoz23/account_predictor",
  },
  {
    id: "3",
    title: "Inference-Time Adaptive Execution for Transformer Action Chunking",
    shortDescription: "Research on runtime replanning for ACT robot policies without retraining model weights.",
    fullDescription:
      "Overview: This project studies inference-time adaptive execution for ACT-style action-chunking robot policies, with the core question: can we improve runtime behavior without retraining model weights? We evaluated this across RoboMimic Lift/Can/Square tasks using shared rollout metrics and reproducible experiment outputs. Architecture: Policies are trained offline, then executed under multiple runtime modes (full chunk, receding horizon, temporal ensembling, dynamic overlap, learned-commit comparisons). Evaluation scripts aggregate success, return, replan frequency, and execution-cost signals, while run artifacts are stored for reproducible analysis and report verification. What I built: I implemented overlap-disagreement preemption logic for dynamic replanning and integrated it into the evaluation path so commit-length behavior could adapt at runtime. I ran and consolidated cross-task sweeps/ablations, organized deterministic vs sampled-latent comparisons, and improved script structure/artifact tracking to reduce run-to-run ambiguity. I also contributed to reporting verification by cross-checking tables/appendices against logged outputs. Challenges: The key tradeoff was balancing responsiveness (more replans) against stability and compute/query cost (fewer replans), all while keeping comparisons fair across modes and seeds. Another challenge was reproducibility discipline: making sure claims in the final report were traceable to consistent, auditable run artifacts. Outcome: On Lift, dynamic overlap achieved 1.00 success while reducing replans per episode from 399.0 to 86.65 versus receding horizon, demonstrating that runtime execution control can materially improve behavior without changing model weights.",
    technologies: ["Python", "PyTorch", "RoboMimic", "RoboSuite", "MuJoCo", "Imitation Learning", "Offline RL Evaluation", "LaTeX"],
    image: "/images/lift.PNG",
    paperUrl: "/main.pdf",
    githubUrl: "https://github.com/Jojoz23/actdyn",
  },
  {
    id: "4",
    title: "Java and the Scripts (JavaScript-to-Java Compiler)",
    shortDescription: "Compiler project translating a JavaScript subset into runnable Java with verification tooling.",
    fullDescription:
      "Overview: Java and the Scripts is a team-built compiler that translates a JavaScript subset into executable Java, with an emphasis on correctness and reproducibility rather than one-off code generation demos. The project spans multiple milestones and ends with an integrated verification-first workflow. Architecture: The compile pipeline includes lexing/parsing (PLY), AST construction, semantic checks, TAC intermediate representation, TAC-to-AST reconstruction, optimization passes, and Java generation. Verification tooling compares generated outputs against expected goldens and validates invalid-program behavior through dedicated negative tests, enabling repeatable grading/demo runs. What I built: I focused on TAC-to-AST reconstruction correctness, especially for nested/multi-block control flow and function-body return-path edge cases. I fixed a captured-variable bug where reassignment in function scope was reconstructed as declaration instead of assignment, then integrated dead code elimination into the full compile path. I also expanded regression/verification tooling so changes in parser/IR/codegen layers remained synchronized with expected outputs. Challenges: The hardest issue was preserving source-level semantics through IR transformations and reconstruction, where subtle control-flow or scoping mistakes can silently produce wrong generated programs. Another challenge was maintaining team-wide integration quality across parallel sprint contributions while keeping verification artifacts trustworthy. Outcome: The project achieved a more stable and verifiable compiler pipeline with stronger edge-case coverage, fewer reconstruction regressions, and cleaner reproducibility across demos and full-suite validation.",
    image: "/images/javatojs.png",
    technologies: ["Python", "PLY", "Java", "Compiler Design", "Abstract Syntax Trees", "Three-Address Code (TAC)", "Testing", "Bash"],
    githubUrl: "https://github.com/Jojoz23/java_and_the_scripts",
  },
  {
    id: "5",
    title: "VocalCanvas - Speech-Driven Whiteboard Agent",
    shortDescription: "Voice-driven whiteboard that converts speech into drawable canvas commands in real time.",
    fullDescription:
      "Overview: VocalCanvas is a multi-service AI whiteboard that converts natural speech into structured canvas operations in real time. The goal was to make conversational drawing/editing practical by combining real-time transport, parser reliability, and canvas-side action handling. Architecture: The stack includes a Next.js/React frontend (react-konva), a Node.js WebSocket canvas service, an Express gateway API, and a FastAPI + LangChain command parser (Gemini-based), with optional Firestore/Firebase Admin session persistence. The system supports both WebSocket-first action flow and HTTP fallback paths for resiliency. What I built: I integrated end-to-end speech -> parse -> render wiring across services, expanded command and drawable-shape support, and improved context forwarding so follow-up commands (move/delete/resize/rotate) could resolve targets more reliably. I also implemented parser robustness improvements for malformed outputs, timeout/quota edge cases, and graceful fallback behavior, plus UX polish around mic/response states and onboarding/help interactions. Challenges: The core challenge was cross-service consistency under real-time constraints, especially when model outputs are imperfect and user intent evolves mid-session. Another challenge was preserving usability while handling failure states without breaking interaction flow. Outcome: The platform delivered more stable real-time whiteboard behavior, improved command reliability, and smoother long-session user experience through parser hardening and end-to-end integration fixes.",
    image: "/images/vocalcanvas.png",
    technologies: ["Next.js", "React", "react-konva", "Web Speech API", "Node.js", "WebSockets", "Express", "FastAPI", "Pydantic", "LangChain", "Gemini", "Firestore"],
    liveUrl: "https://devpost.com/software/vocalcanvas",
    githubUrl: "https://github.com/rayyanaamir22/whiteboard-agent",
  },
  {
    id: "6",
    title: "r/place Clone",
    shortDescription: "Collaborative pixel board migrated from EC2 to a distributed AWS serverless architecture.",
    fullDescription:
      "Overview: Built for CSC409 (Scalable Computing), r/place Clone is a real-time collaborative pixel board that evolved from a monolithic EC2-hosted V1 setup to a distributed V3 AWS architecture. The project focus was practical scalability and reliability improvements under concurrent, stateful real-time usage. Architecture: V1 used Node.js web + WebSocket servers on EC2. V3 migrated to API Gateway WebSockets with Lambda routes ($connect, $disconnect, sendMessage, broadcast), Redis/Valkey for low-latency connection/state operations, DynamoDB for durable pixel history, and S3/CloudFront for static frontend delivery. Networking used VPC private/public subnets with NAT to connect Lambda workloads to private services while preserving required public integration paths. What I built: I contributed substantially to V3 service wiring and behavior, including WebSocket lifecycle flow, anti-spam cooldown logic, IP-based controls, and the board-bootstrap redesign that separates initial board fetch from live event streaming. I also supported persistence-path behavior and authored the V3 architecture diagram/documentation for clearer operational understanding. Challenges: The main challenge was coordinating real-time shared state under reconnects, stale/disconnected clients, and spam pressure without degrading user experience or breaking data consistency. Outcome: The final architecture was more scalable and operationally robust, with cleaner initialization behavior, stronger real-time reliability, and better-documented deployment/architecture decisions.",
    technologies: ["AWS Lambda", "API Gateway (WebSocket)", "Redis/Valkey", "DynamoDB", "S3", "CloudFront", "EC2", "VPC", "NAT Gateway", "Python", "Node.js", "WebSockets"],
    image: "/images/rplace.png",
  },
  {
    id: "7",
    title: "Flynext",
    shortDescription: "Flight and hotel booking app covering search, cart, checkout, and booking management flows.",
    fullDescription:
      "Overview: Flynext is a full-stack travel platform covering flight/hotel search, booking, checkout, notifications, and booking-management workflows in a team setting. The focus was end-to-end usability and stable multi-step user journeys, not just isolated page features. Architecture: The system uses a Next.js/React app with backend API/database integrations for search and reservation operations, plus containerized deployment through Docker Compose and Nginx HTTPS routing. Data/setup scripts support repeatable local bootstrap, while deployment paths include cloud-hosted environments for external testing and demos. What I built: I implemented core flight flows including search/results/autocomplete behavior and improved visitor-access paths for browsing. I worked on auth/session/profile state reliability so navigation and booking transitions behaved consistently under real use. I also contributed to booking/cart-related UX and infrastructure work (Docker/Nginx/HTTPS setup, environment scripts, and integration support during final delivery). Challenges: Key challenges were keeping session/cart/booking state coherent across multi-step flows, reducing frontend-backend mismatch bugs during integration, and stabilizing containerized deployment behavior under HTTPS/network config constraints. Outcome: The product achieved more reliable booking flow behavior, better session-state consistency, and smoother deployment reproducibility through improved infrastructure and initialization tooling.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "Docker", "Docker Compose", "Nginx", "Google Compute Engine"],
    image: "/images/flynext.png",
    githubUrl: "https://github.com/Jojoz23/Flynext",
  },
  {
    id: "8",
    title: "SpeakWrite",
    shortDescription: "Speech-first note platform with persistent sessions across separate UI, API, and DB services.",
    fullDescription:
      "Overview: SpeakWrite is an AI-powered note platform for live speech-to-text workflows, persistent session history, and media-assisted note generation/export. The product emphasis was practical reliability in real user workflows rather than demo-only transcription output. Architecture: The implementation is split across three repos/services: speakwrite-ui (Next.js frontend), speakwrite-api (FastAPI API/WebSocket gateway), and speakwrite-db (PostgreSQL-backed FastAPI data microservice). These services coordinate authentication, session/chat state, editor updates, and media-related workflows through token-aware request boundaries. What I built: I delivered frontend workflow improvements across login/signup/session handling, token-aware API behavior, and editor-level speech/document flows including uploads and PDF export behavior. I contributed API-level fixes for websocket/chat-history consistency and tone-aware prompt handling, plus DB-service changes for user-scoped queries, session lifecycle updates, delete paths, and password-hash/duplicate-email protections. I also worked on reliability/UX polish for token-expiry handling, file/session carryover boundaries, and interaction continuity across user actions. Challenges: A recurring challenge was keeping state coherent across three independently evolving repos while preventing stale or cross-session leakage under reconnects, token expiry, and mixed media operations. Outcome: The result was a materially more stable end-to-end note/transcription experience with stronger session correctness, improved auth reliability, and fewer workflow-breaking cross-service state issues.",
    technologies: ["Next.js", "React", "FastAPI", "WebSockets", "PostgreSQL", "JWT", "Bcrypt", "Python"],
    image: "/images/sw.png",
    githubUrl: "https://github.com/SpeakWrite-CSC301",
  },
  {
    id: "9",
    title: "Hidden Gems - AI Activity Recommender",
    shortDescription: "Recommends local activities from user preferences, budget, and location with LLM-backed ranking.",
    fullDescription:
      "Overview: Hidden Gems is a full-stack local activity recommender that personalizes options using user interests, budget, and location constraints. The objective was to provide practical recommendation quality with a complete user flow from onboarding to generated outputs. Architecture: The platform combines a Next.js frontend, FastAPI backend, Prisma-backed preference persistence, and an LLM-based recommendation layer grounded by aggregated contextual signals. Supporting services include image/content enrichment and deployment/stabilization tooling for repeatable full-stack operation. What I built: I integrated the recommendation request/response path end-to-end, built and refined aggregation modules for grounding prompts, and improved product reliability across preference capture, generation, navigation, and controls. I also contributed UI improvements for cards/preferences flow and strengthened error-handling behavior for brittle API paths. Challenges: Challenges included handling noisy external context data, keeping recommendation quality stable under variable inputs, and avoiding crash-prone edges in cross-service request chains. Outcome: The project achieved a more reliable recommendation pipeline, better UX continuity across the user flow, and improved deployment repeatability through iterative stabilization and cleanup work.",
    technologies: ["Next.js", "FastAPI", "Prisma", "Llama 3", "Python", "TypeScript", "Prompt Engineering", "Pixabay API"],
    githubUrl: "https://github.com/Big-ShahMir/Hidden-Gems",
    image: "/images/hiddengems.jpg"
  },
]

export const aboutMeData = {
  bio: "Computer Science student at the University of Toronto Mississauga and incoming MDSAI student at the University of Waterloo. I build practical software and AI systems for real-world use, with a focus on agentic workflows, machine learning integration, backend and full-stack development, and cloud deployment. As the sole SDE at Saturday Accounting Forum, I build production automation systems including client-facing apps, internal tools, and accounting pipelines.",
  interests: [
    "Agentic Workflows",
    "Applied Machine Learning",
    "Backend Systems",
    "Full-Stack Development",
    "Intelligent Automation",
    "Reliable System Design",
    "Cloud Deployment",
  ],
  goals:
    "I enjoy owning the full lifecycle from system design and implementation to testing, iteration, and deployment. I am currently seeking software engineering and AI/ML opportunities where I can contribute to impactful systems that combine strong engineering with practical business value.",
  image: "/images/profile.jpeg",
}
