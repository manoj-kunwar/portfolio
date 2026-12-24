import { describe, expect, it } from "vitest";
import { answerQuestion, AGENT_GREETING, AGENT_SUGGESTIONS } from "../lib/agentEngine.js";
import { tidyReply } from "../lib/agentClient.js";

describe("Grounded agent engine", () => {
  it("answers identity and greeting without pretending to be Manoj", () => {
    const identity = answerQuestion("Are you an AI?");
    expect(identity).toMatch(/AI agent/i);
    expect(identity).toMatch(/not Manoj himself/i);

    const greeting = answerQuestion("hi");
    expect(greeting).toMatch(/Manoj's AI agent/i);
    expect(AGENT_GREETING).toMatch(/only answer from his verified portfolio data/i);
    expect(AGENT_SUGGESTIONS.length).toBeGreaterThanOrEqual(4);
  });

  it("describes shipped projects with real links and never invents features", () => {
    const list = answerQuestion("What has Manoj shipped?");
    ["CareOS", "Wanderlust", "Rozgar Nepal", "High School Youth Club"].forEach((title) => {
      expect(list).toContain(title);
    });
    expect(list).toContain("https://doctor-and-patient.vercel.app/");

    const careos = answerQuestion("Tell me about CareOS");
    expect(careos).toContain("ZegoCloud");
    expect(careos).not.toMatch(/prescription|pharmacy|health monitoring|billing/i);

    const built = answerQuestion("How was CareOS built?");
    expect(built).toContain("aggregation");
    expect(built).toContain("JWT");

    const wanderlust = answerQuestion("Tell me about Wanderlust");
    expect(wanderlust).toContain("StayNest");
    expect(wanderlust).not.toMatch(/payment|booking/i);

    const other = answerQuestion("What other repos does he have?");
    expect(other).toContain("CineMatch AI");
    expect(other).toContain("QuickDine");
  });

  it("follows up on the previously discussed project", () => {
    const history = [
      { role: "user", content: "Tell me about Rozgar Nepal" },
      { role: "assistant", content: "Rozgar Nepal is a job portal." },
    ];
    const followUp = answerQuestion("how was it built?", history);
    expect(followUp).toMatch(/How Rozgar Nepal is built/i);
    expect(followUp).toContain("Redis");
  });

  it("reports verified DSA, education and certification facts", () => {
    const leetcode = answerQuestion("What is his LeetCode rating?");
    expect(leetcode).toContain("1666");
    expect(leetcode).toContain("30+ rated contests");

    const codechef = answerQuestion("What is his CodeChef rating?");
    expect(codechef).toContain("1386");
    expect(codechef).toContain("17 rated contests");

    const dsa = answerQuestion("How many DSA problems has he solved?");
    expect(dsa).toContain("955+");
    expect(dsa).toContain("266+");
    expect(dsa).toContain("7 badges");

    const education = answerQuestion("What is his CGPA?");
    expect(education).toContain("Parul University");
    expect(education).toContain("7.64");

    const certs = answerQuestion("What certifications does he have?");
    expect(certs).toContain("IBM");
    expect(certs).toContain("Amazon Web Services");
    expect(certs).toContain("Smart Interviews");
    expect(certs).toContain("NPTEL");
    expect(certs).toContain("Introduction to Internet of Things");
    expect(certs).toContain("79%");

    const iot = answerQuestion("Does he have an IoT certification?");
    expect(iot).toContain("Introduction to Internet of Things");
    expect(iot).toContain("IIT Kharagpur");
  });

  it("answers skills, availability, contact and resume questions", () => {
    const stack = answerQuestion("What is his tech stack?");
    expect(stack).toContain("React");
    expect(stack).toContain("MongoDB");

    const backend = answerQuestion("Does he know backend?");
    expect(backend).toContain("Node.js");
    expect(backend).toContain("JWT");

    const ai = answerQuestion("Does he know LangChain and RAG?");
    expect(ai).toContain("AI Engineering");
    expect(ai).toContain("LLMs");
    expect(ai).toContain("LangChain");
    expect(ai).toContain("RAG");
    expect(ai).toContain("Embeddings");
    expect(ai).toContain("Vector Databases");

    const java = answerQuestion("Does he know Java?");
    expect(java).toContain("Core CS");
    expect(java).toContain("Java");
    expect(answerQuestion("Does he know TypeScript?")).toContain("TypeScript");

    const fit = answerQuestion("Is he a good fit for a full-stack internship?");
    expect(fit).toContain("2027");
    expect(fit).toContain("955+");
    expect(fit).toContain("/resume.pdf");

    const contact = answerQuestion("How do I contact Manoj?");
    expect(contact).toContain("manojkunwar626@gmail.com");
    expect(contact).toContain("https://wa.me/916355499709");

    const resume = answerQuestion("Can I download his resume?");
    expect(resume).toContain("/resume.pdf");

    const remote = answerQuestion("Is he open to remote work?");
    expect(remote).toMatch(/remote-friendly/i);
    expect(remote).toContain("Vadodara");
  });

  it("does not fabricate formal experience or private details", () => {
    const experience = answerQuestion("Does he have internship experience?");
    expect(experience).toMatch(/doesn't list formal internship or employment history/i);
    expect(experience).not.toMatch(/interned at|worked as a software engineer at/i);

    const salary = answerQuestion("What is his expected salary?");
    expect(salary).toMatch(/isn't listed on the site/i);
    expect(salary).not.toMatch(/\$|₹|LPA/i);

    const unknown = answerQuestion("What is his favorite food?");
    expect(unknown).toMatch(/don't have that detail/i);
    expect(unknown).not.toMatch(/momo|pizza|dal bhat/i);
  });

  it("tidies markdown from model replies", () => {
    expect(tidyReply("## Heading\n**Bold** text\n* item one")).toBe(
      "Heading\nBold text\n• item one"
    );
  });
});
