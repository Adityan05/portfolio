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
          Hi! I'm a{" "}
          <span className="text-slate-100 font-medium">B.Tech student</span>{" "}
          passionate about creating clean, responsive applications that solve
          real-world problems. My journey in tech has been driven by curiosity
          and a love for building things that make a difference[web:45].
        </p>
        <p>
          I specialize in{" "}
          <span className="text-slate-100 font-medium">web development</span>{" "}
          with technologies like React, Next.js, and Node.js, while also
          exploring the exciting world of{" "}
          <span className="text-slate-100 font-medium">Machine Learning</span>{" "}
          and AI. Each project I work on is an opportunity to learn something
          new and push my boundaries[web:47].
        </p>
        <p>
          When I'm not coding, I enjoy learning new technologies, contributing
          to open-source projects, and staying up-to-date with the latest trends
          in software development. I believe in writing code that's not just
          functional, but also maintainable and scalable[web:47].
        </p>
      </div>
    </section>
  );
}
