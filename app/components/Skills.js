export default function Skills() {
  const skills = {
    Languages: [
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Python", icon: "python" },
      { name: "Java", icon: "java" },
    ],
    "Frameworks & Libraries": [
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextdotjs" },
      { name: "Node.js", icon: "nodedotjs" },
      { name: "Express", icon: "express" },
      { name: "Flutter", icon: "flutter" },
    ],
    "Tools & Technologies": [
      { name: "Git", icon: "git" },
      { name: "VS Code", icon: "visualstudiocode" },
      { name: "Firebase", icon: "firebase" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Docker", icon: "docker" },
    ],
    Others: [
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "Supabase", icon: "supabase" },
      { name: "GraphQL", icon: "graphql" },
    ],
  };

  return (
    <section id="skills" className="mb-24 scroll-mt-24">
      {/* Section Heading */}
      <h2 className="text-sm font-bold text-slate-100 uppercase tracking-widest mb-8 flex items-center">
        <span className="mr-3">⚡</span>
        SKILLS
      </h2>

      <div className="space-y-6">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category}>
            <h3 className="text-base font-medium text-slate-100 mb-3">
              {category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {items.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1.5 text-sm rounded-lg transition-all duration-300 hover:scale-105 flex items-center gap-2"
                  style={{
                    background: "rgba(30, 41, 59, 0.4)",
                    backdropFilter: "blur(8px)",
                    WebkitBackdropFilter: "blur(8px)",
                    border: "1px solid rgba(148, 163, 184, 0.15)",
                    color: "#cbd5e1",
                  }}
                >
                  <img
                    src={`https://cdn.simpleicons.org/${skill.icon}/64748b`}
                    alt={skill.name}
                    className="w-4 h-4"
                  />
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
