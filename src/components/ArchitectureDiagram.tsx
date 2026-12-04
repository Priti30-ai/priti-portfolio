import { ArrowRight, Layers } from "lucide-react";
import type { ArchitectureStep } from "@/data/projects";

interface ArchitectureDiagramProps {
  steps: ArchitectureStep[];
  title?: string;
}

const ArchitectureDiagram = ({
  steps,
  title = "System Architecture & Data Flow",
}: ArchitectureDiagramProps) => {
  if (!steps.length) return null;

  return (
    <div className="rounded-xl border border-border bg-secondary/40 p-4">
      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-primary mb-3">
        <Layers size={14} />
        <span>{title}</span>
      </div>

      <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2">
        {steps.map((step, index) => (
          <div key={step.label} className="flex flex-col sm:flex-row items-center gap-2">
            <div className="w-full sm:w-auto rounded-lg border border-border bg-card px-3 py-2 shadow-sm">
              <p className="text-xs font-semibold text-foreground">{step.label}</p>
              <p className="text-[11px] font-mono text-muted-foreground">{step.detail}</p>
            </div>
            {index < steps.length - 1 && (
              <ArrowRight
                size={15}
                className="text-accent shrink-0 rotate-90 sm:rotate-0"
                aria-hidden="true"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ArchitectureDiagram;
