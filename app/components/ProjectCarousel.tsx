"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { slugOf } from "../caseStudies";
import type { Project } from "../content";
import { Visual } from "./Visual";

const isPrototype = (p: Project) => !!p.scope?.includes("Prototyping");
// A project with its own page sets `href`; the others have a case study.
const pageOf = (p: Project) => p.href ?? (p.name ? `/case-study/${slugOf(p.name)}` : null);
const two = (n: number) => String(n).padStart(2, "0");

/** The section stays pinned while scrolling turns a 3D row of projects. */
export function ProjectCarousel({ projects }: { projects: Project[] }) {
  const root = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const start = useRef<number | null>(null);
  const [active, setActive] = useState(0);
  const router = useRouter();
  const ordered = projects;
  const last = ordered.length - 1;

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const box = root.current;
      if (!box) return;
      const distance = box.offsetHeight - window.innerHeight;
      const at = distance > 0 ? Math.min(Math.max(-box.getBoundingClientRect().top / distance, 0), 1) * last : 0;
      // --o is how far a card is from the middle: 0 is in front, -1 left, 1 right.
      cards.current.forEach((el, i) => {
        el?.style.setProperty("--o", (i - at).toFixed(3));
        el?.style.setProperty("--a", Math.abs(i - at).toFixed(3));
      });
      box.style.setProperty("--progress", String(last ? at / last : 0));
      setActive(Math.round(at));
    };
    const schedule = () => { raf ||= requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [last]);

  const go = (i: number) => {
    const box = root.current;
    if (!box || !last) return;
    const step = (box.offsetHeight - window.innerHeight) / last;
    window.scrollTo({ top: box.getBoundingClientRect().top + window.scrollY + step * Math.min(Math.max(i, 0), last) });
  };
  // Swiping sideways on a phone moves one project.
  const up = (e: PointerEvent) => {
    if (start.current === null || e.pointerType === "mouse") return;
    const moved = e.clientX - start.current;
    if (Math.abs(moved) > 40) go(active + (moved < 0 ? 1 : -1));
    start.current = null;
  };

  const project = ordered[active];
  const page = pageOf(project);

  return (
    <div ref={root} className="carousel" style={{ "--count": ordered.length } as CSSProperties}>
      <div className="carousel-pin">
        <p key={`name-${active}`} className="carousel-name" aria-hidden="true">{project.name ?? project.title}</p>
        <div className="carousel-stage" onPointerDown={(e) => { start.current = e.clientX; }} onPointerUp={up}>
          {ordered.map((p, i) => (
            <button key={p.title} type="button" ref={(el) => { cards.current[i] = el; }} className="carousel-card" style={{ "--o": i, "--a": i } as CSSProperties} aria-label={p.title} aria-current={i === active || undefined} onClick={() => { const to = pageOf(p); if (i === active && to) router.push(to); else go(i); }}>
              <Visual kind={p.visual} image={p.image} alt={p.title} />
            </button>
          ))}
        </div>
        <div key={active} className="carousel-info" aria-live="polite">
          <p className="carousel-tags">{!isPrototype(project) && !project.href && <span>UI Design</span>}{page && <Link href={page} className="button carousel-case">{project.href ? "View Design →" : "Case Study →"}</Link>}{project.category}</p>
          <h3>{project.title}</h3>
          {project.description && <p className="carousel-text">{project.description}</p>}
          {project.scope && <ul>{project.scope.map((s) => <li key={s}>{s}</li>)}</ul>}
        </div>
        <div className="carousel-controls">
          <button type="button" onClick={() => go(active - 1)} disabled={active === 0} aria-label="Previous project">←</button>
          <b>{two(active + 1)}</b>
          <span><i /></span>
          <b>{two(ordered.length)}</b>
          <button type="button" onClick={() => go(active + 1)} disabled={active === last} aria-label="Next project">→</button>
        </div>
      </div>
    </div>
  );
}
