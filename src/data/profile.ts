export interface SocialProfile {
  name: "GitHub" | "LinkedIn" | "LeetCode" | "Email";
  label: string;
  handle: string;
  href: string;
}

export interface InterestItem {
  id: string;
  title: string;
  tag: string;
  iconName: "Code2" | "Brain" | "Sparkles" | "Cloud" | "Target";
}

export interface EducationEntry {
  id: string;
  statusLabel: string;
  title: string;
  institution: string;
  location: string;
  badge: string;
  academicHighlight?: string;
  summary: string;
}

export interface InternshipEntry {
  id: string;
  role: string;
  organization: string;
  type: string;
  summary: string;
  learnings: string[];
  technologies: string[];
}

export interface ProjectExperienceItem {
  id: string;
  number: string;
  projectTitle: string;
  focusArea: string;
  summary: string;
  technologies: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  dateLabel: string;
  description: string;
  certificateUrl?: string;
}

export const NAV_SECTIONS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
] as const;

export const PROFILE = {
  fullName: "Priti Shashikant Ahire",
  shortName: "Priti Ahire",
  designation:
    "Full-Stack Developer | AI/ML Enthusiast | Cloud Computing Explorer",
  heroHeadlinePrefix: "Building Web Experiences &",
  heroHeadlineAccent: "Exploring Intelligent Technologies.",
  heroRoles: [
    "Third Year B.E. IT Student",
    "Full-Stack Developer (MERN)",
    "AI/ML & Deep Learning Enthusiast",
    "Generative AI & Cloud Explorer",
  ],
  heroIntro:
    "Third Year B.E. Information Technology student passionate about full-stack web development, AI/ML, and building practical software solutions.",
  aboutStatement:
    "An IT engineering student who enjoys building full-stack applications, exploring AI-powered solutions, and working with emerging technologies.",
  aboutSubtext:
    "Currently pursuing Third Year B.E. in Information Technology at Dr. D. Y. Patil Institute of Technology, Pimpri, Pune (Direct Second Year admission, Second Year CGPA: 9.35) after completing a Diploma in Computer Technology at Government Polytechnic, Nashik.",
  email: "ahirepritiii@gmail.com",
  resumePath: "/Priti Ahire Resume.pdf",
  resumeDownloadName: "Priti_Ahire_Resume.pdf",
};

export const SOCIAL_PROFILES: SocialProfile[] = [
  {
    name: "GitHub",
    label: "GitHub",
    handle: "github.com/Priti30-ai",
    href: "https://github.com/Priti30-ai",
  },
  {
    name: "LinkedIn",
    label: "LinkedIn",
    handle: "linkedin.com/in/ahire-priti",
    href: "https://www.linkedin.com/in/ahire-priti",
  },
  {
    name: "LeetCode",
    label: "LeetCode",
    handle: "leetcode.com/Priti_30",
    href: "https://leetcode.com/Priti_30",
  },
  {
    name: "Email",
    label: "Email",
    handle: "ahirepritiii@gmail.com",
    href: "mailto:ahirepritiii@gmail.com",
  },
];

export const INTEREST_PILLARS: InterestItem[] = [
  {
    id: "fullstack",
    title: "Full-Stack Development",
    tag: "MERN · REST APIs · Security",
    iconName: "Code2",
  },
  {
    id: "aiml",
    title: "Artificial Intelligence & Machine Learning",
    tag: "Python · Scikit-learn · Modeling",
    iconName: "Brain",
  },
  {
    id: "dl-genai",
    title: "Deep Learning & Generative AI",
    tag: "CNN · LLMs · RAG · Agentic AI",
    iconName: "Sparkles",
  },
  {
    id: "cloud",
    title: "Cloud Computing",
    tag: "AWS EC2 · AWS S3 · Docker",
    iconName: "Cloud",
  },
  {
    id: "problem-solving",
    title: "Building Practical Software Solutions",
    tag: "Clean Architecture · Real-World Apps",
    iconName: "Target",
  },
];

