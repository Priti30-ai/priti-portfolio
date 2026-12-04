import { Github, Linkedin, Code, Mail } from "lucide-react";
import { NAV_SECTIONS, PROFILE } from "@/data/profile";
import BrandLogo from "@/components/BrandLogo";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/70 bg-card/40 mt-auto">
      <div className="container-narrow px-5 sm:px-8 lg:px-12 py-8 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <BrandLogo className="h-9 w-9 shrink-0" />
            <div>
              <p className="font-display font-bold text-base text-foreground">
                {PROFILE.fullName}
              </p>
              <p className="text-xs text-muted-foreground">{PROFILE.designation}</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="https://github.com/Priti30-ai"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-lg border border-border bg-secondary/50 text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
            >
              <Github size={16} />
            </a>
            <a
              href="https://www.linkedin.com/in/ahire-priti"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-lg border border-border bg-secondary/50 text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
            >
              <Linkedin size={16} />
            </a>
            <a
              href="https://leetcode.com/Priti_30"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              className="p-2 rounded-lg border border-border bg-secondary/50 text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
            >
              <Code size={16} />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="p-2 rounded-lg border border-border bg-secondary/50 text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-border/60 text-xs text-muted-foreground">
          <nav aria-label="Footer Quick Navigation" className="flex flex-wrap gap-x-5 gap-y-1.5">
            {NAV_SECTIONS.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="hover:text-primary transition-colors"
              >
                {sec.label}
              </a>
            ))}
          </nav>

          <p className="shrink-0">&copy; {currentYear} {PROFILE.fullName}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
