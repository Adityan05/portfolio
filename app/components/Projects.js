"use client";
import { FaGithub } from "react-icons/fa";

export default function Projects() {
  const projects = [
    {
      name: "AI Resume Analyzer",
      description:"Developed an AI-driven resume analysis tool leveraging NLP and the Gemini API to extract skills, assess relevance, and provide actionable feedback. Implemented full-stack functionality using Next.js with an interactive and responsive interface.",
      tech: ["Next.js", "Supabase", "React", "Tailwind CSS","Gemini API"],
      live: "https://resumio.adityancodes.me/",
      github: "https://github.com/Adityan05/ai-resume-analyzer",
    },
    {
      name: "Public API Explorer",
      description:
        "Web application for discovering and testing public APIs. Features include search, favorites, and interactive API testing interface.",
      tech: ["Next.js", "Supabase", "React", "Tailwind CSS"],
      live: "https://public-api-explorer.vercel.app/",
      github: "https://github.com/Adityan05/public-api-explorer",
    },
    {
      name: "Expense Tracker",
      description:
        "Mobile-first expense tracking app with chart visualizations and category management. Built with React Native for cross-platform compatibility.",
      tech: ["React Native", "Expo", "AsyncStorage", "Recharts"],
      live: "https://github.com/Adityan05/expense-tracker-app",
      github: "https://github.com/Adityan05/expense-tracker-app",
    },
  ];

  const openInNewTab = (url) => {
    if (!url) return;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="projects" className="mb-24 scroll-mt-24">
      <h2 className="text-sm font-bold text-slate-100 uppercase tracking-widest mb-8 flex items-center">
        <span className="mr-3">💻</span>
        PROJECTS
      </h2>

      <div className="space-y-5">
        {projects.map((project, index) => (
          <div
            key={index}
            // Make the card focusable and keyboard accessible
            role="link"
            tabIndex={0}
            aria-label={`Open ${project.name} live site`}
            onClick={() => openInNewTab(project.live)}
            onKeyDown={(e) => {
              // open on Enter or Space
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openInNewTab(project.live);
              }
            }}
            className="group block relative rounded-lg p-5 transition-all duration-300 cursor-pointer focus:outline-none focus-visible:outline focus-visible:ring-1 focus:ring-cyan-600"
            style={{
              background: "rgba(30, 41, 59, 0.3)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              border: "1px solid rgba(148, 163, 184, 0.15)",
            }}
          >
            <div className="absolute -inset-px rounded-lg bg-gradient-to-r from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>

            <div className="flex items-start justify-between gap-2">
              {/* Title is just text now (no nested anchor). Still visually looks like a link */}
              <div className="font-semibold text-base text-slate-100 mb-2 flex items-center">
                {project.name}
                <svg
                  className="inline-block h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 ml-2"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>

              <div className="relative group/github">
                {/* GitHub link must NOT bubble to the card click */}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  onKeyDown={(e) => {
                    // prevent parent onKeyDown from also triggering
                    e.stopPropagation();
                  }}
                  className="text-slate-400 hover:text-white hover:scale-110 transition-all duration-300 block"
                >
                  <FaGithub className="w-5 h-5" />
                </a>

                <div className="absolute bottom-full right-0 mb-2 px-3 py-1.5 bg-slate-800 text-slate-100 text-xs rounded-lg opacity-0 invisible group-hover/github:opacity-100 group-hover/github:visible transition-all duration-200 whitespace-nowrap shadow-lg border border-slate-700">
                  View on GitHub
                  <div className="absolute top-full right-4 -mt-1 border-4 border-transparent border-t-slate-800"></div>
                </div>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-slate-400 mb-3">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech, techIndex) => (
                <span
                  key={techIndex}
                  className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-cyan-400/10 text-cyan-300 border border-cyan-400/20 "
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
