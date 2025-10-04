"use client";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";

import { useState, useEffect } from "react";

export default function Sidebar() {
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const observerOptions = {
      root: null,
      rootMargin: "-100px 0px -66%",
      threshold: 0,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        observer.unobserve(section);
      });
    };
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const navItems = [
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
  ];

  return (
    <>
      <div>
        <h1 className="text-4xl md:text-5xl font-bold text-slate-100 mb-4">
          Adityan Rai
        </h1>
        <h2 className="text-xl md:text-2xl font-medium text-slate-300 mb-6">
          B.Tech Student & Developer
        </h2>
        <p className="text-slate-400 text-base md:text-lg mb-12 max-w-sm">
          I build intelligent, user-focused web apps that blend design with
          real-world impact.
        </p>

        {/* Navigation with active state */}
        <nav className="flex flex-col space-y-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`group flex cursor-pointer items-center text-left text-sm font-medium transition-all duration-300 ${
                activeSection === item.id ? "text-slate-100" : "text-slate-400 "
              }`}
            >
              <span
                className={`mr-4 h-px bg-slate-600 transition-all duration-300 ${
                  activeSection === item.id ? "w-16 bg-slate-100" : "w-8 "
                }`}
              ></span>
              <span className="uppercase tracking-widest">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Social Links at bottom */}
      <div className="flex space-x-6 mt-16">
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
    </>
  );
}
