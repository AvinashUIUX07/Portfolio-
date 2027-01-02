"use client";

import type { FocusEvent, MouseEvent, PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { slugOf } from "../caseStudies";
import type { Project } from "../content";

// A project with its own page sets `href`; the others have a case study.
const pageOf = (p: Project) => p.href ?? `/case-study/${slugOf(p.name ?? p.title)}`;
const two = (n: number) => String(n).padStart(2, "0");
const ease = [0.22, 1, 0.36, 1] as const;
const rise = { hidden: { opacity: 0, y: 28 }, shown: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } };

/** A row of closed strips: the one under the pointer opens wide and closes again when the pointer leaves. On phones they are stacked and open on tap. */
export function ProjectGallery({ projects, open, onOpen, onVisit }: {
  projects: Project[]; open: number; onOpen: (i: number) => void; onVisit: () => void;
}) {
  // With everything closed (-1), next starts at the first project and previous at the last.
  const step = (by: 1 | -1) => onOpen(open < 0 ? (by > 0 ? 0 : projects.length - 1) : (open + by + projects.length) % projects.length);
  return (
    <div className="gallery">
      <motion.ul onPointerLeave={(e) => { if (e.pointerType === "mouse") onOpen(-1); }} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) onOpen(-1); }} initial="away" whileInView="here" viewport={{ once: true, amount: 0.2 }} transition={{ staggerChildren: 0.07 }}>
        {projects.map((p, i) => <Strip key={p.title} project={p} index={i} active={i === open} onOpen={onOpen} onVisit={onVisit} />)}
      </motion.ul>
      <div className="gallery-controls">
        <button type="button" onClick={() => step(-1)} aria-label="Previous project">←</button>
        <p aria-live="polite"><b>{open < 0 ? "–" : two(open + 1)}</b> / {two(projects.length)}</p>
        <button type="button" onClick={() => step(1)} aria-label="Next project">→</button>
      </div>
    </div>
  );
}

function Strip({ project, index, active, onOpen, onVisit }: {
  project: Project; index: number; active: boolean; onOpen: (i: number) => void; onVisit: () => void;
}) {
  const { name, title, category, scope, image, href } = project;
  // The first click on a closed strip opens it; a click on the open one goes to the project.
  const click = (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (active) return onVisit();
    e.preventDefault();
    onOpen(index);
  };
  const hover = (e: PointerEvent) => { if (e.pointerType === "mouse" && !active) onOpen(index); };
  const focus = (e: FocusEvent) => { if (e.target.matches(":focus-visible")) onOpen(index); };

  return (
    <motion.li data-open={active || undefined} variants={{ away: { opacity: 0, y: 80 }, here: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}>
      <Link href={pageOf(project)} onClick={click} onPointerMove={hover} onFocus={focus} aria-label={title}>
        <Image src={image} alt="" fill sizes="(max-width: 809px) 100vw, 800px" />
        <span className="strip-label" aria-hidden="true"><b>{two(index + 1)}</b>{name ?? title}</span>
        <AnimatePresence>
          {active && (
            <motion.span className="strip-info" initial="hidden" animate="shown" exit={{ opacity: 0, transition: { duration: 0.15 } }} transition={{ delayChildren: 0.2, staggerChildren: 0.07 }}>
              <motion.span className="strip-meta" variants={rise}><b>{name ?? title}</b>{category}</motion.span>
              <motion.span className="strip-title" variants={rise}>{title}</motion.span>
              {scope && <motion.span className="strip-scope" variants={rise}>{scope.slice(0, 3).map((s) => <i key={s}>{s}</i>)}</motion.span>}
              <motion.span className="strip-go" variants={rise}>{href ? "View design" : "Read case study"} →</motion.span>
            </motion.span>
          )}
        </AnimatePresence>
      </Link>
    </motion.li>
  );
}
