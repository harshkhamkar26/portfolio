export const siteConfig = {
  name: "Harsh Khamkar",
  title: "Data Science Undergraduate · Applied AI · Trustworthy ML · AgriTech",
  tagline: "Building explainable ML, evidence-grounded AI products and offline-first systems that connect data science to real-world problems — including agricultural intelligence for Indian farmers.",
  location: "Mumbai, Maharashtra, India",
  coords: "",
  email: "harshkhamkar26@gmail.com",
  phone: "+91 9326508918",
  linkedin: "https://www.linkedin.com/in/harsh-khamkar-b4a54a32a/",
  github: "https://github.com/harshkhamkar26",
  resumeUrl: "/resume.pdf",
  photoUrl: "/images/harsh-khamkar.jpg",
  institution: "Universal AI University, Mumbai",
  degree: "B.Tech Data Science (Universal AI University · Expected 2028 · CGPA: 8.17)",
  keywords: [
    "Harsh Khamkar",
    "AI/ML Engineer",
    "Data Science Researcher",
    "Explainable AI",
    "SHAP",
    "TreeSHAP",
    "KernelSHAP",
    "Optuna Bayesian Optimization",
    "Imbalanced Tabular Classification",
    "Enterprise Analytics",
    "Choice India",
    "Power BI",
    "Zoho Analytics",
    "Universal AI University",
    "Mumbai",
    "Python",
    "Scikit-Learn",
    "Next.js",
    "AgriTech",
    "Offline-First PWA",
    "Deterministic Agronomy",
    "Farm Intelligence",
    "FAO-56 Irrigation",
    "Multilingual AI"
  ],
};

export const stationStops = [
  { id: "hero", no: "01", name: "ORIGIN", label: "Hero Terminal" },
  { id: "tracks", no: "02", name: "TRACKS", label: "5 Core Disciplines" },
  { id: "showcase", no: "03", name: "FLAGSHIP", label: "Flagship 3D Orbit" },
  { id: "depot", no: "04", name: "DEPOT", label: "Research & Code Fleet" },
  { id: "about", no: "05", name: "PROFILE", label: "Engineer Profile" },
  { id: "expedition", no: "06", name: "JOURNEY", label: "Experience & Timeline" },
  { id: "matrix", no: "07", name: "MATRIX", label: "Skills & Accreditations" },
  { id: "terminal", no: "08", name: "COMMS", label: "Dispatch Terminal" },
];

export const labItems = [
  { icon: "database" as const, value: 5, label: "Applied Project Domains" },
  { icon: "chart" as const, value: 2, label: "Industry Internship Experiences" },
  { icon: "flask" as const, value: 2, label: "Research Papers Under Review" },
  { icon: "brain" as const, value: 4, label: "Technical Project Tracks" },
];

export type TechnicalTrack = {
  id: string;
  no: string;
  name: string;
  long: string;
  accent: string;
  ink: string;
  line: string;
  skills: string[];
  applications: string[];
  relatedProjects: { name: string; slug: string }[];
  evidence: string;
};

