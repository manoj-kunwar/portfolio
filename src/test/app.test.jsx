import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App.jsx";
import { profile, certifications, stats } from "../data/profile.js";
import { projects, otherRepos } from "../data/projects.js";
import { skillGroups } from "../data/skills.js";
import { codingProfiles, timeline } from "../data/journey.js";
import {
  buildContactMailto,
  buildWhatsAppUrl,
  validateContact,
} from "../lib/contact.js";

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
    expect(certifications).toHaveLength(4);
    certifications.forEach((cert) => expect(cert.url).toMatch(/^https:\/\//));
    const iotCert = certifications.find((cert) => cert.id === "nptel-iot");
    expect(iotCert).toMatchObject({
      issuer: "NPTEL · IIT Kharagpur",
      title: "Introduction to Internet of Things — Elite",
    });
    expect(iotCert.url).toContain("drive.google.com");

    expect(skillGroups.length).toBeGreaterThanOrEqual(6);
    skillGroups.forEach((group) => expect(group.skills.length).toBeGreaterThanOrEqual(5));
    const allSkills = skillGroups.flatMap((group) => group.skills);
    ["TypeScript", "Java", "LLMs", "RAG", "LangChain", "Embeddings", "Vector Databases"].forEach(
      (skill) => expect(allSkills).toContain(skill)
    );
    const aiGroup = skillGroups.find((group) => group.id === "ai");
    expect(aiGroup.label).toBe("AI Engineering");
    expect(aiGroup.skills).toEqual(["LLMs", "RAG", "LangChain", "Embeddings", "Vector Databases"]);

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
    expect(resumeLinks.length).toBeGreaterThanOrEqual(3);
    resumeLinks.forEach((link) => {
      expect(link).toHaveAttribute("href", "/resume.pdf");
      expect(link).toHaveAttribute("download", "Manoj-Kunwar-Resume.pdf");
    });

    expect(screen.getByRole("link", { name: /ask my ai/i })).toHaveAttribute(
      "href",
      "#assistant"
    );

    // Professional profiles are visible links, not just icon-only decorations.
    ["GitHub", "LinkedIn", "LeetCode", "CodeChef"].forEach((label) => {
      expect(screen.getAllByRole("link", { name: label }).length).toBeGreaterThanOrEqual(2);
    });
  });

  it("renders every main section and navigation target", () => {
    const { container } = render(<App />);
    ["home", "work", "about", "journey", "stack", "assistant", "contact"].forEach((id) => {
      expect(container.querySelector(`#${id}`)).toBeInTheDocument();
    });
    const nav = screen.getByRole("navigation", { name: "Primary" });
    ["Work", "About", "Journey", "Stack", "AI", "Contact"].forEach((label) => {
      expect(within(nav).getByRole("link", { name: label })).toBeInTheDocument();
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

async function fillContactForm(user) {
  await user.type(screen.getByLabelText("Name"), "Asha Reviewer");
  await user.type(screen.getByLabelText("Email"), "asha@example.com");
  await user.type(screen.getByLabelText("Subject"), "Full-stack role");
  await user.type(
    screen.getByLabelText("Message"),
    "We would love to talk about a full-stack role on our team."
  );
}

describe("Contact form", () => {
  it("validates empty fields and focuses the first invalid input", async () => {
    const user = userEvent.setup();
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    render(<App />);

    await user.click(screen.getByRole("button", { name: /send email/i }));

    expect(screen.getByText(/please enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
    expect(screen.getByText(/please add a short subject/i)).toBeInTheDocument();
    expect(screen.getByText(/tell me a little more/i)).toBeInTheDocument();
    expect(screen.getByLabelText("Name")).toHaveFocus();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("sends the message to /api/contact and shows a real success state", async () => {
    const user = userEvent.setup();
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      json: async () => ({ ok: true, provider: "formsubmit" }),
    });
    render(<App />);

    await fillContactForm(user);

    const whatsapp = screen.getByRole("link", { name: /send on whatsapp/i });
    const whatsappHref = whatsapp.getAttribute("href");
    expect(whatsappHref).toMatch(/^https:\/\/wa\.me\/916355499709\?text=/);
    const decoded = decodeURIComponent(whatsappHref);
    expect(decoded).toContain("Asha Reviewer");
    expect(decoded).toContain("Full-stack role");
    expect(decoded).toContain("full-stack role on our team");

    await user.click(screen.getByRole("button", { name: /send email/i }));

    expect(await screen.findByText("Message sent.")).toBeInTheDocument();
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [url, options] = fetchSpy.mock.calls[0];
    expect(url).toBe("/api/contact");
    expect(options.method).toBe("POST");
    expect(JSON.parse(options.body)).toMatchObject({
      name: "Asha Reviewer",
      email: "asha@example.com",
      subject: "Full-stack role",
      message: "We would love to talk about a full-stack role on our team.",
    });
    expect(screen.getByRole("link", { name: /also send on whatsapp/i })).toHaveAttribute(
      "href",
      whatsappHref
    );
    expect(screen.getByText(/on its way to Manoj/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /send another message/i }));
    expect(screen.getByRole("button", { name: /send email/i })).toBeInTheDocument();
    expect(screen.getByLabelText("Name")).toHaveValue("");
  });

  it("shows an honest error state with WhatsApp and email fallbacks when delivery fails", async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: false,
      status: 503,
      json: async () => ({
        ok: false,
        code: "EMAIL_NOT_CONFIGURED",
        error:
          "Direct email delivery isn't set up yet, so your message wasn't sent. Please send it on WhatsApp or open it in your email app instead.",
      }),
    });
    render(<App />);

    await fillContactForm(user);
    await user.click(screen.getByRole("button", { name: /send email/i }));

    expect(await screen.findByText(/message not sent yet/i)).toBeInTheDocument();
    expect(screen.getByText(/isn't set up yet, so your message wasn't sent/i)).toBeInTheDocument();
    expect(screen.queryByText("Message sent.")).not.toBeInTheDocument();

    const whatsapp = screen.getByRole("link", { name: /try whatsapp/i });
    expect(whatsapp.getAttribute("href")).toMatch(/^https:\/\/wa\.me\/916355499709\?text=/);

    const mailto = screen.getByRole("link", { name: /open in email app/i }).getAttribute("href");
    expect(mailto).toMatch(/^mailto:manojkunwar626@gmail\.com\?subject=/);
    expect(decodeURIComponent(mailto)).toContain("Asha Reviewer");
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

  it("builds valid mailto and WhatsApp links and validation results", () => {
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

    const wa = buildWhatsAppUrl({
      name: "Asha / Recruiter",
      email: "asha@example.com",
      subject: "Role & team",
      message: "Hello there, this is a test message.",
    });
    expect(wa).toMatch(/^https:\/\/wa\.me\/916355499709\?text=/);
    expect(decodeURIComponent(wa)).toContain("Asha / Recruiter");
    expect(decodeURIComponent(wa)).toContain("Subject: Role & team");
  });
});

describe("AI agent section", () => {
  it("sends a question to /api/agent and renders the grounded reply", async () => {
    const user = userEvent.setup();
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      json: async () => ({
        reply: "Peak LeetCode rating: 1666 across 30+ rated contests.",
        provider: "knowledge",
      }),
    });
    const { container } = render(<App />);
    const section = within(container.querySelector("#assistant"));

    await user.click(section.getByRole("button", { name: "Tell me about CareOS" }));

    expect(
      await section.findByText("Peak LeetCode rating: 1666 across 30+ rated contests.")
    ).toBeInTheDocument();
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [url, options] = fetchSpy.mock.calls[0];
    expect(url).toBe("/api/agent");
    expect(options.method).toBe("POST");
    const body = JSON.parse(options.body);
    expect(body.messages.at(-1)).toEqual({ role: "user", content: "Tell me about CareOS" });
    expect(section.getAllByText(/grounded in verified portfolio facts/i).length).toBeGreaterThanOrEqual(1);
  });

  it("falls back to the local knowledge engine when the endpoint is unreachable", async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new TypeError("Failed to fetch"));
    const { container } = render(<App />);
    const section = within(container.querySelector("#assistant"));

    await user.click(section.getByRole("button", { name: "What is his LeetCode rating?" }));

    expect(await section.findByText(/Peak LeetCode rating: 1666/i)).toBeInTheDocument();
    expect(section.getByText(/30\+ rated contests/i)).toBeInTheDocument();
  });

  it("supports typing a question and submitting with Enter, then resetting", async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      json: async () => ({ reply: "Remote-friendly roles starting in 2027.", provider: "knowledge" }),
    });
    const { container } = render(<App />);
    const section = within(container.querySelector("#assistant"));

    const input = section.getByLabelText(/ask manoj's ai agent a question/i);
    await user.type(input, "Is he open to remote work?{Enter}");

    expect(await section.findByText("Remote-friendly roles starting in 2027.")).toBeInTheDocument();
    expect(section.getByText("Is he open to remote work?")).toBeInTheDocument();

    await user.click(section.getByRole("button", { name: /reset/i }));
    expect(section.queryByText("Is he open to remote work?")).not.toBeInTheDocument();
    expect(section.getByText(/I'm Manoj's AI agent/i)).toBeInTheDocument();
  });

  it("offers topic shortcuts, all starter suggestions and the how-it-works strip", async () => {
    const user = userEvent.setup();
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      json: async () => ({
        reply: "AI Engineering — LLM features grounded in retrieval and real data.",
        provider: "knowledge",
      }),
    });
    const { container } = render(<App />);
    const section = within(container.querySelector("#assistant"));

    [
      "What has Manoj shipped?",
      "Is he a good fit for a full-stack internship?",
      "Tell me about CareOS",
      "What is his LeetCode rating?",
      "Does he have internship experience?",
      "How do I contact Manoj?",
    ].forEach((prompt) => {
      expect(section.getByRole("button", { name: prompt })).toBeInTheDocument();
    });

    ["Projects", "Tech stack", "AI & LLM", "DSA record", "Role fit", "Certifications"].forEach(
      (topic) => {
        expect(section.getByRole("button", { name: topic })).toBeInTheDocument();
      }
    );
    expect(section.getByText("Grounded in verified facts")).toBeInTheDocument();
    expect(section.getByText("Sources and next questions")).toBeInTheDocument();

    await user.click(section.getByRole("button", { name: "AI & LLM" }));
    expect(await section.findByText(/AI Engineering — LLM features/i)).toBeInTheDocument();
    const body = JSON.parse(fetchSpy.mock.calls[0][1].body);
    expect(body.messages.at(-1)).toEqual({
      role: "user",
      content: "What AI and LLM experience does he have?",
    });
  });

  it("renders source chips, linkified URLs and follow-up questions, and sends a follow-up", async () => {
    const user = userEvent.setup();
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          reply: "CareOS is a telemedicine platform.\n• Live: https://doctor-and-patient.vercel.app/",
          provider: "knowledge",
          followUps: ["How was CareOS built?", "Compare CareOS and Wanderlust"],
          sources: [
            { label: "CareOS case study", href: "#work" },
            { label: "Live app", href: "https://doctor-and-patient.vercel.app/" },
          ],
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ reply: "How CareOS is built: JWT and aggregation.", provider: "knowledge" }),
      });

    const { container } = render(<App />);
    const section = within(container.querySelector("#assistant"));

    await user.click(section.getByRole("button", { name: "Tell me about CareOS" }));

    expect(await section.findByRole("button", { name: /how was careos built/i })).toBeInTheDocument();
    expect(section.getByRole("button", { name: /compare careos and wanderlust/i })).toBeInTheDocument();
    expect(section.queryByRole("button", { name: "What has Manoj shipped?" })).not.toBeInTheDocument();
    expect(section.getByRole("link", { name: "CareOS case study" })).toHaveAttribute("href", "#work");
    expect(section.getByRole("link", { name: /Live app/i })).toHaveAttribute(
      "href",
      "https://doctor-and-patient.vercel.app/"
    );
    expect(
      section.getAllByRole("link", { name: "https://doctor-and-patient.vercel.app/" }).length
    ).toBeGreaterThanOrEqual(1);

    await user.click(section.getByRole("button", { name: /how was careos built/i }));
    expect(await section.findByText(/JWT and aggregation/i)).toBeInTheDocument();
    const secondBody = JSON.parse(fetchSpy.mock.calls[1][1].body);
    expect(secondBody.messages.at(-1)).toEqual({ role: "user", content: "How was CareOS built?" });
    expect(fetchSpy.mock.calls[1][1].method).toBe("POST");
  });

  it("copies an assistant answer to the clipboard and confirms it", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      json: async () => ({ reply: "Grounded reply text.", provider: "knowledge" }),
    });
    const { container } = render(<App />);
    const section = within(container.querySelector("#assistant"));

    await user.click(section.getByRole("button", { name: "Tell me about CareOS" }));
    await section.findByText("Grounded reply text.");

    const copyButtons = section.getAllByRole("button", { name: "Copy answer" });
    await user.click(copyButtons[copyButtons.length - 1]);

    await waitFor(() => expect(writeText).toHaveBeenCalledWith("Grounded reply text."));
    expect(await section.findByRole("button", { name: "Answer copied" })).toBeInTheDocument();
  });
});
