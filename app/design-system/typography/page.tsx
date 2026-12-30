import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { text, textStyles, weights } from "../data";
import { Shell } from "../Shell";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = { title: "Typography system", description: "12 text styles with their Figma names, sizes and weights." };

export default function Page() {
  return (
    <Shell title="Typography system" intro={`12 text styles in ${text["font/family"]}, named as they are in Figma.`}>
        <section>
          <ul className="vars-styles" style={{ fontFamily: inter.style.fontFamily }}>
            {textStyles.map(([name, label, size, weight]) => (
              <li key={name}>
                <div><code>{name}</code><span>{size}px · {weights[weight]}</span></div>
                <p style={{ fontSize: size > 24 ? `min(${size}px, ${size / 8}vw + ${size / 2}px)` : size, fontWeight: weight }}>{label}</p>
              </li>
            ))}
          </ul>
        </section>
    </Shell>
  );
}
