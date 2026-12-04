import { Suspense, lazy, useState } from "react";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import BackToTop from "@/components/BackToTop";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import EducationSection from "@/components/EducationSection";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import CertificationsSection from "@/components/CertificationsSection";
import AchievementsSection from "@/components/AchievementsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import type { ProjectItem } from "@/data/projects";

const ProjectModal = lazy(() => import("@/components/ProjectModal"));
const ResumeModal = lazy(() => import("@/components/ResumeModal"));
const CommandPalette = lazy(() => import("@/components/CommandPalette"));

const Index = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <ScrollProgress />
      <Navbar onOpenCommand={() => setCommandOpen(true)} />

      <main className="flex-1">
        <HeroSection onOpenResume={() => setResumeOpen(true)} />
        <AboutSection />
        <EducationSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <CertificationsSection />
        <AchievementsSection onOpenResume={() => setResumeOpen(true)} />
        <ContactSection />
      </main>

      <Footer />
      <BackToTop />

      <Suspense fallback={null}>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            open={Boolean(selectedProject)}
            onOpenChange={(open) => {
              if (!open) setSelectedProject(null);
            }}
          />
        )}

        {resumeOpen && <ResumeModal open={resumeOpen} onOpenChange={setResumeOpen} />}

        <CommandPalette
          open={commandOpen}
          onOpenChange={setCommandOpen}
          onSelectProject={setSelectedProject}
          onOpenResume={() => setResumeOpen(true)}
        />
      </Suspense>
    </div>
  );
};

export default Index;
