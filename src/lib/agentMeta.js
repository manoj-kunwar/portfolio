import { profile } from "../data/profile.js";
import { projects, otherRepos } from "../data/projects.js";

/**
 * Context-aware follow-up questions and verified sources attached to every
 * grounded answer. Kept separate from the answer engine so the API can hand
 * the same metadata to the chat UI for both local and hosted-LLM replies.
 */

const site = (label, href) => ({ label, href });

function projectSources(project) {
  if (!project) return [site("Selected work", "#work")];
  return [
    site(`${project.title} case study`, "#work"),
    site("Live app", project.liveUrl),
    site("Source code", project.githubUrl),
  ];
}

export const DEFAULT_FOLLOW_UPS = [
  "What has Manoj shipped?",
  "What is his tech stack?",
  "How do I contact Manoj?",
];

export const DEFAULT_SOURCES = [site("Selected work", "#work"), site("About Manoj", "#about")];

export const FOLLOW_UPS = {
  identity: ["What has Manoj shipped?", "What is his tech stack?", "How do I contact Manoj?"],
  greeting: ["What has Manoj shipped?", "Tell me about CareOS", "What is his tech stack?"],
  help: ["What has Manoj shipped?", "Tell me about CareOS", "What is his tech stack?"],
  project: ({ project }) => {
    const title = project?.title || "CareOS";
    const followUps = [`How was ${title} built?`, `What problem does ${title} solve?`];
    followUps.push(project?.id === "wanderlust" ? "Compare CareOS and Wanderlust" : "What has Manoj shipped?");
    return followUps;
  },
  "project-compare": [
    "How was CareOS built?",
    "How was Wanderlust built?",
    "Which project should I look at first?",
  ],
  "best-project": [
    "Tell me about CareOS",
    "Tell me about Wanderlust",
    "What has Manoj shipped?",
  ],
  projects: [
    "Tell me about CareOS",
    "Which project should I look at first?",
    "What is his tech stack?",
  ],
  "projects-year": ["What has Manoj shipped?", "Tell me about CareOS", "What is his timeline?"],
  "other-repos": [
    "Tell me about CineMatch AI",
    "What has Manoj shipped?",
    "How do I contact Manoj?",
  ],
  "other-repo": ["What other repos does he have?", "What has Manoj shipped?", "How do I contact Manoj?"],
  ai: [
    "Tell me about CineMatch AI",
    "Does he have an IoT certification?",
    "Which projects use LangChain?",
  ],
  "skill-group": [
    "What has Manoj shipped?",
    "Is he a good fit for a full-stack internship?",
    "What is his tech stack?",
  ],
  skills: [
    "What has Manoj shipped?",
    "Does he know LangChain and RAG?",
    "Is he a good fit for a full-stack internship?",
  ],
  "tech-projects": ["What is his tech stack?", "Tell me about CareOS", "What has Manoj shipped?"],
  "tech-unknown": ["What is his tech stack?", "Tell me about CareOS", "How do I contact Manoj?"],
  dsa: [
    "Tell me about his certifications",
    "What has Manoj shipped?",
    "Is he a good fit for a full-stack internship?",
  ],
  certs: ["Tell me about his education", "What is his DSA record?", "How do I contact Manoj?"],
  cert: ["What certifications does he have?", "Tell me about his education", "What has Manoj shipped?"],
  education: [
    "Does he have an IoT certification?",
    "What has Manoj shipped?",
    "Is he a good fit for a full-stack internship?",
  ],
  contact: ["Download his resume", "What has Manoj shipped?", "Is he open to remote work?"],
  resume: ["What has Manoj shipped?", "What certifications does he have?", "How do I contact Manoj?"],
  availability: [
    "Is he a good fit for a full-stack internship?",
    "Tell me about CareOS",
    "How do I contact Manoj?",
  ],
  location: [
    "Is he a good fit for a full-stack internship?",
    "What has Manoj shipped?",
    "How do I contact Manoj?",
  ],
  fit: ["Tell me about CareOS", "What is his tech stack?", "How do I contact Manoj?"],
  experience: [
    "What has Manoj shipped?",
    "What is his tech stack?",
    "Is he a good fit for a full-stack internship?",
  ],
  timeline: [
    "Tell me about CareOS",
    "What is his DSA record?",
    "Does he have an IoT certification?",
  ],
  values: ["What has Manoj shipped?", "Is he a good fit for a full-stack internship?", "Tell me about CareOS"],
  about: [
    "What has Manoj shipped?",
    "Is he a good fit for a full-stack internship?",
    "How do I contact Manoj?",
  ],
  fallback: ["What has Manoj shipped?", "Tell me about CareOS", "What is his tech stack?"],
};

