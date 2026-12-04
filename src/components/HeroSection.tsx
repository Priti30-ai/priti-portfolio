import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Code,
  Download,
  FileText,
  ArrowRight,
  Terminal,
  Mail,
} from "lucide-react";
import profileImg from "@/assets/profile-professional.png";
import { PROFILE } from "@/data/profile";

interface HeroSectionProps {
  onOpenResume: () => void;
}

const useTypingRoles = (roles: string[]) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const currentRole = roles[roleIndex] ?? "";
    if (prefersReduced) {
      setCharCount(currentRole.length);
      return;
    }

    let timeoutId: number;
    if (!deleting && charCount < currentRole.length) {
      timeoutId = window.setTimeout(() => setCharCount((c) => c + 1), 42);
    } else if (!deleting && charCount === currentRole.length) {
      timeoutId = window.setTimeout(() => setDeleting(true), 1900);
    } else if (deleting && charCount > 0) {
      timeoutId = window.setTimeout(() => setCharCount((c) => c - 1), 22);
    } else {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % roles.length);
    }

    return () => window.clearTimeout(timeoutId);
  }, [charCount, deleting, roleIndex, roles]);

  return (roles[roleIndex] ?? "").slice(0, charCount);
};

const HeroSection = ({ onOpenResume }: HeroSectionProps) => {
  const typedRole = useTypingRoles(PROFILE.heroRoles);

  return (
    <section
      id="home"
      className="relative pt-28 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* Subtle architectural grid & soft gradient wash */}
      <div aria-hidden="true" className="absolute inset-0 bg-tech-grid opacity-30 pointer-events-none" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -top-28 right-1/4 w-[28rem] h-[28rem] rounded-full bg-primary/15 blur-[140px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/4 w-[22rem] h-[22rem] rounded-full bg-accent/12 blur-[130px] pointer-events-none"
      />

      <div className="container-narrow relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 text-center lg:text-left"
          >
            <p className="text-xs sm:text-sm font-mono font-semibold tracking-[0.22em] uppercase text-primary mb-4">
              {PROFILE.fullName}
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.45rem] xl:text-6xl font-bold font-display tracking-tight leading-[1.08] mb-5">
              {PROFILE.heroHeadlinePrefix}{" "}
              <span className="gradient-text">{PROFILE.heroHeadlineAccent}</span>
            </h1>

            <p className="text-sm sm:text-base font-medium text-foreground/85 mb-3">
              {PROFILE.designation}
            </p>

            {/* Subtle Animated Role */}
            <div
              className="h-7 mb-6 flex items-center justify-center lg:justify-start gap-2 font-mono text-xs sm:text-sm text-accent"
              aria-live="polite"
            >
              <Terminal size={14} className="shrink-0" />
              <span>{typedRole}</span>
              <span className="inline-block w-1.5 h-4 bg-accent animate-pulse" aria-hidden="true" />
            </div>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-8">
              {PROFILE.heroIntro}
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-7">
              <a
                href="#projects"
                className="gradient-bg text-primary-foreground px-5 py-2.5 rounded-lg text-sm sm:text-base font-medium hover:opacity-90 transition-opacity shadow-sm inline-flex items-center gap-2"
              >
                <span>View Projects</span>
                <ArrowRight size={16} />
              </a>

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeDownloadName}
                className="px-5 py-2.5 rounded-lg text-sm sm:text-base font-medium border border-border bg-card text-foreground hover:border-primary/50 transition-colors inline-flex items-center gap-2"
              >
                <Download size={16} className="text-primary" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="px-5 py-2.5 rounded-lg text-sm sm:text-base font-medium border border-border bg-secondary/50 text-foreground hover:border-primary/50 transition-colors inline-flex items-center gap-2"
              >
                <Mail size={16} className="text-accent" />
                <span>Contact Me</span>
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="px-3.5 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1.5"
              >
                <FileText size={15} />
                <span>View Resume</span>
              </button>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <a
                href="https://github.com/Priti30-ai"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-border/80 bg-card/60 text-xs sm:text-sm text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
              >
                <Github size={15} />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/ahire-priti"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-border/80 bg-card/60 text-xs sm:text-sm text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
              >
                <Linkedin size={15} />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://leetcode.com/Priti_30"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-border/80 bg-card/60 text-xs sm:text-sm text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
              >
                <Code size={15} />
                <span>LeetCode</span>
              </a>
            </div>
          </motion.div>

          {/* Right Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-64 sm:w-72 lg:w-80 xl:w-[22rem]">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-primary/25 via-accent/15 to-transparent blur-2xl opacity-80"
              />
              <div className="relative rounded-2xl overflow-hidden border border-border bg-card shadow-2xl">
                <img
                  src={profileImg}
                  alt="Priti Shashikant Ahire"
                  width={352}
                  height={440}
                  decoding="async"
                  className="w-full h-auto object-cover object-top block"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-1 text-xs font-mono text-muted-foreground">
                <span>Third Year B.E. IT</span>
                <span className="text-primary">DYP Pimpri, Pune</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
