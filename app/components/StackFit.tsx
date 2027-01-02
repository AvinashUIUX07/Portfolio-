"use client";

import { useEffect } from "react";

/** Gives each experience card its height, so a card taller than a phone screen scrolls fully into view before it sticks. */
export default function StackFit() {
  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (const { target } of entries) (target as HTMLElement).style.setProperty("--h", `${(target as HTMLElement).offsetHeight}px`);
    });
    document.querySelectorAll(".job").forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);
  return null;
}