export const tracks: TechnicalTrack[] = [
  {
    id: "aiml-xai",
    no: "01",
    name: "AIML & XAI",
    long: "Machine Learning & Explainable AI",
    accent: "#9dfc3f",
    ink: "#0f1a07",
    line: "Developing transparent ML models through rigorous statistical benchmarking, Bayesian hyperparameter optimization with Optuna, and TreeSHAP/KernelSHAP attribution auditing.",
    skills: ["TreeSHAP & KernelSHAP", "Optuna Bayesian Tuning", "SMOTE-NC Resampling", "Scikit-Learn", "Cost-Sensitive Thresholds", "Class Imbalance"],
    applications: ["Imbalanced tabular classification", "Hyperparameter sensitivity analysis", "Leakage-aware student outcome modelling"],
    relatedProjects: [
      { name: "Explainable Hyperparameter Optimization (Journal)", slug: "hyperparameter-optimization-xai" },
      { name: "Student Performance Prediction (Conference)", slug: "student-performance-xai" }
    ],
    evidence: "Two research manuscripts submitted and under review: one on explainable hyperparameter optimization and one on student-performance prediction."
  },
  {
    id: "data-bi",
    no: "02",
    name: "DATA & BI",
    long: "Data Engineering & Business Intelligence",
    accent: "#ff6a1a",
    ink: "#1d0c02",
    line: "Applying SQL, data preparation, business-intelligence tools, and dashboarding to turn operational data into clear business reporting.",
    skills: ["Power BI", "Zoho Analytics", "SQL Queries", "Data Preparation", "Pandas & NumPy", "AiSensy Workflow Exploration"],
    applications: ["Business KPI dashboards", "Sales and operational reporting", "Data quality and preparation", "Workflow automation exploration"],
    relatedProjects: [
      { name: "Enterprise BI & Data Operations", slug: "data-analytics-projects" }
    ],
    evidence: "Worked on SQL analysis, Zoho Analytics dashboards and reporting workflows during the Choice India internship."
  },
  {
    id: "genai-agentic",
    no: "03",
    name: "GENAI & AGENTS",
    long: "Generative AI & Autonomous Agents",
    accent: "#3ad7ff",
    ink: "#04141c",
    line: "Exploring agentic investigation workflows, multilingual AI assistance, and multimodal research architectures, with implementation status documented separately for each project.",
    skills: ["Agentic Tool Routing", "Function Calling", "Multi-Modal Audio-Visual Fusion", "Prompt Engineering", "Structured Output Parsing", "PyTorch Deep Learning"],
    applications: ["Agentic SOC Alert Correlation", "Cross-Manipulation Deepfake Defense", "Deterministic Tool Routing"],
    relatedProjects: [
      { name: "Finance Intelligence Agent", slug: "finance-intelligence-agent" },
      { name: "Vani AI Communication Assistant", slug: "vani-ai-assistant" },
      { name: "SENTINEL-X Agentic SOC", slug: "sentinel-x" },
      { name: "Multimodal Deepfake Detection", slug: "multimodal-deepfake-detection" }
    ],
    evidence: "SENTINEL-X documents an agentic SOC architecture; the multimodal deepfake repository records research hypotheses and evaluation plans."
  },
  {
    id: "systems-fullstack",
    no: "04",
    name: "SYSTEMS & FULLSTACK",
    long: "Software Systems & Full-Stack Engineering",
    accent: "#ffd23a",
    ink: "#1c1502",
    line: "Building web applications and software prototypes, with scope and implementation status described in each project repository.",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js & Express", "REST APIs"],
    applications: ["Sports-club digital experiences", "Web-based café ordering workflows", "Responsive application interfaces"],
    relatedProjects: [
      { name: "UAI Sports Club Platform", slug: "uai-sports-club-platform" },
      { name: "Bistro Café Website & Ordering", slug: "bistro-cafe-management-system" }
    ],
    evidence: "Worked on university sports-club digital experiences and a café web application; some repositories remain prototypes or scaffolds."
  },
  {
    id: "agritech",
    no: "05",
    name: "AGRITECH",
    long: "Agricultural Intelligence & Offline-First Systems",
    accent: "#79AD44",
    ink: "#10200f",
    line: "Building farmer-first agricultural decision support that combines deterministic agronomy, offline-capable product engineering, traceable data sources and multilingual assistance.",
    skills: ["Deterministic Agronomy", "Offline-First PWA", "Soil & Crop Analysis", "FAO-56 Irrigation", "Evidence Provenance", "Multilingual AI"],
    applications: ["Farm and plot record systems", "Soil, crop and irrigation decision support", "Farm ledger and market calculations", "Offline agricultural workflows"],
    relatedProjects: [
      { name: "Mitti Mitra — Soil Friend", slug: "mitti-mitra" }
    ],
    evidence: "Mitti Mitra v2 is a deployed agricultural intelligence PWA. Farm Digital Twin, satellite monitoring, advanced climate risk and FPO workflows are documented as v3 roadmap items, not completed capabilities."
  }
];

export type Publication = {
  id: string;
  title: string;
  type: "Journal Paper" | "Conference Paper";
  status: "Submitted / Under Review";
  venue: string;
  badge: string;
  accent: string;
  accentRgb: string;
  domain: string;
  authors: string;
  abstractSummary: string;
  problemStatement: string;
  dataset: string;
  methodology: string[];
  models: string[];
  results: string;
  contribution: string;
  limitations: string;
  tags: string[];
  github: string;
  slug: string;
  metrics: { label: string; value: string }[];
};

