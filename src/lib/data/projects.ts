export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  domain: string;
  category: "Machine Learning" | "Explainable AI" | "Agentic AI" | "Data Analytics" | "Full-Stack Engineering" | "Research";
  description: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  technologies: string[];
  challenges: string[];
  solutions: string[];
  results: string[];
  featured: boolean;
  accent: string;
  accentRgb: string;
  gradient?: string;
  github: string;
  demoUrl?: string;
  status: "Submitted / Under Review" | "Implemented" | "Research in progress";
};

export const projects: Project[] = [
  {
    slug: "mitti-mitra",
    title: "Mitti Mitra — Soil Friend",
    subtitle: "Offline-First AgriTech · Deterministic Agronomy · Multilingual Farm Assistant",
    domain: "Agricultural Intelligence & Applied AI",
    category: "Full-Stack Engineering",
    description: "Mitti Mitra v2 is a farmer-first, offline-capable agricultural intelligence PWA for India. The implemented product combines deterministic soil banding, crop suitability, FAO-56 irrigation calculations, regional fertilizer rules, crop calendars, weather with offline caching, multilingual Baburao local RAG, farm ledger and voice/text parsing, per-acre profitability, MSP and scheme references, and pest triage. Its Fastify API includes passwordless OTP foundations and provider adapters. The v3 roadmap proposes a plot-level Farm Digital Twin, evidence-backed action planning, satellite monitoring, climate-risk intelligence, FPO workflows and traceability; these proposed capabilities are not presented as implemented.",
    tags: ["AgriTech", "Offline-First PWA", "Explainable Decision Support", "Deterministic Agronomy", "Marathi AI", "Farm Finance", "React", "Fastify"],
    metrics: [
      { label: "Automated Tests", value: "26 / 26 passing" },
      { label: "Baburao Retrieval Evaluation", value: "30 / 30 passing" },
      { label: "Initial JS Bundle", value: "131.82 KB gzip" },
      { label: "Production Dependency Audit", value: "0 vulnerabilities" }
    ],
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Fastify", "Zod", "Dexie", "IndexedDB", "Workbox", "Vitest", "PostgreSQL", "FAO-56"],
    challenges: [
      "Avoiding unsupported agricultural advice, fabricated prices and misleading weather or diagnostic outputs in a consequential farmer-facing product.",
      "Keeping core farm workflows usable during intermittent connectivity while preserving source provenance and clear data freshness.",
      "Combining agricultural calculations, multilingual assistance and market/financial workflows without allowing generated text to override validated calculations."
    ],
    solutions: [
      "Built a deterministic, network-independent agronomy package for units, soil, crop suitability, irrigation, fertilizer rules, calendars and farm analytics.",
      "Implemented an offline-first React PWA with IndexedDB caching, local Baburao retrieval, multilingual interfaces and farmer-confirmed ledger parsing.",
      "Added source-dated reference data, provider adapters, API security controls, production mock-provider restrictions and a documented v3 architecture roadmap."
    ],
    results: [
      "The v2 PWA is publicly deployed and its repository documents the implemented workflows and limitations.",
      "The reported baseline includes 26 passing unit/security tests, 30 passing Baburao retrieval evaluations, a 131.82 KB gzip initial JavaScript bundle and zero production dependency audit findings.",
      "The v3 roadmap is explicitly separated from deployed v2 functionality; satellite monitoring, Digital Twin and advanced AI modules require further implementation and validation."
    ],
    featured: true,
    accent: "#79AD44",
    accentRgb: "121, 173, 68",
    gradient: "linear-gradient(135deg, #1F5127 0%, #6D4934 100%)",
    github: "https://github.com/harshkhamkar26/mitti-mitra",
    demoUrl: "https://mitti-mitra-gamma.vercel.app",
    status: "Implemented",
  },
  {
    slug: "hyperparameter-optimization-xai",
    title: "Explainable Hyperparameter Optimization for Imbalanced Tabular Classification",
    subtitle: "Journal Paper – Under Review · Optuna Bayesian · TreeSHAP · Class Imbalance",
    domain: "Machine Learning & Explainable AI",
    category: "Explainable AI",
    description: "A research project investigating an imbalance-aware and explainable hyperparameter optimization workflow on the UCI Bank Marketing benchmark. It combines Optuna-based search, SMOTE-NC, decision-threshold analysis, model evaluation, and SHAP-based explanation analysis. The associated manuscript is submitted and under review; reported findings should be interpreted in the context of the experiments documented in the repository.",
    tags: ["Journal Paper", "Under Review", "Explainable AI", "Optuna", "TreeSHAP", "Class Imbalance", "SMOTE-NC"],
    metrics: [
      { label: "Publication Type", value: "Journal Paper" },
      { label: "Peer-Review Status", value: "Submitted / Under Review" },
      { label: "Optimization Framework", value: "Optuna Bayesian" },
      { label: "Explainability Method", value: "TreeSHAP Stability" },
    ],
    technologies: ["Python", "Scikit-Learn", "Optuna", "TreeSHAP", "SMOTE-NC", "Pandas", "Bayesian Optimization"],
    challenges: [
      "Severe tabular class imbalance where default loss functions deceptively score high accuracy while failing entirely on minority financial risk classes.",
      "Black-box Bayesian search unpredictably distorts underlying feature importance attributions across trials, preventing deployment in auditable financial settings."
    ],
    solutions: [
      "Implemented a multi-metric objective function jointly optimizing F1-macro, Precision-Recall AUC (PR-AUC), and cost-sensitive decision thresholds.",
      "Generated trial-by-trial TreeSHAP global summary and local attribution waterfall plots to mathematically audit and verify feature importance stability."
    ],
    results: [
      "The repository contains the research workflow and supporting experiments; the manuscript is submitted and under review."
    ],
    featured: true,
    accent: "#9dfc3f",
    accentRgb: "157, 252, 63",
    github: "https://github.com/harshkhamkar26/Hyperparameter-Optimization-XAI",
    status: "Submitted / Under Review",
  },
  {
    slug: "data-analytics-projects",
    title: "Enterprise Data Analytics & BI Operations",
    subtitle: "Choice India Internship · SQL · Zoho Analytics · Power BI",
    domain: "Enterprise Analytics & Business Intelligence",
    category: "Data Analytics",
    description: "A portfolio workspace for data analytics and business-intelligence work. Relevant internship experience includes SQL-based analysis, Zoho Analytics reporting, dashboard work, and exploration of AiSensy workflow automation. This repository currently contains a short project overview rather than a complete public set of internship deliverables.",
    tags: ["Data Analytics", "Power BI", "SQL", "Zoho Analytics", "Choice India", "MakeMyTrip", "AiSensy"],
    metrics: [],
    technologies: ["Power BI", "SQL", "Zoho Analytics", "Excel", "Python", "AiSensy"],
    challenges: [
      "Preparing business data for consistent reporting and analysis.",
      "Presenting business metrics in a form that supports stakeholder review."
    ],
    solutions: [
      "Used SQL and analytics tools for data analysis and reporting workflows.",
      "Explored dashboarding and customer communication automation workflows."
    ],
    results: [
      "Public repository currently contains a project overview; internship deliverables are not published here."
    ],
    featured: false,
    accent: "#ff6a1a",
    accentRgb: "255, 106, 26",
    github: "https://github.com/harshkhamkar26/-Data-Analytics-Projects",
    status: "Research in progress",
  },
  {
    slug: "student-performance-xai",
    title: "SHAP-Based Explainable Student Performance Prediction",
    subtitle: "Conference Paper – Under Review · Random Forest · SVM · Logistic Regression · Zero Leakage",
    domain: "Educational Data Mining & Explainable AI",
    category: "Explainable AI",
    description: "A research project using the UCI student mathematics and Portuguese datasets to study explainable student-outcome prediction. The current formulation defines a dropout-risk target from the final grade (G3 < 10) and excludes G1, G2, and G3 from model inputs to reduce target leakage. Random Forest, SVM, and Logistic Regression are compared with SHAP-based interpretation. The associated paper is submitted and under review.",
    tags: ["Conference Paper", "Under Review", "Random Forest", "SVM", "Logistic Regression", "SHAP", "Zero Leakage"],
    metrics: [
      { label: "Publication Type", value: "Conference Paper" },
      { label: "Peer-Review Status", value: "Submitted / Under Review" },
      { label: "Benchmarked Models", value: "RF, SVM, LogReg" },
      { label: "Explainability", value: "Tree & Kernel SHAP" },
    ],
    technologies: ["Python", "Scikit-Learn", "Random Forest", "Support Vector Machines", "Logistic Regression", "SHAP", "Pandas"],
    challenges: [
      "Preventing historical intermediate exam marks (G1/G2) from contaminating features while isolating actionable behavioral and socio-economic variables.",
      "Delivering statistical predictive accuracy that non-technical counselors can inspect through intuitive graphical explanations."
    ],
    solutions: [
      "Enforced a strict zero-leakage boundary isolating clean behavioral indicators (study time, parental education, absences).",
      "Benchmarked multiple model paradigms and constructed SHAP waterfall summaries revealing high-leverage intervention targets."
    ],
    results: [
      "The associated research manuscript is submitted and under review."
    ],
    featured: true,
    accent: "#3ad7ff",
    accentRgb: "58, 215, 255",
    github: "https://github.com/harshkhamkar26/Student_Performance_XAI",
    status: "Submitted / Under Review",
  },
  {
    slug: "sentinel-x",
    title: "SENTINEL-X — Agentic SOC & Threat Investigation",
    subtitle: "Agentic SOC Architecture · Evidence-Grounded Investigation · Human Approval",
    domain: "Agentic AI & Cybersecurity",
    category: "Agentic AI",
    description: "A developing agentic security-operations project. Its documented scope covers security-event ingestion and normalization, detection and correlation, SOC posture assessment, evidence-backed agent investigation, approval-gated response workflows, and audit trails. The repository includes requirements and architecture documentation; planned capabilities should not be mistaken for a fully deployed autonomous SOC.",
    tags: ["Agentic AI", "Cybersecurity", "SIEM / SOAR", "Threat Intel", "FastAPI"],
    metrics: [],
    technologies: ["Python", "Agentic AI", "Cybersecurity", "SIEM/SOAR Concepts", "Threat Modelling"],
    challenges: [
      "Severe analyst alert fatigue caused by thousands of un-correlated SIEM notifications daily.",
      "Unbounded autonomous action risks causing inadvertent network disruption."
    ],
    solutions: [
      "Documented an investigation workflow with evidence-backed findings and human approval.",
      "Specified controlled response and audit-trail requirements for future implementation."
    ],
    results: [
      "The current repository documents the initial project baseline, requirements, architecture, and planned investigation and response workflow. Implementation and validation remain ongoing."
    ],
    featured: true,
    accent: "#ffd23a",
    accentRgb: "255, 210, 58",
    github: "https://github.com/harshkhamkar26/SENTINEL-X",
    status: "Research in progress",
  },
  {
    slug: "multimodal-deepfake-detection",
    title: "Multimodal Audio-Visual Deepfake Detection",
    subtitle: "Cross-Manipulation Generalization · Reliability Temporal Attention Fusion",
    domain: "Deep Learning & Vision",
    category: "Machine Learning",
    description: "A research project investigating robust audio-visual deepfake detection. The proposed approach studies temporal segment analysis, modality reliability, dynamic fusion, disagreement analysis, and cross-manipulation evaluation. The repository identifies LAV-DF as the primary dataset, with final experimental setup dependent on access, decoding, label, and split validation.",
    tags: ["Deep Learning", "Computer Vision", "Audio Processing", "PyTorch", "Transformers"],
    metrics: [
      { label: "Modality Stream", value: "Audio + Video" },
      { label: "Fusion Technique", value: "Reliability Attention" },
      { label: "Generalization", value: "Cross-Manipulation" },
      { label: "Framework", value: "PyTorch & Librosa" },
    ],
    technologies: ["PyTorch", "TorchAudio", "OpenCV", "Temporal CNNs", "Librosa", "Transformers"],
    challenges: [
      "Deepfakes trained with modern diffusion models easily fool single-modality detectors.",
      "Temporal desynchronization between speech phonemes and lip visemes under heavy network compression."
    ],
    solutions: [
      "Proposed audio and visual feature analysis at temporal-segment level.",
      "Outlined reliability-aware fusion and modality-disagreement analysis for evaluation."
    ],
    results: [
      "The repository currently documents a research architecture and evaluation hypotheses. Generalization claims require completion of controlled experiments and should not be treated as established results."
    ],
    featured: true,
    accent: "#ff2e97",
    accentRgb: "255, 46, 151",
    github: "https://github.com/harshkhamkar26/multimodal-deepfake-detection",
    status: "Research in progress",
  },
  {
    slug: "uai-sports-club-platform",
    title: "UAI Sports Club Management Platform",
    subtitle: "React + TypeScript + Vite · Express API Starter · Sports Management",
    domain: "Full-Stack Systems & Leadership",
    category: "Full-Stack Engineering",
    description: "A React and TypeScript/Vite frontend with an Express API starter for a university sports-management platform. The repository currently documents a responsive dashboard scaffold, sample fixture cards, and planned API/database workflows. Authentication, persistent CRUD, live results, and production standings are explicitly listed as future implementation work.",
    tags: ["Full-Stack", "React", "TypeScript", "Vite", "Express"],
    metrics: [],
    technologies: ["React", "TypeScript", "Vite", "Express", "REST APIs"],
    challenges: [
      "Defining a clear interface for sports-club activities, fixtures, and tournament information.",
      "Separating sample dashboard content from future authenticated and database-backed workflows."
    ],
    solutions: [
      "Created a responsive React and TypeScript dashboard scaffold.",
      "Added an Express API starter and documented the planned data and API architecture."
    ],
    results: [
      "The current repository is an early scaffold. Its README distinguishes sample UI data from functionality planned for later implementation."
    ],
    featured: false,
    accent: "#ff6a1a",
    accentRgb: "255, 106, 26",
    github: "https://github.com/harshkhamkar26/uai-sports-club-platform",
    status: "Research in progress",
  },
  {
    slug: "bistro-cafe-management-system",
    title: "Bistro Café Website & Ordering System",
    subtitle: "HTML/CSS/JavaScript · Node.js/Express · MongoDB",
    domain: "Software Systems",
    category: "Full-Stack Engineering",
    description: "A café website and ordering experience with menu browsing, cart interactions, authentication endpoints, and a Node/Express backend. The repository README documents MongoDB/Mongoose persistence and JWT-based authentication; it does not establish a deployed point-of-sale or inventory-management system.",
    tags: ["Web Development", "Node.js", "Express", "MongoDB", "Authentication"],
    metrics: [],
    technologies: ["HTML5", "CSS3", "JavaScript", "Node.js", "Express", "MongoDB", "Mongoose"],
    challenges: [
      "Providing a clear menu-browsing and ordering experience across screen sizes.",
      "Connecting frontend authentication and cart workflows with backend services."
    ],
    solutions: [
      "Built a responsive frontend with menu and cart interactions.",
      "Documented Express authentication endpoints and MongoDB-backed persistence."
    ],
    results: [
      "The repository provides a web application foundation for café browsing, authentication, and ordering workflows. No measured operational impact is claimed."
    ],
    featured: false,
    accent: "#ff6a1a",
    accentRgb: "255, 106, 26",
    github: "https://github.com/harshkhamkar26/bistro-cafe-management-system",
    status: "Implemented",
  },
  {
    slug: "sports-analytics-research",
    title: "Pressure-Based IPL Performance Analytics",
    subtitle: "IPL Pressure Index · Win Probability · Clutch Repeatability · BBL Transfer",
    domain: "Analytics & ML",
    category: "Research",
    description: "A sports analytics research project focused on IPL match-situation pressure, calibrated win-probability modelling, player clutch-performance analysis, K-Means player archetypes, pace-versus-spin matchups, dot-ball momentum, and cross-league evaluation using BBL data.",
    tags: ["Sports Analytics", "Python", "Machine Learning", "Data Visualization"],
    metrics: [
      { label: "IPL Matches", value: "1,243" },
      { label: "Deliveries", value: "295,557" },
      { label: "IPL Test ROC-AUC", value: "0.8155" },
      { label: "BBL Transfer ROC-AUC", value: "0.8044" },
    ],
    technologies: ["Python", "Pandas", "Scikit-Learn", "Streamlit", "Power BI"],
    challenges: [
      "Quantifying match-situation pressure from ball-by-ball cricket context.",
      "Evaluating probability calibration, player repeatability, and transfer to a second T20 league."
    ],
    solutions: [
      "Built a pressure-index and win-probability research workflow using historical IPL match data.",
      "Documented clutch-performance, player-archetype, matchup, and BBL transfer analyses."
    ],
    results: [
      "The repository documents an empirical cricket analytics workflow. Its stated pressure metric represents observable match-situation pressure, not a player's internal mental or physiological state."
    ],
    featured: false,
    accent: "#3ad7ff",
    accentRgb: "58, 215, 255",
    github: "https://github.com/harshkhamkar26/Sports-Analytics-Research",
    status: "Research in progress",
  },
  {
    slug: "finance-intelligence-agent",
    title: "Finance Intelligence Agent",
    subtitle: "Evidence-Grounded Portfolio Analytics · AI Decision Support",
    domain: "Agentic AI & Financial Analytics",
    category: "Agentic AI",
    description: "A finance-focused AI application developed for a PL Capital AI portfolio analytics assessment. The repository describes an explainable, evidence-grounded system for portfolio analysis and decision support, with a public application and API documentation.",
    tags: ["Agentic AI", "Financial Analytics", "Portfolio Analysis", "FastAPI", "LLM"],
    metrics: [],
    technologies: ["Python", "FastAPI", "LLM APIs", "REST APIs"],
    challenges: [
      "Making financial analysis traceable to supporting evidence rather than relying on unsupported generated statements.",
      "Presenting analytical outputs through a usable application and API."
    ],
    solutions: [
      "Developed an application and API workflow for evidence-grounded portfolio analytics.",
      "Published interactive API documentation alongside the deployed application."
    ],
    results: [
      "A public application and API documentation are linked from the repository."
    ],
    featured: true,
    accent: "#9dfc3f",
    accentRgb: "157, 252, 63",
    github: "https://github.com/harshkhamkar26/PL_agent",
    demoUrl: "https://finance-intelligence-agent.vercel.app",
    status: "Implemented",
  },
  {
    slug: "vani-ai-assistant",
    title: "Vani — Multilingual AI Communication Assistant",
    subtitle: "Context-Aware Rewriting · Multilingual Communication · Model Routing",
    domain: "Agentic AI & Human-Centred AI",
    category: "Agentic AI",
    description: "A cross-platform AI communication companion designed to help users rewrite and adapt messages in context without leaving the application where they are communicating. The repository documents web, browser-extension, and mobile/keyboard-oriented experiences, multilingual support, contextual tones, and model-routing work.",
    tags: ["Generative AI", "Multilingual AI", "Context-Aware Writing", "Model Routing", "Accessibility"],
    metrics: [
      { label: "Backend Tests", value: "10 / 10" },
      { label: "Offline Multilingual Cases", value: "18 / 18" },
      { label: "Client Surfaces", value: "Web, Extension, Android" },
    ],
    technologies: ["JavaScript", "TypeScript", "LLM APIs", "Streaming APIs"],
    challenges: [
      "Reducing the friction of switching between a communication app and a separate AI assistant.",
      "Adapting phrasing to language, relationship, tone, and accessibility needs."
    ],
    solutions: [
      "Designed contextual rewriting workflows and multiple communication modes.",
      "Explored streaming and complexity-aware model routing for responsive interactions."
    ],
    results: [
      "The repository documents a multi-surface assistant and its intended capabilities; performance and language-quality claims require independent benchmarking."
    ],
    featured: true,
    accent: "#3ad7ff",
    accentRgb: "58, 215, 255",
    github: "https://github.com/harshkhamkar26/vani_ai_assistant",
    demoUrl: "https://vani-ai-companion.vercel.app/",
    status: "Research in progress",
  },
  {
    slug: "sportsperson-of-the-year",
    title: "Sportsperson of the Year",
    subtitle: "Sports Recognition Platform · Next.js · Prisma · Authentication",
    domain: "Full-Stack Product Engineering",
    category: "Full-Stack Engineering",
    description: "A web application for a sportsperson recognition workflow. The repository documents a Next.js Pages Router application using Prisma ORM and NextAuth, with SQLite for local development and guidance for a PostgreSQL production setup.",
    tags: ["Next.js", "Prisma", "NextAuth", "SQLite", "PostgreSQL"],
    metrics: [],
    technologies: ["Next.js", "React", "Prisma", "NextAuth", "SQLite", "PostgreSQL"],
    challenges: [
      "Supporting a structured recognition workflow with authenticated administration.",
      "Keeping local development setup straightforward while documenting a path to a hosted relational database."
    ],
    solutions: [
      "Built the application around Next.js, Prisma ORM, and NextAuth.",
      "Documented local SQLite setup and migration steps for a PostgreSQL deployment."
    ],
    results: [
      "A public web application is linked from the project."
    ],
    featured: true,
    accent: "#ffd23a",
    accentRgb: "255, 210, 58",
    github: "https://github.com/harshkhamkar26/sportsperson-of-the-year-nextjs",
    demoUrl: "https://sportsperson-of-the-year-nextjs.vercel.app/home",
    status: "Implemented",
  },
  {
    slug: "uai-sports-club-digital-headquarters",
    title: "UAI Sports Club — Digital Headquarters",
    subtitle: "Phase 1 Research · Information Architecture · Data Model · Security Planning",
    domain: "Sports Technology & Product Design",
    category: "Full-Stack Engineering",
    description: "A product-planning repository for a digital headquarters for Universal AI University Sports Club. The current Phase 1 deliverables cover benchmark research, sitemap and route planning, user journeys, a proposed PostgreSQL data model with row-level security, and open questions for stakeholder sign-off.",
    tags: ["Sports Technology", "Product Architecture", "Next.js", "TypeScript", "Supabase", "PostgreSQL"],
    metrics: [],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
    challenges: [
      "Defining a reliable information architecture for public club history, member services, alumni, sports events, and administration.",
      "Separating verified club information from sample or unapproved content and defining access controls for private workflows."
    ],
    solutions: [
      "Documented research findings, routes, user journeys, and a proposed relational data model.",
      "Established product principles for factual accuracy, traceable sample data, privacy, and role-based access."
    ],
    results: [
      "Phase 1 research and planning documentation is available; subsequent design and implementation phases remain future work."
    ],
    featured: false,
    accent: "#3ad7ff",
    accentRgb: "58, 215, 255",
    github: "https://github.com/harshkhamkar26/sports_club_uai",
    status: "Research in progress",
  }

];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
