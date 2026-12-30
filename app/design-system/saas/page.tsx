import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Contrast, Ramps } from "../../components/DesignSystem";
import "../../components/design-system.css";
import { Avatar, Badge, Bars, Btn, Cards, Feedback, Forms, Icon, Input, Inputs, Menu, Navigation, Others, Progress, Set, V, cap } from "../components/Components";
import "../components/components.css";
import { all, booleans, modes, numberCount, strings, total } from "../data";
import { Shell } from "../Shell";
import { iconGroups } from "./icons";
import "./saas.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = { title: "SaaS Dashboard Design System", description: "Foundations, variables, components, patterns, templates and documentation on one page." };

const sections = ["Cover", "Foundations", "Variables", "Buttons", "Forms", "Navigation", "Cards", "Feedback", "Icons", "Data display", "Responsive", "Patterns", "Templates", "Accessibility", "Documentation"];
const id = (name: string) => name.toLowerCase().replace(/ /g, "-");

function Part({ n, children }: { n: number; children: ReactNode }) {
  return (
    <section id={id(sections[n])}>
      <h2 className="vars-type"><small>{String(n).padStart(2, "0")}</small> {sections[n]}</h2>
      {children}
    </section>
  );
}
/** A light panel that the specimens sit on, using the Light mode variables. */
const Lib = ({ children }: { children: ReactNode }) => <div className="lib" style={modes[0].vars}>{children}</div>;
const Sub = ({ children }: { children: ReactNode }) => <h3 className="saas-sub">{children}</h3>;
const Chips = ({ items }: { items: string[] }) => <ul className="saas-chips">{items.map((i) => <li key={i}>{i}</li>)}</ul>;

// 01 Foundations
const palettes = [
  { name: "Primary", use: "Primary/50 to 900", base: "#2563eb" },
  { name: "Secondary", use: "Secondary/50 to 900", base: "#14b8a6" },
];
type Swatch = [string, string];
const colourSets: [string, Swatch[]][] = [
  ["Neutral", [["Gray/0", "#ffffff"], ["Gray/50", "#f9fafb"], ["Gray/100", "#f3f4f6"], ["Gray/200", "#e5e7eb"], ["Gray/300", "#d1d5db"], ["Gray/400", "#9ca3af"], ["Gray/500", "#6b7280"], ["Gray/600", "#4b5563"], ["Gray/700", "#374151"], ["Gray/800", "#1f2937"], ["Gray/900", "#111827"], ["Gray/950", "#030712"]]],
  ["Semantic", [["Success/Light", "#dcfce7"], ["Success/Default", "#16a34a"], ["Success/Dark", "#166534"], ["Error/Light", "#fee2e2"], ["Error/Default", "#dc2626"], ["Error/Dark", "#991b1b"], ["Warning/Light", "#fef3c7"], ["Warning/Default", "#f59e0b"], ["Warning/Dark", "#92400e"], ["Info/Light", "#e0f2fe"], ["Info/Default", "#0284c7"], ["Info/Dark", "#075985"]]],
  ["Background", [["Background/Primary", "#ffffff"], ["Background/Secondary", "#f9fafb"], ["Background/Tertiary", "#f3f4f6"], ["Background/Inverse", "#111827"], ["Background/Disabled", "#e5e7eb"]]],
  ["Text", [["Text/Primary", "#111827"], ["Text/Secondary", "#6b7280"], ["Text/Tertiary", "#9ca3af"], ["Text/Inverse", "#ffffff"], ["Text/Disabled", "#d1d5db"], ["Text/Link", "#2563eb"]]],
  ["Border", [["Border/Default", "#d1d5db"], ["Border/Strong", "#9ca3af"], ["Border/Subtle", "#e5e7eb"], ["Border/Focus", "#2563eb"], ["Border/Error", "#dc2626"]]],
];
const weights: Record<number, string> = { 400: "Regular", 500: "Medium", 600: "Semibold", 700: "Bold" };
// name, size, weight, line height, letter spacing in em
const type: [string, number, number, number, number][] = [
  ["Display/48", 48, 700, 56, -0.02], ["Display/40", 40, 700, 48, -0.02],
  ["Heading/H1", 40, 700, 48, -0.01], ["Heading/H2", 32, 600, 40, -0.01], ["Heading/H3", 24, 600, 32, 0], ["Heading/H4", 20, 600, 28, 0], ["Heading/H5", 18, 500, 26, 0], ["Heading/H6", 16, 500, 24, 0],
  ["Body/Large", 18, 400, 28, 0], ["Body/Default", 16, 400, 24, 0], ["Body/Small", 14, 400, 20, 0], ["Body/ExtraSmall", 12, 400, 16, 0],
  ["Label/Large", 14, 500, 20, 0], ["Label/Default", 12, 500, 16, 0], ["Label/Small", 11, 500, 16, 0.02],
  ["Button/Large", 16, 600, 24, 0], ["Button/Medium", 14, 600, 20, 0], ["Button/Small", 12, 600, 16, 0],
];
const spacing = [0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24];
const radii: Swatch[] = [["None", "0px"], ["XS", "2px"], ["SM", "4px"], ["MD", "8px"], ["LG", "12px"], ["XL", "16px"], ["2XL", "24px"], ["Full", "999px"]];
const shadows: Swatch[] = [["XS", "0 1px 2px #1118270d"], ["SM", "0 1px 3px #1118271a"], ["MD", "0 4px 8px #1118271f"], ["LG", "0 10px 18px #11182724"], ["XL", "0 18px 30px #11182729"], ["2XL", "0 26px 50px #11182740"], ["Inner", "inset 0 2px 5px #11182724"]];
const grids: [string, number, number, number, number][] = [["Desktop", 1440, 12, 80, 24], ["Tablet", 768, 8, 32, 20], ["Mobile", 375, 4, 16, 16]];

