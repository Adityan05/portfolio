export default function About() {
  return (
    <section id="about" className="mb-24 scroll-mt-24">
      {/* Section Heading */}
      <h2 className="text-sm font-bold text-slate-100 uppercase tracking-widest mb-8 flex items-center">
        <span className="mr-3">✨</span>
        ABOUT
      </h2>

      <div className="space-y-4 text-slate-400 leading-relaxed">
        <p>
          Hey! I&apos;m{" "}
          <span className="text-slate-100 font-medium">Adityan Rai</span>, a
          <span className="text-slate-100 font-medium"> B.Tech student</span>{" "}
          who loves building meaningful digital experiences that combine
          creativity, usability, and smart technology. I&apos;m passionate about
          creating apps that don&apos;t just look great — but actually make a
          difference.
        </p>

        <p>
          My main focus is on{" "}
          <span className="text-slate-100 font-medium">web development</span>,
          working with tools like React, Next.js, Node.js, and Express.
          Recently, I&apos;ve been exploring
          <span className="text-slate-100 font-medium">
            {" "}
            Artificial Intelligence and LLMs
          </span>{" "}
          — integrating AI-driven features into real-world projects to make them
          more powerful and adaptive.
        </p>

        <p>
          Outside of coding, you&apos;ll usually find me learning about new
          frameworks, polishing my DSA skills, or experimenting with design
          ideas for better UI/UX. I believe in writing code that&apos;s
          <span className="text-slate-100 font-medium">
            {" "}
            clean, scalable, and built to last
          </span>
          .
        </p>
      </div>
    </section>
  );
}
