import Sidebar from "./components/Sidebar";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Footer from "./components/Footer";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";

export default function Home() {
  return (
    <main
      className="fade-overlay min-h-screen"
      style={{ backgroundColor: "#1a1a1a" }}
    >
      {/* Container with equal padding on both sides */}
      <div className="mx-auto max-w-[1800px] px-6 md:px-12 xl:px-24">
        <div className="lg:flex lg:justify-between lg:gap-8">
          {/* Left Sidebar - Sticky positioning */}
          <div className="hidden lg:block lg:w-1/2">
            <div className="sticky top-0 max-w-lg ml-auto pr-12 py-24 min-h-screen flex flex-col justify-between">
              <Sidebar />
            </div>
          </div>

          {/* Right Content - Scrollable */}
          <div className="w-full lg:w-1/2">
            {/* Mobile Header - Only visible on mobile */}
            <div className="lg:hidden py-12">
              <h1 className="text-4xl md:text-5xl font-bold text-slate-100 mb-2">
                Adityan Rai
              </h1>
              <h2 className="text-xl font-medium text-slate-300 mb-4">
                B.Tech Student & Developer
              </h2>
              <p className="text-slate-400 text-base mb-6">
                I build intelligent, user-focused web apps that blend design
                with real-world impact.
              </p>

              {/* Social Links for Mobile */}
              <div className="flex space-x-8 content-center justify-center ">
                <a
                  href="https://github.com/Adityan05"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-slate-100 transition-colors duration-300"
                  aria-label="GitHub"
                >
                  <FaGithub className="w-6 h-6" />
                </a>
                <a
                  href="https://www.linkedin.com/in/adityan-rai/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-slate-100 transition-colors duration-300"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin className="w-6 h-6" />
                </a>
                <a
                  href="mailto:adityanrai2323@gmail.com"
                  className="text-slate-400 hover:text-slate-100 transition-colors duration-300"
                  aria-label="Email"
                >
                  <MdOutlineEmail className="w-6 h-6" />
                </a>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:py-24 max-w-xl">
              <About />
              <Projects />
              <Skills />
              <Footer />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
