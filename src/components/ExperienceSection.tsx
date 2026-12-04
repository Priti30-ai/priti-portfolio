import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { EXPERIENCE_ITEMS, type ExperienceItem } from "@/data/profile";

const badgeStyles: Record<ExperienceItem["contextType"], string> = {
  Internship: "bg-emerald-500/15 text-emerald-500 border-emerald-500/30",
  "Project Experience": "bg-primary/15 text-primary border-primary/30",
  "Cloud Exploration": "bg-accent/15 text-accent border-accent/30",
};

const ExperienceSection = () => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="section-padding border-t border-border/50" ref={ref}>
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          className="mb-10"
        >
          <p className="section-eyebrow">Experience</p>
          <h2 className="section-title">
            Internship &amp; <span className="gradient-text">Technical Journey</span>
          </h2>
        </motion.div>

        {/* Clean Editorial Numbered Timeline */}
        <div className="divide-y divide-border/80 border-y border-border/80">
          {EXPERIENCE_ITEMS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.38, delay: idx * 0.06 }}
              className="py-7 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start group"
            >
              {/* Index & Classification */}
              <div className="lg:col-span-3 flex items-center lg:items-start lg:flex-col justify-between gap-2">
                <span className="text-3xl sm:text-4xl font-bold font-display text-muted-foreground/40 group-hover:text-primary transition-colors">
                  {item.number}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono border ${
                    badgeStyles[item.contextType]
                  }`}
                >
                  {item.contextType}
                </span>
              </div>

              {/* Title, Context & Concise Summary */}
              <div className="lg:col-span-5 space-y-1.5">
                <h3 className="text-xl font-bold font-display text-foreground group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm font-medium text-accent">{item.organization}</p>
                <p className="text-sm text-muted-foreground leading-relaxed pt-1">
                  {item.summary}
                </p>
              </div>

              {/* Tech Stack Tags */}
              <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-2 pt-1">
                {item.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-3 py-1 rounded-md bg-secondary/70 text-secondary-foreground border border-border"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
