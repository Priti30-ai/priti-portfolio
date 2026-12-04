export type ProjectFilterCategory =
  | "All"
  | "Full-Stack Development"
  | "AI / ML"
  | "Cloud Computing"
  | "Mobile Development";

export type ProjectStatusTone = "emerald" | "blue" | "amber" | "violet";

export interface ArchitectureStep {
  label: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  filterCategories: Exclude<ProjectFilterCategory, "All">[];
  featured?: boolean;
  status: string;
  statusTone: ProjectStatusTone;
  accentGradient: string;
  visualTag: string;
  shortDescription: string;
  problemStatement: string;
  solution: string;
  techStack: string[];
  features: string[];
  technicalContribution: string[];
  architecture?: ArchitectureStep[];
  githubUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  liveNote?: string;
}

export const PROJECT_CATEGORIES: ProjectFilterCategory[] = [
  "All",
  "Full-Stack Development",
  "AI / ML",
  "Cloud Computing",
  "Mobile Development",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "studyvault",
    title: "StudyVault",
    subtitle: "Cloud-Based Document Management System",
    categoryLabel: "Full-Stack Development | Cloud Computing",
    filterCategories: ["Full-Stack Development", "Cloud Computing"],
    featured: true,
    status: "Deployed (AWS EC2 + S3)",
    statusTone: "emerald",
    accentGradient: "from-violet-500/20 via-indigo-500/15 to-cyan-500/20",
    visualTag: "MERN · AWS S3 · EC2 · Docker",
    shortDescription:
      "A MERN-based cloud document management application enabling users to securely upload, organize, and manage files using private AWS S3 storage, JWT authentication, and AWS EC2 deployment.",
    problemStatement:
      "Students and individual users often scatter notes, assignments, and PDFs across devices without centralized organization, tenant isolation, or secure cloud storage.",
    solution:
      "Built a full-stack MERN application backed by MongoDB Atlas and a private AWS S3 bucket, isolating files under user-specific users/ prefixes while protecting the Express API with JWT HS256 auth and defense-in-depth middleware.",
    techStack: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "AWS S3",
      "AWS EC2",
      "MongoDB Atlas",
      "JWT Authentication",
      "Docker",
    ],
    features: [
      "Secure document upload, organization, and management",
      "Private AWS S3 bucket integration with user-scoped users/ prefixes",
      "JWT HS256 authentication and authorization",
      "Helmet security headers, CORS whitelist, rate limiting, and input sanitization",
      "MongoDB Atlas persistence and Docker-based EC2 deployment workflow",
    ],
    technicalContribution: [
      "Built the MERN architecture integrating React frontend, Express REST API, and MongoDB Atlas.",
      "Configured private AWS S3 storage using user-specific users/ prefixes for file isolation.",
      "Implemented JWT HS256 authentication, Helmet security headers, CORS allowlisting, rate limiting, and input sanitization.",
      "Prepared Docker-based deployment workflows and AWS EC2 cloud deployment.",
    ],
    architecture: [
      { label: "React Client", detail: "Auth & Document UI" },
      { label: "Express API", detail: "JWT HS256 · Helmet · Rate Limit" },
      { label: "MongoDB Atlas", detail: "User & Document Metadata" },
      { label: "AWS S3 (Private)", detail: "users/<id>/ Object Storage" },
      { label: "AWS EC2 + Docker", detail: "Containerized Deployment" },
    ],
    githubUrl: "https://github.com/Priti30-ai/StudyVault",
    liveUrl: "https://studyvault-priti.duckdns.org/",
    liveLabel: "Live Deployment (DuckDNS)",
    liveNote:
      "Hosted on AWS EC2 via DuckDNS. Availability and SSL certificate status depend on active EC2 runtime.",
  },
  {
    id: "ai-image-detection",
    title: "AI-Generated Image Detection System",
    subtitle: "CNN-Based Synthetic vs. Real Image Classifier",
    categoryLabel: "Artificial Intelligence | Deep Learning",
    filterCategories: ["AI / ML"],
    featured: true,
    status: "Completed",
    statusTone: "blue",
    accentGradient: "from-cyan-500/20 via-blue-500/15 to-indigo-500/20",
    visualTag: "Python · TensorFlow · Keras · CNN",
    shortDescription:
      "A Convolutional Neural Network classification system trained on the 120,000-image CIFAKE dataset to distinguish real photographs from AI-generated images.",
    problemStatement:
      "As synthetic image generation improves, manual visual inspection is increasingly unreliable for separating real images from AI-generated content.",
    solution:
      "Trained and evaluated a CNN model in Python using TensorFlow and Keras on balanced 32 × 32 RGB samples from the CIFAKE dataset (100,000 training / 20,000 testing, FAKE = 0, REAL = 1).",
    techStack: [
      "Python",
      "TensorFlow",
      "Keras",
      "CNN",
      "Deep Learning",
      "NumPy",
      "Matplotlib",
      "Scikit-learn",
    ],
    features: [
      "Binary CNN classification (FAKE = 0, REAL = 1)",
      "Balanced 120,000-image CIFAKE pipeline (32 × 32 RGB)",
      "Real vs. AI-generated prediction outputs",
      "Classification metrics and confusion matrix diagnostics",
    ],
    technicalContribution: [
      "Prepared the balanced 100,000 train / 20,000 test pipeline on the CIFAKE dataset.",
      "Built and trained the TensorFlow/Keras Convolutional Neural Network classifier.",
      "Analyzed predictions on the holdout test split using Scikit-learn and Matplotlib visualizations.",
    ],
    architecture: [
      { label: "CIFAKE Dataset", detail: "120k Images (32×32 RGB)" },
      { label: "Data Split", detail: "100k Train / 20k Test" },
      { label: "Keras CNN", detail: "Feature Extraction Layers" },
      { label: "Binary Classifier", detail: "FAKE (0) vs. REAL (1)" },
    ],
    githubUrl: "https://github.com/Priti30-ai/AI-Generated-Image-Detection",
  },
  {
    id: "preflight",
    title: "PreFlight",
    subtitle: "AI-Powered Analysis & Matching Project",
    categoryLabel: "Artificial Intelligence | Machine Learning",
    filterCategories: ["AI / ML"],
    status: "Tested",
    statusTone: "blue",
    accentGradient: "from-sky-500/20 via-indigo-500/15 to-purple-500/20",
    visualTag: "AI / ML · Matching · Evaluation Suite",
    shortDescription:
      "An AI/ML-focused project designed to demonstrate intelligent analysis and matching capabilities, backed by structured AI and evaluation test suites.",
    problemStatement:
      "Evaluating automated matching and intelligent analysis workflows reliably requires structured validation rather than ad-hoc qualitative checks.",
    solution:
      "Combines AI-driven analysis and matching workflows with dedicated automated test suites and benchmark evaluation pipelines.",
    techStack: [
      "Artificial Intelligence",
      "Machine Learning",
      "Intelligent Matching",
      "Automated Testing",
      "Model Evaluation",
    ],
    features: [
      "Intelligent analysis and automated matching workflows",
      "Automated AI unit and integration test suites",
      "Dedicated evaluation test pipeline for matching quality",
    ],
    technicalContribution: [
      "Participated in AI/ML analysis, matching workflows, and test-driven validation.",
      "Hosted at collaborative repository Shravani348/PreFlight.",
    ],
    githubUrl: "https://github.com/Shravani348/PreFlight",
  },
  {
    id: "civic-issues-platform",
    title: "Civic Issues Reporting & Resolution Platform",
    subtitle: "Smart India Hackathon Related Prototype (Nagarsathi)",
    categoryLabel: "Full-Stack Development | Mobile Application",
    filterCategories: ["Full-Stack Development", "Mobile Development"],
    status: "Prototype",
    statusTone: "amber",
    accentGradient: "from-amber-500/20 via-orange-500/15 to-rose-500/20",
    visualTag: "React Native · React.js · Node.js · MongoDB",
    shortDescription:
      "A civic issue reporting and resolution prototype developed as part of a Smart India Hackathon-related project to help citizens submit local issues and help authorities track resolutions.",
    problemStatement:
      "Citizens often lack a structured, transparent way to report local civic problems with photo proof and location context while tracking resolution progress.",
    solution:
      "Proposed and prototyped a mobile + web system combining React Native, React.js, Node.js, Express.js, and MongoDB to support photo-based reporting, location tagging, issue tracking, and notifications.",
    techStack: ["React Native", "React.js", "Node.js", "Express.js", "MongoDB"],
    features: [
      "Civic issue reporting with photo submission",
      "Location-based issue tagging",
      "Status tracking and administrative management",
      "Update notification workflow",
    ],
    technicalContribution: [
      "Contributed to full-stack and mobile system design for Smart India Hackathon-related prototype.",
      "Structured citizen reporting workflows and administrative issue management views.",
    ],
    architecture: [
      { label: "Citizen Mobile", detail: "React Native + Photo & GPS" },
      { label: "REST Backend", detail: "Node.js + Express.js" },
      { label: "Database", detail: "MongoDB Issue Records" },
      { label: "Admin Web View", detail: "React.js Tracking & Updates" },
    ],
  },
  {
    id: "agrishop",
    title: "Agrishop",
    subtitle: "Agriculture E-Commerce Platform",
    categoryLabel: "Full-Stack Development | E-Commerce",
    filterCategories: ["Full-Stack Development"],
    status: "Completed",
    statusTone: "emerald",
    accentGradient: "from-emerald-500/20 via-teal-500/15 to-cyan-500/20",
    visualTag: "PHP · MySQL · Tailwind CSS · JavaScript",
    shortDescription:
      "An agriculture-focused e-commerce platform enabling farmers to browse and order fertilizers, pesticides, and herbicides with cart management and SMS/email notifications.",
    problemStatement:
      "Farmers often lack a streamlined digital commerce platform tailored to agricultural inputs, transparent product listings, and order updates.",
    solution:
      "Built a responsive web commerce application using HTML, CSS, JavaScript, Tailwind CSS, PHP, and MySQL featuring product catalogs, cart and order management, and SMS/email notifications.",
    techStack: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "PHP", "MySQL"],
    features: [
      "Agricultural product catalog (fertilizers, pesticides, herbicides)",
      "Shopping cart and order management",
      "SMS and email notification functionality",
      "Agricultural resources and responsive UI",
    ],
    technicalContribution: [
      "Developed responsive frontend pages using HTML, Tailwind CSS, and JavaScript.",
      "Implemented PHP server-side logic and MySQL schema for products, carts, and orders.",
      "Integrated SMS and email notification workflows for user order updates.",
    ],
    githubUrl: "https://github.com/Priti30-ai/Agrishop",
  },
  {
    id: "dev-career-intelligence",
    title: "Developer Career Intelligence System",
    subtitle: "AI-Powered Repository & Skill Analysis Concept",
    categoryLabel: "AI-Powered Developer Tools",
    filterCategories: ["AI / ML", "Full-Stack Development"],
    status: "In Development",
    statusTone: "violet",
    accentGradient: "from-purple-500/20 via-pink-500/15 to-indigo-500/20",
    visualTag: "React · FastAPI · pgvector · AST · RAG",
    shortDescription:
      "An intelligent developer career analysis project in active development on the Priti branch, exploring repository parsing, skill mapping, and career-oriented insights.",
    problemStatement:
      "Static resumes rarely reflect the actual technical depth, code structure, and engineering patterns present across a developer's repositories.",
    solution:
      "Exploring an architecture combining React/Vite and Python FastAPI with PostgreSQL/pgvector, GitHub API ingestion, Python AST and Tree-sitter parsing, RAG, and AI agents.",
    techStack: [
      "React",
      "Vite",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "GitHub API",
      "Python AST",
      "Tree-sitter",
      "Machine Learning",
      "RAG",
      "AI Agents",
    ],
    features: [
      "Active backend test coverage on the Priti development branch",
      "Planned architecture: GitHub API repository ingestion",
      "Planned architecture: Code structure parsing via Python AST & Tree-sitter",
      "Planned architecture: Vector search & RAG recommendations with pgvector and AI agents",
    ],
    technicalContribution: [
      "Actively contributing on the Priti development branch.",
      "Note: Listed technologies represent the planned and explored architecture under active iteration.",
    ],
    architecture: [
      { label: "GitHub API", detail: "Planned Repo Ingestion" },
      { label: "AST / Tree-sitter", detail: "Planned Code Parsing" },
      { label: "FastAPI + pgvector", detail: "Backend & Vector Store" },
      { label: "RAG + AI Agents", detail: "Planned Insights Engine" },
      { label: "React + Vite", detail: "Frontend Interface" },
    ],
    githubUrl: "https://github.com/Priti30-ai/developer-career-intelligence",
  },
];
