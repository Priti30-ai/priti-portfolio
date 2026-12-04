import { useEffect } from "react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { PROJECTS, type ProjectItem } from "@/data/projects";
import { NAV_SECTIONS, PROFILE, SOCIAL_PROFILES } from "@/data/profile";
import { useTheme } from "@/hooks/use-theme";
import {
  Compass,
  FolderGit2,
  FileText,
  ExternalLink,
  Sun,
  Moon,
} from "lucide-react";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectProject: (project: ProjectItem) => void;
  onOpenResume: () => void;
}

const CommandPalette = ({
  open,
  onOpenChange,
  onSelectProject,
  onOpenResume,
}: CommandPaletteProps) => {
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, onOpenChange]);

  const navigateToSection = (id: string) => {
    onOpenChange(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Jump to section, project, or action..." />
      <CommandList>
        <CommandEmpty>No matching results found.</CommandEmpty>
        <CommandGroup heading="Sections">
          {NAV_SECTIONS.map((sec) => (
            <CommandItem
              key={sec.id}
              value={`section ${sec.label}`}
              onSelect={() => navigateToSection(sec.id)}
            >
              <Compass className="mr-2 h-4 w-4 text-primary" />
              <span>{sec.label}</span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Projects">
          {PROJECTS.map((project) => (
            <CommandItem
              key={project.id}
              value={`project ${project.title} ${project.techStack.join(" ")}`}
              onSelect={() => {
                onOpenChange(false);
                onSelectProject(project);
              }}
            >
              <FolderGit2 className="mr-2 h-4 w-4 text-accent" />
              <div className="flex flex-col">
                <span>{project.title}</span>
                <span className="text-xs text-muted-foreground">{project.subtitle}</span>
              </div>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Quick Actions">
          <CommandItem
            value="view resume pdf"
            onSelect={() => {
              onOpenChange(false);
              onOpenResume();
            }}
          >
            <FileText className="mr-2 h-4 w-4 text-primary" />
            <span>View Resume ({PROFILE.shortName})</span>
          </CommandItem>
          <CommandItem
            value="toggle dark light theme"
            onSelect={() => {
              toggleTheme();
              onOpenChange(false);
            }}
          >
            {theme === "dark" ? (
              <Sun className="mr-2 h-4 w-4 text-primary" />
            ) : (
              <Moon className="mr-2 h-4 w-4 text-primary" />
            )}
            <span>Switch to {theme === "dark" ? "Light" : "Dark"} Theme</span>
          </CommandItem>
          {SOCIAL_PROFILES.filter((p) => p.name !== "Email").map((profile) => (
            <CommandItem
              key={profile.name}
              value={`open ${profile.name}`}
              onSelect={() => {
                onOpenChange(false);
                window.open(profile.href, "_blank", "noopener,noreferrer");
              }}
            >
              <ExternalLink className="mr-2 h-4 w-4 text-muted-foreground" />
              <span>Open {profile.name}</span>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
};

export default CommandPalette;
