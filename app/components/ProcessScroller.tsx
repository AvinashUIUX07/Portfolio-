"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { tools } from "../content";

type Step = { title: string; tools: string; text: string; points: string[] };

/**
 * The section stays pinned while vertical scrolling brings the cards in from the right.
 * Each card stops at the left edge and the next one slides over it.
 */
export function ProcessScroller({ title, intro, steps }: { title: string; intro: string; steps: Step[] }) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const dots = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = root.current, list = track.current;
    if (!box || !list) return;
    let raf = 0, distance = 0;

    const cards = [...list.children] as HTMLElement[];
    // How far each card travels before it reaches the left edge and stays there.
    const travel = (i: number) => cards[i].offsetLeft - cards[0].offsetLeft;

    const move = () => {
      raf = 0;
      const done = Math.min(Math.max(-box.getBoundingClientRect().top, 0), distance);
      cards.forEach((card, i) => {
        // How much of this card the next one has covered, from 0 to 1.
        const covered = i + 1 < cards.length ? Math.min(Math.max((done - travel(i)) / (travel(i + 1) - travel(i)), 0), 1) : 0;
        card.style.transform = `translate3d(${-Math.min(done, travel(i))}px, 0, 0) scale(${1 - covered * 0.06})`;
      });
      const now = cards.reduce((found, _, i) => (done >= travel(i) - cards[i].offsetWidth / 2 ? i : found), 0);
      dots.current?.childNodes.forEach((dot, i) => (dot as HTMLElement).toggleAttribute("data-on", i === now));
    };
    const measure = () => {
      // The section ends when the last card has reached the left edge.
      distance = travel(cards.length - 1);
      box.style.setProperty("--distance", `${distance}px`);
      move();
    };
    const schedule = () => { raf ||= requestAnimationFrame(move); };

    box.dataset.pinned = "true";
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    observer.observe(list);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
    };
  }, []);

  return (
    <div ref={root} className="process">
      <div className="process-pin">
        <h3>{title}</h3>
        <p>{intro}</p>
        <ol ref={track}>
          {steps.map((step, i) => (
            <li key={step.title}>
              <b aria-hidden="true">{String(i + 1).padStart(2, "0")}</b>
              <span>Step {i + 1} of {steps.length}</span>
              <h4>{step.title}</h4>
              <p>{step.text}</p>
              <ol>{step.points.map((point) => <li key={point}>{point}</li>)}</ol>
              <ul aria-label="Tools used">
                {step.tools.split(" · ").map((name) => {
                  const icon = tools.find((t) => t.name === name)?.icon;
                  return <li key={name}>{icon && <i><Image src={icon} alt="" width={20} height={20} unoptimized /></i>}{name}</li>;
                })}
              </ul>
            </li>
          ))}
        </ol>
        <div ref={dots} className="process-dots" aria-hidden="true">{steps.map((step) => <i key={step.title} />)}</div>
      </div>
    </div>
  );
}
