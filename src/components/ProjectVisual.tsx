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

const VisualBadge = () => (
  <span className="absolute top-2.5 right-3 z-10 text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-background/80 border border-border/70 text-muted-foreground">
    Architecture Visual
  </span>
);

const ProjectVisual = ({ projectId, featured = false }: ProjectVisualProps) => {
  const heightClass = featured ? "h-44 sm:h-48" : "h-36 sm:h-40";

  if (projectId === "studyvault") {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden border-b border-border/70 bg-gradient-to-br from-violet-500/15 via-background to-cyan-500/15 p-5 flex items-center justify-center`}
      >
        <VisualBadge />
        <div aria-hidden="true" className="absolute inset-0 bg-tech-grid opacity-30" />
        <div className="relative z-10 flex items-center gap-2.5 sm:gap-4">
          <div className="rounded-lg border border-border bg-card/90 px-3 py-2 text-center shadow-sm">
            <Lock size={16} className="text-primary mx-auto mb-1" />
            <p className="text-[10px] font-mono text-foreground">JWT HS256</p>
          </div>
          <div className="h-px w-4 sm:w-8 bg-gradient-to-r from-primary to-accent" />
          <div className="rounded-xl border border-primary/40 bg-card px-4 py-2.5 text-center shadow-md">
            <Cloud size={18} className="text-accent mx-auto mb-1" />
            <p className="text-[11px] font-mono font-semibold text-foreground">AWS S3 Private</p>
            <p className="text-[10px] font-mono text-muted-foreground">users/ prefix</p>
          </div>
          <div className="h-px w-4 sm:w-8 bg-gradient-to-r from-accent to-primary" />
          <div className="rounded-lg border border-border bg-card/90 px-3 py-2 text-center shadow-sm">
            <Database size={16} className="text-emerald-500 mx-auto mb-1" />
            <p className="text-[10px] font-mono text-foreground">EC2 + Atlas</p>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === "ai-image-detection") {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden border-b border-border/70 bg-gradient-to-br from-cyan-500/15 via-background to-indigo-500/15 p-5 flex items-center justify-center`}
      >
        <VisualBadge />
        <div aria-hidden="true" className="absolute inset-0 bg-tech-grid opacity-30" />
        <div className="relative z-10 flex items-center gap-3 sm:gap-4">
          <div className="rounded-lg border border-border bg-card/90 px-3 py-2 text-center shadow-sm">
            <ScanSearch size={16} className="text-accent mx-auto mb-1" />
            <p className="text-[10px] font-mono text-foreground">32×32 RGB</p>
          </div>
          <div className="h-px w-4 sm:w-7 bg-gradient-to-r from-accent to-primary" />
          <div className="rounded-xl border border-accent/40 bg-card px-4 py-2.5 text-center shadow-md">
            <Cpu size={18} className="text-primary mx-auto mb-1" />
            <p className="text-[11px] font-mono font-semibold text-foreground">Keras CNN</p>
            <p className="text-[10px] font-mono text-muted-foreground">CIFAKE Dataset</p>
          </div>
          <div className="h-px w-4 sm:w-7 bg-gradient-to-r from-primary to-accent" />
          <div className="rounded-lg border border-border bg-card/90 px-3 py-2 text-center shadow-sm">
            <CheckCircle2 size={16} className="text-emerald-500 mx-auto mb-1" />
            <p className="text-[10px] font-mono text-foreground">Real / Fake</p>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === "preflight") {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden border-b border-border/70 bg-gradient-to-br from-sky-500/15 via-background to-purple-500/15 p-5 flex items-center justify-center`}
      >
        <VisualBadge />
        <div aria-hidden="true" className="absolute inset-0 bg-tech-grid opacity-25" />
        <div className="relative z-10 flex items-center gap-3">
          <div className="rounded-lg border border-border bg-card/95 px-3.5 py-2.5 flex items-center gap-2">
            <Brain size={15} className="text-primary" />
            <span className="text-xs font-mono text-foreground">AI Analysis</span>
          </div>
          <div className="h-px w-5 bg-border" />
          <div className="rounded-lg border border-accent/35 bg-card/95 px-3.5 py-2.5 flex items-center gap-2">
            <CheckCircle2 size={14} className="text-emerald-500" />
            <span className="text-xs font-mono text-foreground">Matching Suite</span>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === "civic-issues-platform") {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden border-b border-border/70 bg-gradient-to-br from-amber-500/12 via-background to-rose-500/12 p-5 flex items-center justify-center`}
      >
        <VisualBadge />
        <div aria-hidden="true" className="absolute inset-0 bg-tech-grid opacity-25" />
        <div className="relative z-10 flex items-center gap-3">
          <div className="rounded-lg border border-border bg-card/95 px-3.5 py-2.5 flex items-center gap-2">
            <MapPin size={15} className="text-amber-500" />
            <span className="text-xs font-mono text-foreground">Geo-Tagged Report</span>
          </div>
          <div className="h-px w-5 bg-border" />
          <div className="rounded-lg border border-border bg-card/95 px-3.5 py-2.5">
            <span className="text-xs font-mono text-primary">MERN + React Native</span>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === "agrishop") {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden border-b border-border/70 bg-gradient-to-br from-emerald-500/12 via-background to-teal-500/12 p-5 flex items-center justify-center`}
      >
        <VisualBadge />
        <div aria-hidden="true" className="absolute inset-0 bg-tech-grid opacity-25" />
        <div className="relative z-10 flex items-center gap-3">
          <div className="rounded-lg border border-emerald-500/35 bg-card/95 px-3.5 py-2.5 flex items-center gap-2">
            <ShoppingBag size={15} className="text-emerald-500" />
            <span className="text-xs font-mono text-foreground">Agri Storefront</span>
          </div>
          <div className="h-px w-5 bg-border" />
          <div className="rounded-lg border border-border bg-card/95 px-3.5 py-2.5">
            <span className="text-xs font-mono text-accent">PHP · MySQL · Cart</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative ${heightClass} w-full overflow-hidden border-b border-border/70 bg-gradient-to-br from-purple-500/12 via-background to-indigo-500/12 p-5 flex items-center justify-center`}
    >
      <VisualBadge />
      <div aria-hidden="true" className="absolute inset-0 bg-tech-grid opacity-25" />
      <div className="relative z-10 flex items-center gap-3">
        <div className="rounded-lg border border-border bg-card/95 px-3 py-2 flex items-center gap-2">
          <GitBranch size={15} className="text-primary" />
          <span className="text-xs font-mono text-foreground">AST + Tree-sitter</span>
        </div>
        <div className="h-px w-5 bg-border" />
        <div className="rounded-lg border border-primary/35 bg-card/95 px-3 py-2 flex items-center gap-2">
          <Sparkles size={14} className="text-accent" />
          <span className="text-xs font-mono text-foreground">RAG + AI Agents</span>
        </div>
      </div>
    </div>
  );
};

export default ProjectVisual;
