import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Brain, Sparkles, Cloud, Target, type LucideIcon } from "lucide-react";
import { INTEREST_PILLARS, PROFILE, type InterestItem } from "@/data/profile";

const iconMap: Record<InterestItem["iconName"], LucideIcon> = {
  Code2,
  Brain,
  Sparkles,
  Cloud,
  Target,
};

const AboutSection = () => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="section-padding border-t border-border/50" ref={ref}>
      <div className="container-narrow">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Concise Identity Statement */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 text-center lg:text-left space-y-5"
          >
            <div>
              <p className="section-eyebrow">About</p>
              <h2 className="section-title">
                Practical Engineering.{" "}
                <span className="gradient-text">Intelligent Systems.</span>
              </h2>
            </div>

            <p className="text-base sm:text-lg font-medium text-foreground/90 leading-relaxed">
              {PROFILE.aboutStatement}
            </p>

            <p className="text-sm text-muted-foreground leading-relaxed lg:prose-justify">
              {PROFILE.aboutSubtext}
            </p>
          </motion.div>

          {/* Right: Visual Focus Pillars (Low text, high visual scan) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {INTEREST_PILLARS.map((item, i) => {
              const Icon = iconMap[item.iconName];
              const isLast = i === INTEREST_PILLARS.length - 1;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.35, delay: 0.06 + i * 0.05 }}
                  className={`glass rounded-xl p-4 sm:p-5 flex items-center gap-4 hover:border-primary/45 hover:glow transition-all duration-300 group ${
                    isLast ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="w-11 h-11 rounded-lg gradient-bg flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Icon size={20} className="text-primary-foreground" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-foreground text-sm sm:text-base leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs font-mono text-muted-foreground mt-1 truncate">
                      {item.tag}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
