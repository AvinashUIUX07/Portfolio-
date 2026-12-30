"use client";

import Image from "next/image";
import { useState } from "react";
import type { Screen } from "../../caseStudies";

/** Plays the screens like a prototype. The bar's CSS animation is the timer, so hover pauses it and reduced motion stops it. */
export function Player({ screens, phone, name }: { screens: Screen[]; phone: boolean; name: string }) {
  const [at, setAt] = useState(0);
  const next = () => setAt((at + 1) % screens.length);

  return (
    <div className="player" data-phone={phone || undefined}>
      <button type="button" className="device" onClick={next} aria-label={`Show next ${name} screen`}>
        {screens.map((s, i) => (
          <Image key={s.image} src={s.image} alt={i === at ? `${name}: ${s.title}` : ""} width={phone ? 414 : 1100} height={phone ? 867 : 702} sizes={phone ? "260px" : "(max-width: 700px) 90vw, 480px"} priority={i === 0} data-state={i === at ? "on" : i < at ? "past" : "next"} />
        ))}
      </button>
      <div className="player-steps">
        {screens.map((s, i) => (
          <button key={s.image} type="button" onClick={() => setAt(i)} aria-current={i === at || undefined} aria-label={s.title}>
            {i === at && <i onAnimationEnd={next} />}
          </button>
        ))}
      </div>
      <p key={at} className="player-note"><b>{screens[at].title}</b>{screens[at].text}</p>
    </div>
  );
}
