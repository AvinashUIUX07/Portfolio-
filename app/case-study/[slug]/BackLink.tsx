"use client";

import type { MouseEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SPOT } from "../../spot";

export function BackLink() {
  const router = useRouter();
  // With a saved position the home page scrolls there itself, so the router must not jump first.
  const click = (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || !sessionStorage.getItem(SPOT)) return;
    e.preventDefault();
    router.push("/", { scroll: false });
  };
  return <Link href="/#projects" className="case-back" onClick={click}>← Back to projects</Link>;
}
