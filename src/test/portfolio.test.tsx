import { describe, it, expect } from "vitest";
import { render, screen, fireEvent, within, waitFor } from "@testing-library/react";
import App from "@/App";
import { PROJECTS } from "@/data/projects";
import { CERTIFICATIONS } from "@/data/profile";
import { SKILL_CATEGORIES } from "@/data/skills";

describe("Portfolio data integrity", () => {
  it("contains the 6 expected projects with StudyVault and AI-Generated Image Detection featured", () => {
    expect(PROJECTS).toHaveLength(6);
    const ids = PROJECTS.map((p) => p.id);
    expect(ids).toEqual([
      "studyvault",
      "ai-image-detection",
      "preflight",
      "civic-issues-platform",
      "agrishop",
      "dev-career-intelligence",
    ]);
    const featuredIds = PROJECTS.filter((p) => p.featured).map((p) => p.id);
    expect(featuredIds).toEqual(["studyvault", "ai-image-detection"]);
  });

  it("does not contain ScamShield AI, TaskFlow, or academic/accuracy metrics", () => {
    const serialized = JSON.stringify(PROJECTS).toLowerCase();
    expect(serialized).not.toContain("scamshield");
    expect(serialized).not.toContain("taskflow");
    expect(serialized).not.toContain("0.8837");
    expect(serialized).not.toContain("0.7727");
  });

  it("links PreFlight to the Shravani348/PreFlight repository", () => {
    const preflight = PROJECTS.find((p) => p.id === "preflight");
    expect(preflight?.githubUrl).toBe("https://github.com/Shravani348/PreFlight");
  });

  it("organizes skills into 6 required categories without percentage bars", () => {
    expect(SKILL_CATEGORIES.map((c) => c.title)).toEqual([
      "Frontend",
      "Backend",
      "Databases",
      "AI & Machine Learning",
      "Generative AI",
      "Cloud & Tools",
    ]);
  });

  it("contains only the two requested e-Yantra and NPTEL certificates without scores or MathWorks courses", () => {
    expect(CERTIFICATIONS).toHaveLength(2);
    expect(CERTIFICATIONS).toEqual([
      {
        id: "eyantra-embedded-robotics",
        name: "e-Yantra – Basics of Embedded Systems and Robotics",
        issuer: "IIT Bombay",
        dateLabel: "September 2024",
        description: expect.any(String),
      },
      {
        id: "nptel-dbms",
        name: "NPTEL – Introduction to Database Systems",
        issuer: "IIT Madras",
        dateLabel: "January–April 2026",
        description: expect.any(String),
      },
    ]);
    const serialized = JSON.stringify(CERTIFICATIONS).toLowerCase();
    expect(serialized).not.toContain("matlab");
    expect(serialized).not.toContain("mathworks");
    expect(serialized).not.toContain("onramp");
  });
});

describe("Portfolio UI interactions", () => {
  it("renders all primary sections including Second Year CGPA 9.35, Third Year B.E. IT, internship, and updated certifications", () => {
    render(<App />);
    expect(screen.getAllByText(/Priti Shashikant Ahire/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Third Year/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Second Year CGPA.*9\.35/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Sumago Infotech, Nashik/i)).toBeInTheDocument();
    expect(screen.getByText(/e-Yantra – Basics of Embedded Systems and Robotics/i)).toBeInTheDocument();
    expect(screen.getByText(/NPTEL – Introduction to Database Systems/i)).toBeInTheDocument();
    expect(screen.queryByText(/MATLAB Onramp/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Statistics Onramp/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Machine Learning Onramp/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/0\.8837/)).not.toBeInTheDocument();

    for (const id of [
      "home",
      "about",
      "education",
      "skills",
      "experience",
      "projects",
      "certifications",
      "profiles",
      "contact",
    ]) {
      expect(document.getElementById(id)).toBeInTheDocument();
    }
  });

  it("toggles between dark and light theme", () => {
    render(<App />);
    const toggleBtn = screen.getByRole("button", { name: /switch to light mode/i });
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    fireEvent.click(toggleBtn);
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    fireEvent.click(screen.getByRole("button", { name: /switch to dark mode/i }));
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });

  it("filters projects by category and opens PreFlight modal", async () => {
    render(<App />);
    const projectsSection = document.getElementById("projects")!;
    const aiTab = within(projectsSection).getByRole("tab", { name: /AI \/ ML \(3\)/i });
    fireEvent.click(aiTab);
    expect(within(projectsSection).getByText("PreFlight")).toBeInTheDocument();
    await waitFor(() => {
      expect(within(projectsSection).queryByText("Agrishop")).not.toBeInTheDocument();
    });

    const preflightDetailsBtn = within(projectsSection).getByRole("button", {
      name: /view details for preflight/i,
    });
    fireEvent.click(preflightDetailsBtn);
    const dialog = await screen.findByRole("dialog");
    expect(within(dialog).getByText("PreFlight")).toBeInTheDocument();
    expect(within(dialog).getByText("Problem Statement")).toBeInTheDocument();
  });

  it("validates contact form inputs inline without fake success", () => {
    render(<App />);
    const submitBtn = screen.getByRole("button", {
      name: /send via email client|send message/i,
    });
    fireEvent.click(submitBtn);
    expect(screen.getByText(/please enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter a brief subject/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter a message/i)).toBeInTheDocument();
  });
});
