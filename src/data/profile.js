export const profile = {
  name: "Manoj Kunwar",
  role: "Full-Stack Engineer",
  availability: "Open to SDE & full-stack internships or new-grad roles · 2027",
  email: "manojkunwar626@gmail.com",
  phone: "+91 63554 99709",
  phoneRaw: "+916355499709",
  whatsapp: "https://wa.me/916355499709",
  location: "Vadodara, Gujarat, India",
  hometown: "Dhangadhi, Nepal",
  resumeUrl: "/resume.pdf",
  github: "https://github.com/manoj-kunwar",
  linkedin: "https://www.linkedin.com/in/manoj-kunwar56",
  leetcode: "https://leetcode.com/u/Manojkunwar/",
  codechef: "https://www.codechef.com/users/manojkunwar_76",
  hero: {
    headline: ["Full-stack engineer", "shipping products that"],
    accent: "actually work.",
    intro:
      "I'm Manoj Kunwar, a full-stack engineer from Nepal finishing my B.Tech in Computer Science at Parul University. I design and ship complete web products — most recently CareOS and Wanderlust, both live today — with React, Node.js and MongoDB.",
    stackLine: ["React", "Node.js", "MongoDB", "AWS"],
  },
  about: {
    lead: "I like owning the whole pipeline — from database schema and API design to the interface and the production deploy.",
    body: [
      "Most of what I know comes from shipping real products rather than following tutorials: CareOS, a telemedicine platform with live video, and Wanderlust, a stay-booking marketplace with an AI trip planner. Both are live, open source and were rebuilt end to end in 2026.",
      "I care about the details users notice — sub-300ms responses, layouts that hold up on low-cost phones, and interfaces that explain themselves. When I'm not building, I'm usually solving a DSA problem or reading about distributed systems.",
    ],
    values: [
      {
        title: "Performance is a feature",
        body: "Indexes, aggregation pipelines and lean bundles — speed is part of the product, not an afterthought.",
      },
      {
        title: "Clarity over cleverness",
        body: "Readable code, predictable APIs and interfaces that make the next step obvious.",
      },
      {
        title: "Own it end to end",
        body: "From the first database schema to the production deploy, I stay accountable for the whole outcome.",
      },
    ],
  },
};

export const navLinks = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "journey", label: "Journey" },
  { id: "stack", label: "Stack" },
  { id: "assistant", label: "AI" },
  { id: "contact", label: "Contact" },
];

export const dockLinks = [
  { id: "home", label: "Home", icon: "home" },
  { id: "work", label: "Work", icon: "layers" },
  { id: "assistant", label: "AI", icon: "sparkles" },
  { id: "about", label: "About", icon: "user" },
  { id: "contact", label: "Contact", icon: "mail" },
];

/** Sections grouped under the "About" tab of the mobile dock. */
export const dockSectionMap = {
  home: "home",
  work: "work",
  assistant: "assistant",
  about: "about",
  journey: "about",
  stack: "about",
  contact: "contact",
};

export const stats = [
  {
    id: "apps",
    value: 2,
    pad: 2,
    label: "Live products shipped",
    detail: "CareOS & Wanderlust · open source, end to end",
  },
  {
    id: "dsa",
    value: 900,
    suffix: "+",
    label: "DSA problems solved",
    detail: "LeetCode, GFG, HackerRank, Codeforces & CodeChef",
  },
  {
    id: "leetcode",
    value: 1666,
    label: "Peak LeetCode rating",
    detail: "30+ rated contests",
  },
  {
    id: "cgpa",
    value: 7.64,
    decimals: 2,
    label: "CGPA — B.Tech CSE",
    detail: "Parul University, 2027",
  },
];

export const education = {
  school: "Parul University",
  location: "Vadodara, Gujarat, India",
  degree: "B.Tech in Computer Science & Engineering",
  period: "2023 — 2027",
  cgpa: "7.64 / 10",
  coursework: [
    "Data Structures & Algorithms",
    "OOP",
    "DBMS",
    "Operating Systems",
    "Computer Networks",
  ],
};

export const certifications = [
  {
    id: "ibm-ai",
    title: "Artificial Intelligence Fundamentals",
    issuer: "IBM",
    note: "Core AI principles, machine learning basics and model evaluation.",
    url: "https://www.credly.com/badges/ec0de40d-57a6-4f64-adc2-d0eff71faafc/public_url",
  },
  {
    id: "aws-cloud",
    title: "Cloud Practitioner Essentials & Cloud Foundations",
    issuer: "Amazon Web Services",
    note: "Cloud architecture, IAM, S3, EC2, VPC and the Well-Architected Framework.",
    url: "https://www.credly.com/badges/6c6f9913-3266-407d-a866-2a1e9917e346/public_url",
  },
  {
    id: "smart-coder",
    title: "Smart Coder — Diamond Certificate",
    issuer: "Smart Interviews",
    note: "Advanced algorithms, dynamic programming, graphs and complexity analysis.",
    url: "https://smartinterviews.in/certificate/bf878cd2",
  },
  {
    id: "nptel-iot",
    title: "Introduction to Internet of Things — Elite",
    issuer: "NPTEL · IIT Kharagpur",
    note: "A 12-week NPTEL course (Jul–Oct 2026), completed with an Elite certificate and a consolidated score of 79%.",
    url: "https://drive.google.com/file/d/1rC87Q7UHV2YtLcV2ks_LPIfvKRH3YFQ5/view?usp=sharing",
  },
];

export const socialLinks = [
  { label: "GitHub", href: "https://github.com/manoj-kunwar", handle: "@manoj-kunwar", icon: "github" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/manoj-kunwar56",
    handle: "in/manoj-kunwar56",
    icon: "linkedin",
  },
  {
    label: "LeetCode",
    href: "https://leetcode.com/u/Manojkunwar/",
    handle: "@Manojkunwar",
    icon: "code",
  },
  {
    label: "CodeChef",
    href: "https://www.codechef.com/users/manojkunwar_76",
    handle: "@manojkunwar_76",
    icon: "code",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/916355499709",
    handle: "+91 63554 99709",
    icon: "whatsapp",
  },
];
