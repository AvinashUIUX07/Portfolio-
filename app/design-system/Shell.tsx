import type { ReactNode } from "react";
import Link from "next/link";
import "../case-study/[slug]/case.css";
import "./system.css";

export function Shell({ title, intro, children }: { title: string; intro: ReactNode; children: ReactNode }) {
  return (
    <main className="case">
      <Link href="/#projects" className="case-back">← Back to projects</Link>
      <div className="vars">
        <header>
          <h1>{title}</h1>
          <p>{intro}</p>
        </header>
        {children}
      </div>
    </main>
  );
}