// 03 Buttons
const buttonTypes = ["primary", "secondary", "tertiary", "outline", "ghost", "danger", "link"];
const buttonSizes: Swatch[] = [["xs", "Extra small"], ["sm", "Small"], ["md", "Medium"], ["lg", "Large"], ["xl", "Extra large"]];
const buttonStates = ["default", "hover", "pressed", "focused", "disabled", "loading"];

// 09 Charts
const points = "4,62 30,46 56,52 82,26 108,38 134,14 156,24";
const Chart = ({ kind }: { kind: string }) => (
  <svg className="chart" viewBox="0 0 160 80" role="img" aria-label={`${kind} chart`}>
    {kind === "Bar" && [30, 52, 40, 66, 48, 72].map((h, i) => <rect key={i} x={8 + i * 25} y={76 - h} width="16" height={h} rx="3" />)}
    {kind === "Line" && <polyline points={points} />}
    {kind === "Area" && <><path className="area" d={`M4 78L${points.replace(/ /g, "L")}L156 78Z`} /><polyline points={points} /></>}
    {kind === "Pie" && <g transform="translate(80 40)"><circle r="36" className="track-fill" /><path d="M0 0V-36A36 36 0 0 1 21 29Z" /><path className="alt" d="M0 0L21 29A36 36 0 0 1-36 0Z" /></g>}
    {(kind === "Donut" || kind === "Progress") && <g transform="translate(80 40) rotate(-90)"><circle r="30" className="dnt" /><circle r="30" className="dnt on" pathLength="100" strokeDasharray={kind === "Donut" ? "62 100" : "78 100"} /></g>}
    {kind === "Progress" && <text x="80" y="45" textAnchor="middle">78%</text>}
  </svg>
);

/** A small drawing of a screen, built from blocks. */
function Screen({ kind, device = "desktop", title }: { kind: string; device?: string; title: string }) {
  const side = device === "desktop" && kind !== "auth";
  return (
    <figure className="screen" data-device={device}>
      <div className="screen-frame">
        {side && <aside><i /><i /><i /><i /></aside>}
        <div className="screen-main" data-kind={kind}>
          {kind === "auth" ? (
            <div className="screen-box"><b>{title}</b><i className="input" />{title !== "OTP verification" ? <i className="input" /> : <span className="otp"><i /><i /><i /><i /></span>}<i className="cta" /></div>
          ) : (
            <>
              <b>{title}</b>
              {(kind === "dash" || kind === "analytics") && <><div className="screen-stats"><i /><i />{device === "desktop" && <i />}</div>{kind === "analytics" ? <Bars values={[40, 62, 48, 80, 56, 90, 70]} on={5} /> : <i className="panel" />}<i className="row" /><i className="row" /></>}
              {kind === "table" && [0, 1, 2, 3, 4].map((i) => <i key={i} className="row" />)}
              {kind === "form" && <><i className="input" /><i className="input" /><i className="input" /><i className="cta" /></>}
              {kind === "profile" && <><i className="round" /><i className="row" /><i className="input" /><i className="input" /></>}
              {kind === "nav" && <><i className="row" /><i className="row" /><i className="row" /><i className="row" /></>}
            </>
          )}
          {device === "mobile" && kind !== "auth" && <div className="screen-tabs"><i /><i /><i /><i /></div>}
        </div>
      </div>
      <figcaption>{title}</figcaption>
    </figure>
  );
}

