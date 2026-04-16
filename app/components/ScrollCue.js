"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function ScrollCue() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setHidden(window.scrollY > 90);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <motion.a
      href="#skills"
      aria-label="Scroll to skills"
      className="scroll-cue group absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2"
      initial={{ opacity: 1, y: 0 }}
      animate={{ opacity: hidden ? 0 : 1, y: hidden ? 10 : 0 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      style={{ pointerEvents: hidden ? "none" : "auto" }}
    >
      <span className="text-xs uppercase tracking-[0.18em] text-white/65 transition-colors duration-300 group-hover:text-white">
        Scroll
      </span>
      <span className="mouse-shell">
        <span className="mouse-dot" />
      </span>
    </motion.a>
  );
}