export const publications: Publication[] = [
  {
    id: "journal-tabular-hpo",
    title: "Explainable Hyperparameter Optimization for Imbalanced Tabular Classification",
    type: "Journal Paper",
    status: "Submitted / Under Review",
    venue: "Peer-Reviewed Scientific Journal (Submitted / Under Review)",
    badge: "Journal Paper · Under Review",
    accent: "#9dfc3f",
    accentRgb: "157, 252, 63",
    domain: "Machine Learning & Explainable AI",
    authors: "Harsh Khamkar et al.",
    abstractSummary: "An academic research investigation formulating an end-to-end framework addressing severe tabular class imbalance. Unifies Bayesian hyperparameter search via Optuna, SMOTE-NC mixed categorical/continuous resampling, cost-sensitive threshold adjustments, and TreeSHAP explainability to mathematically guarantee feature importance attribution stability across hyperparameter trials.",
    problemStatement: "Tabular class imbalance causes standard classification algorithms to deceptively achieve high overall accuracy while failing completely on minority critical classes. Concurrently, black-box Bayesian optimization unpredictably distorts underlying feature importance attributions across trials, preventing model deployment in regulated high-stakes domains.",
    dataset: "UCI Bank Marketing Benchmark (41,188 instances, 20 features) exhibiting severe positive-class skew.",
    methodology: [
      "Optuna Bayesian optimization balancing F1-macro and Precision-Recall Area Under Curve (PR-AUC).",
      "SMOTE-NC synthetic minority oversampling adapted for mixed continuous and categorical feature spaces.",
      "Cost-sensitive threshold adjustments tuned to minimize false-negative enterprise risk.",
      "Trial-by-trial TreeSHAP global summary and local attribution auditing to evaluate attribution drift."
    ],
    models: ["LightGBM", "XGBoost", "Random Forest", "Optuna Bayesian Engine"],
    results: "Verified mathematically stable feature attributions across top-performing hyperparameter configurations while achieving statistically superior F1-macro and PR-AUC over default baselines.",
    contribution: "First end-to-end open framework coupling Bayesian hyperparameter search with explicit SHAP attribution stability guarantees for imbalanced tabular classification.",
    limitations: "Evaluated primarily on tabular banking domain benchmarks; computational overhead scales with large-scale TreeSHAP evaluation across thousands of optimization trials.",
    tags: ["Journal Paper", "Under Review", "Explainable AI", "Optuna", "TreeSHAP", "SMOTE-NC", "Tabular Data"],
    github: "https://github.com/harshkhamkar26/Hyperparameter-Optimization-XAI",
    slug: "hyperparameter-optimization-xai",
    metrics: [
      { label: "Publication Type", value: "Journal Paper" },
      { label: "Peer-Review Status", value: "Submitted / Under Review" },
      { label: "Optimization", value: "Optuna Bayesian" },
      { label: "Explainability", value: "TreeSHAP Stability" }
    ]
  },
  {
    id: "conf-student-perf",
    title: "SHAP-Based Explainable Student Performance Prediction Using Random Forest, SVM, and Logistic Regression",
    type: "Conference Paper",
    status: "Submitted / Under Review",
    venue: "International Academic Conference (Submitted / Under Review)",
    badge: "Conference Paper · Under Review",
    accent: "#3ad7ff",
    accentRgb: "58, 215, 255",
    domain: "Educational Data Mining & XAI",
    authors: "Harsh Khamkar et al.",
    abstractSummary: "A comparative machine learning benchmark predicting secondary student academic outcomes across mathematics and Portuguese language cohorts. Formulates a strict zero-leakage pipeline filtering downstream test marks to isolate true behavioral predictors (study habits, parental education, absences) using Random Forest, SVM, and Logistic Regression with TreeSHAP & KernelSHAP interpretability.",
    problemStatement: "Existing academic prediction frameworks frequently contaminate feature matrices with intermediate exam grades (G1/G2), resulting in artificial predictive inflation without offering actionable early-intervention insights for educators.",
    dataset: "Combined Mathematics (395 records) and Portuguese Language (649 records) secondary school cohorts.",
    methodology: [
      "Strict zero-leakage feature filtration strictly eliminating intermediate grade markers.",
      "Multi-model comparative benchmark across Random Forest, Support Vector Machines (SVM), and Logistic Regression.",
      "K-fold cross-validation and hyperparameter calibration.",
      "TreeSHAP and KernelSHAP attribution matrices providing actionable intervention blueprints."
    ],
    models: ["Random Forest", "Support Vector Machines (Linear/RBF)", "Regularized Logistic Regression"],
    results: "Isolated study time, past failures, and parental education as dominant early predictors; established that non-linear Random Forest with SHAP interpretability delivers highest actionable fidelity without leakage.",
    contribution: "Formulated a transparent, leak-free early-warning framework that non-technical counselors can interpret directly via SHAP waterfall graphs.",
    limitations: "Dataset constrained to secondary public education cohorts in a single geographic region; longitudinal tracking across university cohorts remains future work.",
    tags: ["Conference Paper", "Under Review", "Random Forest", "SVM", "Logistic Regression", "SHAP", "Zero Leakage"],
    github: "https://github.com/harshkhamkar26/Student_Performance_XAI",
    slug: "student-performance-xai",
    metrics: [
      { label: "Publication Type", value: "Conference Paper" },
      { label: "Peer-Review Status", value: "Submitted / Under Review" },
      { label: "Evaluated Models", value: "RF, SVM, LogReg" },
      { label: "Explainability", value: "Tree & Kernel SHAP" }
    ]
  }
];