export const EDUCATION_ITEMS: EducationEntry[] = [
  {
    id: "be-it",
    statusLabel: "Third Year — Currently Pursuing",
    title: "B.E. Information Technology",
    institution: "Dr. D. Y. Patil Institute of Technology, Pimpri, Pune",
    location: "Pimpri, Pune",
    badge: "Direct Second Year Admission",
    academicHighlight: "Second Year CGPA: 9.35",
    summary:
      "Focusing on software engineering, data structures, databases, computer networks, cloud deployment, and applied AI/ML projects.",
  },
  {
    id: "diploma-ct",
    statusLabel: "Completed",
    title: "Diploma in Computer Technology",
    institution: "Government Polytechnic, Nashik",
    location: "Nashik, Maharashtra",
    badge: "Computer Technology",
    summary:
      "Built core foundations in programming languages, object-oriented design, relational databases, and web application development.",
  },
];

export const INTERNSHIP_EXPERIENCE: InternshipEntry = {
  id: "sumago-internship",
  role: "Intern — Python, Data Science & AI/ML Exposure",
  organization: "Sumago Infotech, Nashik",
  type: "Industrial Internship",
  summary:
    "Gained practical exposure to Python programming, data science workflows, and introductory artificial intelligence and machine learning concepts—building the foundation for my applied AI/ML projects.",
  learnings: [
    "Practiced Python programming and structured data preprocessing workflows",
    "Learned core Data Science concepts including exploratory analysis and visualization",
    "Explored Artificial Intelligence and Machine Learning model-building fundamentals",
  ],
  technologies: ["Python", "Data Science", "Artificial Intelligence", "Machine Learning"],
};

export const PROJECT_EXPERIENCES: ProjectExperienceItem[] = [
  {
    id: "exp-studyvault",
    number: "01",
    projectTitle: "StudyVault",
    focusArea: "MERN Stack & AWS Cloud",
    summary:
      "Engineered a cloud document management app with Express REST APIs, JWT HS256 authentication, private AWS S3 storage (users/ prefix), MongoDB Atlas, and EC2 deployment prep.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB Atlas", "AWS S3", "AWS EC2"],
  },
  {
    id: "exp-ai-image",
    number: "02",
    projectTitle: "AI-Generated Image Detection",
    focusArea: "Python, TensorFlow & CNN",
    summary:
      "Built and evaluated a Convolutional Neural Network classifier on the 120,000-image CIFAKE dataset to distinguish real photographs from synthetic visuals.",
    technologies: ["Python", "TensorFlow", "Keras", "CNN", "Scikit-learn"],
  },
  {
    id: "exp-civic",
    number: "03",
    projectTitle: "Civic Issues Reporting",
    focusArea: "React Native & MERN",
    summary:
      "Designed a mobile and web reporting prototype supporting photo-backed civic issue submission, location tagging, and administrative resolution workflows.",
    technologies: ["React Native", "React.js", "Node.js", "Express.js", "MongoDB"],
  },
  {
    id: "exp-agrishop",
    number: "04",
    projectTitle: "Agrishop",
    focusArea: "PHP & MySQL",
    summary:
      "Developed an agriculture-focused e-commerce web platform featuring product catalogs, shopping cart, order workflows, and SMS/email notifications.",
    technologies: ["HTML", "CSS", "Tailwind CSS", "JavaScript", "PHP", "MySQL"],
  },
  {
    id: "exp-preflight",
    number: "05",
    projectTitle: "PreFlight",
    focusArea: "AI/ML Development & Evaluation",
    summary:
      "Contributed to AI-powered matching and analysis workflows backed by automated AI testing and quantitative benchmark evaluation pipelines.",
    technologies: ["AI / ML", "Intelligent Matching", "Automated Testing", "Evaluation"],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "matlab-onramp",
    name: "MATLAB Onramp",
    issuer: "MathWorks",
    dateLabel: "Listed on Resume (Upload pending)",
    description: "Fundamentals of MATLAB programming, matrix operations, and data visualization.",
  },
  {
    id: "statistics-onramp",
    name: "Statistics Onramp",
    issuer: "MathWorks",
    dateLabel: "Listed on Resume (Upload pending)",
    description: "Core statistical distributions, hypothesis concepts, and exploratory data analysis.",
  },
  {
    id: "ml-onramp",
    name: "Machine Learning Onramp",
    issuer: "MathWorks",
    dateLabel: "Listed on Resume (Upload pending)",
    description: "Introduction to supervised machine learning models and classification workflows.",
  },
];
