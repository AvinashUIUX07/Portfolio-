"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { motion, MotionConfig } from "motion/react";
import type { Project } from "../content";
import { SPOT } from "../spot";
import { ProjectGallery } from "./ProjectGallery";

const tabs = ["Website", "App", "Wireframe", "System Design"];

// The order websites are shown in. Any not listed follow in the order of content.ts.
const websiteOrder = ["Vintale", "Slick", "Pet-First", "LankaStay", "Brainwave.io"];
const system = (name: string, title: string, description: string, scope: string[], image: string, href: string): Project => ({ name, title, description, scope, image, href, category: "System Design" });
const systems = [
  system("SaaS", "SaaS Dashboard Design System", "The complete system: foundations, variables, components, patterns, templates and documentation.", ["Foundations", "Components", "Templates", "Docs"], "/saas-cover.jpg", "/design-system/saas"),
  system("Colours", "Colour Palettes", "Seven colour ramps from 50 to 900 with a contrast check.", ["Ramps", "Contrast"], "/cover-colours.jpg", "/design-system/colours"),
  system("Tokens", "Figma Variables", "75 colour, number, string and boolean variables.", ["Colour", "Number", "String", "Boolean"], "/figma-variables-cover.jpg", "/design-system/variables"),
  system("Modes", "Light and Dark Modes", "One set of variables with a light and a dark value.", ["Light", "Dark"], "/cover-modes.jpg", "/design-system/modes"),
  system("Type", "Typography System", "12 text styles with their Figma names, sizes and weights.", ["Text styles", "Inter"], "/cover-typography.jpg", "/design-system/typography"),
  system("UI Kit", "Component Library", "40 component sets in seven groups.", ["Buttons", "Forms", "Navigation", "Cards"], "/cover-components.jpg", "/design-system/components"),
  system("System", "Portfolio Design System", "The colours, tokens, type and components used to build this portfolio.", ["Colour palettes", "Tokens", "Components", "Typography"], "/design-system-cover.jpg", "/design-system"),
];
const rank = (p: Project) => {
  const i = websiteOrder.indexOf(p.name ?? "");
  return i < 0 ? websiteOrder.length : i;
};

export function ProjectTabs({ projects }: { projects: Project[] }) {
  const [tab, setTab] = useState(tabs[0]);
  // The project that is open wide in the gallery; -1 when all are closed.
  const [open, setOpen] = useState(-1);
  // Wireframe has no work yet, so it says "Coming soon".
  const apps = projects.filter((p) => p.tag === "Mobile App");
  const listOf = (t: string) => t === "App" ? apps : t === "Website" ? projects.filter((p) => !apps.includes(p)).sort((a, b) => rank(a) - rank(b)) : t === "System Design" ? systems : [];
  const list = listOf(tab);

  const pick = (t: string) => { setTab(t); setOpen(-1); };

  // Coming back from a project: same category, project and position, set before anything is painted.
  const back = useRef<number | null>(null);
  const [restore, setRestore] = useState(0);
  useLayoutEffect(() => {
    const saved = sessionStorage.getItem(SPOT);
    if (!saved) return;
    const spot: { tab: string; open: number; y: number } = JSON.parse(saved);
    back.current = spot.y;
    // sessionStorage only exists in the browser, and this must be applied before the first paint.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTab(spot.tab);
    setOpen(spot.open);
    setRestore((n) => n + 1);
  }, []);
  useLayoutEffect(() => {
    if (!restore || back.current === null) return;
    window.scrollTo({ top: back.current, behavior: "instant" });
    back.current = null;
    sessionStorage.removeItem(SPOT);
  }, [restore]);
  const remember = () => sessionStorage.setItem(SPOT, JSON.stringify({ tab, open, y: window.scrollY }));

  return (
    <MotionConfig reducedMotion="user">
      <div className="project-tabs" role="group" aria-label="Project category">
        <div>
          {tabs.map((t) => (
            <button key={t} type="button" aria-pressed={t === tab} onClick={() => pick(t)}>
              {t === tab && <motion.i layoutId="tab-pill" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <span>{t}{!listOf(t).length && <small>Soon</small>}</span>
            </button>
          ))}
        </div>
      </div>
      {list.length ? (
        // A new gallery for each category, so its strips animate in again.
        <ProjectGallery key={tab} projects={list} open={open} onOpen={setOpen} onVisit={remember} />
      ) : (
        <motion.div className="coming-soon" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <p>Coming soon</p>
          <span>{tab} work will be added here.</span>
        </motion.div>
      )}
    </MotionConfig>
  );
}
