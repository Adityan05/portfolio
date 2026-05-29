import Image from "next/image";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiExternalLink, FiMail } from "react-icons/fi";
import {
  SiExpress,
  SiGooglegemini,
  SiLeetcode,
  SiNextdotjs,
  SiPrisma,
  SiReact,
  SiSupabase,
  SiTailwindcss,
} from "react-icons/si";
import FadeIn from "./components/FadeIn";
import HeroRoleCycle from "./components/HeroRoleCycle";
import ScrollCue from "./components/ScrollCue";
import SkillsGlobe from "./components/SkillsGlobe";
import VisitCounter from "./components/VisitCounter";
import VisitorTracker from "./components/VisitorTracker";
import { ABOUT_TEXT, PROJECTS } from "./data/portfolioData";

const socials = [
  {
    label: "GitHub",
    Icon: FaGithub,
    href: "https://github.com/Adityan05",
  },
  {
    label: "LinkedIn",
    Icon: FaLinkedin,
    href: "https://www.linkedin.com/in/adityan-rai/",
  },
  {
    label: "Email",
    Icon: FiMail,
    href: "mailto:adityanrai2323@gmail.com",
  },
  {
    label: "LeetCode",
    Icon: SiLeetcode,
    href: "https://leetcode.com/u/adityan05/",
  },
];

const techIconMap = {
  React: SiReact,
  Express: SiExpress,
  "Supabase PostgreSQL": SiSupabase,
  Prisma: SiPrisma,
  "Tailwind CSS": SiTailwindcss,
  "Gemini API": SiGooglegemini,
  "Next.js": SiNextdotjs,
  "Supabase Storage": SiSupabase,
  Supabase: SiSupabase,
};

const heroCodeHtml = `const developer = {<br />
  <span class="json-key">name</span>: <span class="json-string">&quot;Adityan Rai&quot;</span>,<br />
  <span class="json-key">role</span>: <span class="json-string">&quot;Full Stack Developer&quot;</span>,<br />
  <span class="json-key">specialization</span>: [<span class="json-string">&quot;Web Development&quot;</span>, <span class="json-string">&quot;AI Integrations&quot;</span>, <span class="json-string">&quot;UX Engineering&quot;</span>],<br />
  <span class="json-key">skills</span>: {<br />
    <span class="json-key">frontend</span>: [<span class="json-string">&quot;React&quot;</span>, <span class="json-string">&quot;Next.js&quot;</span>, <span class="json-string">&quot;Tailwind&quot;</span>],<br />
    <span class="json-key">backend</span>: [<span class="json-string">&quot;Node.js&quot;</span>, <span class="json-string">&quot;Express&quot;</span>, <span class="json-string">&quot;Supabase&quot;</span>],<br />
    <span class="json-key">devtools</span>: [<span class="json-string">&quot;Git&quot;</span>, <span class="json-string">&quot;Docker&quot;</span>, <span class="json-string">&quot;Vercel&quot;</span>]<br />
  },<br />
  <span class="json-key">availability</span>: <span class="json-value">true</span>,<br />
  <span class="json-key">mission</span>: <span class="json-string">&quot;Build apps that look great and make a difference.&quot;</span><br />
};`;

