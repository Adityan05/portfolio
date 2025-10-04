export default function Projects() {
  const projects = [
    {
      name: "CureLink",
      description:
        "A healthcare platform connecting patients with medical professionals. Features real-time chat, appointment scheduling, and medical record management.",
      tech: ["React", "Node.js", "MongoDB", "Socket.io"],
      github: "https://github.com/yourusername/curelink",
    },
    {
      name: "Concentration Music App",
      description:
        "A productivity app that curates focus-enhancing music playlists. Integrates with Spotify API and includes Pomodoro timer functionality.",
      tech: ["Next.js", "Tailwind CSS", "Spotify API", "Firebase"],
      github: "https://github.com/yourusername/music-app",
    },
    {
      name: "Public API Explorer",
      description:
        "Web application for discovering and testing public APIs. Features include search, favorites, and interactive API testing interface.",
      tech: ["Next.js", "Supabase", "React", "Tailwind CSS"],
      github: "https://github.com/yourusername/api-explorer",
    },
    {
      name: "Expense Tracker",
      description:
        "Mobile-first expense tracking app with chart visualizations and category management. Built with React Native for cross-platform compatibility.",
      tech: ["React Native", "Expo", "AsyncStorage", "Recharts"],
      github: "https://github.com/yourusername/expense-tracker",
    },
  ];

  return (
    <section id="projects" className="mb-24 scroll-mt-24">
      {/* Section Heading */}
      <h2 className="text-sm font-bold text-slate-100 uppercase tracking-widest mb-8 flex items-center">
        <span className="mr-3">💻</span>
        PROJECTS
      </h2>

      <div className="space-y-4">
        {projects.map((project, index) => (
          <a
            key={index}
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group block relative rounded-lg p-5 transition-all duration-300 hover:scale-[1.02]"
            style={{
              background: "rgba(30, 41, 59, 0.3)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              border: "1px solid rgba(148, 163, 184, 0.15)",
            }}
          >
            {/* Hover glow effect */}
            <div className="absolute -inset-px rounded-lg bg-gradient-to-r from-cyan-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>

            <div className="flex items-start justify-between gap-2">
              <h3 className="font-semibold text-base text-slate-100 mb-2 flex items-center group-hover:text-cyan-300 transition-colors">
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
              </h3>

              <svg
                className="w-5 h-5 text-slate-400 group-hover:text-cyan-300 transition-colors flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </div>

            <p className="text-sm leading-relaxed text-slate-400 mb-3">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech, techIndex) => (
                <span
                  key={techIndex}
                  className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-cyan-400/10 text-cyan-300 border border-cyan-400/20"
                >
                  {tech}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
