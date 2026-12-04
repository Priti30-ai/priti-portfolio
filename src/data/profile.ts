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
  summary: string;
}

export interface ExperienceItem {
  id: string;
  number: string;
  title: string;
  contextType: "Internship" | "Project Experience" | "Cloud Exploration";
  organization: string;
  summary: string;
  technologies: string[];
}

export const NAV_SECTIONS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "profiles", label: "Profiles" },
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
    "Full-Stack MERN Developer",
    "AI/ML & Deep Learning Builder",
    "AWS & Generative AI Explorer",
  ],
  heroIntro:
    "Third Year B.E. IT student passionate about full-stack development, AI/ML, and building practical technology solutions.",
  aboutStatement:
    "An IT engineering student who enjoys building full-stack applications, exploring AI-powered solutions, and working with emerging technologies.",
  aboutSubtext:
    "Currently pursuing Third Year B.E. in Information Technology at Dr. D. Y. Patil Institute of Technology, Pimpri, Pune (Direct Second Year admission) after completing a Diploma in Computer Technology at Government Polytechnic, Nashik.",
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
    title: "Problem Solving",
    tag: "DSA · Debugging · Clean Design",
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

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "internship",
    number: "01",
    title: "Internship",
    contextType: "Internship",
    organization: "Sumago Infotech, Nashik",
    summary:
      "Hands-on exposure to Python programming, Data Science workflows, data preprocessing, and AI/ML fundamentals.",
    technologies: ["Python", "Data Science", "AI/ML", "Data Preprocessing"],
  },
  {
    id: "fullstack",
    number: "02",
    title: "Full-Stack Development",
    contextType: "Project Experience",
    organization: "StudyVault | Agrishop | Civic Issues Platform",
    summary:
      "Built end-to-end web and mobile-oriented applications covering REST APIs, JWT security, e-commerce flows, and database design.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "PHP", "MySQL"],
  },
  {
    id: "aiml",
    number: "03",
    title: "AI & Machine Learning",
    contextType: "Project Experience",
    organization: "AI-Generated Image Detection | PreFlight",
    summary:
      "Developed CNN image classification pipelines on the CIFAKE dataset and automated AI matching and evaluation workflows.",
    technologies: ["Python", "TensorFlow", "Keras", "CNN", "Model Evaluation"],
  },
  {
    id: "cloud",
    number: "04",
    title: "Cloud Computing",
    contextType: "Cloud Exploration",
    organization: "StudyVault (Project-Based Cloud Deployment)",
    summary:
      "Explored private AWS S3 bucket isolation, AWS EC2 hosting, Docker workflows, and MongoDB Atlas integration.",
    technologies: ["AWS EC2", "AWS S3", "MongoDB Atlas", "Docker", "Deployment"],
  },
];
