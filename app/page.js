import { getImageProps } from "next/image";
import { FiArrowUp, FiArrowUpRight, FiAward, FiCode } from "react-icons/fi";
import Icon from "./components/Icon";
import Header from "./components/Header";
import ViewSwitcher from "./components/ViewSwitcher";
import Skills from "./components/Skills";
import LeetCode from "./components/LeetCode";
import { ABOUT_TEXT, PROJECTS } from "./data/portfolioData";
import { site } from "./data/site";

export const revalidate = 21600;

const email = "adityanrai2323@gmail.com";
const socials = [
  { label: "GitHub", icon: "FaGithub", href: site.github },
  { label: "LinkedIn", icon: "FaLinkedin", href: site.linkedin },
  { label: "LeetCode", icon: "SiLeetcode", href: site.leetcode },
  { label: "CodeChef", icon: "SiCodechef", href: site.codechef },
  { label: "Email", icon: "FiMail", href: `mailto:${email}` },
];

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: site.url,
  name: `${site.name} | ${site.role}`,
  description: site.description,
  isPartOf: { "@type": "WebSite", name: site.name, url: site.url },
  mainEntity: {
    "@type": "Person",
    "@id": `${site.url}#person`,
    name: site.name,
    url: site.url,
    jobTitle: site.role,
    sameAs: [site.github, site.linkedin, site.leetcode, site.codechef],
  },
};

function SocialLinks() {
  return (
    <div className="socials">
      {socials.map(({ label, icon, href }) => (
        <a key={label} aria-label={label} title={label} href={href} target="_blank" rel="noreferrer">
          <Icon name={icon} />
        </a>
      ))}
    </div>
  );
}

function Hero() {
  return (
    <section className="hero ruled" aria-labelledby="name">
      <h1 id="name">{site.name}</h1>
      <p className="summary">
        I’m a final-year computer science student building web apps with React, Next.js, and Node.js. I’m especially interested in real-time systems and AI.
      </p>
      <div className="actions">
        <a className="resume" href="/resume" target="_blank" rel="noreferrer">
          Resume <FiArrowUpRight aria-hidden="true" />
        </a>
        <SocialLinks />
      </div>
      <svg className="layers" viewBox="0 0 200 180" aria-hidden="true" strokeLinejoin="round">
        <path d="M100 77 190 124 100 171 10 124Z" stroke="var(--accent)" />
        <path d="M100 43 190 90 100 137 10 90Z" stroke="var(--muted)" />
        <path d="M100 9 190 56 100 103 10 56Z" stroke="var(--copy)" fill="var(--raised)" />
      </svg>
    </section>
  );
}

// Keep Next's responsive image optimization without hydrating each static image.
function PortfolioImage(options) {
  const { props } = getImageProps(options);
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...props} alt={props.alt} />;
}

function Projects() {
  return (
    <section className="ruled" id="projects" aria-labelledby="projects-title" tabIndex={-1}>
      <ViewSwitcher>
        {PROJECTS.map((project, index) => (
          <article key={project.title}>
            <a className="preview" href={project.live ?? project.install} target="_blank" rel="noreferrer" aria-label={`Try ${project.title}`}>
              <span className="browser-bar" aria-hidden="true">
                <span className="dots" />
                {new URL(project.live ?? project.install).hostname}
                <FiArrowUpRight />
              </span>
              <span className="screenshot">
                <PortfolioImage
                  src={project.mainImage}
                  alt={project.alt}
                  fill
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "auto" : "low"}
                  sizes="(max-width: 47.5rem) calc(90vw - 28px), (max-width: 1172px) 41vw, 474px"
                />
              </span>
            </a>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-links">
                <a href={project.live ?? project.install} target="_blank" rel="noreferrer" aria-label={`${project.install ? "Installation guide for" : "Live demo of"} ${project.title}`}>
                  {project.install ? "Installation guide" : "Live demo"} <FiArrowUpRight aria-hidden="true" />
                </a>
                <a href={project.github} target="_blank" rel="noreferrer" aria-label={`GitHub repository for ${project.title}`}>
                  <Icon name="FaGithub" /> GitHub
                </a>
              </div>
            </div>
          </article>
        ))}
      </ViewSwitcher>
    </section>
  );
}

function Experience() {
  return (
    <section className="ruled" id="experience" tabIndex={-1}>
      <h2>Experience</h2>
      <div className="entry">
        <PortfolioImage className="org-logo" src="/oso.png" width={60} height={60} alt="" />
        <div>
          <div className="timeline">
            <h3>Developer Intern</h3>
            <span>Aug 2026 – Oct 2026</span>
          </div>
          <p className="organization">Only and Surely Organic</p>
          <p>
            I shipped product search, filters, category and brand pages, and responsive navigation for an e-commerce store. I also fixed image loading issues, reduced file sizes with WebP, and improved on-page SEO.
          </p>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div id="top" tabIndex={-1}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, "\\u003c") }}
      />
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" className="frame">
        <Hero />
        <LeetCode profile={site.leetcode} />
        <Projects />
        <Experience />
        <section className="ruled">
          <h2>Achievements</h2>
          <div className="entry">
            <FiAward aria-hidden="true" />
            <div>
              <h3>BinaryHacks 3.0 winner</h3>
              <p>My team built a healthcare app in 24 hours at the 2025 hackathon. It analyzed symptoms with AI, recommended doctors, and let patients book appointments.</p>
            </div>
          </div>
          <div className="entry">
            <FiCode aria-hidden="true" />
            <div>
              <h3>Second place at BrawlBits</h3>
              <p>I placed second in my college’s competitive programming contest.</p>
            </div>
          </div>
        </section>
        <Skills />
        <section id="about" className="ruled" tabIndex={-1}>
          <h2>About</h2>
          {ABOUT_TEXT.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </section>
        <section id="contact" className="ruled" tabIndex={-1}>
          <h2>Contact</h2>
          <div className="contact-row">
            <a href={`mailto:${email}`}>{email} <FiArrowUpRight aria-hidden="true" /></a>
            <SocialLinks />
          </div>
        </section>
      </main>
      <footer className="frame ruled">
        <span>adityan.is-a.dev</span>
        <a href="#top">Back to top <FiArrowUp aria-hidden="true" /></a>
      </footer>
    </div>
  );
}
