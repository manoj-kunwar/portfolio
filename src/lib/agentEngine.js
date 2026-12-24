import { profile, education, certifications } from "../data/profile.js";
import { projects, otherRepos } from "../data/projects.js";
import { skillGroups } from "../data/skills.js";
import { codingStats, codingProfiles, timeline, achievementHighlight } from "../data/journey.js";

/**
 * Grounded, zero-dependency answer engine for the portfolio agent.
 * It is used when no LLM key is configured, and as the automatic fallback when
 * an LLM provider is unavailable — so the agent always answers from real data.
 */

const PROJECT_ALIASES = {
  careos: ["careos", "telemedicine", "doctor", "patient", "clinic", "healthcare", "health care"],
  wanderlust: ["wanderlust", "staynest", "rental", "airbnb", "listing"],
  rozgar: ["rozgar", "job portal", "job board", "hiring platform", "jobs platform"],
  "youth-club": ["youth club", "youth-club", "high school youth", "community platform"],
};

const GROUP_ALIASES = {
  frontend: ["frontend", "front-end", "front end", "react", "next.js", "nextjs", "typescript", "tailwind", "javascript", "html", "css", "ui"],
  ai: ["ai", "artificial intelligence", "llm", "llms", "rag", "retrieval augmented generation", "retrieval", "langchain", "embedding", "embeddings", "vector database", "vector databases", "vector db", "vector store", "generative ai", "genai", "machine learning"],
  backend: ["backend", "back-end", "back end", "node", "node.js", "nodejs", "express", "rest api", "rest apis", "api", "jwt", "passport", "authentication", "bcrypt"],
  data: ["database", "databases", "mongodb", "mongo", "mongoose", "redis", "mysql", "sql", "aggregation", "indexing"],
  cloud: ["cloud", "aws", "docker", "devops", "vercel", "render", "deployment", "deploy", "git", "github actions", "postman"],
  core: ["core cs", "fundamentals", "oop", "dbms", "operating systems", "computer networks", "networks", "java", "c++", "c language", "data structures"],
};

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function includesAny(text, terms) {
  return terms.some((term) => new RegExp(`(^|[^a-z0-9])${escapeRegex(term)}([^a-z0-9]|$)`, "i").test(text));
}

function findProject(text) {
  for (const project of projects) {
    const aliases = PROJECT_ALIASES[project.id] ?? [];
    if (includesAny(text, aliases)) return project;
  }
  return null;
}

function findGroup(text) {
  for (const group of skillGroups) {
    const aliases = GROUP_ALIASES[group.id] ?? [];
    if (includesAny(text, aliases)) return group;
  }
  return null;
}

function findLastProject(history = []) {
  for (let i = history.length - 1; i >= 0; i -= 1) {
    if (history[i]?.role !== "user") continue;
    const project = findProject(String(history[i].content || ""));
    if (project) return project;
  }
  return null;
}

function projectSummary(project) {
  return [
    `${project.title} — ${project.subtitle} (${project.domain}, ${project.year}).`,
    project.summary,
    "",
    `Stack: ${project.tech.join(", ")}.`,
    `Proof: ${project.proof.map((item) => `${item.value} ${item.label}`).join(" · ")}.`,
    `Live: ${project.liveUrl}`,
    `Code: ${project.githubUrl}`,
    "",
    'Ask "how was it built?" if you want the architecture.',
  ].join("\n");
}

function projectDetails(project) {
  return [
    `How ${project.title} is built:`,
    ...project.flow.map((item) => `• ${item.step} — ${item.detail}`),
    "",
    "Engineering highlights:",
    ...project.highlights.map((item) => `• ${item.title}: ${item.body}`),
    "",
    `Result: ${project.proof.map((item) => `${item.value} ${item.label}`).join(" · ")}.`,
  ].join("\n");
}

function projectProblem(project) {
  return [
    `The problem ${project.title} solves:`,
    project.problem,
    "",
    "What Manoj built:",
    ...project.built.slice(0, 3).map((item) => `• ${item}`),
  ].join("\n");
}

