import "./design-system.css";

// The design system of this portfolio. The values match theme.css.
const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const toHex = (c: number[]) => `#${c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;

/** 500 is the base colour; lighter steps mix towards white, darker ones towards black. */
export const ramp = (base: string) => {
  const weights: Record<number, number> = { 50: 0.92, 100: 0.82, 200: 0.62, 300: 0.42, 400: 0.2, 500: 0, 600: -0.18, 700: -0.36, 800: -0.54, 900: -0.72 };
  return steps.map((step) => {
    const w = weights[step];
    return { step, hex: toHex(rgb(base).map((v) => (w >= 0 ? v + (255 - v) * w : v * (1 + w)))) };
  });
};

/** WCAG contrast ratio between two colours. */
export const contrast = (a: string, b: string) => {
  const light = (hex: string) => {
    const [r, g, bl] = rgb(hex).map((v) => (v / 255 <= 0.03928 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [hi, lo] = [light(a), light(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const palettes = [
  { name: "Lime", use: "Brand and actions", base: "#e6ff3d" },
  { name: "Neutral", use: "Surfaces and text", base: "#7c7e74" },
  { name: "Success", use: "Done and confirmed", base: "#3fbf6b" },
  { name: "Warning", use: "Needs attention", base: "#f0a626" },
  { name: "Error", use: "Problems", base: "#e5484d" },
  { name: "Info", use: "Links and tips", base: "#3b82f6" },
];

const tokens = [
  { group: "Background", items: [["bg-page", "#111210"], ["bg-panel", "#191a18"], ["bg-card", "#eeede4"]] },
  { group: "Text", items: [["text-primary", "#f4f4ef"], ["text-secondary", "#a9aaa3"], ["text-on-brand", "#111111"]] },
  { group: "Action", items: [["action-primary", "#e6ff3d"], ["border-default", "#2a2b29"], ["focus-ring", "#e6ff3d"]] },
];

const pairs = [
  ["Primary text on page", "#f4f4ef", "#111210"],
  ["Secondary text on page", "#a9aaa3", "#111210"],
  ["Secondary text on panel", "#a9aaa3", "#191a18"],
  ["Button text on lime", "#111111", "#e6ff3d"],
  ["Lime text on page", "#e6ff3d", "#111210"],
  ["Dark text on card", "#111111", "#eeede4"],
];

const type = [
  { name: "Display", font: "Archivo", size: 56, weight: 900 },
  { name: "Heading 1", font: "Archivo", size: 40, weight: 900 },
  { name: "Heading 2", font: "Archivo", size: 28, weight: 800 },
  { name: "Title", font: "Manrope", size: 22, weight: 700 },
  { name: "Body", font: "Manrope", size: 16, weight: 400 },
  { name: "Caption", font: "Manrope", size: 12, weight: 600 },
];

export function Ramps({ palettes }: { palettes: { name: string; use: string; base: string }[] }) {
  return palettes.map((p) => (
    <div key={p.name} className="ds-ramp">
      <div><b>{p.name}</b><span>{p.use}</span></div>
      <ul>
        {ramp(p.base).map(({ step, hex }) => (
          <li key={step} style={{ background: hex, color: contrast("#111111", hex) >= contrast("#ffffff", hex) ? "#111111" : "#ffffff" }}><b>{step}</b><span>{hex}</span></li>
        ))}
      </ul>
    </div>
  ));
}

export function Contrast({ pairs }: { pairs: string[][] }) {
  return (
    <ul className="ds-contrast">
      {pairs.map(([name, fg, bg]) => {
        const ratio = contrast(fg, bg);
        return (
          <li key={name}>
            <span className="ds-sample" style={{ color: fg, background: bg }}>Aa</span>
            <div><b>{name}</b><span>{ratio.toFixed(1)} : 1 · {ratio >= 7 ? "AAA" : ratio >= 4.5 ? "AA" : ratio >= 3 ? "Large text only" : "Fails"}</span></div>
          </li>
        );
      })}
    </ul>
  );
}

function Theme({ mode }: { mode: "dark" | "light" }) {
  return (
    <div className="ds-theme" data-mode={mode}>
      <b>{mode === "dark" ? "Dark theme" : "Light theme"}</b>
      <div className="ds-row">
        <button type="button" className="ds-btn">Primary</button>
        <button type="button" className="ds-btn outline">Secondary</button>
        <button type="button" className="ds-btn" disabled>Disabled</button>
      </div>
      <div className="ds-row">
        <span className="ds-chip on">Website</span>
        <span className="ds-chip">App</span>
        <span className="ds-chip">Wireframe</span>
      </div>
      <label>Email<input readOnly value="name@example.com" tabIndex={-1} /></label>
      <p className="ds-alert">Saved. Your changes are live.</p>
    </div>
  );
}

export function DesignSystem() {
  return (
    <div className="ds">
      <header>
        <h1>Portfolio Design System</h1>
        <p>The colours, tokens, type and components used to build this website.</p>
      </header>

      <section>
        <h4>Colour palettes</h4>
        <Ramps palettes={palettes} />
      </section>

      <section>
        <h4>Semantic tokens</h4>
        <div className="ds-cols">
          {tokens.map((t) => (
            <div key={t.group}>
              <b>{t.group}</b>
              {t.items.map(([name, hex]) => <p key={name}><i style={{ background: hex }} /><code>{name}</code><span>{hex}</span></p>)}
            </div>
          ))}
        </div>
      </section>

      <section>
        <h4>Contrast check</h4>
        <Contrast pairs={pairs} />
      </section>

      <section>
        <h4>Components and themes</h4>
        <div className="ds-themes"><Theme mode="dark" /><Theme mode="light" /></div>
      </section>

      <section>
        <h4>Typography</h4>
        <ul className="ds-type">
          {type.map((t) => (
            <li key={t.name}>
              <span><b>{t.name}</b>{t.font} · {t.size}px · {t.weight}</span>
              <p style={{ fontFamily: `var(--font-${t.font.toLowerCase()})`, fontSize: `min(${t.size}px, ${t.size / 5}vw + ${t.size / 3}px)`, fontWeight: t.weight }}>Design that reads clearly</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h4>Spacing and radius</h4>
        <div className="ds-scale">{[4, 8, 12, 16, 24, 32, 48, 64].map((n) => <figure key={n}><i style={{ width: n, height: n }} /><figcaption>{n}</figcaption></figure>)}</div>
        <div className="ds-scale radius">{[8, 14, 18, 24, 99].map((n) => <figure key={n}><i style={{ borderRadius: n }} /><figcaption>{n === 99 ? "Pill" : n}</figcaption></figure>)}</div>
      </section>
    </div>
  );
}
