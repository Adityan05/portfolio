export const ABOUT_TEXT = [
  "Hey! I'm Adityan Rai, a B.Tech student who loves building meaningful digital experiences that combine creativity and usability.",
  "My focus is web development with React, Next.js, Node.js, and Express, while actively exploring AI and LLM-powered features for real-world products.",
  "I spend time improving DSA, experimenting with UI/UX, and writing clean, scalable code that is built to last.",
];

export const PROJECTS = [
  {
    category: "AI + Web Platform",
    title: "Resumio - AI-powered Resume Analyzer",
    description:
      "AI-powered resume analyzer that extracts skills and matches resumes to job descriptions using the Gemini API.",
    tech: [
      "React",
      "Express",
      "Supabase PostgreSQL",
      "Prisma",
      "Tailwind CSS",
      "Gemini API",
    ],
    mainImage: "/resumio-thumbnail.png",
    live: "https://resumio.adityancodes.me/",
    github: "https://github.com/Adityan05/resumio",
  },
  {
    category: "File Sharing",
    title: "Wisp - Anonymous File Sharing Platform",
    description:
      "Secure anonymous file-sharing platform with time-bound access codes. Uses Supabase PostgreSQL and Object Storage.",
    tech: [
      "Next.js",
      "Supabase PostgreSQL",
      "Supabase Storage",
      "Tailwind CSS",
    ],
    mainImage: "/wisp-thumbnail.png",
    live: "https://wisp-pied.vercel.app/",
    github: "https://github.com/Adityan05/wisp",
  },
  {
    category: "Real-Time Communication",
    title: "LineChat - Real-Time Chat Platform",
    description:
      "Real-time chat application that allows users to create or join rooms using unique room codes. Built with Socket.IO for instant messaging and deployed with a React frontend and Express backend.",
    tech: ["React", "Express", "Socket.IO", "Tailwind CSS", "Vercel", "Render"],
    mainImage: "/linechat-thumbnail.png",
    live: "https://linechat-six.vercel.app/",
    github: "https://github.com/Adityan05/linechat",
  },
  {
    category: "Developer Tooling",
    title: "Public API Explorer",
    description:
      "Web application for discovering and testing public APIs. Features include search, favorites, and interactive API testing interface.",
    tech: ["Next.js", "Supabase", "React", "Tailwind CSS"],
    mainImage: "/apiexplorer-thumbnail.png",
    live: "https://public-api-explorer.vercel.app/",
    github: "https://github.com/Adityan05/public-api-explorer",
  },
];

export const SKILL_GROUPS = {
  "Core Languages": [
    { name: "JavaScript", icon: "javascript" },
    { name: "Python", icon: "python" },
    { name: "C++", icon: "cpp" },
  ],
  "Frontend Development": [
    { name: "React", icon: "react" },
    { name: "Next.js", icon: "nextjs" },
    { name: "Tailwind CSS", icon: "tailwind" },
    { name: "HTML", icon: "html" },
    { name: "CSS", icon: "css" },
  ],
  "Backend & Databases": [
    { name: "Node.js", icon: "nodejs" },
    { name: "Express", icon: "express" },
    { name: "PostgreSQL", icon: "postgres" },
    { name: "MySQL", icon: "mysql" },
    { name: "Supabase", icon: "supabase" },
    { name: "Prisma", icon: "prisma" },
  ],
  "AI & Developer Tools": [
    { name: "Git", icon: "git" },
    { name: "Docker", icon: "docker" },
    { name: "Postman", icon: "postman" },
    { name: "Vercel", icon: "vercel" },
  ],
};

export const SKILLS_FLAT = Object.values(SKILL_GROUPS).flat();