export default function Home() {
  return (
    <div className="bg-[#0e0e0e] text-white selection:bg-white/25">
      <VisitorTracker />
      <header className="fixed inset-x-0 top-0 z-50 bg-[#0e0e0e]/60 backdrop-blur-xl shadow-[0_20px_40px_rgba(0,0,0,0.4)]">
        <nav className="mx-auto flex w-full max-w-350 items-center justify-between px-5 py-5 md:px-10">
          <div className="font-headline text-1xl font-bold tracking-tight text-white md:text-[1.7rem]">
            adityan.tech
          </div>
          <div className="hidden items-center gap-8 text-base text-[#adaaaa] md:flex">
            <a className="transition-colors hover:text-white" href="#about">
              About
            </a>
            <a className="transition-colors hover:text-white" href="#skills">
              Skills
            </a>
            <a className="transition-colors hover:text-white" href="#projects">
              Projects
            </a>
          </div>
          <a
            href="/resume-01.pdf"
            target="_blank"
            rel="noreferrer"
            className="rounded-md bg-white px-4 py-1.5 font-headline text-sm font-semibold text-black transition-all hover:soft-glow md:px-5 md:py-2 md:text-base"
          >
            Resume
          </a>
        </nav>
      </header>

      <main>
        <section className="hero-grid relative flex min-h-screen items-center px-6 pb-16 pt-24 md:px-10 md:pb-20 md:pt-30">
          <div className="mx-auto grid w-full max-w-300 grid-cols-1 items-center gap-10 xl:grid-cols-[1.06fr_0.94fr]">
            <FadeIn className="space-y-6 text-center md:text-left" delay={0.05}>
              <p className="font-headline text-xl tracking-[0.04em] text-[#dedede] md:text-2xl">
                Hello, I&apos;m
              </p>
              <h1 className="hero-name-gradient font-headline text-4xl font-bold leading-[1.04] tracking-tight md:text-6xl xl:text-7xl">
                Adityan Rai
              </h1>
              <p className="max-w-170 inline-flex items-center gap-2 font-headline text-base uppercase tracking-[0.16em] text-white md:text-xl">
                <span>A</span>
                <HeroRoleCycle />
              </p>
              <p className="font-body max-w-155 text-base leading-relaxed text-[#adaaaa] md:text-lg">
                {ABOUT_TEXT[0]}
              </p>
              <div className="flex flex-wrap justify-center gap-3 md:justify-start">
                {socials.map(({ label, Icon, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    title={label}
                    className="social-capsule group"
                  >
                    <Icon size={26} className="social-icon" />
                  </a>
                ))}
              </div>
            </FadeIn>

            <FadeIn
              className="relative w-full max-w-150 justify-self-center"
              delay={0.12}
            >
              <div className="terminal-card rounded-xl">
                <div className="flex items-center gap-3 rounded-t-xl bg-[#201f1f] px-5 py-4">
                  <span className="h-4 w-4 rounded-full bg-[#d7383b]" />
                  <span className="h-4 w-4 rounded-full bg-[#c2ed00]" />
                  <span className="h-4 w-4 rounded-full bg-[#d9d9d9]" />
                  <span className="ml-2 font-mono text-sm text-[#adaaaa]">
                    portfolio.json
                  </span>
                </div>
                <div className="overflow-x-auto p-4 font-mono text-[0.72rem] leading-[1.45] md:p-5 md:text-[0.8rem]">
                  <code
                    className="json-plain"
                    dangerouslySetInnerHTML={{ __html: heroCodeHtml }}
                  />
                </div>
              </div>
            </FadeIn>
          </div>

          <ScrollCue />
        </section>

        <section id="about" className="scroll-mt-28 px-6 pb-24 md:px-10">
          <div className="mx-auto max-w-300">
            <FadeIn>
              <h2 className="font-headline text-4xl font-bold tracking-tight md:text-6xl">
                ABOUT
              </h2>
              <div className="mt-4 h-1 w-24 bg-white" />
            </FadeIn>
            <FadeIn className="mt-8 max-w-220 space-y-4 text-base leading-relaxed text-[#adaaaa] md:text-lg">
              {ABOUT_TEXT.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </FadeIn>
          </div>
        </section>

        <section id="skills" className="scroll-mt-28 px-6 pb-24 md:px-10">
          <div className="mx-auto max-w-300">
            <FadeIn>
              <h2 className="font-headline text-4xl font-bold tracking-tight md:text-6xl">
                SKILLS
              </h2>
              <div className="mt-4 h-1 w-24 bg-white" />
            </FadeIn>
            <FadeIn
              className="tech-grid relative mt-10 overflow-hidden rounded-3xl border border-[#484847]/20 bg-[#131313]/35 px-5 py-8 md:px-10"
              delay={0.08}
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06),transparent_48%)]" />
              <SkillsGlobe />
            </FadeIn>
          </div>
        </section>

        <section id="projects" className="scroll-mt-28 px-6 pb-28 md:px-10">
          <div className="mx-auto max-w-300">
            <FadeIn>
              <h2 className="font-headline text-4xl font-bold tracking-tight md:text-6xl">
                PROJECTS
              </h2>
              <div className="mt-4 h-1 w-24 bg-white" />
            </FadeIn>

            <div className="mt-14 space-y-20">
              {PROJECTS.map((project, index) => (
                <FadeIn
                  key={project.title}
                  delay={0.04 * (index + 1)}
                  className={`group grid items-center gap-10 ${
                    index % 2 === 0
                      ? "md:grid-cols-[1.15fr_0.85fr]"
                      : "md:grid-cols-[0.85fr_1.15fr]"
                  }`}
                >
                  <div
                    className={
                      index % 2 === 0 ? "order-1" : "order-1 md:order-2"
                    }
                  >
                    <div className="relative aspect-video overflow-hidden rounded-lg border border-[#484847]/20 bg-[#1a1919] shadow-2xl">
                      <Image
                        src={project.mainImage}
                        alt={project.title}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>

                  <div
                    className={
                      index % 2 === 0 ? "order-2" : "order-2 md:order-1"
                    }
                  >
                    <h3 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">
                      {project.title}
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-[#adaaaa] md:text-lg">
                      {project.description}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-2.5">
                      {project.tech.map((item) => (
                        <span
                          key={item}
                          title={item}
                          aria-label={item}
                          className="tech-icon-badge group"
                        >
                          {(() => {
                            const Icon = techIconMap[item] ?? FiMail;
                            return <Icon className="text-[1.02rem]" />;
                          })()}
                          <span className="tech-icon-tooltip">{item}</span>
                        </span>
                      ))}
                    </div>
                    <div className="mt-8 flex flex-wrap gap-4">
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-md bg-white px-7 py-3 font-headline text-sm font-bold uppercase tracking-[0.16em] text-black shadow-lg shadow-white/20 transition-all hover:shadow-white/35"
                      >
                        <FiExternalLink className="text-base" />
                        Live Demo
                      </a>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-md border border-[#7f7f7f]/55 px-7 py-3 font-headline text-sm font-bold uppercase tracking-[0.16em] text-white transition-all hover:bg-white/5"
                      >
                        <FaGithub className="text-base" />
                        GitHub
                      </a>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="bg-[#131313] px-6 py-12 md:px-10">
        <FadeIn className="mx-auto flex max-w-300 flex-col items-center justify-between gap-5 md:flex-row">
          <div className="font-headline text-2xl font-black text-white">
            adityan.tech
          </div>
          <div className="flex flex-col items-center gap-4 md:flex-row md:items-center md:gap-8">
            <VisitCounter />
            <div className="flex gap-6 text-sm uppercase tracking-[0.2em] text-[#adaaaa]">
              <a
                className="transition-colors hover:text-white"
                href="https://github.com/Adityan05"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
              <a
                className="transition-colors hover:text-white"
                href="https://www.linkedin.com/in/adityan-rai/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </FadeIn>
      </footer>
    </div>
  );
}