export const metrics = [
  { label: "Research Papers", value: "2", suffix: " Under Review" },
  { label: "Project Tracks", value: "4", suffix: " Core Areas" },
  { label: "Graduation Target", value: "2028", suffix: " Expected" },
  { label: "Academic Standing", value: "8.17", suffix: " CGPA" },
];

export const experiences = [
  {
    company: "Choice India (The Joy of Earning)",
    role: "Business Analyst Intern",
    period: "18 May 2026 – 18 July 2026",
    location: "Mumbai, India",
    badge: "Industry Internship",
    color: "#ff6a1a",
    highlights: [
      "Worked with SQL and business data to support data preparation, analysis, and reporting workflows.",
      "Built and worked with Zoho Analytics reporting, including sales and MakeMyTrip-related dashboard work.",
      "Worked on dashboarding and KPI-oriented business reporting; specific deployment counts are not published here.",
      "Explored AiSensy WhatsApp automation and related workflow integrations.",
      "Worked with SQL query tables and reporting workflows to support business analysis."
    ]
  },
  {
    company: "One Globe Buildcon LLP",
    role: "Technology & Innovation Intern",
    period: "April 2025 – July 2025",
    location: "Nagpur, India",
    badge: "Industry Internship",
    color: "#9dfc3f",
    highlights: [
      "Worked with Python and machine-learning libraries including Scikit-learn as part of technology and innovation work.",
      "Worked on data handling and visualization alongside software development tasks.",
      "Developed frontend interfaces using HTML, CSS, JavaScript, and React."
    ]
  },
];

export const journeyTimeline = [
  {
    year: "2025–2026",
    title: "Academic Research & Peer-Reviewed Submissions",
    institution: "Scientific Journals & Academic Conferences",
    details: "Two research manuscripts are submitted and under review: one on explainable hyperparameter optimization for imbalanced tabular classification, and one on SHAP-based student performance prediction."
  },
  {
    year: "18 May–18 Jul 2026",
    title: "Business Analyst Intern",
    institution: "Choice India (The Joy of Earning)",
    details: "Worked on SQL-based analysis, Zoho Analytics dashboards and reporting workflows, MakeMyTrip-related analysis, and AiSensy automation exploration."
  },
  {
    year: "Apr–Jul 2025",
    title: "Technology & Innovation Intern",
    institution: "One Globe Buildcon LLP",
    details: "Worked with Python and machine-learning libraries alongside HTML, CSS, JavaScript, and React-based frontend development."
  },
  {
    year: "2024–2028",
    title: "B.Tech in Artificial Intelligence, Machine Learning & Data Science",
    institution: "Universal AI University, Mumbai",
    details: "Current CGPA: 8.17. Core curriculum in Statistical Learning, Big Data Systems, Explainable AI, and Quantitative Reasoning."
  }
];

