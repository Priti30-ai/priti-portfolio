import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, MapPin, Award } from "lucide-react";
import { EDUCATION_ITEMS } from "@/data/profile";

const EducationSection = () => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="education" className="section-padding border-t border-border/50" ref={ref}>
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          className="mb-10"
        >
          <p className="section-eyebrow">Education</p>
          <h2 className="section-title">
            Academic <span className="gradient-text">Background</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EDUCATION_ITEMS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="glass rounded-xl p-6 sm:p-8 hover:border-primary/45 hover:glow transition-all duration-300 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-primary">
                    <GraduationCap size={15} />
                    {item.statusLabel}
                  </span>
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-secondary text-secondary-foreground border border-border">
                    {item.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-bold font-display text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base font-medium text-accent mt-1">
                    {item.institution}
                  </p>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-border/70 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <MapPin size={13} />
                  <span>{item.location}</span>
                </span>
                {item.academicHighlight && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/12 text-emerald-500 border border-emerald-500/30 font-semibold">
                    <Award size={12} />
                    <span>{item.academicHighlight}</span>
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
