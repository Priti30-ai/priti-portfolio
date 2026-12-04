import { useMemo, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectFilterCategory,
  type ProjectItem,
} from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const ProjectsSection = ({ onSelectProject }: ProjectsSectionProps) => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [selectedCategory, setSelectedCategory] = useState<ProjectFilterCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectFilterCategory, number> = {
      All: PROJECTS.length,
      "Full-Stack Development": 0,
      "AI / ML": 0,
      "Cloud Computing": 0,
      "Mobile Development": 0,
    };
    for (const p of PROJECTS) {
      for (const cat of p.filterCategories) {
        counts[cat] += 1;
      }
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.filterCategories.includes(selectedCategory);
      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.subtitle.toLowerCase().includes(q) ||
        project.shortDescription.toLowerCase().includes(q) ||
        project.techStack.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const featuredProjects = useMemo(
    () => filteredProjects.filter((p) => p.featured),
    [filteredProjects],
  );
  const otherProjects = useMemo(
    () => filteredProjects.filter((p) => !p.featured),
    [filteredProjects],
  );

  return (
    <section id="projects" className="section-padding border-t border-border/50" ref={ref}>
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8"
        >
          <div>
            <p className="section-eyebrow">Projects ({PROJECTS.length})</p>
            <h2 className="section-title">
              Selected <span className="gradient-text">Work &amp; Systems</span>
            </h2>
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by name or tech..."
              aria-label="Search projects by name or technology"
              className="w-full pl-9 pr-9 py-2 rounded-lg bg-secondary/70 border border-border text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear project search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X size={15} />
              </button>
            )}
          </div>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Filter projects by category">
          {PROJECT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors border ${
                  active
                    ? "gradient-bg text-primary-foreground border-transparent shadow-sm"
                    : "bg-secondary/60 text-muted-foreground border-border hover:text-foreground"
                }`}
              >
                {category} ({categoryCounts[category]})
              </button>
            );
          })}
        </div>

        {filteredProjects.length === 0 ? (
          <div className="glass rounded-xl p-10 text-center text-muted-foreground">
            No projects matched your filter or search query.
          </div>
        ) : (
          <div className="space-y-8">
            {/* Featured 2-column Showcase */}
            {featuredProjects.length > 0 && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <AnimatePresence>
                  {featuredProjects.map((project, idx) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      index={idx}
                      onSelect={onSelectProject}
                      featuredLayout
                    />
                  ))}
                </AnimatePresence>
              </div>
            )}

            {/* Remaining Projects */}
            {otherProjects.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <AnimatePresence>
                  {otherProjects.map((project, idx) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      index={idx}
                      onSelect={onSelectProject}
                    />
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