export const SOURCES = {
  project: ({ project }) => projectSources(project),
  "project-compare": ({ projects: matched = [] }) =>
    matched.length
      ? matched.map((project) => site(`${project.title} live`, project.liveUrl))
      : [site("Selected work", "#work")],
  "best-project": [
    site("CareOS live", projects.find((item) => item.id === "careos")?.liveUrl || "#work"),
    site("Wanderlust live", projects.find((item) => item.id === "wanderlust")?.liveUrl || "#work"),
    site("Selected work", "#work"),
  ],
  projects: [site("Selected work", "#work"), site("GitHub profile", profile.github)],
  "projects-year": [site("Journey timeline", "#journey"), site("Selected work", "#work")],
  "other-repos": [site("GitHub profile", profile.github)],
  "other-repo": ({ repo }) =>
    repo ? [site(`${repo.name} repo`, repo.href), site("GitHub profile", profile.github)] : [site("GitHub profile", profile.github)],
  ai: [
    site("Technical toolkit", "#stack"),
    site("CineMatch AI repo", otherRepos.find((repo) => repo.name === "CineMatch AI")?.href || profile.github),
    site("Certifications in About", "#about"),
  ],
  "skill-group": [site("Technical toolkit", "#stack")],
  skills: [site("Technical toolkit", "#stack")],
  "tech-projects": ({ project, entry } = {}) => {
    const sources = [];
    if (project) sources.push(site(`${project.title} live`, project.liveUrl));
    if (entry?.repoHref) sources.push(site("Repo", entry.repoHref));
    sources.push(site("Technical toolkit", "#stack"), site("Selected work", "#work"));
    return sources.slice(0, 3);
  },
  "tech-unknown": [site("Technical toolkit", "#stack"), site("Contact Manoj", "#contact")],
  dsa: [
    site("Journey & DSA record", "#journey"),
    site("LeetCode profile", profile.leetcode),
    site("CodeChef profile", profile.codechef),
  ],
  certs: [site("Certifications in About", "#about")],
  cert: ({ cert }) =>
    cert ? [site("Credential", cert.url), site("Certifications in About", "#about")] : [site("Certifications in About", "#about")],
  education: [site("Education in About", "#about")],
  contact: [
    site("Contact Manoj", "#contact"),
    site("GitHub profile", profile.github),
    site("LinkedIn", profile.linkedin),
  ],
  resume: [site("Download résumé", profile.resumeUrl)],
  availability: [site("About Manoj", "#about"), site("Résumé", profile.resumeUrl)],
  location: [site("About Manoj", "#about")],
  fit: [site("Résumé", profile.resumeUrl), site("About Manoj", "#about")],
  experience: [site("About Manoj", "#about"), site("Selected work", "#work")],
  timeline: [site("Journey timeline", "#journey")],
  values: [site("About Manoj", "#about")],
  about: [site("About Manoj", "#about"), site("Selected work", "#work")],
  sensitive: [site("Contact Manoj", "#contact")],
};

/** Builds follow-up prompts and sources for a resolved topic. */
export function buildMeta(topic, extra = {}) {
  const follow = FOLLOW_UPS[topic];
  const source = SOURCES[topic];
  const followUps = typeof follow === "function" ? follow(extra) : follow || DEFAULT_FOLLOW_UPS;
  const sources = typeof source === "function" ? source(extra) : source || DEFAULT_SOURCES;
  return { followUps, sources };
}
