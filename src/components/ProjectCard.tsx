import { forwardRef } from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink, ArrowUpRight, Star } from "lucide-react";
import type { ProjectItem, ProjectStatusTone } from "@/data/projects";
import ProjectVisual from "@/components/ProjectVisual";

const statusBadgeClasses: Record<ProjectStatusTone, string> = {
  emerald: "bg-emerald-500/15 text-emerald-500 border-emerald-500/30",
  blue: "bg-sky-500/15 text-sky-400 border-sky-500/30",
  amber: "bg-amber-500/15 text-amber-500 border-amber-500/30",
  violet: "bg-violet-500/15 text-violet-400 border-violet-500/30",
};

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
  featuredLayout?: boolean;
}

const ProjectCard = forwardRef<HTMLElement, ProjectCardProps>(
  ({ project, index, onSelect, featuredLayout = false }, ref) => {
    return (
      <motion.article
        ref={ref}
        layout
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97 }}
        transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.2) }}
        className={`glass rounded-xl overflow-hidden hover:border-primary/50 hover:glow transition-all duration-300 group flex flex-col h-full ${
          featuredLayout ? "border-primary/35" : ""
        }`}
      >
        {/* Bespoke Architectural Visual */}
        <ProjectVisual projectId={project.id} featured={featuredLayout} />

        {/* Clean Minimal Body */}
        <div className="p-6 flex flex-col flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="text-[11px] font-mono text-muted-foreground uppercase tracking-wider">
              {project.filterCategories[0]}
            </span>

            <div className="flex items-center gap-2">
              {project.featured && (
                <span className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-primary">
                  <Star size={11} className="fill-primary" />
                  Featured
                </span>
              )}
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono border ${
                  statusBadgeClasses[project.statusTone]
                }`}
              >
                {project.status}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onSelect(project)}
            className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
          >
            <h3 className="text-xl font-bold font-display text-foreground group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            <p className="text-xs sm:text-sm font-medium text-accent mt-0.5">
              {project.subtitle}
            </p>
          </button>

          <p className="text-sm text-muted-foreground leading-relaxed mt-3 mb-5 line-clamp-2">
            {project.shortDescription}
          </p>

          {/* Clean Tech Pills */}
          <div className="flex flex-wrap gap-1.5 mb-5 mt-auto">
            {project.techStack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-secondary/75 text-secondary-foreground border border-border"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > 4 && (
              <span className="text-[11px] font-mono px-2 py-1 rounded-md bg-secondary/40 text-muted-foreground">
                +{project.techStack.length - 4}
              </span>
            )}
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-border/70 flex items-center justify-between gap-3">
            <div className="flex items-center gap-4">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Github size={15} />
                  <span>GitHub</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-accent hover:underline"
                  title={project.liveNote}
                >
                  <ExternalLink size={15} />
                  <span>Live</span>
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={() => onSelect(project)}
              aria-label={`View details for ${project.title}`}
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-primary hover:text-accent transition-colors"
            >
              <span>View Details</span>
              <ArrowUpRight size={15} />
            </button>
          </div>
        </div>
      </motion.article>
    );
  },
);

ProjectCard.displayName = "ProjectCard";

export default ProjectCard;
