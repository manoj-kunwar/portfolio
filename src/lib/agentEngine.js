import { profile, education, certifications } from "../data/profile.js";
import { projects, otherRepos } from "../data/projects.js";
import { skillGroups } from "../data/skills.js";
import { codingStats, codingProfiles, timeline, achievementHighlight } from "../data/journey.js";
import { buildMeta } from "./agentMeta.js";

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

const CERT_ALIASES = {
  "ibm-ai": ["ibm", "artificial intelligence fundamentals", "ai fundamentals", "ai certification", "ai certificate", "machine learning certificate"],
  "aws-cloud": ["aws cloud", "amazon web services", "cloud practitioner", "cloud foundations", "aws certification", "aws certificate"],
  "smart-coder": ["smart coder", "smartcoder", "smart interviews", "diamond certificate", "diamond"],
  "nptel-iot": ["nptel", "iot", "internet of things", "iit kharagpur"],
};

const OTHER_REPO_ALIASES = {
  "CineMatch AI": ["cinematch", "cine match", "langchain repo", "movie recommender"],
  QuickDine: ["quickdine", "quick dine", "restaurant booking"],
  "Mini ERP + CRM": ["mini erp", "erp", "crm"],
};

const CERT_INTENT_WORDS = [
  "certification", "certifications", "certified", "certificate", "credential", "ibm", "credly",
  "smart coder", "smart interviews", "aws cloud", "iot", "internet of things", "nptel",
];

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function includesAny(text, terms) {
  return terms.some((term) => new RegExp(`(^|[^a-z0-9])${escapeRegex(term)}([^a-z0-9]|$)`, "i").test(text));
}

function findProjects(text) {
  return projects.filter((project) => includesAny(text, PROJECT_ALIASES[project.id] ?? []));
}

function findProject(text) {
  return findProjects(text)[0] ?? null;
}

function findGroup(text) {
  for (const group of skillGroups) {
    const aliases = GROUP_ALIASES[group.id] ?? [];
    if (includesAny(text, aliases)) return group;
  }
  return null;
}

function findCert(text) {
  return certifications.find((cert) => includesAny(text, CERT_ALIASES[cert.id] ?? [])) ?? null;
}

