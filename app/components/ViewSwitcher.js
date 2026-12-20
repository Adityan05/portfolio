"use client";

import { useState } from "react";
import { FiGrid, FiList } from "react-icons/fi";

export default function ViewSwitcher({ children }) {
  const [list, setList] = useState(false);
  return (
    <>
      <div className="section-heading">
        <h2 id="projects-title">Projects</h2>
        <div role="group" aria-label="Project layout" className="views">
          <button type="button" aria-label="Grid view" title="Grid view" aria-pressed={!list} onClick={() => setList(false)}>
            <FiGrid />
          </button>
          <button type="button" aria-label="List view" title="List view" aria-pressed={list} onClick={() => setList(true)}>
            <FiList />
          </button>
        </div>
      </div>
      <div className={list ? "projects list" : "projects"}>{children}</div>
    </>
  );
}
