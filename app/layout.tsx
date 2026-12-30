import type { Metadata } from "next";
import { Archivo, Manrope } from "next/font/google";
import { InlineScript } from "./components/InlineScript";
import { profile } from "./content";
import "./globals.css";
import "./theme.css"; // Dark + lime theme. Delete this line to drop the colours.

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });
const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.role}`,
  description: profile.tagline,
};

// Runs before anything is shown: every visit starts on the first screen, even if the phone
// remembers an old position or the address ends in #projects.
const startAtTop = `history.scrollRestoration="manual";if(location.hash)history.replaceState(history.state,"",location.pathname+location.search);scrollTo(0,0)`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // Some browsers (Chrome on iPhone, extensions) add their own attributes to <html> before React loads.
    // This ignores that mismatch on this one tag only; everything inside is still checked.
    <html lang="en" className={`${manrope.variable} ${archivo.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <InlineScript html={startAtTop} />
        {children}
      </body>
    </html>
  );
}
