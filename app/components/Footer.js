export default function Footer() {
  return (
    // <section id="footer" className="mb-0 scroll-mt-24">
      <section
  id="footer"
  className="mt-16 mb-16 sm:mb-0 scroll-mt-24"
>
      <div className="space-y-6">
        <p className="text-slate-400 leading-relaxed">
          I&apos;m currently open to internship and freelance opportunities.
          Whether it&apos;s a cool project or just to say hi, feel free to reach
          out!
        </p>

        {/* Résumé link */}
        {/* <span className="inline-flex items-center text-slate-600 cursor-not-allowed opacity-50">
          See my Résumé
          <svg
            className="inline-block h-4 w-4 shrink-0 ml-2"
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
        </span> */}
        <a
          href="resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center text-slate-300 hover:text-white hover:underline underline-offset-4  decoration-2 text-lg transition-all duration-300 group"
        >
          See my Résumé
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
        </a>

        {/* Design Credit
        <div className="pt-8 border-t border-slate-800">
          <p className="text-sm text-slate-400 leading-relaxed">
            This portfolio design is inspired by{" "}
            <a
              href="https://brittanychiang.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-500 hover:text-cyan-400 transition-colors"
            >
              Brittany Chiang&apos;s portfolio website
            </a>
            .
          </p>
        </div> */}
      </div>
    </section>
  );
}
