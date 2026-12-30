import type { Metadata } from "next";
import Link from "next/link";
import { DesignSystem } from "../components/DesignSystem";
import "../case-study/[slug]/case.css";

export const metadata: Metadata = { title: "Portfolio design system", description: "The colours, tokens, type and components used to build this portfolio." };

export default function Page() {
  return (
    <main className="case">
      <Link href="/#projects" className="case-back">← Back to projects</Link>
      <DesignSystem />
    </main>
  );
}
