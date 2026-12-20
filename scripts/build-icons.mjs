import { readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as fa from "react-icons/fa";
import * as fi from "react-icons/fi";
import * as si from "react-icons/si";

// Regenerate with node scripts/build-icons.mjs when adding a brand or skill.
const icons = [
  fa.FaGithub, fa.FaLinkedin, si.SiCodechef, si.SiLeetcode, fi.FiMail,
  si.SiJavascript, si.SiPython, si.SiCplusplus, fi.FiDatabase,
  si.SiReact, si.SiNextdotjs, si.SiTailwindcss, si.SiHtml5, si.SiCss,
  si.SiNodedotjs, si.SiExpress, si.SiSocketdotio, fi.FiServer, si.SiJsonwebtokens, fi.FiKey,
  si.SiPostgresql, si.SiMysql, si.SiMongodb, si.SiRedis, si.SiSupabase, si.SiPrisma,
  si.SiGooglegemini, fi.FiMessageSquare, fi.FiLayers, si.SiLangchain,
  si.SiGit, si.SiGithub, si.SiDocker, si.SiPostman, si.SiVercel, si.SiRender,
];

function symbol(id, svg) {
  return svg.trim()
    .replace(/^<svg [^>]*>/, (tag) => tag.replace(/ (width|height|xmlns|style|role)="[^"]*"/g, ""))
    .replace("<svg ", `<symbol id="${id}" `)
    .replace("</svg>", "</symbol>");
}

const symbols = icons.map((icon) => symbol(icon.name, renderToStaticMarkup(createElement(icon))));
const codex = await readFile(new URL("../public/codex.svg", import.meta.url), "utf8");
symbols.push(symbol("Codex", codex));
symbols.push(`<symbol id="Chroma" viewBox="0 0 24 24" fill="currentColor">
  <circle cx="9" cy="12" r="9" opacity=".55" />
  <circle cx="15" cy="12" r="9" opacity=".8" />
  <path d="M6 12h18a9 9 0 0 1-18 0" />
</symbol>`);

await writeFile(new URL("../app/icons.svg", import.meta.url), [
  '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24">',
  ...symbols, "</svg>", "",
].join("\n"));
