"use client";

import { useEffect, useRef } from "react";
import { FaCode } from "react-icons/fa";
import {
  SiCplusplus,
  SiCss,
  SiDocker,
  SiExpress,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostman,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiVercel,
} from "react-icons/si";
import { SKILLS_FLAT } from "../data/portfolioData";

const iconMap = {
  javascript: SiJavascript,
  python: SiPython,
  cpp: SiCplusplus,
  react: SiReact,
  nextjs: SiNextdotjs,
  tailwind: SiTailwindcss,
  html: SiHtml5,
  css: SiCss,
  nodejs: SiNodedotjs,
  express: SiExpress,
  postgres: SiPostgresql,
  mysql: SiMysql,
  supabase: SiSupabase,
  prisma: SiPrisma,
  git: SiGit,
  docker: SiDocker,
  postman: SiPostman,
  vercel: SiVercel,
};

const globeData = SKILLS_FLAT.map((skill) => ({
  icon: iconMap[skill.icon] ?? FaCode,
  label: skill.name,
  color: "#f2f2f2",
}));

export default function SkillsGlobe() {
  const itemRefs = useRef([]);
  const viewportRef = useRef(null);

  useEffect(() => {
    const viewport = viewportRef.current;
    const itemElements = itemRefs.current;

    if (!viewport || itemElements.length === 0) {
      return undefined;
    }

    const radius = 200;
    let rotationX = 0;
    let rotationY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;
    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let animationId = null;

    const spherePoints = globeData.map((_, index) => {
      const phi = Math.acos(-1 + (2 * index) / globeData.length);
      const theta = Math.sqrt(globeData.length * Math.PI) * phi;

      const x = radius * Math.cos(theta) * Math.sin(phi);
      const y = radius * Math.sin(theta) * Math.sin(phi);
      const z = radius * Math.cos(phi);

      return { x, y, z };
    });

    const update = () => {
      if (!isDragging) {
        targetRotationY += 0.003;
        targetRotationX += 0.0012;
      }

      rotationX += (targetRotationX - rotationX) * 0.1;
      rotationY += (targetRotationY - rotationY) * 0.1;

      itemElements.forEach((item, index) => {
        if (!item) {
          return;
        }

        const { x, y, z } = spherePoints[index];

        let currX = x * Math.cos(rotationY) - z * Math.sin(rotationY);
        let currZ = x * Math.sin(rotationY) + z * Math.cos(rotationY);

        const currY = y * Math.cos(rotationX) - currZ * Math.sin(rotationX);
        currZ = y * Math.sin(rotationX) + currZ * Math.cos(rotationX);

        const scale = (currZ + radius * 2) / (radius * 2);
        const opacity = ((currZ + radius) / (radius * 2)) * 0.8 + 0.2;

        item.style.transform = `translate3d(${currX}px, ${currY}px, ${currZ}px) scale(${scale})`;
        item.style.opacity = String(opacity);
        item.style.zIndex = String(Math.round(currZ + radius));
      });

      animationId = requestAnimationFrame(update);
    };

    const onMouseDown = (event) => {
      isDragging = true;
      startX = event.clientX;
      startY = event.clientY;
    };

    const onMouseMove = (event) => {
      if (!isDragging) {
        return;
      }

      const deltaX = event.clientX - startX;
      const deltaY = event.clientY - startY;
      targetRotationY += deltaX * 0.01;
      targetRotationX -= deltaY * 0.01;
      startX = event.clientX;
      startY = event.clientY;
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const onTouchStart = (event) => {
      isDragging = true;
      startX = event.touches[0].clientX;
      startY = event.touches[0].clientY;
    };

    const onTouchMove = (event) => {
      if (!isDragging) {
        return;
      }

      const deltaX = event.touches[0].clientX - startX;
      const deltaY = event.touches[0].clientY - startY;
      targetRotationY += deltaX * 0.01;
      targetRotationX -= deltaY * 0.01;
      startX = event.touches[0].clientX;
      startY = event.touches[0].clientY;
    };

    const onTouchEnd = () => {
      isDragging = false;
    };

    viewport.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    viewport.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd);

    update();

    return () => {
      if (animationId !== null) {
        cancelAnimationFrame(animationId);
      }

      viewport.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      viewport.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, []);

  return (
    <div
      ref={viewportRef}
      className="relative flex h-110 w-full cursor-grab items-center justify-center overflow-visible active:cursor-grabbing md:h-150"
    >
      <div className="pointer-events-none absolute h-105 w-105 rounded-full border border-white/15 shadow-[inset_0_0_30px_rgba(255,255,255,0.06)] md:h-110 md:w-110" />
      <div className="pointer-events-none absolute h-105 w-105 rounded-full border border-white/10 transform-[rotateX(90deg)] md:h-110 md:w-110" />
      <div className="pointer-events-none absolute h-105 w-105 rounded-full border border-white/10 transform-[rotateY(90deg)] md:h-110 md:w-110" />
      <div className="relative h-0 w-0 transform-3d">
        {globeData.map((tech, index) => {
          const Icon = tech.icon;

          return (
            <div
              key={tech.label}
              ref={(node) => {
                itemRefs.current[index] = node;
              }}
              className="absolute flex select-none flex-col items-center gap-2 whitespace-nowrap transition-opacity duration-300"
              style={{
                transformStyle: "preserve-3d",
                backfaceVisibility: "hidden",
              }}
            >
              <span className="grid h-12 w-12 place-items-center rounded-full border border-white/14 bg-[#0d0d0d]/85 shadow-[0_0_14px_rgba(255,255,255,0.12)]">
                <Icon
                  style={{ color: tech.color }}
                  className="text-[1.45rem]"
                />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/70">
                {tech.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
