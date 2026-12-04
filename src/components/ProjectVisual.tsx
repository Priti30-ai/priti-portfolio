import type { ReactNode } from "react";
import {
  Cloud,
  Lock,
  Database,
  Cpu,
  CheckCircle2,
  MapPin,
  ShoppingBag,
  GitBranch,
  ScanSearch,
  Sparkles,
  Brain,
} from "lucide-react";

interface ProjectVisualProps {
  projectId: string;
  featured?: boolean;
}

const VisualFrame = ({
  featured,
  gradientClass,
  children,
}: {
  featured: boolean;
  gradientClass: string;
  children: ReactNode;
}) => (
  <div
    className={`relative ${
      featured ? "min-h-[11.5rem] sm:min-h-[12.5rem]" : "min-h-[9.5rem] sm:min-h-[10.5rem]"
    } w-full overflow-hidden border-b border-border/70 ${gradientClass} px-4 pt-3 pb-4 flex flex-col`}
  >
    <div aria-hidden="true" className="absolute inset-0 bg-tech-grid opacity-25 pointer-events-none" />
    <div className="relative z-10 flex justify-end mb-2">
      <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-background/85 border border-border/80 text-muted-foreground">
        Architecture Visual
      </span>
    </div>
    <div className="relative z-10 flex-1 flex items-center justify-center">{children}</div>
  </div>
);

const ProjectVisual = ({ projectId, featured = false }: ProjectVisualProps) => {
  if (projectId === "studyvault") {
    return (
      <VisualFrame
        featured={featured}
        gradientClass="bg-gradient-to-br from-violet-500/15 via-background to-cyan-500/15"
      >
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3.5">
          <div className="rounded-lg border border-border bg-card/90 px-2.5 py-2 text-center shadow-sm">
            <Lock size={15} className="text-primary mx-auto mb-1" />
            <p className="text-[10px] font-mono text-foreground">JWT HS256</p>
          </div>
          <div className="hidden sm:block h-px w-6 bg-gradient-to-r from-primary to-accent" />
          <div className="rounded-xl border border-primary/40 bg-card px-3.5 py-2 text-center shadow-md">
            <Cloud size={17} className="text-accent mx-auto mb-1" />
            <p className="text-[11px] font-mono font-semibold text-foreground">AWS S3 Private</p>
            <p className="text-[10px] font-mono text-muted-foreground">users/ prefix</p>
          </div>
          <div className="hidden sm:block h-px w-6 bg-gradient-to-r from-accent to-primary" />
          <div className="rounded-lg border border-border bg-card/90 px-2.5 py-2 text-center shadow-sm">
            <Database size={15} className="text-emerald-500 mx-auto mb-1" />
            <p className="text-[10px] font-mono text-foreground">EC2 + Atlas</p>
          </div>
        </div>
      </VisualFrame>
    );
  }

  if (projectId === "ai-image-detection") {
    return (
      <VisualFrame
        featured={featured}
        gradientClass="bg-gradient-to-br from-cyan-500/15 via-background to-indigo-500/15"
      >
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
          <div className="rounded-lg border border-border bg-card/90 px-2.5 py-2 text-center shadow-sm">
            <ScanSearch size={15} className="text-accent mx-auto mb-1" />
            <p className="text-[10px] font-mono text-foreground">32×32 RGB</p>
          </div>
          <div className="hidden sm:block h-px w-6 bg-gradient-to-r from-accent to-primary" />
          <div className="rounded-xl border border-accent/40 bg-card px-3.5 py-2 text-center shadow-md">
            <Cpu size={17} className="text-primary mx-auto mb-1" />
            <p className="text-[11px] font-mono font-semibold text-foreground">Keras CNN</p>
            <p className="text-[10px] font-mono text-muted-foreground">CIFAKE Dataset</p>
          </div>
          <div className="hidden sm:block h-px w-6 bg-gradient-to-r from-primary to-accent" />
          <div className="rounded-lg border border-border bg-card/90 px-2.5 py-2 text-center shadow-sm">
            <CheckCircle2 size={15} className="text-emerald-500 mx-auto mb-1" />
            <p className="text-[10px] font-mono text-foreground">Real / Fake</p>
          </div>
        </div>
      </VisualFrame>
    );
  }

  if (projectId === "preflight") {
    return (
      <VisualFrame
        featured={featured}
        gradientClass="bg-gradient-to-br from-sky-500/15 via-background to-purple-500/15"
      >
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <div className="rounded-lg border border-border bg-card/95 px-3 py-2 flex items-center gap-2">
            <Brain size={15} className="text-primary" />
            <span className="text-xs font-mono text-foreground">AI Analysis</span>
          </div>
          <div className="hidden sm:block h-px w-5 bg-border" />
          <div className="rounded-lg border border-accent/35 bg-card/95 px-3 py-2 flex items-center gap-2">
            <CheckCircle2 size={14} className="text-emerald-500" />
            <span className="text-xs font-mono text-foreground">Matching Suite</span>
          </div>
        </div>
      </VisualFrame>
    );
  }

  if (projectId === "civic-issues-platform") {
    return (
      <VisualFrame
        featured={featured}
        gradientClass="bg-gradient-to-br from-amber-500/12 via-background to-rose-500/12"
      >
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <div className="rounded-lg border border-border bg-card/95 px-3 py-2 flex items-center gap-2">
            <MapPin size={15} className="text-amber-500" />
            <span className="text-xs font-mono text-foreground">Geo-Tagged Report</span>
          </div>
          <div className="hidden sm:block h-px w-5 bg-border" />
          <div className="rounded-lg border border-border bg-card/95 px-3 py-2">
            <span className="text-xs font-mono text-primary">MERN + React Native</span>
          </div>
        </div>
      </VisualFrame>
    );
  }

  if (projectId === "agrishop") {
    return (
      <VisualFrame
        featured={featured}
        gradientClass="bg-gradient-to-br from-emerald-500/12 via-background to-teal-500/12"
      >
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <div className="rounded-lg border border-emerald-500/35 bg-card/95 px-3 py-2 flex items-center gap-2">
            <ShoppingBag size={15} className="text-emerald-500" />
            <span className="text-xs font-mono text-foreground">Agri Storefront</span>
          </div>
          <div className="hidden sm:block h-px w-5 bg-border" />
          <div className="rounded-lg border border-border bg-card/95 px-3 py-2">
            <span className="text-xs font-mono text-accent">PHP · MySQL · Cart</span>
          </div>
        </div>
      </VisualFrame>
    );
  }

  return (
    <VisualFrame
      featured={featured}
      gradientClass="bg-gradient-to-br from-purple-500/12 via-background to-indigo-500/12"
    >
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <div className="rounded-lg border border-border bg-card/95 px-3 py-2 flex items-center gap-2">
          <GitBranch size={15} className="text-primary" />
          <span className="text-xs font-mono text-foreground">AST + Tree-sitter</span>
        </div>
        <div className="hidden sm:block h-px w-5 bg-border" />
        <div className="rounded-lg border border-primary/35 bg-card/95 px-3 py-2 flex items-center gap-2">
          <Sparkles size={14} className="text-accent" />
          <span className="text-xs font-mono text-foreground">RAG + AI Agents</span>
        </div>
      </div>
    </VisualFrame>
  );
};

export default ProjectVisual;