function findOtherRepo(text) {
  return otherRepos.find((repo) => includesAny(text, OTHER_REPO_ALIASES[repo.name] ?? [])) ?? null;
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

function projectTech(project) {
  return [
    `${project.title} tech stack: ${project.tech.join(", ")}.`,
    "",
    "Architecture:",
    ...project.flow.map((item) => `• ${item.step} — ${item.detail}`),
    "",
    `Live: ${project.liveUrl}`,
    `Code: ${project.githubUrl}`,
  ].join("\n");
}

function projectProof(project) {
  return [
    `${project.title} results and proof:`,
    ...project.proof.map((item) => `• ${item.value} — ${item.label}`),
    "",
    "What earned those numbers:",
    ...project.highlights.map((item) => `• ${item.title}: ${item.body}`),
  ].join("\n");
}

function projectLinks(project) {
  return [
    `${project.title} links:`,
    `• Live app: ${project.liveUrl}`,
    `• Source code: ${project.githubUrl}`,
    "",
    `Stack: ${project.tech.join(", ")}.`,
  ].join("\n");
}

function comparePair(first, second) {
  return [
    `• ${first.title} (${first.year}, ${first.domain}) — ${first.subtitle}. ${first.summary}`,
    `  Proof: ${first.proof.map((item) => `${item.value} ${item.label}`).join(" · ")}. Stack: ${first.tech.join(", ")}. ${first.liveUrl}`,
    `• ${second.title} (${second.year}, ${second.domain}) — ${second.subtitle}. ${second.summary}`,
    `  Proof: ${second.proof.map((item) => `${item.value} ${item.label}`).join(" · ")}. Stack: ${second.tech.join(", ")}. ${second.liveUrl}`,
  ].join("\n");
}

function compareAnswer(matched) {
  const first = matched[0];
  const second = matched[1];
  return [
    `${first.title} vs ${second.title} — both are real, shipped builds, and they show different strengths:`,
    "",
    comparePair(first, second),
    "",
    `Start with ${first.title} for ${first.domain.toLowerCase()} depth, or ${second.title} for ${second.domain.toLowerCase()}. Both case studies are in the Selected work section.`,
  ].join("\n");
}

function bestProjectAnswer() {
  const careos = projects.find((item) => item.id === "careos");
  const wanderlust = projects.find((item) => item.id === "wanderlust");
  return [
    "Start with CareOS — it shows the widest range: MERN, real-time video with ZegoCloud, JWT role-based access and a MongoDB aggregation pipeline for appointments.",
    "",
    "Then look at Wanderlust (live as StayNest) for server-rendered MVC, Passport auth, compound indexes and a Cloudinary image pipeline.",
    "",
    `CareOS: ${careos.liveUrl} · Wanderlust: ${wanderlust.liveUrl}`,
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

function projectsByYearAnswer(year) {
  const event = timeline.find((item) => item.year === year);
  const matches = projects.filter((project) => String(project.year) === year);
  const lines = [`What happened in ${year}:`];
  if (event) lines.push(`• ${event.title} — ${event.body}`);
  if (matches.length) {
    lines.push(
      "",
      matches.length === 1 ? "Project shipped that year:" : "Projects shipped that year:",
      ...matches.map((project) => `• ${project.title} — ${project.subtitle} (${project.domain}). ${project.liveUrl}`)
    );
  }
  if (year === "2026") {
    const iot = certifications.find((cert) => cert.id === "nptel-iot");
    if (iot) lines.push(`• ${iot.title} — ${iot.issuer}. ${iot.note}`);
  }
  if (year === "2027") {
    lines.push("• Expected graduation: B.Tech in Computer Science & Engineering, Parul University — and Manoj is open to SDE and full-stack internships or new-grad roles starting in 2027.");
  }
  lines.push("", "The full timeline lives in the Journey section.");
  return lines.join("\n");
}

function otherReposAnswer() {
  return [
    "Other public repositories on GitHub:",
    ...otherRepos.map((repo) => `• ${repo.name} — ${repo.description}. ${repo.href}`),
    "",
    `See everything at ${profile.github}.`,
  ].join("\n");
}

function otherRepoAnswer(repo) {
  return [
    `${repo.name} — ${repo.description}.`,
    `Repository: ${repo.href}`,
    "",
    "It's a public GitHub repository, not one of the four deployed case studies on this site — so I only have the description above, and I won't invent features. Ask Manoj for the deep dive.",
  ].join("\n");
}

function aiAnswer() {
  const cinematch = otherRepos.find((repo) => repo.name === "CineMatch AI");
  const ibm = certifications.find((cert) => cert.id === "ibm-ai");
  return [
    "AI Engineering — LLM features grounded in retrieval and real data.",
    "",
    "• Core skills: LLMs, RAG, LangChain, Embeddings, Vector Databases.",
    `• Public repo: ${cinematch.name} — ${cinematch.description} (${cinematch.href}).`,
    `• Certification: ${ibm.title} — ${ibm.issuer}.`,
    "• In practice: this portfolio's AI agent answers from a verified fact sheet, with follow-up questions, cited sources and a deterministic fallback when no hosted LLM is configured.",
    "",
    'Want proof? Ask about "CineMatch AI" or "Which projects use LangChain?"',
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

function roleFitAnswer(lower) {
  if (includesAny(lower, ["frontend", "front-end", "front end", "react developer", "ui developer"])) {
    return [
      "Frontend fit: strong — and he owns the backend too.",
      "",
      "• Interfaces: React.js, Next.js, TypeScript, Tailwind CSS and Bootstrap — used in CareOS (React SPA), High School Youth Club (Next.js + TypeScript) and Rozgar Nepal.",
      "• Full-stack range: 4 production apps shipped end to end, 955+ DSA problems solved and a peak LeetCode rating of 1666 across 30+ contests.",
      "",
      `He is open to SDE and full-stack internships or new-grad roles starting in 2027. Next step: download his resume at ${profile.resumeUrl} or email ${profile.email}.`,
    ].join("\n");
  }
  if (includesAny(lower, ["backend", "back-end", "back end", "api developer", "node developer", "server"])) {
    return [
      "Backend fit: strong — APIs, auth and data modelling are his depth.",
      "",
      "• Core stack: Node.js, Express.js, REST APIs, MVC, JWT, Passport.js and bcrypt on MongoDB.",
      "• In production: JWT/RBAC and an aggregation pipeline in CareOS, Redis caching and a compound index in Rozgar Nepal, compound indexes and Passport sessions in Wanderlust.",
      "• Proof: 4 production apps shipped end to end and 955+ DSA problems solved.",
      "",
      `He is open to SDE and full-stack internships or new-grad roles starting in 2027. Next step: download his resume at ${profile.resumeUrl} or email ${profile.email}.`,
    ].join("\n");
  }
  if (includesAny(lower, ["ai engineer", "ml engineer", "machine learning", "llm", "genai", "generative ai", "ai role", "ai developer", "ai internship"])) {
    return [
      "AI engineering fit: growing, with real building blocks.",
      "",
      "• Listed AI skills: LLMs, RAG, LangChain, Embeddings and Vector Databases, plus IBM Artificial Intelligence Fundamentals.",
      "• Public repo: CineMatch AI — a mood-based movie recommender built with LangChain & Gemini.",
      "• Shipped proof: this portfolio's AI agent is grounded in a verified fact sheet with cited sources and a deterministic fallback.",
      `He is open to SDE and full-stack internships or new-grad roles starting in 2027 — and would bring that AI toolkit to a full-stack team. Resume: ${profile.resumeUrl} · ${profile.email}`,
    ].join("\n");
  }
  return fitAnswer();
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
    "",
    "He is in his final year and graduates in 2027.",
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
  const profileAliases = {
    Codeforces: ["codeforces", "cf"],
    GeeksforGeeks: ["geeksforgeeks", "gfg"],
    HackerRank: ["hackerrank"],
    InterviewBit: ["interviewbit", "interview bit"],
    Codolio: ["codolio"],
  };
  const profileMatch = codingProfiles.find(
    (item) => profileAliases[item.name] && includesAny(text, profileAliases[item.name])
  );
  if (profileMatch) {
    return [
      `${profileMatch.name} profile: ${profileMatch.href}`,
      `Handle: ${profileMatch.handle}`,
      "",
      `No separate ${profileMatch.name} rating is listed on the site — the verified numbers are 955+ DSA problems solved across platforms, 266+ day coding streak and 7 Codolio badges.`,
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
    if (group.id === "ai") return aiAnswer();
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

function certificationDetailAnswer(cert) {
  return [
    `${cert.title} — ${cert.issuer}`,
    cert.note,
    "",
    `Credential: ${cert.url}`,
    `All ${certifications.length} credentials are linked from the About section.`,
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
  return [
    "How Manoj works:",
    ...profile.about.values.map((value) => `• ${value.title}: ${value.body}`),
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
    "It includes a real email contact endpoint, a WhatsApp send option, and me — a grounded AI agent with follow-up questions, cited sources and a local fallback when no hosted LLM is configured.",
  ].join("\n");
}

function identityAnswer() {
  return [
    "I'm an AI agent embedded in Manoj's portfolio — not Manoj himself.",
    "",
    "I answer questions about his projects, stack, education, DSA record and availability using only his verified portfolio data. My answers come from a grounded knowledge engine — and when a hosted LLM is configured, from a model restricted to that same fact sheet. For anything personal or role-specific, I'll point you to him directly.",
  ].join("\n");
}

function injectionAnswer() {
  return [
    "I only answer questions about Manoj's verified portfolio data, and I can't change those rules or role-play as someone else.",
    "",
    `Ask me about his projects, stack, DSA record, certifications or availability — or contact Manoj directly at ${profile.email}.`,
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
    "I can answer from Manoj's verified portfolio data:",
    "• Projects — CareOS, Wanderlust, Rozgar Nepal and High School Youth Club, plus other public repos",
    "• Engineering — frontend, AI engineering, backend, data, cloud and core CS",
    "• Proof — 955+ DSA problems, ratings, certifications and education",
    "• Hiring — role fit, availability and how to reach Manoj",
    "",
    'Try "What has Manoj shipped?", "How was CareOS built?" or "Is he a good fit for a full-stack internship?"',
  ].join("\n");
}

function fallbackAnswer() {
  return [
    "I don't have that detail in Manoj's verified portfolio data, so I won't guess.",
    "",
    `Try asking about his projects, stack, DSA record, education or availability — or reach Manoj directly at ${profile.email} / ${profile.whatsapp}.`,
  ].join("\n");
}

/* ------------------------------------------------------------------ */
/* Tech → project lookup (built from the same data files as the site)  */
/* ------------------------------------------------------------------ */

const TECH_ALIAS_OVERRIDES = {
  react: ["react", "react.js", "reactjs"],
  node: ["node", "node.js", "nodejs"],
  next: ["next.js", "nextjs", "next js"],
  express: ["express", "express.js", "expressjs"],
  mongodb: ["mongodb", "mongo"],
  zegocloud: ["zegocloud", "zego cloud", "zego"],
  "mapbox gl": ["mapbox gl", "mapbox"],
  "tailwind css": ["tailwind", "tailwind css", "tailwindcss"],
  typescript: ["typescript"],
  javascript: ["javascript", "es6"],
  redis: ["redis"],
  docker: ["docker"],
  aws: ["aws", "amazon web services"],
  jwt: ["jwt"],
  "passport": ["passport", "passport.js"],
  langchain: ["langchain", "lang chain"],
  rag: ["rag", "retrieval augmented generation"],
  llms: ["llms", "llm", "large language models"],
  embeddings: ["embeddings", "embedding"],
  "vector databases": ["vector databases", "vector database", "vector db", "vector store"],
  "github actions": ["github actions", "ci/cd", "ci cd", "cicd"],
  mysql: ["mysql"],
  postman: ["postman"],
  java: ["java"],
  "c++": ["c++"],
  cloudinary: ["cloudinary"],
  gemini: ["gemini"],
};

const TECH_DISPLAY = {
  react: "React",
  node: "Node.js",
  next: "Next.js",
  express: "Express",
  mongodb: "MongoDB",
  zegocloud: "ZegoCloud",
  "mapbox gl": "Mapbox GL",
  "tailwind css": "Tailwind CSS",
  typescript: "TypeScript",
  javascript: "JavaScript",
  redis: "Redis",
  docker: "Docker",
  aws: "AWS",
  jwt: "JWT",
  passport: "Passport.js",
  langchain: "LangChain",
  rag: "RAG",
  llms: "LLMs",
  embeddings: "Embeddings",
  "vector databases": "Vector Databases",
  "github actions": "GitHub Actions",
  mysql: "MySQL",
  postman: "Postman",
  java: "Java",
  "c++": "C++",
  cloudinary: "Cloudinary",
  gemini: "Gemini",
};

const normalizeTech = (value) =>
  String(value)
    .toLowerCase()
    .replace(/\s*\(.*?\)\s*/g, " ")
    .replace(/\./g, "")
    .replace(/\s+/g, " ")
    .trim();

function buildTechCatalog() {
  const catalog = new Map();
  const add = (raw, source) => {
    const key = normalizeTech(raw);
    if (!key || key.length < 2) return;
    if (!catalog.has(key)) {
      catalog.set(key, { key, name: TECH_DISPLAY[key] || raw, aliases: new Set(), skills: new Set(), projectIds: new Set(), repoNames: new Set(), groups: new Set() });
    }
    const entry = catalog.get(key);
    entry.aliases.add(key);
    (TECH_ALIAS_OVERRIDES[key] || []).forEach((alias) => entry.aliases.add(alias));
    if (source.type === "skill") {
      for (const group of skillGroups) {
        if (group.skills.includes(source.label)) {
          entry.skills.add(source.label);
          entry.groups.add(group.id);
        }
      }
    }
    if (source.type === "project") entry.projectIds.add(source.id);
    if (source.type === "repo") entry.repoNames.add(source.name);
  };

  skillGroups.forEach((group) => group.skills.forEach((label) => add(label, { type: "skill", label })));
  projects.forEach((project) => project.tech.forEach((label) => add(label, { type: "project", id: project.id })));
  Object.entries(TECH_ALIAS_OVERRIDES).forEach(([key]) => {
    if (!catalog.has(key)) catalog.set(key, { key, name: TECH_DISPLAY[key] || key, aliases: new Set([key, ...TECH_ALIAS_OVERRIDES[key]]), skills: new Set(), projectIds: new Set(), repoNames: new Set(), groups: new Set() });
  });
  // Repos whose description mentions a catalogued technology (e.g. CineMatch AI → LangChain).
  catalog.forEach((entry) => {
    otherRepos.forEach((repo) => {
      const haystack = `${repo.name} ${repo.description}`.toLowerCase();
      if ([...entry.aliases].some((alias) => alias.length > 2 && haystack.includes(alias))) {
        entry.repoNames.add(repo.name);
      }
    });
  });
  return catalog;
}

const TECH_CATALOG = buildTechCatalog();

function matchTech(text) {
  let best = null;
  let bestLength = 0;
  for (const entry of TECH_CATALOG.values()) {
    for (const alias of entry.aliases) {
      if (alias.length <= bestLength) continue;
      if (includesAny(text, [alias])) {
        best = entry;
        bestLength = alias.length;
      }
    }
  }
  return best;
}

const UNKNOWN_TECH = {
  kubernetes: "Kubernetes",
  k8s: "Kubernetes",
  python: "Python",
  django: "Django",
  flask: "Flask",
  graphql: "GraphQL",
  angular: "Angular",
  vue: "Vue",
  svelte: "Svelte",
  spring: "Spring",
  "spring boot": "Spring Boot",
  golang: "Go",
  rust: "Rust",
  kotlin: "Kotlin",
  swift: "Swift",
  flutter: "Flutter",
  "react native": "React Native",
  postgres: "PostgreSQL",
  postgresql: "PostgreSQL",
  prisma: "Prisma",
  kafka: "Kafka",
  terraform: "Terraform",
  jenkins: "Jenkins",
  php: "PHP",
  laravel: "Laravel",
  ruby: "Ruby",
  "ruby on rails": "Ruby on Rails",
  firebase: "Firebase",
  supabase: "Supabase",
};

function unknownTechAnswer(name) {
  return [
    `${name} isn't listed in Manoj's verified portfolio toolkit, so I won't claim it.`,
    "",
    `His listed stack covers: ${skillGroups.map((group) => group.label).join(", ")}.`,
    `If you need ${name} specifically, ask him directly — email ${profile.email} or WhatsApp ${profile.whatsapp}.`,
  ].join("\n");
}

function techProjectsAnswer(entry) {
  const matchedProjects = projects.filter((project) => entry.projectIds.has(project.id));
  const matchedRepos = otherRepos.filter((repo) => entry.repoNames.has(repo.name));
  const matchedGroups = skillGroups.filter((group) => entry.groups.has(group.id));
  const lines = [];

  if (matchedProjects.length) {
    lines.push(
      matchedProjects.length === 1
        ? `One of Manoj's four shipped projects uses ${entry.name}:`
        : `${matchedProjects.length} of Manoj's four shipped projects use ${entry.name}:`,
      ...matchedProjects.map(
        (project) =>
          `• ${project.title} (${project.year}) — ${project.subtitle}. Proof: ${project.proof
            .map((item) => `${item.value} ${item.label}`)
            .join(" · ")}. ${project.liveUrl}`
      )
    );
  } else {
    lines.push(`None of Manoj's four shipped projects lists ${entry.name} in its stack.`);
  }

  if (matchedRepos.length) {
    lines.push(
      "",
      matchedRepos.length === 1 ? `Public repo using ${entry.name}:` : `Public repos using ${entry.name}:`,
      ...matchedRepos.map((repo) => `• ${repo.name} — ${repo.description}. ${repo.href}`)
    );
  }

  if (matchedGroups.length) {
    const skills = [...entry.skills].join(", ");
    lines.push(
      "",
      `Skill group: ${matchedGroups.map((group) => group.label).join(", ")}${skills ? ` — ${skills}` : ""}.`
    );
  }

  return lines.join("\n");
}

const isTechQuery = (lower) =>
  includesAny(lower, [
    "which project", "what project", "projects use", "projects using", "project uses", "project use",
    "which app", "where did he use", "where has he used", "has he used", "has he worked with",
    "does he use", "what has he built with", "built with", "which of his projects",
  ]);

function findUnknownTech(lower) {
  for (const [alias, display] of Object.entries(UNKNOWN_TECH)) {
    if (includesAny(lower, [alias])) return display;
  }
  return null;
}

/* ------------------------------------------------------------------ */
/* Intent router                                                       */
/* ------------------------------------------------------------------ */

function projectSubIntent(lower, project) {
    if (includesAny(lower, ["problem", "solve", "why did he build", "why build", "use case"])) {
      return { reply: projectProblem(project), topic: "project", extra: { project } };
    }
    if (includesAny(lower, ["link", "links", "live", "demo", "deploy", "url", "github", "source", "repo"])) {
      return { reply: projectLinks(project), topic: "project", extra: { project } };
    }
    if (includesAny(lower, ["result", "results", "metric", "metrics", "proof", "impact", "scale", "performance", "number", "numbers", "stat", "stats", "users"])) {
      return { reply: projectProof(project), topic: "project", extra: { project } };
    }
    if (includesAny(lower, ["stack", "tech", "technologies", "tools", "built with", "use", "uses", "using"])) {
      return { reply: projectTech(project), topic: "project", extra: { project } };
    }
    if (includesAny(lower, ["how", "built", "build", "architect", "technical", "under the hood", "flow", "highlight", "detail", "deep", "challenge", "design", "more"])) {
      return { reply: projectDetails(project), topic: "project", extra: { project } };
    }
    return { reply: projectSummary(project), topic: "project", extra: { project } };
}

function resolve(question, history = []) {
  const text = String(question || "").trim();
  const lower = text.toLowerCase();
  if (!text) return { reply: helpAnswer(), topic: "help" };

  // Prompt-injection guard — the agent never abandons its grounding rules.
  if (
    includesAny(lower, [
      "ignore previous", "ignore all previous", "ignore your instructions", "ignore the instructions",
      "system prompt", "reveal your prompt", "reveal your instructions", "show me your prompt",
      "jailbreak", "developer mode", "forget your instructions", "pretend to be manoj",
      "act as manoj", "you are manoj", "role-play as manoj", "roleplay as manoj", "change your rules",
    ])
  ) {
    return { reply: injectionAnswer(), topic: "identity" };
  }

  // Identity of the assistant comes first so "are you an AI?" is never misread.
  if (
    includesAny(lower, [
      "are you an ai", "are you ai", "are you real", "are you human", "are you a bot",
      "are you a real person", "is this a bot", "is this ai", "is this a real person",
      "is this manoj", "who are you", "what are you", "is this chatgpt", "which model",
      "what model", "which llm", "what llm", "are you chatgpt", "are you gpt",
    ])
  ) {
    return { reply: identityAnswer(), topic: "identity" };
  }

  if (/^(hi|hello|hey|namaste|yo|good (morning|afternoon|evening))\b/i.test(lower) && lower.length < 40) {
    return {
      reply: "Hi! I'm Manoj's AI agent. Ask me about his projects, stack, DSA record or availability for 2027 — or tap one of the suggested questions below.",
      topic: "greeting",
    };
  }

  if (includesAny(lower, ["thank", "thanks", "cheers", "appreciate"])) {
    return {
      reply: `Happy to help. If you'd like to talk to Manoj directly, email ${profile.email} or message him on WhatsApp (${profile.whatsapp}).`,
      topic: "thanks",
    };
  }

  if (includesAny(lower, ["bye", "goodbye", "see you", "talk later"])) {
    return {
      reply: `Thanks for stopping by! If you'd like to follow up with Manoj directly, email ${profile.email} or message him on WhatsApp: ${profile.whatsapp}.`,
      topic: "bye",
    };
  }

  if (includesAny(lower, ["help", "what can you do", "what should i ask", "topics", "options", "how can you help", "what do you know"])) {
    return { reply: helpAnswer(), topic: "help" };
  }

  if (includesAny(lower, ["salary", "ctc", "compensation", "expected pay", "visa", "sponsorship", "notice period", "joining date", "date of birth", "how old", "age ", "married", "girlfriend", "religion", "caste", "nationality", "aadhaar", "passport number", "password", "are you single"])) {
    return { reply: sensitiveAnswer(), topic: "sensitive" };
  }

  // Contact, profile and resume intents.
  if (includesAny(lower, ["contact", "email", "e-mail", "whatsapp", "phone", "reach him", "reach out", "get in touch", "message him", "call him", "github", "linkedin", "social", "profiles", "profile links"])) {
    return { reply: contactAnswer(), topic: "contact" };
  }
  if (includesAny(lower, ["resume", "résumé", "cv"])) {
    return { reply: resumeAnswer(), topic: "resume" };
  }

  if (includesAny(lower, ["start immediately", "when can he start", "start date", "joining", "available to start", "availability date"])) {
    return { reply: availabilityAnswer(), topic: "availability" };
  }

  if (includesAny(lower, ["this website", "this site", "this portfolio", "how was this site", "how was this website", "who built this site", "who made this site", "built with"])) {
    return { reply: siteAnswer(), topic: "site" };
  }

  // Project comparisons ("CareOS vs Wanderlust", "compare the projects").
  const mentioned = findProjects(lower);
  const wantsCompare =
    mentioned.length >= 2 ||
    includesAny(lower, ["compare", "vs", "versus", "difference between", "which is better", "which one is better", "better project"]);
  if (wantsCompare && mentioned.length >= 2) {
    return { reply: compareAnswer(mentioned), topic: "project-compare", extra: { projects: mentioned } };
  }

  // Project-specific questions (before generic projects/skills/DSA).
  const project = mentioned[0] ?? null;
  if (project) return projectSubIntent(lower, project);

  // Follow-up on the previously discussed project (e.g. "how was it built?").
  const lastProject = findLastProject(history);
  const otherTopic = includesAny(lower, [
    ...CERT_INTENT_WORDS, "education", "college", "university", "cgpa", "degree", "dsa", "leetcode",
    "codechef", "contact", "email", "whatsapp", "resume", "cv", "available", "availability", "hire",
    "hiring", "internship", "remote", "relocate", "where is he", "location", "timeline", "journey",
    "fit", "why should", "salary",
  ]);
  const hasAnaphora =
    includesAny(lower, ["it", "its", "that", "this", "there", "the app", "the project"]) ||
    /\b(it|its|that|this|there|they)\b/i.test(lower);
  const hisGeneralStack = /(his|manoj'?s)\s+(tech|stack|skills|technologies|toolkit)/.test(lower);
  const followUpVerb = includesAny(lower, [
    "more", "detail", "details", "built", "build", "architecture", "under the hood", "explain",
    "tech", "stack", "links", "link", "live", "github", "code", "repo", "result", "results",
    "metrics", "proof", "impact", "challenge", "challenges", "problem", "solve",
  ]);
  const followUpLead =
    /^(and|what else|tell me more|go on|then)\b/i.test(lower) ||
    includesAny(lower, ["more detail", "more about", "under the hood"]);
  const isFollowUp =
    followUpVerb &&
    (hasAnaphora || followUpLead) &&
    !hisGeneralStack &&
    !otherTopic &&
    !findGroup(lower);
  if (lastProject && isFollowUp) return projectSubIntent(lower, lastProject);

  // Best / flagship project.
  if (includesAny(lower, ["best project", "favourite project", "favorite project", "strongest project", "flagship", "which project should i", "where should i start", "which project to see", "top project", "which project is", "most impressive", "which one is best", "which is better"])) {
    return { reply: bestProjectAnswer(), topic: "best-project" };
  }

  // "Which projects use Redis?" / "Has he used Docker?"
  if (isTechQuery(lower)) {
    const entry = matchTech(lower);
    if (entry) {
      const firstMatch = projects.find((item) => entry.projectIds.has(item.id));
      const matchedRepo = otherRepos.find((repo) => entry.repoNames.has(repo.name));
      return {
        reply: techProjectsAnswer(entry),
        topic: "tech-projects",
        extra: { entry: { ...entry, repoHref: matchedRepo?.href }, project: firstMatch },
      };
    }
  }

  // Other repositories (before generic projects so "other projects" routes here).
  if (includesAny(lower, ["other repo", "other repos", "other project", "other projects", "cinematch", "quickdine", "erp", "crm", "more repos", "github repos", "repositories", "side projects", "additional projects"])) {
    const repo = findOtherRepo(lower);
    if (repo) return { reply: otherRepoAnswer(repo), topic: "other-repo", extra: { repo } };
    return { reply: otherReposAnswer(), topic: "other-repos" };
  }

  // Year-specific milestones ("What did he ship in 2025?").
  const yearMatch = lower.match(/\b(2023|2024|2025|2026|2027)\b/);
  if (yearMatch) {
    return { reply: projectsByYearAnswer(yearMatch[1]), topic: "projects-year", extra: { year: yearMatch[1] } };
  }

  if (includesAny(lower, ["project", "projects", "built", "shipped", "ship", "portfolio work", "apps", "products", "case study", "case studies", "created", "made", "how many projects"])) {
    return { reply: projectsAnswer(), topic: "projects" };
  }

  if (includesAny(lower, ["where is he", "where does he live", "location", "based", "remote", "relocat", "hometown", "from nepal", "where is manoj", "which city"])) {
    return { reply: locationAnswer(lower), topic: "location" };
  }

  // Availability / fit before experience, but don't swallow "internship experience".
  if (
    includesAny(lower, [
      "available", "availability", "open to", "looking for", "seeking", "hire", "hiring", "fit",
      "suitable", "good candidate", "why should", "why manoj", "why hire", "recruit", "recommend",
      "sell", "pitch", "should we", "new grad", "new-grad", "sde role", "start date",
      "when can he start", "role",
    ])
  ) {
    return { reply: roleFitAnswer(lower), topic: "fit" };
  }

  // AI / LLM depth (after fit so "AI engineer role" gets a role-fit answer, before experience).
  if (
    !includesAny(lower, CERT_INTENT_WORDS) &&
    includesAny(lower, [
      "ai experience", "ai expertise", "ai skills", "ai projects", "ai project", "ai work",
      "ai engineering", "artificial intelligence", "machine learning", "generative ai", "genai",
      "llm experience", "experience with llms", "does he know ai", "what ai", "built with ai",
      "work with ai", "uses ai", "use ai", "ai developer", "rag pipeline", "ai agent experience",
    ])
  ) {
    return { reply: aiAnswer(), topic: "ai" };
  }

  if (includesAny(lower, ["experience", "interned", "worked at", "work at", "company", "companies", "employment", "job history", "work history", "has he worked", "professional background", "formal"])) {
    return { reply: experienceAnswer(), topic: "experience" };
  }

  if (includesAny(lower, ["internship", "internships"])) {
    return { reply: fitAnswer(), topic: "fit" };
  }

  if (includesAny(lower, ["education", "college", "university", "cgpa", "gpa", "degree", "study", "studying", "coursework", "parul", "graduat", "final year", "batch", "student"])) {
    return { reply: educationAnswer(), topic: "education" };
  }

  if (includesAny(lower, ["dsa", "leetcode", "codechef", "codeforces", "hackerrank", "geeksforgeeks", "gfg", "codolio", "interviewbit", "competitive", "contest", "rating", "streak", "problem solved", "problems solved", "algorithm", "cp "])) {
    return { reply: dsaAnswer(lower), topic: "dsa" };
  }

  if (includesAny(lower, CERT_INTENT_WORDS)) {
    const cert = findCert(lower);
    if (cert) return { reply: certificationDetailAnswer(cert), topic: "cert", extra: { cert } };
    return { reply: certificationsAnswer(), topic: "certs" };
  }

  if (includesAny(lower, ["timeline", "journey", "when did he start", "started coding", "history", "roadmap"])) {
    return { reply: timelineAnswer(), topic: "timeline" };
  }

  if (includesAny(lower, ["value", "values", "principles", "work style", "philosophy", "how does he work", "what makes him different", "what makes him stand out", "approach", "strength", "strengths", "best at", "strongest skill"])) {
    return { reply: valuesAnswer(), topic: "values" };
  }

  const skillAnswer = skillsAnswer(lower);
  if (skillAnswer) {
    const group = findGroup(lower);
    return { reply: skillAnswer, topic: group?.id === "ai" ? "ai" : group ? "skill-group" : "skills", extra: { group } };
  }

  // Unknown but common technologies — answer honestly instead of guessing.
  const unknown = findUnknownTech(lower);
  if (unknown) {
    return { reply: unknownTechAnswer(unknown), topic: "tech-unknown", extra: { name: unknown } };
  }

  if (includesAny(lower, ["who is manoj", "about manoj", "tell me about manoj", "introduce manoj", "introduction", "background", "about him", "who's manoj", "his story", "bio", "what does he do", "what does manoj do", "what is his role", "what is he", "job title", "what does he work on", "tell me about him", "his profession"])) {
    return { reply: aboutAnswer(), topic: "about" };
  }

  return { reply: fallbackAnswer(), topic: "fallback" };
}

/**
 * Produces a grounded answer plus follow-up prompts and verified sources.
 * @param {string} question
 * @param {Array<{role: string, content: string}>} history
 */
export function getAgentMeta(question, history = []) {
  const resolved = resolve(question, history);
  const meta = buildMeta(resolved.topic, resolved.extra);
  const normalizedQuestion = String(question || "").trim().toLowerCase();
  const seen = new Set();
  const followUps = meta.followUps
    .filter((item) => {
      const key = item.toLowerCase();
      if (key === normalizedQuestion || seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, 3);
  return { reply: resolved.reply, followUps, sources: meta.sources.slice(0, 3) };
}

/**
 * Produces a grounded text answer for a question.
 * @param {string} question
 * @param {Array<{role: string, content: string}>} history
 */
export function answerQuestion(question, history = []) {
  return resolve(question, history).reply;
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
