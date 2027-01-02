"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { experience } from "../content";

const views = ["Work", "Learned", "Tools"] as const;
type Job = (typeof experience)[number];

/** Stacking cards that show one thing at a time, so each fits on a phone screen. */
export default function ExperienceCards({ jobs }: { jobs: Job[] }) {
  const list = useRef<HTMLOListElement>(null);

  // A card sinks back a little while the next one slides over it.
  useEffect(() => {
    const el = list.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = [...el.children] as HTMLElement[];
    let frame = 0;
    const sink = () => {
      frame = 0;
      const tops = cards.map((c) => c.getBoundingClientRect().top);
      cards.forEach((card, i) => {
        const covered = i + 1 < cards.length ? Math.min(Math.max(1 - (tops[i + 1] - tops[i]) / card.offsetHeight, 0), 1) : 0;
        card.style.scale = String(1 - covered * 0.07);
        card.style.filter = covered ? `brightness(${1 - covered * 0.5})` : "";
      });
    };
    const onScroll = () => { frame ||= requestAnimationFrame(sink); };
    sink();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <ol ref={list} className="xc">
      {jobs.map((job, i) => <Card key={job.company} job={job} index={i} number={jobs.length - i} />)}
    </ol>
  );
}

function Card({ job, index, number }: { job: Job; index: number; number: number }) {
  const [view, setView] = useState(0);

  return (
    <li className="xc-card" style={{ "--i": index } as CSSProperties}>
      <div className="xc-head">
        <b aria-hidden="true">{String(number).padStart(2, "0")}</b>
        <h3>{job.company}</h3>
        <p>{job.role}</p>
        {job.current && <span>Currently working</span>}
        <ul aria-hidden="true">{job.highlights.map((word) => <li key={word}>{word}</li>)}</ul>
      </div>

      <div className="xc-body">
        <p className="xc-title">{job.headline}</p>
        <div className="xc-tabs" role="group" aria-label={`${job.company} details`} style={{ "--at": view } as CSSProperties}>
          <i />
          {views.map((name, v) => <button key={name} type="button" aria-pressed={v === view} onClick={() => setView(v)}>{name}</button>)}
        </div>
        <div className="xc-views">
          {[job.points, job.learned, job.tools].map((items, v) => (
            <ul key={views[v]} className={v === 2 ? "xc-tools" : "xc-points"} data-on={v === view || undefined} inert={v !== view}>
              {items!.map((item, n) => <li key={item} style={{ "--n": n } as CSSProperties}>{item}</li>)}
            </ul>
          ))}
        </div>
      </div>
    </li>
  );
}
