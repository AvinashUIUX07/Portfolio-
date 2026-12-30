import type { Metadata } from "next";
import { Contrast, Ramps } from "../../components/DesignSystem";
import "../../components/design-system.css";
import { Shell } from "../Shell";

const palettes = [
  { name: "Primary", use: "Brand and actions", base: "#2563eb" },
  { name: "Secondary", use: "Support accent", base: "#14b8a6" },
  { name: "Neutral", use: "Surfaces and text", base: "#6b7280" },
  { name: "Success", use: "Done and confirmed", base: "#16a34a" },
  { name: "Warning", use: "Needs attention", base: "#f59e0b" },
  { name: "Error", use: "Problems", base: "#dc2626" },
  { name: "Info", use: "Links and tips", base: "#0284c7" },
];

const pairs = [
  ["Primary text on background", "#111827", "#ffffff"],
  ["Secondary text on background", "#6b7280", "#ffffff"],
  ["White on primary", "#ffffff", "#2563eb"],
  ["Dark text on secondary", "#042f2e", "#14b8a6"],
  ["White on error", "#ffffff", "#dc2626"],
  ["Dark text on warning", "#111827", "#f59e0b"],
];

export const metadata: Metadata = { title: "Colour palettes", description: "Seven colour ramps from 50 to 900 with a contrast check." };

export default function Page() {
  return (
    <Shell title="Colour palettes" intro={"Seven ramps from 50 to 900. The 500 step is the base colour."}>
      <section>
        <Ramps palettes={palettes} />
      </section>

      <section>
        <h2>Contrast check</h2>
        <Contrast pairs={pairs} />
      </section>
    </Shell>
  );
}