function projectsAnswer() {
  return [
    `Manoj has shipped ${projects.length} production projects end to end:`,
    ...projects.map(
      (project) =>
        `• ${project.title} (${project.year}) — ${project.subtitle}. ${project.tech.slice(0, 4).join(", ")}. ${project.liveUrl}`
    ),
    "",
    "CareOS and Wanderlust are the deepest full-stack builds. Ask me about any one for the engineering story.",
  ].join("\n");
}

function fitAnswer() {
  return [
    "Short answer: yes — Manoj is a strong fit for a full-stack internship or new-grad SDE role.",
    "",
    "• Ships end to end: four production apps, from MongoDB schema and Express APIs to React interfaces and deploys.",
    "• Strong fundamentals: 955+ DSA problems solved, peak LeetCode rating 1666 across 30+ rated contests.",
    "• Real backend depth: JWT/RBAC, aggregation pipelines, Redis caching, Cloudinary and WebSocket video in CareOS.",
    "",
    `He is open to SDE and full-stack internships or new-grad roles starting in 2027. Next step: download his resume at ${profile.resumeUrl} or email ${profile.email}.`,
  ].join("\n");
}

function experienceAnswer() {
  return [
    "Manoj doesn't list formal internship or employment history yet — he graduates with his B.Tech in CSE in 2027.",
    "",
    "What he does have is four production projects built and deployed end to end, 955+ DSA problems solved, and certifications from IBM, AWS, Smart Interviews and NPTEL (IIT Kharagpur).",
    "",
    `He's open to SDE and full-stack internships or new-grad roles starting in 2027. For role details, email ${profile.email} or message him on WhatsApp (${profile.whatsapp}).`,
  ].join("\n");
}

function contactAnswer() {
  return [
    "You can reach Manoj directly:",
    `• Email: ${profile.email}`,
    `• WhatsApp: ${profile.whatsapp}`,
    `• LinkedIn: ${profile.linkedin}`,
    `• GitHub: ${profile.github}`,
    "",
    "The contact form at the bottom of this page sends a real email, or opens WhatsApp with your message ready to send.",
  ].join("\n");
}

function resumeAnswer() {
  return [
    `Manoj's one-page resume is available as a PDF: ${profile.resumeUrl}`,
    "",
    "It covers his B.Tech CSE background at Parul University (CGPA 7.64), four projects, DSA record, certifications and contact details. Use the Download résumé button in the header or hero.",
  ].join("\n");
}

function educationAnswer() {
  return [
    `${education.degree} at ${education.school}, ${education.location} (${education.period}).`,
    `CGPA: ${education.cgpa}.`,
    `Relevant coursework: ${education.coursework.join(", ")}.`,
  ].join("\n");
}

function dsaAnswer(text) {
  if (includesAny(text, ["leetcode", "lc"])) {
    return [
      "Peak LeetCode rating: 1666, earned across 30+ rated contests.",
      "He has also solved 955+ DSA problems across LeetCode, GFG, HackerRank, Codeforces and CodeChef.",
      `Profile: ${profile.leetcode}`,
    ].join("\n");
  }
  if (includesAny(text, ["codechef"])) {
    return [
      "CodeChef max rating: 1386 across 17 rated contests.",
      `Profile: ${profile.codechef}`,
      "",
      "Across all platforms he has solved 955+ DSA problems, with a 266+ day coding streak and 7 Codolio badges.",
    ].join("\n");
  }
  return [
    "Competitive programming and DSA record:",
    ...codingStats.map((stat) => `• ${stat.label}: ${stat.value}${stat.suffix ?? ""} — ${stat.detail}`),
    `• ${achievementHighlight}`,
    "",
    `Profiles: ${codingProfiles.map((item) => item.name).join(", ")}. Ask about LeetCode or CodeChef for specifics.`,
  ].join("\n");
}

function skillsAnswer(text) {
  const group = findGroup(text);
  if (group) {
    return [
      `${group.label}: ${group.blurb}`,
      group.skills.join(", ") + ".",
      "",
      "Want proof? Ask about CareOS or Wanderlust.",
    ].join("\n");
  }

  if (includesAny(text, ["stack", "skill", "skills", "technologies", "tech", "tools", "languages", "frameworks", "what does he know", "what can he do"])) {
    return [
      "Manoj's toolkit, grouped:",
      ...skillGroups.map((item) => `• ${item.label}: ${item.skills.join(", ")}`),
      "",
      "His day-to-day stack is React, Next.js, TypeScript, JavaScript and Java, Node.js, Express and MongoDB, with Redis, Docker and AWS when the product needs them. He also works with LLMs, RAG, LangChain, embeddings and vector databases.",
    ].join("\n");
  }
  return null;
}

