import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Github,
  Linkedin,
  Code,
  ExternalLink,
  FileText,
  Download,
} from "lucide-react";
import { PROFILE, SOCIAL_PROFILES } from "@/data/profile";

interface AchievementsSectionProps {
  onOpenResume: () => void;
}

const profileIcons = {
  GitHub: Github,
  LinkedIn: Linkedin,
  LeetCode: Code,
};

const AchievementsSection = ({ onOpenResume }: AchievementsSectionProps) => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const codingProfiles = SOCIAL_PROFILES.filter(
    (p): p is typeof p & { name: "GitHub" | "LinkedIn" | "LeetCode" } => p.name !== "Email",
  );

  return (
    <section id="profiles" className="section-padding border-t border-border/50" ref={ref}>
      <div className="container-narrow space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
        >
          <p className="section-eyebrow">Developer Profiles &amp; Resume</p>
          <h2 className="section-title">
            Code, Profiles &amp; <span className="gradient-text">Curriculum Vitae</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {codingProfiles.map((profile) => {
              const Icon = profileIcons[profile.name];
              return (
                <a
                  key={profile.name}
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass rounded-xl p-5 hover:border-primary/50 hover:glow transition-all duration-300 group flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center text-primary-foreground shrink-0">
                      <Icon size={18} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors">
                        {profile.name}
                      </p>
                      <p className="text-xs font-mono text-muted-foreground truncate">
                        {profile.handle}
                      </p>
                    </div>
                  </div>
                  <ExternalLink
                    size={14}
                    className="text-muted-foreground group-hover:text-primary shrink-0"
                  />
                </a>
              );
            })}
          </div>

          <div className="lg:col-span-4 glass rounded-xl p-5 border-primary/30 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-primary">Resume</p>
              <p className="text-sm font-semibold text-foreground mt-0.5">{PROFILE.shortName}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onOpenResume}
                className="gradient-bg text-primary-foreground px-3.5 py-2 rounded-lg text-xs font-medium hover:opacity-90 transition-opacity inline-flex items-center gap-1.5"
              >
                <FileText size={14} />
                <span>View</span>
              </button>
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeDownloadName}
                className="border border-border bg-secondary/70 text-foreground px-3.5 py-2 rounded-lg text-xs font-medium hover:border-primary/50 transition-colors inline-flex items-center gap-1.5"
              >
                <Download size={14} />
                <span>PDF</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