const docs: { name: string; purpose: string; structure: string; props: string; variants: string; sizes: string; states: string; usage: string; dos: string; donts: string; a11y: string; handoff: string }[] = [
  { name: "Button", purpose: "Starts an action.", structure: "Container, leading icon, label, trailing icon", props: "Label, size, variant, state, leading icon, trailing icon, icon only, full width", variants: "Primary, secondary, tertiary, outline, ghost, destructive, link", sizes: "24, 32, 40, 48, 56px high", states: "Default, hover, pressed, focused, disabled, loading", usage: "One primary button in each view.", dos: "Start the label with a verb.", donts: "Do not use two primary buttons side by side.", a11y: "Visible focus ring. Name icon-only buttons.", handoff: "radius/md, spacing/4 sides, Button/Medium, color/primary" },
  { name: "Input field", purpose: "Collects one short value.", structure: "Label, box, icons, helper or error text", props: "Label, placeholder, helper, error, icons, required, counter", variants: "Text, email, password, number, search, phone, URL", sizes: "32, 40, 48px high", states: "Default, hover, focused, filled, error, success, disabled, read only", usage: "Keep the label above the box.", dos: "Say how to fix an error.", donts: "Do not use a placeholder as the label.", a11y: "Link the label and error to the input.", handoff: "radius/md, spacing/3 sides, Body/Small, color/border" },
  { name: "Selection controls", purpose: "Picks one or more options.", structure: "Control and label", props: "Label, checked, disabled, error", variants: "Checkbox, radio, toggle, select, multi select, autocomplete", sizes: "18px control, 40px select", states: "Unchecked, checked, error, disabled", usage: "Radio for one choice, checkbox for many.", dos: "Make the label clickable.", donts: "Do not use a toggle for a choice that needs saving.", a11y: "Arrow keys move between radios.", handoff: "radius/sm, spacing/2 gap, color/primary" },
  { name: "Navbar and sidebar", purpose: "Moves between areas.", structure: "Brand, items, actions", props: "Active item, collapsed, sticky", variants: "Desktop, tablet, mobile, sticky, transparent", sizes: "64px navbar, 240 or 72px sidebar", states: "Default, hover, active, disabled", usage: "Keep the order the same on every page.", dos: "Mark the current page.", donts: "Do not hide main items on desktop.", a11y: "Use a nav landmark and a skip link.", handoff: "spacing/4, color/surface, navigation/collapsed" },
  { name: "Card", purpose: "Groups one topic.", structure: "Header, title, description, content, footer", props: "Image, icon, action button", variants: "Default, outlined, elevated, interactive", sizes: "Fill the column, 16 or 24px padding", states: "Default, hover, focused", usage: "Same padding across a row.", dos: "Give one main action.", donts: "Do not put cards inside cards.", a11y: "A clickable card is one link with a clear name.", handoff: "radius/lg, spacing/4, Shadow/SM" },
  { name: "Modal and dialog", purpose: "Asks for a decision or a short task.", structure: "Overlay, title, body, actions", props: "Title, message, primary action, cancel", variants: "Modal, dialog, confirmation", sizes: "400, 560, 720px wide", states: "Open, closed, loading", usage: "Only when the page must wait.", dos: "Name the action on the button.", donts: "Do not stack modals.", a11y: "Trap focus, close with Escape, return focus.", handoff: "radius/xl, Shadow/2XL, color/overlay" },
  { name: "Table", purpose: "Compares many records.", structure: "Header, rows, cells, pagination", props: "Sortable, selectable, striped", variants: "Basic, data, sortable, selectable", sizes: "40 or 48px rows", states: "Default, hover, selected, empty, loading", usage: "Align numbers to the right.", dos: "Keep the header visible.", donts: "Do not center long text.", a11y: "Use header cells and announce the sort order.", handoff: "Body/Small, color/border-subtle" },
];

