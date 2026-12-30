"use client";

import { useState } from "react";
import type { Project } from "../content";
import { ProjectCarousel } from "./ProjectCarousel";

const tabs = ["Website", "App", "Wireframe", "System Design"];

// The order websites are shown in. Any not listed follow in the order of content.ts.
const websiteOrder = ["Vintale", "Slick", "Pet-First", "LankaStay", "Brainwave.io"];
const system = (name: string, title: string, description: string, scope: string[], image: string, href: string): Project => ({ name, title, description, scope, image, href, category: "System Design", visual: "website", cursor: { label: "View", color: "#e6ff3d", dark: true } });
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
  // Wireframe has no work yet, so it says "Coming soon".
  const apps = projects.filter((p) => p.tag === "Mobile App");
  const list = tab === "App" ? apps : tab === "Website" ? projects.filter((p) => !apps.includes(p)).sort((a, b) => rank(a) - rank(b)) : tab === "System Design" ? systems : [];

  return (
    <>
      <div className="project-tabs" role="group" aria-label="Project category">
        {tabs.map((t) => <button key={t} type="button" aria-pressed={t === tab} onClick={() => setTab(t)}>{t}</button>)}
      </div>
      {list.length ? (
        // A new carousel for each category, so it starts at its first project.
        <ProjectCarousel key={tab} projects={list} />
      ) : (
        <div className="coming-soon">
          <p>Coming soon</p>
          <span>{tab} work will be added here.</span>
        </div>
      )}
    </>
  );
}
