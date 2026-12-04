import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Monitor,
  Server,
  Database,
  Brain,
  Sparkles,
  Cloud,
  Atom,
  FileCode2,
  Braces,
  Palette,
  Cpu,
  Terminal,
  HardDrive,
  Network,
  Bot,
  Box,
  GitBranch,
  Flame,
  Layers,
  type LucideIcon,
} from "lucide-react";
import { SKILL_CATEGORIES, type SkillCategory, type SkillStatus } from "@/data/skills";

const categoryIconMap: Record<SkillCategory["iconName"], LucideIcon> = {
  Monitor,
  Server,
  Database,
  Brain,
  Sparkles,
  Cloud,
};

const skillIconMap: Record<string, LucideIcon> = {
  React: Atom,
  JavaScript: Braces,
  TypeScript: FileCode2,
  HTML: FileCode2,
  CSS: Palette,
  "Tailwind CSS": Palette,
  "Node.js": Server,
  "Express.js": Cpu,
  Python: Terminal,
  PHP: FileCode2,
  Java: Cpu,
  MongoDB: Database,
  MySQL: Database,
  PostgreSQL: Database,
  Firebase: Flame,
  Supabase: HardDrive,
  TensorFlow: Network,
  Keras: Layers,
  "Scikit-learn": Brain,
  "Deep Learning": Network,
  NLP: Brain,
  CNN: Layers,
  "LLM concepts": Sparkles,
  "RAG concepts": Layers,
  "Generative AI": Sparkles,
  "Agentic AI exploration": Bot,
  "AWS EC2": Cloud,
  "AWS S3": HardDrive,
  Docker: Box,
  Git: GitBranch,
  GitHub: GitBranch,
  "MongoDB Atlas": Database,
};

type StatusFilter = "all" | SkillStatus;

const SkillsSection = () => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [filter, setFilter] = useState<StatusFilter>("all");

  const visibleCategories = SKILL_CATEGORIES.map((category) => ({
    ...category,
    skills:
      filter === "all"
        ? category.skills
        : category.skills.filter((s) => s.status === filter),
  })).filter((cat) => cat.skills.length > 0);

  return (
    <section id="skills" className="section-padding border-t border-border/50" ref={ref}>
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div>
            <p className="section-eyebrow">Skills</p>
            <h2 className="section-title">
              Technology <span className="gradient-text">Ecosystem</span>
            </h2>
          </div>

          <div
            className="inline-flex items-center gap-1.5 p-1 rounded-lg bg-secondary/70 border border-border self-start"
            role="group"
            aria-label="Filter skills"
          >
            {[
              { id: "all", label: "All" },
              { id: "applied", label: "Applied" },
              { id: "exploring", label: "Exploring" },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id as StatusFilter)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    active
                      ? "gradient-bg text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {visibleCategories.map((category, idx) => {
            const CatIcon = categoryIconMap[category.iconName];
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 14 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="glass rounded-xl p-6 hover:border-primary/45 hover:glow transition-all duration-300 flex flex-col h-full"
              >
                <div className="flex items-center gap-3 mb-5 pb-4 border-b border-border/60">
                  <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center shrink-0">
                    <CatIcon size={19} className="text-primary-foreground" />
                  </div>
                  <h3 className="text-lg font-bold font-display text-foreground">
                    {category.title}
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {category.skills.map((skill) => {
                    const TechIcon = skillIconMap[skill.name] ?? Cpu;
                    return (
                      <div
                        key={skill.name}
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg bg-secondary/55 border border-border/80 hover:border-primary/45 hover:bg-primary/10 transition-colors group"
                      >
                        <TechIcon
                          size={15}
                          className="text-primary shrink-0 group-hover:scale-110 transition-transform"
                        />
                        <span className="text-xs sm:text-sm font-medium text-foreground truncate">
                          {skill.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
