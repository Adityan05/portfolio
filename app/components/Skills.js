import Icon from "./Icon";

const groups = {
  Languages: [
    ["JavaScript", "SiJavascript"], ["Python", "SiPython"], ["C++", "SiCplusplus"], ["SQL", "FiDatabase"],
  ],
  Frontend: [
    ["React", "SiReact"], ["Next.js", "SiNextdotjs"], ["Tailwind CSS", "SiTailwindcss"],
    ["HTML", "SiHtml5"], ["CSS", "SiCss"],
  ],
  "Backend & APIs": [
    ["Node.js", "SiNodedotjs"], ["Express", "SiExpress"], ["Socket.IO", "SiSocketdotio"],
    ["REST", "FiServer"], ["JWT", "SiJsonwebtokens"], ["OAuth", "FiKey"],
  ],
  Databases: [
    ["PostgreSQL", "SiPostgresql"], ["MySQL", "SiMysql"], ["MongoDB", "SiMongodb"],
    ["Redis", "SiRedis"], ["Supabase", "SiSupabase"], ["Prisma", "SiPrisma"],
  ],
  "AI & LLMs": [
    ["Gemini API", "SiGooglegemini"], ["Prompt engineering", "FiMessageSquare"],
    ["RAG", "FiLayers"], ["LangChain", "SiLangchain"], ["ChromaDB", "Chroma"],
  ],
  "Tools & cloud": [
    ["Codex", "Codex"], ["Git", "SiGit"], ["GitHub", "SiGithub"], ["Docker", "SiDocker"],
    ["Postman", "SiPostman"], ["Vercel", "SiVercel"], ["Render", "SiRender"],
  ],
};

export default function Skills() {
  return (
    <section id="skills" className="ruled" tabIndex={-1}>
      <h2>Skills</h2>
      <dl>
        {Object.entries(groups).map(([group, skills]) => (
          <div key={group}>
            <dt>{group}</dt>
            <dd>
              {skills.map(([name, icon]) => (
                <span key={name} className="skill"><Icon name={icon} />{name}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
