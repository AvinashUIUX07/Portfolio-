"use client";

import { useState } from "react";
import type { Project } from "../content";
import { ProjectCarousel } from "./ProjectCarousel";

const tabs = ["Website", "App", "Wireframe", "System Design"];

// The order websites are shown in. Any not listed follow in the order of content.ts.
const websiteOrder = ["Vintale", "Slick", "Pet-First", "LankaStay", "Brainwave.io"];
const rank = (p: Project) => {
  const i = websiteOrder.indexOf(p.name ?? "");
  return i < 0 ? websiteOrder.length : i;
};

export function ProjectTabs({ projects }: { projects: Project[] }) {
  const [tab, setTab] = useState(tabs[0]);
  // Wireframe and System Design have no projects yet, so they say "Coming soon".
  const apps = projects.filter((p) => p.tag === "Mobile App");
  const list = tab === "App" ? apps : tab === "Website" ? projects.filter((p) => !apps.includes(p)).sort((a, b) => rank(a) - rank(b)) : [];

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
