export const projects = [
  {
    id: "careos",
    index: "01",
    title: "CareOS",
    subtitle: "Telemedicine & appointment platform",
    domain: "HealthTech",
    year: "2026",
    status: "Live",
    featured: true,
    cover: "/assets/careos.webp",
    coverWidth: 1200,
    coverHeight: 800,
    coverAlt:
      "CareOS live product shown across the patient web app, mobile view and admin dashboard",
    tint: "#E3ECE5",
    accent: "#0F5B4A",
    liveHost: "doctor-and-patient.vercel.app",
    summary:
      "A MERN telemedicine platform rebuilt around a calm, accessible patient experience — slot-based booking, server-signed ZegoCloud video rooms and separate patient, admin/doctor and API deployables.",
    proof: [
      { value: "3", label: "independently deployed apps" },
      { value: "184", label: "automated tests passing" },
      { value: "12", label: "medical specialities supported" },
    ],
    tech: [
      "React 19",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "ZegoCloud",
      "JWT",
    ],
    liveUrl: "https://doctor-and-patient.vercel.app/",
    liveLinks: [
      { label: "Patient web app", href: "https://doctor-and-patient.vercel.app/" },
      {
        label: "Admin & doctor dashboard",
        href: "https://doctor-and-patient-admin.vercel.app/",
      },
      { label: "REST API health", href: "https://careos-nmob.onrender.com/api/health" },
    ],
    githubUrl: "https://github.com/manoj-kunwar/CareOS",
    overview:
      "CareOS connects patients and doctors in one workflow: search by speciality, book a slot, manage appointments and join a browser-based video consultation. The 2026 rebuild split the product into three independently deployed apps — a patient web app, an admin/doctor workspace and an Express REST API — and wrapped all three in a new “Clinical Calm” design system with light and dark themes.",
    problem:
      "Booking a consultation usually means phone calls, double-booked slots and a separate tool for the video call. CareOS replaces that with a single, role-aware flow — and the rebuild removes the visual clutter that made the earlier version feel like a demo rather than a product.",
    built: [
      "Slot-based appointment booking with canonical time matching and atomic guarded updates, so concurrent requests cannot double-book a slot.",
      "ZegoCloud WebRTC consultations with short-lived room tokens signed on the server per appointment and role; call history is stored per appointment.",
      "Role-scoped JWTs (authUser, authDoctor, authAdmin), bcrypt-hashed database-backed admin accounts, Helmet headers, a CORS allowlist and per-endpoint rate limits.",
      "A shared “Clinical Calm” design system across both front ends — semantic tokens, light/dark themes, accessible routing and SEO metadata — backed by 184 automated tests.",
    ],
    highlights: [
      {
        title: "Three apps, one API",
        body: "Patient web app, admin/doctor workspace and Express API deploy independently on Vercel and Render, sharing one API contract.",
      },
      {
        title: "Single-round-trip queries",
        body: "Appointment lists are assembled with MongoDB aggregation pipelines that join doctor and appointment data instead of N+1 lookups.",
      },
      {
        title: "Server-signed video rooms",
        body: "The browser never sees the ZegoCloud secret. Short-lived Token04 credentials are issued only after appointment ownership is verified.",
      },
    ],
    flow: [
      { step: "Client", detail: "React 19 + Vite + Tailwind" },
      { step: "API", detail: "Express REST + JWT / RBAC" },
      { step: "Data", detail: "MongoDB Atlas + atomic slot updates" },
      { step: "Media", detail: "ZegoCloud WebRTC + Cloudinary" },
    ],
  },
  {
    id: "wanderlust",
    index: "02",
    title: "Wanderlust",
    subtitle: "Booking & trip-planning marketplace",
    domain: "Travel & Marketplace",
    year: "2026",
    status: "Live",
    featured: true,
    cover: "/assets/wanderlust.webp",
    coverWidth: 1200,
    coverHeight: 800,
    coverAlt:
      "Wanderlust live product shown across the stays homepage, listings page and mobile view",
    tint: "#FBE4DB",
    accent: "#E5484D",
    liveHost: "wanderlust-pdro.onrender.com",
    summary:
      "An Airbnb-style stay marketplace that grew from a listings app into a booking platform — date-range reservations with overlap checks, experiences, wishlists, messaging and a Gemini-powered trip planner.",
    proof: [
      { value: "68", label: "route definitions across 13 modules" },
      { value: "<300ms", label: "average API response under 100+ sessions" },
      { value: "10", label: "MongoDB models in production" },
    ],
    tech: [
      "Node.js",
      "Express",
      "MongoDB",
      "EJS",
      "Passport.js",
      "Cloudinary",
      "Mapbox GL",
      "Google Gemini",
    ],
    liveUrl: "https://wanderlust-pdro.onrender.com/",
    liveLinks: [
      { label: "Wanderlust marketplace", href: "https://wanderlust-pdro.onrender.com/" },
      { label: "Browse stays", href: "https://wanderlust-pdro.onrender.com/listings" },
    ],
    githubUrl: "https://github.com/manoj-kunwar/Wanderlust",
    overview:
      "Wanderlust is a full-stack travel marketplace served with server-rendered EJS on Render and MongoDB Atlas. Guests discover and book stays, reserve local experiences, save wishlists, message hosts and plan trips with a Gemini-powered itinerary planner that falls back gracefully when no AI key is configured. Hosts manage listings, availability and earnings from a dedicated dashboard.",
    problem:
      "Guests need more than a gallery of houses: a trustworthy way to check availability, understand the full price and plan a trip. Hosts need one place to manage dates, bookings and earnings. Wanderlust now covers that whole loop instead of stopping at listings.",
    built: [
      "A server-validated booking engine with overlap checks, compound { listing, checkIn, checkOut } indexing, nightly pricing with 12% taxes and fees, unique WL- booking codes and a printable confirmation.",
      "13 Express route modules covering stays, experiences, wishlists, guest-host messaging, notifications, reviews and a host dashboard with an availability calendar and earnings view.",
      "A Gemini-powered AI trip planner with day-by-day itineraries, group voting and budget tracking — plus a deterministic fallback when no API key is present.",
      "Passport.js sessions stored in MongoDB, Joi validation, ownership guards on every protected resource and a media pipeline that optimises uploads to WebP on Cloudinary.",
    ],
    highlights: [
      {
        title: "Overlap-proof bookings",
        body: "Server-side date validation rejects overlapping stays, pricing is computed from nights, fees and 12% taxes, and a compound index keeps availability lookups fast.",
      },
      {
        title: "AI that degrades gracefully",
        body: "The Gemini trip planner turns real listings and experiences into day-by-day plans; without an API key it returns a deterministic itinerary instead of failing.",
      },
      {
        title: "A real two-sided marketplace",
        body: "Guests, hosts and local experience providers each get their own workflows — wishlists, messaging, notifications, calendars and earnings.",
      },
    ],
    flow: [
      { step: "Views", detail: "EJS + Bootstrap + Mapbox GL" },
      { step: "API", detail: "Express MVC · 13 route modules" },
      { step: "Data", detail: "MongoDB Atlas + compound indexes" },
      { step: "AI", detail: "Google Gemini + fallback planner" },
    ],
  },
];