export const certifications = [
  {
    name: "Artificial Intelligence: Technologies, Applications & Trends",
    issuer: "Columbia University (edX)",
    year: "2025",
    accent: "#3ad7ff",
    tag: "AI & ML",
    description: "Rigorous coursework in core AI principles, supervised/unsupervised machine learning paradigms, search algorithms, and intelligent agent designs."
  },
  {
    name: "Power BI & Business Intelligence Certification",
    issuer: "DataCamp",
    year: "2025",
    accent: "#ff6a1a",
    tag: "BI & Analytics",
    description: "Star-schema dimensional modeling, complex DAX expressions, data transformations, and automated enterprise reporting pipelines."
  },
  {
    name: "Machine Learning with Python & Scikit-Learn",
    issuer: "DataCamp",
    year: "2024",
    accent: "#9dfc3f",
    tag: "Data Science",
    description: "Statistical modeling, cross-validation, regularization, hyperparameter tuning, and ensemble methods with Scikit-learn."
  },
  {
    name: "SQL & Relational Database Engineering",
    issuer: "DataCamp / HCLTech",
    year: "2024",
    accent: "#ffd23a",
    tag: "Database",
    description: "Relational query optimization, window functions, complex joins, subqueries, and ACID-compliant transaction design."
  }
];

export const leadership = [
  {
    title: "President — UAI Sports Club",
    org: "Universal AI University (2026)",
    badge: "Executive Leadership",
    description: "Led sports-club activities, student participation, event planning, and coordination across university sports initiatives."
  },
  {
    title: "Competitive Basketball Athlete & University Football Vice-Captain",
    org: "Competitive Varsity Athletics",
    badge: "Athletic Accolade",
    description: "Participated in competitive basketball at national level and represented university teams in sport."
  },
  {
    title: "Sports Event Operations & Leadership",
    org: "Universal AI University",
    badge: "Operations Head",
    description: "Contributed to planning and operations for university sports and student events, including futsal and campus tournaments."
  }
];

export const verifiableEvidence = [
  {
    domain: "Financial & Enterprise Analytics",
    metric: "Business Analytics",
    detail: "Worked on SQL-based analysis, Zoho Analytics dashboards, and business reporting during the Choice India internship."
  },
  {
    domain: "Business Intelligence",
    metric: "BI & Reporting",
    detail: "Worked with dashboarding and KPI reporting workflows; detailed public artifacts are being organized."
  },
  {
    domain: "Explainable AI Research",
    metric: "2 Papers Submitted",
    detail: "Authored 1 Journal & 1 Conference paper under review on Optuna Bayesian optimization & TreeSHAP."
  },
  {
    domain: "Full-Stack & Systems Engineering",
    metric: "Sports Leadership",
    detail: "Served in university sports leadership and contributed to sports-club digital projects."
  },
  {
    domain: "Academic Rigor",
    metric: "B.Tech Data Science",
    detail: "B.Tech Data Science student at Universal AI University; expected graduation in 2028."
  },
  {
    domain: "Executive Leadership",
    metric: "Sports Club Leadership",
    detail: "Sports Club President and university football team Vice-Captain; also participates in competitive basketball."
  }
];

export const atsKeywords = [
  { keyword: "Data Analytics & SQL", evidence: "SQL-based analysis and reporting workflows during Choice India internship" },
  { keyword: "Explainable AI (TreeSHAP & KernelSHAP)", evidence: "2 Research Papers Under Review" },
  { keyword: "Bayesian Optimization (Optuna)", evidence: "Journal Paper Benchmark Implementation" },
  { keyword: "Business Intelligence", evidence: "Zoho Analytics dashboarding and reporting work" },
  { keyword: "Agentic AI & Autonomous Systems", evidence: "SENTINEL-X architecture and Finance Intelligence Agent project" },
  { keyword: "Python (NumPy, Pandas, Scikit-learn)", evidence: "Core Engineering Stack across Internships" },
  { keyword: "Class Imbalance & SMOTE-NC", evidence: "Bank Marketing Benchmark Formulation" },
  { keyword: "Zoho Analytics & Workflow Automation", evidence: "Dashboard and reporting work; AiSensy workflow exploration" },
];