export default function Page() {
  return (
    <Shell title="SaaS Dashboard Design System" intro="Foundations, variables, components, patterns, templates and documentation. Version 1.0.">
      <nav className="saas-toc" aria-label="Sections">{sections.map((s, i) => <a key={s} href={`#${id(s)}`}>{String(i).padStart(2, "0")} {s}</a>)}</nav>

      <section id="cover">
        <div className="saas-cover">
          <div>
            <small>Design system · v1.0</small>
            <h2>SaaS Dashboard<br />Design System</h2>
            <p>A reusable, responsive system for SaaS dashboards and web apps, built with atomic and component-based design.</p>
            <dl>
              <dt>Designer</dt><dd>Avinash Nalawade</dd>
              <dt>Updated</dt><dd>30 December 2026</dd>
              <dt>Font</dt><dd>Inter</dd>
              <dt>Platforms</dt><dd>Desktop, tablet, mobile</dd>
            </dl>
          </div>
          <div className="saas-art" aria-hidden="true">
            <b style={{ fontFamily: inter.style.fontFamily }}>Aa</b>
            <i style={{ background: "#2563eb" }}><span>#2563EB</span></i>
            <i style={{ background: "#14b8a6" }}><span>#14B8A6</span></i>
          </div>
        </div>
      </section>

      <Part n={1}>
        <Sub>1.1 Colour system</Sub>
        <Ramps palettes={palettes} />
        {colourSets.map(([name, items]) => (
          <div key={name}>
            <h4 className="saas-label">{name}</h4>
            <div className="saas-swatches">{items.map(([n, v]) => <figure key={n}><i style={{ background: v }} /><figcaption><b>{n}</b>{v}</figcaption></figure>)}</div>
          </div>
        ))}

        <Sub>1.2 Typography</Sub>
        <ul className="saas-type" style={{ fontFamily: inter.style.fontFamily }}>
          {type.map(([name, size, weight, line, tracking]) => (
            <li key={name}>
              <div><code>{name}</code><span>{size}/{line}px · {weights[weight]} · {tracking}em</span></div>
              <p style={{ fontSize: size > 24 ? `min(${size}px, ${size / 8}vw + ${size / 2}px)` : size, fontWeight: weight, letterSpacing: `${tracking}em`, lineHeight: `${line / size}` }}>Design that scales</p>
            </li>
          ))}
        </ul>
        <p className="vars-note">Each text style sets font family, size, weight, line height and letter spacing. Alignment is left and decoration is none, except links, which are underlined.</p>

        <Sub>1.3 Spacing (4px base)</Sub>
        <div className="saas-scale">{spacing.map((n) => <figure key={n}><i style={{ width: n * 4, height: 28 }} /><figcaption>spacing/{n}<br />{n * 4}px</figcaption></figure>)}</div>

        <Sub>1.4 Border radius</Sub>
        <div className="saas-scale">{radii.map(([n, v]) => <figure key={n}><i className="box" style={{ borderRadius: v }} /><figcaption>{n}<br />{v}</figcaption></figure>)}</div>

        <Sub>1.5 Shadows</Sub>
        <div className="saas-shadows">{shadows.map(([n, v]) => <figure key={n}><i style={{ boxShadow: v }} /><figcaption>Shadow/{n}</figcaption></figure>)}</div>

        <Sub>1.6 Grid system</Sub>
        <div className="saas-grids">
          {grids.map(([name, width, columns, margin, gutter]) => (
            <figure key={name} style={{ "--w": width } as CSSProperties}>
              <div style={{ padding: `8px ${(margin / width) * 100}%`, gap: `${(gutter / width) * 100}%`, gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>{Array.from({ length: columns }, (_, i) => <i key={i} />)}</div>
              <figcaption><b>{name}</b> {width}px · {columns} columns · margin {margin} · gutter {gutter}</figcaption>
            </figure>
          ))}
        </div>
      </Part>

      <Part n={2}>
        <div className="saas-facts">
          {([["Colour", all.length, "Primitive and semantic: primary, secondary, neutral, feedback, background, text, border"], ["Number", numberCount, "Spacing, padding, margin, radius, icon size, component height, container width"], ["String", strings.length, "Font family, heading and body font, app and brand name, button labels"], ["Boolean", booleans.length, "Dark mode, disabled, loading, collapsed, banner and tooltip visibility"], ["Modes", 2, "Light and Dark"]] as const).map(([n, count, text]) => <div key={n}><strong>{count}</strong><b>{n}</b><p>{text}</p></div>)}
        </div>
        <p className="vars-note">{total} variables in all. Every name and value is on the <a href="/design-system/variables">Figma variables page</a>, and both modes are on the <a href="/design-system/modes">modes page</a>.</p>
      </Part>

      <Part n={3}>
        <Lib>
          <Set name="Button: type and state" count={buttonTypes.length * buttonStates.length} wide>
            <div className="matrix six">
              <b />{buttonStates.map((s) => <b key={s}>{cap(s)}</b>)}
              {buttonTypes.map((t) => [<b key={t}>{t === "danger" ? "Destructive" : cap(t)}</b>, ...buttonStates.map((s) => <span key={t + s}><Btn type={t} state={s} /></span>)])}
            </div>
          </Set>
          <Set name="Button: sizes" count={buttonSizes.length}>{buttonSizes.map(([size, label]) => <V key={size} label={label}><Btn size={size} /></V>)}</Set>
          <Set name="Button: properties" count={5}>
            <V label="Leading icon"><Btn><Icon name="plus" />Button</Btn></V>
            <V label="Trailing icon"><Btn>Button<Icon name="arrow" /></Btn></V>
            <V label="Icon only"><Btn><Icon name="plus" /></Btn></V>
            <V label="Label"><Btn>Get Started</Btn></V>
            <div className="full"><Btn>Full width</Btn></div>
          </Set>
        </Lib>
      </Part>

      <Part n={4}>
        <Lib>
          <Inputs />
          <Set name="Input types" count={7} wide>
            <div className="grid3">
              <Input label="Text" placeholder="Full name" /><Input label="Email" lead="mail" placeholder="name@example.com" /><Input label="Password" value="••••••••" />
              <Input label="Number" value="24" trail="down" /><Input label="Search" lead="search" placeholder="Search" /><Input label="Phone" placeholder="+91 00000 00000" />
              <Input label="URL" placeholder="https://" />
            </div>
          </Set>
          <Set name="More states and properties" count={4} wide>
            <div className="grid3">
              <Input label="Hover" state="hover" placeholder="Enter text" /><Input label="Read only" state="readonly" value="INV-2041" /><Input label="Required *" helper="12 / 80 characters" value="Project name" />
            </div>
          </Set>
          <Forms />
          <Set name="Multi select" count={2}><div className="f"><label>Skills</label><div className="f-box"><Badge>Design ×</Badge><Badge>Research ×</Badge></div></div><Menu items={[["check", "Design"], ["check", "Research"], [null, "Writing"]]} /></Set>
          <Set name="Autocomplete" count={2}><div><Input label="City" state="focused" value="Pu" /><Menu items={[[null, "Pune"], [null, "Puducherry"]]} /></div></Set>
          <Set name="Time picker" count={2}><Input label="Closed" placeholder="HH : MM" trail="down" /><div><Input label="Open" state="focused" value="10 : 30" /><Menu items={[[null, "10 : 30"], [null, "11 : 00"], [null, "11 : 30"]]} /></div></Set>
          <Set name="Range slider" count={2}><div className="slider"><i style={{ left: 0, width: "60%" }} /><b style={{ left: "60%" }} /></div><div className="slider"><i style={{ left: "25%", width: "50%" }} /><b style={{ left: "25%" }} /><b style={{ left: "75%" }} /></div></Set>
          <Set name="Form label" count={3}><span className="flabel">Email</span><span className="flabel">Email <em>*</em></span><span className="flabel">Email <small>(optional)</small></span></Set>
          <Set name="Form validation" count={3}><p className="alert" data-tone="error">Fix 2 fields to continue.</p><p className="alert" data-tone="success">All fields look good.</p><p className="alert" data-tone="warning">This email is already in use.</p></Set>
        </Lib>
      </Part>

      <Part n={5}>
        <Lib>
          <Navigation />
          <Set name="Responsive navbar" count={5} wide>
            <div className="navbar"><b>Desktop</b><span>Home</span><span>Reports</span><span>Team</span><Avatar size={28} /></div>
            <div className="navbar narrow"><b>Tablet</b><span>Home</span><Icon name="search" /><Icon name="bell" /></div>
            <div className="navbar phone"><b>Mobile</b><Icon name="search" /><span className="burger"><i /><i /><i /></span></div>
            <div className="navbar sticky"><b>Sticky</b><span>Stays on top while scrolling</span></div>
            <div className="navbar clear"><b>Transparent</b><span>Sits over an image</span></div>
          </Set>
          <Set name="Context menu" count={2}><Menu items={[["plus", "Open"], ["upload", "Share"], ["trash", "Delete", true]]} /><Menu items={[[null, "Cut"], [null, "Copy"], [null, "Paste"]]} /></Set>
          <Set name="Bottom navigation" count={2}>{[0, 1].map((n) => <div key={n} className="bottom">{(["home", "search", "bell", "user"] as const).map((icon, i) => <span key={icon} data-on={i === n || undefined}><Icon name={icon} />{["Home", "Search", "Alerts", "Me"][i]}</span>)}</div>)}</Set>
          <Set name="Step navigation" count={2} wide><div className="line between full"><Btn type="outline" size="sm">Back</Btn><span>Step 2 of 4</span><Btn size="sm">Next</Btn></div><div className="steps"><i data-on /><i data-on /><i /><i /></div></Set>
        </Lib>
      </Part>

      <Part n={6}>
        <Lib>
          <Cards />
          <Set name="Card styles" count={4} wide>
            {([["Default", ""], ["Outlined", "outlined"], ["Elevated", "elevated"], ["Interactive", "interactive"]] as const).map(([n, kind]) => <div key={n} className="card" data-kind={kind}><b>{n}</b><p>Header, content and footer.</p></div>)}
          </Set>
          <Set name="Dashboard cards" count={5} wide>
            <div className="card"><p>Statistics</p><strong>1,284</strong><Badge tone="success">+12% vs last month</Badge></div>
            <div className="card"><p>Analytics</p><strong>15.4k</strong><Bars values={[40, 55, 35, 70, 92, 60]} /></div>
            <div className="card"><p>Revenue</p><strong>$48,210</strong><Progress value={72} /></div>
            <div className="card"><p>Users</p><strong>8,902</strong><div className="group"><Avatar text="AR" size={26} /><Avatar text="KM" size={26} tone={1} /><Avatar text="SN" size={26} tone={2} /></div></div>
            <div className="card"><p>Performance</p><strong>98.2%</strong><Progress value={98} tone="success" /></div>
          </Set>
          <Set name="Content cards" count={3} wide>
            <div className="card"><span className="dot"><Icon name="gear" /></span><b>Feature</b><p>Automate weekly reports.</p></div>
            <div className="card"><p>&ldquo;Sample quote from a customer goes here.&rdquo;</p><div className="line"><Avatar text="NA" size={28} /><b>Name, role</b></div></div>
            <div className="card"><b>Activity</b><p>Asha added a file · 2h<br />Kabir closed a task · 5h<br />Sana left a comment · 1d</p></div>
          </Set>
        </Lib>
      </Part>

      <Part n={7}>
        <Lib>
          <Feedback />
          <Set name="Notification" count={4} wide>{([["check", "Success", "Report exported."], ["x", "Error", "Payment failed."], ["bell", "Warning", "Trial ends soon."], ["mail", "Info", "New comment on your task."]] as const).map(([icon, n, m]) => <div key={n} className="card row"><span className="dot" data-tone={n.toLowerCase()}><Icon name={icon} /></span><div><b>{n}</b><p>{m}</p></div></div>)}</Set>
          <Set name="Dialog and confirmation" count={2}><div className="modal"><b>Rename project</b><Input value="Dashboard v2" /><div className="line"><Btn size="sm" type="ghost">Cancel</Btn><Btn size="sm">Save</Btn></div></div><div className="modal"><b>Sign out?</b><p>You can sign in again any time.</p><div className="line"><Btn size="sm" type="ghost">Stay</Btn><Btn size="sm">Sign out</Btn></div></div></Set>
          <Set name="Popover" count={2}><div className="pop"><b>Filters</b><p>Show only open tasks.</p><Btn size="sm">Apply</Btn></div></Set>
          <Set name="Circular progress" count={3}>{[25, 60, 90].map((v) => <span key={v} className="ring-pg" style={{ "--v": v } as CSSProperties}><i>{v}%</i></span>)}</Set>
          <Set name="Error and success state" count={2}><div className="empty"><span className="dot" data-tone="error"><Icon name="x" /></span><b>Could not load</b><Btn size="sm">Try again</Btn></div><div className="empty"><span className="dot" data-tone="success"><Icon name="check" /></span><b>Payment received</b><Btn size="sm">Done</Btn></div></Set>
        </Lib>
      </Part>

      <Part n={8}>
        {iconGroups.map(([group, icons]) => (
          <div key={group}>
            <h4 className="saas-label">{group}</h4>
            <ul className="saas-icons">{icons.map(([name, d]) => <li key={name}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>{name}</li>)}</ul>
          </div>
        ))}
        <h4 className="saas-label">Sizes</h4>
        <div className="saas-sizes">{[16, 20, 24, 32].map((n) => <figure key={n}><svg viewBox="0 0 24 24" style={{ width: n, height: n }} aria-hidden="true"><path d={iconGroups[0][1][0][1]} /></svg><figcaption>{n}px</figcaption></figure>)}</div>
      </Part>

      <Part n={9}>
        <Lib>
          <Others />
          <Set name="Sortable and paged data table" count={2} wide>
            <table className="tbl">
              <thead><tr><th>Invoice ↑</th><th>Customer</th><th>Amount ↕</th><th>Status</th></tr></thead>
              <tbody>{[["INV-2039", "Asha Rao", "$420", "success", "Paid"], ["INV-2040", "Kabir Mehta", "$180", "warning", "Due"], ["INV-2041", "Sana Noor", "$960", "error", "Late"]].map(([a, b, c, t, s]) => <tr key={a}><td>{a}</td><td>{b}</td><td>{c}</td><td><Badge tone={t}>{s}</Badge></td></tr>)}</tbody>
            </table>
            <div className="line between full"><span>1–3 of 48</span><div className="line"><Btn size="sm" type="outline">Previous</Btn><Btn size="sm" type="outline">Next</Btn></div></div>
          </Set>
          <Set name="Badges" count={7}>{[["primary", "Primary"], ["secondary", "Secondary"], ["success", "Success"], ["error", "Error"], ["warning", "Warning"], ["info", "Info"], ["neutral", "Neutral"]].map(([t, n]) => <Badge key={t} tone={t}>{n}</Badge>)}</Set>
          <Set name="Avatar status" count={2}><V label="Online"><span className="status" data-on><Avatar size={44} /></span></V><V label="Offline"><span className="status"><Avatar size={44} tone={1} /></span></V></Set>
          <Set name="Charts" count={6} wide>{["Bar", "Line", "Pie", "Donut", "Area", "Progress"].map((k) => <V key={k} label={k}><Chart kind={k} /></V>)}</Set>
        </Lib>
      </Part>

      <Part n={10}>
        <Sub>Breakpoints</Sub>
        <Chips items={["Mobile 375px", "Tablet 768px", "Desktop 1024px", "Large desktop 1440px"]} />
        <Sub>Responsive components</Sub>
        <Lib>
          <div className="set" data-wide>
            <div className="screens">
              <Screen kind="dash" title="Desktop: sidebar, 3 cards" />
              <Screen kind="dash" device="tablet" title="Tablet: 2 cards" />
              <Screen kind="dash" device="mobile" title="Mobile: bottom navigation" />
            </div>
          </div>
        </Lib>
        <p className="vars-note">Navbar, sidebar, cards, forms, tables, modals and footer follow these rules. On small screens the sidebar becomes bottom navigation, tables scroll sideways and modals fill the width.</p>
        <Sub>Layout rules</Sub>
        <Chips items={["Auto layout", "Hug contents", "Fill container", "Fixed width", "Min width", "Max width", "Flexible layout", "Component resizing"]} />
      </Part>

      <Part n={11}>
        <Lib>
          <div className="set" data-wide><h4>Authentication</h4><div className="screens">{["Log in", "Sign up", "Forgot password", "Reset password", "OTP verification"].map((t) => <Screen key={t} kind="auth" title={t} />)}</div></div>
          <div className="set" data-wide><h4>Dashboard</h4><div className="screens">{([["dash", "Header and sidebar"], ["dash", "Statistics"], ["analytics", "Analytics"], ["nav", "Recent activity"], ["table", "Data table"]] as const).map(([k, t]) => <Screen key={t} kind={k} title={t} />)}</div></div>
          <div className="set" data-wide><h4>Forms</h4><div className="screens">{["Contact", "Registration", "Multi step", "Profile", "Settings"].map((t) => <Screen key={t} kind="form" title={t} />)}</div></div>
        </Lib>
        <Sub>Interaction patterns</Sub>
        <Chips items={["Modal: open, trap focus, close", "Dropdown: open, choose, close", "Tabs: switch without reload", "Accordion: expand one section", "Validation: check on leaving a field", "Search: type, suggest, show results"]} />
      </Part>

      <Part n={12}>
        <Lib>
          <div className="set" data-wide><h4>Desktop</h4><div className="screens">{([["dash", "Admin dashboard"], ["analytics", "Analytics dashboard"], ["table", "User management"], ["form", "Settings"], ["profile", "Profile"], ["auth", "Log in"]] as const).map(([k, t]) => <Screen key={t} kind={k} title={t} />)}</div></div>
          <div className="set" data-wide><h4>Tablet</h4><div className="screens">{([["dash", "Tablet dashboard"], ["nav", "Tablet navigation"], ["form", "Tablet forms"]] as const).map(([k, t]) => <Screen key={t} kind={k} device="tablet" title={t} />)}</div></div>
          <div className="set" data-wide><h4>Mobile</h4><div className="screens">{([["dash", "Mobile dashboard"], ["nav", "Mobile navigation"], ["profile", "Mobile profile"], ["form", "Mobile settings"], ["auth", "Mobile login"]] as const).map(([k, t]) => <Screen key={t} kind={k} device="mobile" title={t} />)}</div></div>
        </Lib>
      </Part>

      <Part n={13}>
        <Contrast pairs={[["Primary text on white", "#111827", "#ffffff"], ["Secondary text on white", "#6b7280", "#ffffff"], ["White on primary", "#ffffff", "#2563eb"], ["Tertiary text on white", "#9ca3af", "#ffffff"], ["Dark text on secondary", "#042f2e", "#14b8a6"], ["White on error", "#ffffff", "#dc2626"]]} />
        <p className="vars-note">Tertiary grey is for decoration and disabled hints only, never for text people need to read.</p>
        <ul className="saas-rules">
          {[["Text readability", "Body text is at least 14px with a 1.4 line height or more."], ["Keyboard navigation", "Everything works with Tab, Enter, Space, arrows and Escape."], ["Focus indicators", "A 3px ring in the focus colour, never removed."], ["Error messages", "Say what went wrong and how to fix it, next to the field."], ["Form labels", "Every field has a visible label linked to it."], ["Touch targets", "At least 44 × 44px on phones."], ["Consistent navigation", "Same items in the same order on every page."], ["Screen readers", "Headings in order, names on icon buttons, alt text on images."]].map(([n, t]) => <li key={n}><b>{n}</b>{t}</li>)}
        </ul>
      </Part>

      <Part n={14}>
        {docs.map((d, i) => (
          <details key={d.name} className="saas-doc" open={i === 0}>
            <summary>{d.name}</summary>
            <dl>
              {([["Purpose", d.purpose], ["Structure", d.structure], ["Properties", d.props], ["Variants", d.variants], ["Sizes", d.sizes], ["States", d.states], ["Usage", d.usage], ["Do", d.dos], ["Don't", d.donts], ["Accessibility", d.a11y], ["Developer handoff", d.handoff]] as const).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          </details>
        ))}
      </Part>
    </Shell>
  );
}
