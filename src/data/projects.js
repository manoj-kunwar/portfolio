export const projects = [
  {
    id: "careos",
    index: "01",
    title: "CareOS",
    subtitle: "Telemedicine & appointment platform",
    domain: "HealthTech",
    year: "2025",
    featured: true,
    cover: "/assets/careos.webp",
    coverWidth: 1200,
    coverHeight: 800,
    coverAlt: "CareOS telemedicine platform shown on a laptop and a phone",
    tint: "#E9EFFF",
    accent: "#2563EB",
    summary:
      "A MERN telemedicine platform with real-time video consultations, appointment scheduling and role-based access for administrators, doctors and patients.",
    proof: [
      { value: "50+", label: "active users across 3 roles" },
      { value: "10+", label: "secured API endpoints" },
      { value: "O(1)", label: "query round-trips" },
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "ZegoCloud", "JWT", "Tailwind CSS"],
    liveUrl: "https://doctor-and-patient.vercel.app/",
    githubUrl: "https://github.com/manoj-kunwar/CareOS",
    overview:
      "CareOS brings the entire clinic visit online: patients find a doctor, schedule a slot and join a video consultation, while doctors manage their availability and administrators oversee the platform. I built the product end to end — React front end, Express API, MongoDB data model and ZegoCloud WebRTC integration.",
    problem:
      "Scheduling a consultation usually means phone calls, double-booked slots and a separate tool for the video call itself. CareOS replaces that with a single, role-aware workflow.",
    built: [
      "Real-time video consultations powered by ZegoCloud WebRTC, with room access tied to authenticated appointments.",
      "Stateless JWT authentication with role-based access control (RBAC) middleware for Admin, Doctor and Patient roles across 10+ secured endpoints.",
      "Appointment scheduling and listing powered by a MongoDB aggregation pipeline, eliminating N+1 queries.",
      "Reusable service modules for ZegoCloud, Cloudinary and Mapbox, reducing duplicated code by roughly 30%.",
    ],
    highlights: [
      {
        title: "Secure real-time video",
        body: "Video rooms are created only for authorised participants and connect through ZegoCloud's WebRTC infrastructure.",
      },
      {
        title: "Role-based access everywhere",
        body: "Role claims are signed into every JWT and checked by composable Express middleware before any controller runs.",
      },
      {
        title: "Aggregation over N+1",
        body: "A single pipeline joins doctors with their appointments, reducing query round-trips from O(n) to O(1).",
      },
    ],
    flow: [
      { step: "Client", detail: "React + Tailwind SPA" },
      { step: "API", detail: "Express REST + JWT / RBAC" },
      { step: "Data", detail: "MongoDB aggregation pipelines" },
      { step: "Media", detail: "ZegoCloud WebRTC" },
    ],
  },
  {
    id: "wanderlust",
    index: "02",
    title: "Wanderlust",
    subtitle: "Rental marketplace — deployed as StayNest",
    domain: "Travel & Marketplace",
    year: "2024",
    featured: true,
    cover: "/assets/wanderlust.webp",
    coverWidth: 1200,
    coverHeight: 800,
    coverAlt: "Wanderlust rental marketplace shown on a laptop and a phone",
    tint: "#FFEDE7",
    accent: "#E5484D",
    summary:
      "A production-deployed rental marketplace built on MVC — property listings, search, reviews, Mapbox maps and a Cloudinary image pipeline.",
    proof: [
      { value: "15+", label: "REST endpoints in MVC" },
      { value: "100+", label: "concurrent sessions" },
      { value: "~40%", label: "faster filtered queries" },
    ],
    tech: ["Node.js", "Express", "MongoDB", "EJS", "Passport.js", "Cloudinary", "Mapbox GL", "Bootstrap"],
    liveUrl: "https://staynest-btlq.onrender.com",
    githubUrl: "https://github.com/manoj-kunwar/Wanderlust",
    overview:
      "Wanderlust (deployed as StayNest) is an Airbnb-style rental platform where hosts list stays and guests search, filter and review them. It runs server-rendered on Render with MongoDB Atlas — and it was my first experience owning a product all the way to production.",
    problem:
      "Hosts need a simple way to publish stays with photos and a map pin, while guests need to filter by location, price and category without waiting on slow pages.",
    built: [
      "15+ REST endpoints following a strict MVC structure: routes → controllers → models → EJS views.",
      "Compound MongoDB indexes on location, price and category, reducing filtered query latency by roughly 40%.",
      "Passport.js and Express-session authentication with route-level ownership guards for edits and deletes.",
      "Multer + Cloudinary upload pipeline with automatic WebP optimisation across 500+ images, plus Mapbox GL maps and reviews.",
    ],
    highlights: [
      {
        title: "Indexes that cut latency",
        body: "Compound indexes on location, price and category replaced collection scans and cut filter latency by about 40%.",
      },
      {
        title: "Automatic image pipeline",
        body: "Uploads stream to Cloudinary and are automatically resized and converted to WebP, keeping listing pages light.",
      },
      {
        title: "Simple, reliable MVC",
        body: "Server-rendered EJS views and Express controllers keep the application fast to load and easy to reason about.",
      },
    ],
    flow: [
      { step: "Views", detail: "EJS + Bootstrap" },
      { step: "API", detail: "Express MVC controllers" },
      { step: "Data", detail: "MongoDB Atlas + compound indexes" },
      { step: "Media", detail: "Cloudinary + Mapbox GL" },
    ],
  },
  {
    id: "rozgar",
    index: "03",
    title: "Rozgar Nepal",
    subtitle: "Job portal for local hiring",
    domain: "Employment",
    year: "2025",
    featured: false,
    cover: "/assets/rozgar.webp",
    coverWidth: 1200,
    coverHeight: 750,
    coverAlt: "Rozgar Nepal job portal homepage",
    tint: "#EFECFF",
    accent: "#5B47E0",
    summary:
      "A full-stack job portal connecting job seekers, employers and administrators — role-based dashboards, résumé uploads, Redis caching and map-based job search.",
    proof: [
      { value: "3", label: "role-based portals" },
      { value: "<200ms", label: "API responses" },
      { value: "Redis", label: "cached hot reads" },
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "Redis", "Tailwind CSS", "Cloudinary", "Docker"],
    liveUrl: "https://rozgar-ne.vercel.app/",
    githubUrl: "https://github.com/manoj-kunwar/Rozgar",
    overview:
      "Rozgar Nepal is a hiring platform built for the local market: candidates search and apply for roles, employers post jobs and track applicants, and administrators keep the marketplace clean. It is a decoupled MERN application deployed on Vercel.",
    problem:
      "Local hiring is scattered across social posts and spreadsheets. Candidates lose track of applications, and small employers have no lightweight way to manage them.",
    built: [
      "Role-based dashboards for candidates, recruiters and administrators, protected by JWT-authenticated routes.",
      "Job search with filters and Mapbox job maps, plus résumé uploads handled through Cloudinary.",
      "Application tracking backed by a compound { jobId, applicantId } index that prevents duplicate applications.",
      "Redis caching for hot queries and Docker Compose for consistent local and production environments.",
    ],
    highlights: [
      {
        title: "One application per role",
        body: "A compound index on { jobId, applicantId } enforces uniqueness at the database level and keeps recruiter queues fast.",
      },
      {
        title: "Role-isolated routes",
        body: "Middleware verifies role claims before any recruiter or administrator action executes, so candidates cannot access actions reserved for other roles.",
      },
      {
        title: "Fast on mobile",
        body: "Redis caching and card-based responsive layouts keep browsing smooth on low-bandwidth connections.",
      },
    ],
    flow: [
      { step: "Client", detail: "React + Tailwind SPA" },
      { step: "API", detail: "Express REST + JWT roles" },
      { step: "Data", detail: "MongoDB Atlas + Redis cache" },
      { step: "Media", detail: "Cloudinary + Mapbox" },
    ],
  },
  {
    id: "youth-club",
    index: "04",
    title: "High School Youth Club",
    subtitle: "Community & civic platform",
    domain: "Community",
    year: "2025",
    featured: false,
    cover: "/assets/youth-club.webp",
    coverWidth: 1200,
    coverHeight: 750,
    coverAlt: "High School Youth Club community platform homepage",
    tint: "#FFEAEA",
    accent: "#D7263D",
    summary:
      "The official bilingual platform for a grassroots youth club in Gulariya, Nepal — events, notices, members, gallery and an admin CMS.",
    proof: [
      { value: "8+", label: "public modules" },
      { value: "EN / नेपाली", label: "bilingual interface" },
      { value: "RBAC", label: "admin CMS" },
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Zod"],
    liveUrl: "https://youth-club-frontend-eight.vercel.app/",
    githubUrl: "https://github.com/manoj-kunwar/youth_club",
    overview:
      "High School Youth Club is the digital home of a real youth organisation in Krishnapur-5, Kanchanpur. Members and the wider community can follow events, read official notices, browse the gallery and sign up to volunteer — in English or नेपाली.",
    problem:
      "Announcements were scattered across paper notices and chat groups, so people missed events, deadlines and blood-donation drives.",
    built: [
      "Public pages for events, notices, activities, members, gallery and contact, backed by an RBAC admin CMS.",
      "Full English / नेपाली bilingual interface built with the Next.js App Router and TypeScript.",
      "Member and volunteer registration validated with Zod on an Express + MongoDB API.",
      "Image delivery through Cloudinary with WebP optimisation and responsive sizes.",
    ],
    highlights: [
      {
        title: "Built for real users",
        body: "Fluid layouts handle both English and Devanagari text without breaking on low-cost phones.",
      },
      {
        title: "Light on rural networks",
        body: "Pre-rendered pages, a lean JavaScript bundle and WebP images keep first loads fast on 3G.",
      },
      {
        title: "Content that manages itself",
        body: "Validated schemas separate upcoming events, pinned notices and the photo archive behind a role-based admin dashboard.",
      },
    ],
    flow: [
      { step: "Client", detail: "Next.js App Router + TypeScript" },
      { step: "API", detail: "Express REST + Zod" },
      { step: "Data", detail: "MongoDB Atlas" },
      { step: "Media", detail: "Cloudinary CDN" },
    ],
  },
];

export const otherRepos = [
  {
    name: "CineMatch AI",
    description: "Mood-based movie recommender with LangChain & Gemini",
    href: "https://github.com/manoj-kunwar/Langchain",
  },
  {
    name: "QuickDine",
    description: "Restaurant table reservations with role-based portals",
    href: "https://github.com/manoj-kunwar/Restaurant-Booking-Platform",
  },
  {
    name: "Mini ERP + CRM",
    description: "Inventory, sales and customer operations portal",
    href: "https://github.com/manoj-kunwar/mini-erp-crm",
  },
];
