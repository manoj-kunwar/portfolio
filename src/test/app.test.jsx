import { describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App.jsx";
import { profile, certifications, stats } from "../data/profile.js";
import { projects, otherRepos } from "../data/projects.js";
import { skillGroups } from "../data/skills.js";
import { codingProfiles, timeline } from "../data/journey.js";
import { buildContactMailto, validateContact } from "../lib/contact.js";

describe("Portfolio data integrity", () => {
  it("has four complete projects with valid links and case study content", () => {
    expect(projects).toHaveLength(4);
    expect(new Set(projects.map((project) => project.id)).size).toBe(4);

    projects.forEach((project) => {
      expect(project.title).toBeTruthy();
      expect(project.summary.length).toBeGreaterThan(40);
      expect(project.tech.length).toBeGreaterThanOrEqual(5);
      expect(project.proof).toHaveLength(3);
      expect(project.built.length).toBeGreaterThanOrEqual(3);
      expect(project.highlights).toHaveLength(3);
      expect(project.flow).toHaveLength(4);
      expect(project.cover).toMatch(/^\/assets\/.+\.webp$/);
      expect(project.liveUrl).toMatch(/^https:\/\//);
      expect(project.githubUrl).toMatch(/^https:\/\/github\.com\/manoj-kunwar\//);
    });

    expect(projects.find((project) => project.id === "wanderlust").githubUrl).toBe(
      "https://github.com/manoj-kunwar/Wanderlust"
    );
    expect(projects.find((project) => project.id === "careos").githubUrl).toBe(
      "https://github.com/manoj-kunwar/CareOS"
    );
  });

  it("keeps profile, skills, journey and other repositories populated", () => {
    expect(profile.email).toBe("manojkunwar626@gmail.com");
    expect(profile.resumeUrl).toBe("/resume.pdf");
    expect(profile.github).toContain("github.com/manoj-kunwar");
    expect(profile.linkedin).toContain("linkedin.com/in/manoj-kunwar56");
    expect(certifications).toHaveLength(3);
    certifications.forEach((cert) => expect(cert.url).toMatch(/^https:\/\//));

    expect(skillGroups.length).toBeGreaterThanOrEqual(5);
    skillGroups.forEach((group) => expect(group.skills.length).toBeGreaterThanOrEqual(5));

    expect(timeline.length).toBe(4);
    expect(codingProfiles.length).toBe(8);
    codingProfiles.forEach((item) => expect(item.href).toMatch(/^https:\/\//));
    expect(otherRepos).toHaveLength(3);
  });

  it("reports resume-verified metrics without unverified claims", () => {
    const leetcode = stats.find((stat) => stat.id === "leetcode");
    const dsa = stats.find((stat) => stat.id === "dsa");
    expect(leetcode.value).toBe(1666);
    expect(leetcode.detail).toBe("30+ rated contests");
    expect(dsa.value).toBe(955);
    expect(dsa.detail).not.toMatch(/six/i);
  });
});

describe("Hero and navigation", () => {
  it("renders the hero headline, availability and primary calls to action", () => {
    render(<App />);

    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent("Full-stack engineer");
    expect(heading).toHaveTextContent("actually work.");
    expect(screen.getByText(profile.availability)).toBeInTheDocument();

    const workLink = screen.getByRole("link", { name: /see selected work/i });
    expect(workLink).toHaveAttribute("href", "#work");

    const resumeLinks = screen.getAllByRole("link", { name: /résumé/i });
    expect(resumeLinks.length).toBeGreaterThanOrEqual(1);
    resumeLinks.forEach((link) => expect(link).toHaveAttribute("href", "/resume.pdf"));
  });

  it("renders every main section and navigation target", () => {
    const { container } = render(<App />);
    ["home", "work", "about", "journey", "stack", "contact"].forEach((id) => {
      expect(container.querySelector(`#${id}`)).toBeInTheDocument();
    });
    expect(screen.getByRole("navigation", { name: "Primary" })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Mobile navigation" })).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });
});

describe("Selected work and case studies", () => {
  it("lists all four projects with live and source links", () => {
    render(<App />);

    projects.forEach((project) => {
      const live = screen.getByRole("link", { name: `${project.title} live site` });
      const source = screen.getByRole("link", {
        name: `${project.title} source code on GitHub`,
      });
      expect(live).toHaveAttribute("href", project.liveUrl);
      expect(source).toHaveAttribute("href", project.githubUrl);
    });
  });

  it("opens the CareOS case study, locks scroll and closes with Escape", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /read the careos case study/i }));

    const dialog = screen.getByRole("dialog", { name: /careos/i });
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByText("Engineering highlights")).toBeInTheDocument();
    expect(within(dialog).getByText("The problem")).toBeInTheDocument();
    expect(within(dialog).getAllByText(/aggregation pipeline/i).length).toBeGreaterThan(0);
    expect(document.body.style.overflow).toBe("hidden");

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(document.body.style.overflow).not.toBe("hidden");
  });

  it("opens a secondary project sheet and closes with the close button", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(
      screen.getByRole("button", { name: /read the rozgar nepal case study/i })
    );

    const dialog = screen.getByRole("dialog", { name: /rozgar nepal/i });
    expect(within(dialog).getByText("One application per role")).toBeInTheDocument();

    const closeButton = within(dialog)
      .getAllByRole("button", { name: /close case study/i })
      .at(-1);
    await user.click(closeButton);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});

describe("Toolkit tabs", () => {
  it("switches skill groups by click and arrow keys", async () => {
    const user = userEvent.setup();
    render(<App />);

    const frontendTab = screen.getByRole("tab", { name: /frontend/i });
    const backendTab = screen.getByRole("tab", { name: /backend/i });
    expect(frontendTab).toHaveAttribute("aria-selected", "true");

    await user.click(backendTab);
    expect(backendTab).toHaveAttribute("aria-selected", "true");
    const panel = screen.getByRole("tabpanel");
    expect(panel).toHaveTextContent("Node.js");
    expect(panel).toHaveTextContent("JWT");

    await user.keyboard("{ArrowRight}");
    const dataTab = screen.getByRole("tab", { name: /^Data/i });
    expect(dataTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("MongoDB");
    expect(dataTab).toHaveFocus();
  });
});

describe("Contact form", () => {
  it("validates empty fields and focuses the first invalid input", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /compose message/i }));

    expect(screen.getByText(/please enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
    expect(screen.getByText(/please add a short subject/i)).toBeInTheDocument();
    expect(screen.getByText(/tell me a little more/i)).toBeInTheDocument();
    expect(screen.getByLabelText("Name")).toHaveFocus();
    expect(screen.queryByText(/your message is ready/i)).not.toBeInTheDocument();
  });

  it("composes an email draft after valid input and allows resetting", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText("Name"), "Asha Reviewer");
    await user.type(screen.getByLabelText("Email"), "asha@example.com");
    await user.type(screen.getByLabelText("Subject"), "Full-stack role");
    await user.type(
      screen.getByLabelText("Message"),
      "We would love to talk about a full-stack role on our team."
    );
    await user.click(screen.getByRole("button", { name: /compose message/i }));

    expect(screen.getByText(/your message is ready/i)).toBeInTheDocument();

    const openLink = screen.getByRole("link", { name: /open in email app/i });
    const href = openLink.getAttribute("href");
    expect(href).toMatch(/^mailto:manojkunwar626@gmail\.com\?subject=/);
    expect(decodeURIComponent(href)).toContain("Asha Reviewer");
    expect(decodeURIComponent(href)).toContain("Full-stack role");
    expect(decodeURIComponent(href)).toContain("full-stack role on our team");

    await user.click(screen.getByRole("button", { name: /write another message/i }));
    expect(screen.getByRole("button", { name: /compose message/i })).toBeInTheDocument();
  });

  it("copies the email address to the clipboard", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    render(<App />);
    await user.click(screen.getByRole("button", { name: /copy email/i }));

    expect(writeText).toHaveBeenCalledWith(profile.email);
    expect(await screen.findByRole("button", { name: /copied/i })).toBeInTheDocument();
  });

  it("builds a valid mailto link and validation result", () => {
    const errors = validateContact({ name: "A", email: "nope", subject: "x", message: "short" });
    expect(Object.keys(errors).sort()).toEqual(["email", "message", "name", "subject"]);

    const href = buildContactMailto({
      name: "Manoj",
      email: "manoj@example.com",
      subject: "Hello there",
      message: "Hello there, this is a test message.",
    });
    expect(href).toContain("mailto:manojkunwar626@gmail.com?subject=");
    expect(href).toContain("body=");
    expect(decodeURIComponent(href)).toContain("Subject: Hello there");
  });
});
