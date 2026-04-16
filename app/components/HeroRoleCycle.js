"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const roles = [
  "Full Stack Developer",
  "Clean Coder",
  "Problem Solver",
  "System Designer",
  "Scalable Thinker",
  "Pixel Perfectionist",
];

export default function HeroRoleCycle() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let cycleTimer;

    const runCycle = () => {
      cycleTimer = window.setTimeout(() => {
        setIndex((current) => (current + 1) % roles.length);
        runCycle();
      }, 2900);
    };

    runCycle();

    return () => {
      clearTimeout(cycleTimer);
    };
  }, []);

  return (
    <span className="role-cycle inline-block min-w-[16ch] align-middle">
      <motion.span
        key={`${roles[index]}-${index}`}
        className="role-word-inline"
        initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
      >
        {roles[index]}
      </motion.span>
    </span>
  );
}
