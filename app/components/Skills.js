export default function Skills() {
  const skills = {
    Languages: [
      { name: "JavaScript", icon: "js", type: "skill" },
      { name: "TypeScript", icon: "ts", type: "skill" },
      { name: "Python", icon: "py", type: "skill" },
      { name: "C++", icon: "cpp", type: "skill" },
    ],
    "Frameworks & Libraries": [
      { name: "React", icon: "react", type: "skill" },
      { name: "Next.js", icon: "nextjs", type: "skill" },
      { name: "Node.js", icon: "nodejs", type: "skill" },
      { name: "Express", icon: "express", type: "skill" },
      { name: "RN + Expo", icon: "expo", type: "simple" }, // Using Simple Icons
    ],
    "Tools & Technologies": [
      { name: "Git", icon: "git", type: "skill" },
      { name: "VS Code", icon: "vscode", type: "skill" },
      { name: "Firebase", icon: "firebase", type: "skill" },
      { name: "MongoDB", icon: "mongodb", type: "skill" },
      { name: "Supabase", icon: "supabase", type: "skill" },
      { name: "MySQL", icon: "mysql", type: "skill" },
    ],
    Others: [
      { name: "Tailwind CSS", icon: "tailwind", type: "skill" },
      { name: "n8n", icon: "n8n", type: "simple" },
      { name: "Canva", icon: "canva", type: "simple" },
    ],
  };

  const getIconUrl = (skill) => {
    if (skill.type === "simple") {
      // Simple Icons CDN for missing icons
      return `https://cdn.simpleicons.org/${skill.icon}/cbd5e1`;
    }
    // Skill Icons CDN (default)
    return `https://skillicons.dev/icons?i=${skill.icon}`;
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
                  className="px-3 py-1.5 text-sm rounded-lg transition-all duration-300 hover:scale-105 flex items-center gap-2 cursor-pointer"
                  style={{
                    background: "rgba(30, 41, 59, 0.4)",
                    backdropFilter: "blur(8px)",
                    WebkitBackdropFilter: "blur(8px)",
                    border: "1px solid rgba(148, 163, 184, 0.15)",
                    color: "#cbd5e1",
                  }}
                >
                  <img
                    src={getIconUrl(skill)}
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
