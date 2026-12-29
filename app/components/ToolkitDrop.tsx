"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import type { Tool } from "../content";
import { Icon } from "./Icons";

type Ball = { x: number; y: number; vx: number; vy: number; turn: number; inside: boolean };

const filters = [
  { id: "all", label: "All", match: () => true },
  { id: "ai", label: "AI", match: (t: Tool) => !!t.ai },
  { id: "tools", label: "Tools", match: (t: Tool) => !t.ai },
];

/** Tools drop into a box as balls that bump into each other and can be picked up and thrown. */
export function ToolkitDrop({ tools }: { tools: Tool[] }) {
  const box = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLButtonElement | null)[]>([]);
  const balls = useRef<Ball[]>([]);
  const held = useRef<{ i: number; dx: number; dy: number } | null>(null);
  const [active, setActive] = useState(0);
  const [filter, setFilter] = useState(filters[0]);

  useEffect(() => {
    const area = box.current;
    if (!area || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; // stays a plain grid
    area.dataset.live = "true";
    let raf = 0;

    const tick = () => {
      const width = area.clientWidth, height = area.clientHeight;
      const size = els.current[0]?.offsetWidth ?? 0, r = size / 2;
      const all = balls.current;
      // Three small steps per frame keep the pile from sinking into itself.
      for (let step = 0; step < 3; step++) {
        all.forEach((b, i) => {
          if (held.current?.i === i) return;
          b.vy += 0.07;
          b.vx *= 0.998;
          b.x += b.vx / 3;
          b.y += b.vy / 3;
          b.turn += b.vx / r * 19;
          if (b.x < r) { b.x = r; b.vx = Math.abs(b.vx) * 0.7; }
          if (b.x > width - r) { b.x = width - r; b.vx = -Math.abs(b.vx) * 0.7; }
          if (b.y > height - r) { b.y = height - r; b.vy = -Math.abs(b.vy) * 0.55; b.vx *= 0.985; }
          if (b.y > r) b.inside = true;
          if (b.inside && b.y < r) { b.y = r; b.vy = Math.abs(b.vy) * 0.6; }
        });
        for (let i = 0; i < all.length; i++) {
          for (let j = i + 1; j < all.length; j++) {
            const a = all[i], b = all[j];
            const dx = b.x - a.x, dy = b.y - a.y, gap = Math.hypot(dx, dy);
            if (!gap || gap >= size) continue;
            const nx = dx / gap, ny = dy / gap;
            // The held ball does not move; the other one takes the whole push.
            const wa = held.current?.i === i ? 0 : held.current?.i === j ? 1 : 0.5;
            const overlap = size - gap;
            a.x -= nx * overlap * wa; a.y -= ny * overlap * wa;
            b.x += nx * overlap * (1 - wa); b.y += ny * overlap * (1 - wa);
            const closing = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
            if (closing < 0) {
              const push = closing * 1.5;
              a.vx += nx * push * wa; a.vy += ny * push * wa;
              b.vx -= nx * push * (1 - wa); b.vy -= ny * push * (1 - wa);
            }
          }
        }
      }
      all.forEach((b, i) => {
        const el = els.current[i];
        if (!el) return;
        el.style.transform = `translate3d(${b.x - r}px, ${b.y - r}px, 0)`;
        el.style.setProperty("--turn", `${Math.sin(b.turn / 57) * 25}deg`);
      });
      raf = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (!entry.isIntersecting) return;
      if (!balls.current.length) {
        const width = area.clientWidth;
        balls.current = tools.map((_, i) => ({ x: ((i * 0.618) % 1) * (width - 100) + 50, y: -80 - i * 70, vx: (i % 2 ? 1 : -1) * 1.5, vy: 0, turn: 0, inside: false }));
      }
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.3 });
    observer.observe(area);
    return () => { observer.disconnect(); cancelAnimationFrame(raf); };
  }, [tools]);

  const point = (e: PointerEvent) => {
    const rect = box.current!.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };
  const grab = (i: number) => (e: PointerEvent<HTMLButtonElement>) => {
    setActive(i);
    const b = balls.current[i];
    if (!b) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = point(e);
    held.current = { i, dx: b.x - p.x, dy: b.y - p.y };
    b.vx = b.vy = 0;
  };
  const drag = (e: PointerEvent) => {
    const h = held.current;
    if (!h) return;
    const b = balls.current[h.i], p = point(e);
    const x = p.x + h.dx, y = p.y + h.dy;
    // The last movement becomes the speed it is thrown with.
    b.vx = Math.max(Math.min(x - b.x, 22), -22);
    b.vy = Math.max(Math.min(y - b.y, 22), -22);
    b.x = x; b.y = y;
  };
  const drop = () => { held.current = null; };

  const toss = (match: (t: Tool) => boolean) => balls.current.forEach((b, i) => {
    if (!match(tools[i])) return;
    b.vy = -7 - Math.random() * 6;
    b.vx = (Math.random() - 0.5) * 12;
  });

  const tool = tools[active];

  return (
    <div id="toolkit" className="drop">
      <h3>My toolkit <span>— grab a tool and throw it.</span></h3>
      <div className="drop-bar">
        <div className="toolkit-menu" role="group" aria-label="Show tools">
          {filters.map((f) => (
            <button key={f.id} type="button" aria-pressed={f.id === filter.id} onClick={() => { setFilter(f); setActive(tools.findIndex(f.match)); toss(f.match); }}>{f.label} <b>{tools.filter(f.match).length}</b></button>
          ))}
        </div>
        <button type="button" className="button drop-shake" onClick={() => toss(() => true)}>Shake ↻</button>
      </div>
      <div ref={box} className="drop-box">
        <p key={tool.name} className="drop-note" aria-live="polite"><strong>{tool.name}</strong><span>{tool.text}</span></p>
        {tools.map((t, i) => (
          <button key={t.name} type="button" ref={(el) => { els.current[i] = el; }} className="drop-ball" aria-label={t.name} aria-current={i === active || undefined} data-dim={!filter.match(t) || undefined} data-ai={t.ai || undefined} onPointerDown={grab(i)} onPointerMove={drag} onPointerUp={drop} onPointerCancel={drop} onClick={() => setActive(i)}>
            <span>{t.icon ? <Image src={t.icon} alt="" width={48} height={48} unoptimized draggable={false} /> : <Icon name="star" />}<small>{t.name}</small></span>
          </button>
        ))}
      </div>
    </div>
  );
}
