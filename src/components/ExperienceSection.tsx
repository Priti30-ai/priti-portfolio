import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, FolderGit2, CheckCircle2 } from "lucide-react";
import { INTERNSHIP_EXPERIENCE, PROJECT_EXPERIENCES } from "@/data/profile";

const ExperienceSection = () => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="section-padding border-t border-border/50" ref={ref}>
      <div className="container-narrow space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
        >
          <p className="section-eyebrow">Experience</p>
          <h2 className="section-title">
            Internship &amp; <span className="gradient-text">Project-Based Experience</span>
          </h2>
        </motion.div>

        {/* Subsection 1: Formal Internship */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-500">
            <Briefcase size={14} />
            <span>Internship Experience</span>
          </div>

          <div className="glass rounded-xl p-6 sm:p-8 border-emerald-500/25 hover:border-emerald-500/45 hover:glow transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-2">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-emerald-500/15 text-emerald-500 border border-emerald-500/30">
                {INTERNSHIP_EXPERIENCE.type}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold font-display text-foreground">
                {INTERNSHIP_EXPERIENCE.role}
              </h3>
              <p className="text-sm sm:text-base font-medium text-accent">
                {INTERNSHIP_EXPERIENCE.organization}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {INTERNSHIP_EXPERIENCE.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground border border-border"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed prose-justify">
                {INTERNSHIP_EXPERIENCE.summary}
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {INTERNSHIP_EXPERIENCE.learnings.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 size={15} className="text-emerald-500 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Subsection 2: Project-Based Experience (Non-Employment) */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-primary">
              <FolderGit2 size={14} />
              <span>Project-Based Development Experience</span>
            </div>
            <span className="text-xs font-mono text-muted-foreground">
              Academic &amp; Independent Engineering Projects (Non-Employment)
            </span>
          </div>

          <div className="divide-y divide-border/80 border-y border-border/80">
            {PROJECT_EXPERIENCES.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start group"
              >
                <div className="lg:col-span-3 flex items-center lg:items-start lg:flex-col justify-between gap-2">
                  <span className="text-2xl sm:text-3xl font-bold font-display text-muted-foreground/45 group-hover:text-primary transition-colors">
                    {item.number}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-primary/10 text-primary border border-primary/25">
                    {item.focusArea}
                  </span>
                </div>

                <div className="lg:col-span-5 space-y-1.5">
                  <h3 className="text-lg sm:text-xl font-bold font-display text-foreground group-hover:text-primary transition-colors">
                    {item.projectTitle}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-2 pt-1">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-secondary/70 text-secondary-foreground border border-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
