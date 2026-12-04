export type SkillStatus = "applied" | "exploring";

export interface SkillItem {
  name: string;
  status: SkillStatus;
}

export interface SkillCategory {
  id: string;
  title: string;
  iconName: "Monitor" | "Server" | "Database" | "Brain" | "Sparkles" | "Cloud";
  skills: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    iconName: "Monitor",
    skills: [
      { name: "HTML", status: "applied" },
      { name: "CSS", status: "applied" },
      { name: "JavaScript", status: "applied" },
      { name: "TypeScript", status: "applied" },
      { name: "React", status: "applied" },
      { name: "Tailwind CSS", status: "applied" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    iconName: "Server",
    skills: [
      { name: "Node.js", status: "applied" },
      { name: "Express.js", status: "applied" },
      { name: "Python", status: "applied" },
      { name: "PHP", status: "applied" },
      { name: "Java", status: "applied" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    iconName: "Database",
    skills: [
      { name: "MongoDB", status: "applied" },
      { name: "MySQL", status: "applied" },
      { name: "PostgreSQL", status: "exploring" },
      { name: "Firebase", status: "exploring" },
      { name: "Supabase", status: "applied" },
    ],
  },
  {
    id: "aiml",
    title: "AI & Machine Learning",
    iconName: "Brain",
    skills: [
      { name: "TensorFlow", status: "applied" },
      { name: "Keras", status: "applied" },
      { name: "Scikit-learn", status: "applied" },
      { name: "CNN", status: "applied" },
      { name: "Deep Learning", status: "applied" },
      { name: "NLP", status: "exploring" },
    ],
  },
  {
    id: "genai",
    title: "Generative AI",
    iconName: "Sparkles",
    skills: [
      { name: "LLM concepts", status: "exploring" },
      { name: "RAG concepts", status: "exploring" },
      { name: "Generative AI", status: "exploring" },
      { name: "Agentic AI exploration", status: "exploring" },
    ],
  },
  {
    id: "cloud-tools",
    title: "Cloud & Tools",
    iconName: "Cloud",
    skills: [
      { name: "AWS EC2", status: "applied" },
      { name: "AWS S3", status: "applied" },
      { name: "Docker", status: "applied" },
      { name: "Git", status: "applied" },
      { name: "GitHub", status: "applied" },
      { name: "MongoDB Atlas", status: "applied" },
    ],
  },
];
