export default function Contact() {
  return (
    <section id="contact" className="mb-24 scroll-mt-24">
      {/* Section Heading */}
      <h2 className="text-sm font-bold text-slate-100 uppercase tracking-widest mb-8 flex items-center">
        <span className="mr-3">📬</span>
        CONTACT
      </h2>

      <div className="space-y-6">
        <p className="text-slate-400 leading-relaxed">
          I'm currently open to internship and freelance opportunities. Whether
          it's a cool project or just to say hi, feel free to reach out!
        </p>

        {/* Resume Download Button with Glassmorphism */}
        <a
          href="/resume.pdf"
          download
          className="inline-flex items-center px-6 py-3 rounded-lg transition-all duration-300 hover:scale-105"
          style={{
            background: "rgba(6, 182, 212, 0.1)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            border: "1px solid rgba(6, 182, 212, 0.3)",
            color: "#67e8f9",
          }}
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10"
            />
          </svg>
          Download Resume
        </a>

        {/* Design Credit */}
        <div className="pt-8 border-t border-slate-800">
          <p className="text-sm text-slate-400 leading-relaxed">
            This portfolio design is inspired by{" "}
            <a
              href="https://brittanychiang.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-300 hover:text-cyan-200 transition-colors font-medium"
            >
              Brittany Chiang's portfolio website
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
