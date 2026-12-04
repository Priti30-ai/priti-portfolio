import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Github,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Wrench,
  Lightbulb,
} from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";

interface ProjectModalProps {
  project: ProjectItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ProjectModal = ({ project, open, onOpenChange }: ProjectModalProps) => {
  if (!project) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl w-[95vw] p-0 overflow-hidden bg-card border-border">
        <ScrollArea className="max-h-[86vh]">
          <div className="p-6 sm:p-8 space-y-6">
            <DialogHeader className="text-left space-y-2 pr-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/30">
                  {project.status}
                </span>
                <span className="text-xs font-mono text-muted-foreground">
                  {project.categoryLabel}
                </span>
              </div>
              <DialogTitle className="text-2xl sm:text-3xl font-bold font-display text-foreground">
                {project.title}
              </DialogTitle>
              <DialogDescription className="text-sm sm:text-base text-accent font-medium">
                {project.subtitle}
              </DialogDescription>
            </DialogHeader>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed prose-justify">
              {project.shortDescription}
            </p>

            {/* Problem & Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl border border-border bg-secondary/40 p-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-500 mb-2">
                  <AlertCircle size={14} />
                  <span>Problem Statement</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed prose-justify">
                  {project.problemStatement}
                </p>
              </div>

              <div className="rounded-xl border border-border bg-secondary/40 p-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-500 mb-2">
                  <Lightbulb size={14} />
                  <span>Approach &amp; Solution</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed prose-justify">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Architecture Flow */}
            {project.architecture && (
              <ArchitectureDiagram steps={project.architecture} />
            )}

            {/* Features & Technical Contribution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-primary" />
                  Key Features
                </h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {project.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      <span className="leading-relaxed">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                  <Wrench size={15} className="text-accent" />
                  Contribution &amp; Context
                </h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {project.technicalContribution.map((contrib) => (
                    <li key={contrib} className="flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      <span className="leading-relaxed">{contrib}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Tech Stack */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2.5">
                Technologies &amp; Focus Areas
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground border border-border"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Links & Notes */}
            <div className="pt-4 border-t border-border space-y-3">
              {project.liveNote && (
                <p className="text-xs text-muted-foreground flex items-start gap-2">
                  <AlertCircle size={14} className="text-amber-500 mt-0.5 shrink-0" />
                  <span>{project.liveNote}</span>
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg gradient-bg text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
                  >
                    <Github size={16} />
                    <span>View GitHub Repository</span>
                  </a>
                ) : (
                  <span className="text-xs font-mono px-3 py-2 rounded-lg bg-secondary text-muted-foreground border border-border">
                    Repository not publicly linked
                  </span>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-secondary text-foreground text-sm font-medium hover:border-primary/50 transition-colors"
                  >
                    <ExternalLink size={16} />
                    <span>{project.liveLabel ?? "Open Deployment"}</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default ProjectModal;