function certificationsAnswer() {
  return [
    "Certifications:",
    ...certifications.map((cert) => `• ${cert.title} — ${cert.issuer}. ${cert.note}`),
    "",
    `All ${certifications.length} are linked from the About section.`,
  ].join("\n");
}

function timelineAnswer() {
  return [
    "Manoj's journey so far:",
    ...timeline.map((item) => `• ${item.year} — ${item.title}`),
    "",
    "The full timeline lives in the Journey section.",
  ].join("\n");
}

function otherReposAnswer() {
  return [
    "Other public repositories on GitHub:",
    ...otherRepos.map((repo) => `• ${repo.name} — ${repo.description}. ${repo.href}`),
    "",
    `See everything at ${profile.github}.`,
  ].join("\n");
}

function locationAnswer(text) {
  if (includesAny(text, ["remote", "relocat", "onsite", "hybrid"])) {
    return [
      `Manoj is based in ${profile.location} and is open to remote-friendly roles.`,
      "No relocation preferences or visa details are listed on the site — ask him directly.",
      `Email: ${profile.email} · WhatsApp: ${profile.whatsapp}`,
    ].join("\n");
  }
  return [
    `Manoj is based in ${profile.location}, and is originally from ${profile.hometown}.`,
    "He's open to remote-friendly SDE and full-stack roles starting in 2027.",
  ].join("\n");
}

function availabilityAnswer() {
  return [
    "Manoj is open to SDE and full-stack internships or new-grad roles starting in 2027.",
    "",
    "An exact joining date isn't listed on the site, so I won't guess — email manojkunwar626@gmail.com or message him on WhatsApp to confirm.",
  ].join("\n");
}

function valuesAnswer() {
  const values = [
    ["Performance is a feature", "Indexes, aggregations and lean bundles — speed is part of the product, not an afterthought."],
    ["Clarity over cleverness", "Readable code, predictable APIs and interfaces that make the next step obvious."],
    ["Own it end to end", "From the first schema to the production deploy, he stays accountable for the whole outcome."],
  ];
  return [
    "How Manoj works:",
    ...values.map(([title, body]) => `• ${title}: ${body}`),
    "",
    "In practice, that means he owns the problem from database schema to deploy and keeps the interface fast and clear.",
  ].join("\n");
}

function aboutAnswer() {
  return [
    `${profile.name} is a ${profile.role.toLowerCase()} finishing his B.Tech in Computer Science at Parul University in 2027.`,
    "",
    "He builds end-to-end web products with React, Node.js and MongoDB — four are live, including CareOS (telemedicine) and Wanderlust (rental marketplace). He has solved 955+ DSA problems and holds a peak LeetCode rating of 1666.",
    "",
    `${profile.availability}. Based in ${profile.location}, originally from ${profile.hometown}.`,
  ].join("\n");
}

function siteAnswer() {
  return [
    "This portfolio is built with React 19, Vite and Tailwind CSS, with self-hosted fonts and serverless functions on Vercel.",
    "",
    "It includes a real email contact endpoint, a WhatsApp send option, and me — an AI agent grounded in Manoj's verified resume and project data.",
  ].join("\n");
}

function identityAnswer() {
  return [
    "I'm an AI agent embedded in Manoj's portfolio — not Manoj himself.",
    "",
    "I answer questions about his projects, stack, education, DSA record and availability using only his verified portfolio data. For anything personal or role-specific, I'll point you to him directly.",
  ].join("\n");
}

function sensitiveAnswer() {
  return [
    "That detail isn't listed on the site, so I won't guess.",
    `Email Manoj at ${profile.email} or message him on WhatsApp: ${profile.whatsapp} — he'll answer directly.`,
  ].join("\n");
}

