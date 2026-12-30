import type { Metadata } from "next";
import { modes } from "../data";
import { Components } from "./Components";
import { Shell } from "../Shell";

export const metadata: Metadata = { title: "Component library", description: "40 component sets in seven groups." };

export default function Page() {
  return (
    <Shell title="Component library" intro={"40 component sets in seven groups, built from the colour variables."}>
      <div style={modes[0].vars}><Components /></div>
    </Shell>
  );
}
