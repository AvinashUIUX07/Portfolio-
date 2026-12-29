"use client";

import Image from "next/image";
import type { PointerEvent } from "react";
import { profile } from "../content";

/** Framed photo that leans towards the mouse or finger. On touch screens it also sways by itself. */
export function TiltCard() {
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.currentTarget.dataset.held = "true";
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--ry", `${((e.clientX - box.left) / box.width - 0.5) * 18}deg`);
    e.currentTarget.style.setProperty("--rx", `${(0.5 - (e.clientY - box.top) / box.height) * 14}deg`);
  };
  const leave = (e: PointerEvent<HTMLDivElement>) => {
    delete e.currentTarget.dataset.held;
    e.currentTarget.style.removeProperty("--rx");
    e.currentTarget.style.removeProperty("--ry");
  };

  return (
    <div className="stage" onPointerDown={move} onPointerMove={move} onPointerUp={(e) => e.pointerType !== "mouse" && leave(e)} onPointerCancel={leave} onPointerLeave={leave}>
      <div className="card-3d">
        <i className="card-back" /><i className="card-back" />
        <figure className="card-front">
          <div className="card-label"><b>{profile.initials.split("").join("/")}</b><small>Visual<br />Creative</small></div>
          <div className="card-photo">{profile.portrait && <Image src={profile.portrait} alt={profile.name} fill loading="eager" sizes="(max-width: 1100px) 80vw, 380px" />}</div>
          <figcaption>{profile.name}</figcaption>
        </figure>
        <i className="ring" /><i className="ring" />
      </div>
      <p className="stage-hint" aria-hidden="true"><span className="hint-mouse">Move your pointer</span><span className="hint-touch">Touch &amp; drag</span><span>Interactive 3D</span></p>
    </div>
  );
}