function helpAnswer() {
  return [
    "I can tell you about:",
    "• Manoj's four projects (CareOS, Wanderlust, Rozgar Nepal, Youth Club)",
    "• His stack, DSA record and certifications",
    "• Education, availability and fit for a role",
    "• How to contact him or download his resume",
    "",
    "Try: \"What has Manoj shipped?\" or \"Is he a good fit for a full-stack internship?\"",
  ].join("\n");
}

function fallbackAnswer() {
  return [
    "I don't have that detail in Manoj's verified portfolio data, so I won't guess.",
    "",
    `Try asking about his projects, stack, DSA record, education or availability — or reach Manoj directly at ${profile.email} / ${profile.whatsapp}.`,
  ].join("\n");
}

/**
 * Produces a grounded answer for a question.
 * @param {string} question
 * @param {Array<{role: string, content: string}>} history
 */
export function answerQuestion(question, history = []) {
  const text = String(question || "").trim();
  const lower = text.toLowerCase();
  if (!text) return helpAnswer();

  // Identity of the assistant comes first so "are you an AI?" is never misread.
  if (
    includesAny(lower, [
      "are you an ai",
      "are you ai",
      "are you real",
      "are you human",
      "are you a bot",
      "are you a real person",
      "is this a bot",
      "is this ai",
      "is this a real person",
      "is this manoj",
      "who are you",
      "what are you",
      "is this chatgpt",
      "which model",
      "what model",
    ])
  ) {
    return identityAnswer();
  }

  if (/^(hi|hello|hey|namaste|yo|good (morning|afternoon|evening))\b/i.test(lower) && lower.length < 40) {
    return [
      "Hi! I'm Manoj's AI agent. Ask me about his projects, stack, DSA record or availability for 2027 — or try one of the suggested questions below.",
    ].join("\n");
  }

  if (includesAny(lower, ["thank", "thanks", "cheers", "appreciate"])) {
    return "Happy to help. If you'd like to talk to Manoj directly, email manojkunwar626@gmail.com or message him on WhatsApp.";
  }

  if (includesAny(lower, ["help", "what can you do", "what should i ask", "topics", "options"])) {
    return helpAnswer();
  }

  if (includesAny(lower, ["salary", "ctc", "compensation", "expected pay", "visa", "sponsorship", "notice period", "joining date", "date of birth", "how old", "age ", "married", "girlfriend", "religion", "caste"])) {
    return sensitiveAnswer();
  }

  // Contact, profile and resume intents.
  if (includesAny(lower, ["contact", "email", "e-mail", "whatsapp", "phone", "reach him", "reach out", "get in touch", "message him", "call him", "github", "linkedin", "social", "profiles", "profile links"])) {
    return contactAnswer();
  }
  if (includesAny(lower, ["resume", "résumé", "cv"])) {
    return resumeAnswer();
  }

  if (includesAny(lower, ["start immediately", "when can he start", "start date", "joining", "available to start", "availability date"])) {
    return availabilityAnswer();
  }

  if (includesAny(lower, ["this website", "this site", "this portfolio", "how was this site", "how was this website", "who built this site", "who made this site", "built with"])) {
    return siteAnswer();
  }

  // Project-specific questions (before generic projects/skills/DSA).
  const project = findProject(lower);
  if (project) {
    if (includesAny(lower, ["problem", "solve", "why did he build", "why build", "use case"])) {
      return projectProblem(project);
    }
    if (includesAny(lower, ["how", "built", "build", "architect", "technical", "under the hood", "flow", "highlight", "detail", "deep", "challenge", "stack", "tech"])) {
      return projectDetails(project);
    }
    return projectSummary(project);
  }

  const lastProject = findLastProject(history);
  const isFollowUp =
    includesAny(lower, ["more", "detail", "details", "how", "built", "architecture", "under the hood", "explain", "why", "what about it", "that project", "this project"]) ||
    /^(and|what else|tell me more|go on)\b/i.test(lower);
  if (lastProject && isFollowUp) {
    if (includesAny(lower, ["how", "built", "build", "architect", "under the hood", "flow", "detail", "more", "tech"])) {
      return projectDetails(lastProject);
    }
    if (includesAny(lower, ["problem", "why"])) {
      return projectProblem(lastProject);
    }
    return projectSummary(lastProject);
  }

  if (includesAny(lower, ["best project", "favourite project", "favorite project", "strongest project", "flagship", "which project should i", "where should i start", "which project to see", "top project"])) {
    const careos = projects.find((item) => item.id === "careos");
    const wanderlust = projects.find((item) => item.id === "wanderlust");
    return [
      "Start with CareOS — it shows the widest range: MERN, real-time video with ZegoCloud, JWT role-based access and a MongoDB aggregation pipeline for appointments.",
      "",
      `Then look at Wanderlust (live as StayNest) for server-rendered MVC, Passport auth, compound indexes and a Cloudinary image pipeline.`,
      "",
      `CareOS: ${careos.liveUrl} · Wanderlust: ${wanderlust.liveUrl}`,
    ].join("\n");
  }

  if (includesAny(lower, ["project", "projects", "built", "shipped", "ship", "portfolio work", "apps", "products", "case study", "case studies", "created", "made"])) {
    return projectsAnswer();
  }

  if (includesAny(lower, ["other repo", "other repos", "other project", "other projects", "cinematch", "quickdine", "erp", "crm", "more repos", "github repos", "repositories"])) {
    return otherReposAnswer();
  }

  if (includesAny(lower, ["where is he", "where does he live", "location", "based", "remote", "relocat", "hometown", "from nepal", "where is manoj", "which city"])) {
    return locationAnswer(lower);
  }

  // Availability / fit before experience, but don't swallow "internship experience".
  if (
    includesAny(lower, [
      "available",
      "availability",
      "open to",
      "looking for",
      "seeking",
      "hire",
      "hiring",
      "fit",
      "suitable",
      "good candidate",
      "why should",
      "why manoj",
      "why hire",
      "recruit",
      "recommend",
      "sell",
      "pitch",
      "should we",
      "new grad",
      "new-grad",
      "sde role",
      "start date",
      "when can he start",
    ])
  ) {
    return fitAnswer();
  }

  if (includesAny(lower, ["experience", "interned", "worked at", "work at", "company", "companies", "employment", "job history", "work history", "has he worked", "professional background", "formal"])) {
    return experienceAnswer();
  }

  if (includesAny(lower, ["internship", "internships"])) {
    return fitAnswer();
  }

  if (includesAny(lower, ["education", "college", "university", "cgpa", "gpa", "degree", "study", "studying", "coursework", "parul", "graduat", "final year", "batch", "student"])) {
    return educationAnswer();
  }

  if (includesAny(lower, ["dsa", "leetcode", "codechef", "codeforces", "hackerrank", "geeksforgeeks", "gfg", "codolio", "interviewbit", "competitive", "contest", "rating", "streak", "problem solved", "problems solved", "algorithm", "cp "])) {
    return dsaAnswer(lower);
  }

  if (includesAny(lower, ["certification", "certifications", "certified", "certificate", "ibm", "credly", "smart coder", "smart interviews", "aws cloud", "iot", "internet of things", "nptel"])) {
    return certificationsAnswer();
  }

  if (includesAny(lower, ["timeline", "journey", "when did he start", "started coding", "history", "roadmap", "2023", "2024", "2025", "2026"])) {
    return timelineAnswer();
  }

  if (includesAny(lower, ["value", "values", "principles", "work style", "philosophy", "how does he work", "what makes him different", "what makes him stand out", "approach", "strength", "strengths"])) {
    return valuesAnswer();
  }

  const skillAnswer = skillsAnswer(lower);
  if (skillAnswer) return skillAnswer;

  if (includesAny(lower, ["who is manoj", "about manoj", "tell me about manoj", "introduce manoj", "introduction", "background", "about him", "who's manoj", "his story", "bio"])) {
    return aboutAnswer();
  }

  return fallbackAnswer();
}

export const AGENT_GREETING =
  "Hi — I'm Manoj's AI agent. I know his projects, stack, DSA record and availability for 2027, and I only answer from his verified portfolio data.\n\nWhat would you like to know?";

export const AGENT_SUGGESTIONS = [
  "What has Manoj shipped?",
  "Is he a good fit for a full-stack internship?",
  "Tell me about CareOS",
  "What is his LeetCode rating?",
  "Does he have internship experience?",
  "How do I contact Manoj?",
];
