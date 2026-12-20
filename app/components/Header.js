"use client";

import { useRef, useState } from "react";
import { FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    // The theme still works for this page when storage is disabled.
  }
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);

  return (
    <header
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="frame bar">
        <a className="monogram" aria-label="Adityan Rai home" href="#top" onClick={() => setOpen(false)} />
        <button
          ref={toggle}
          className="menu icon-button"
          aria-label="Navigation menu"
          aria-controls="navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
        <nav id="navigation" aria-label="Main" data-open={open}>
          {["Projects", "Experience", "Skills", "About", "Contact"].map((title) => (
            <a key={title} href={`#${title.toLowerCase()}`} onClick={() => setOpen(false)}>
              {title}
            </a>
          ))}
        </nav>
        <button className="theme icon-button" aria-label="Toggle color theme" title="Toggle color theme" onClick={toggleTheme}>
          <FiSun className="sun" />
          <FiMoon className="moon" />
        </button>
      </div>
    </header>
  );
}
