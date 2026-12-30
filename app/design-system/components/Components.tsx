import type { CSSProperties, ReactNode } from "react";
import "./components.css";

// Static specimens of every component set. Colours come from the --color-* variables.
const paths = {
  plus: "M12 5v14M5 12h14", arrow: "M5 12h14M13 6l6 6-6 6", search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-4-4",
  check: "M5 12l5 5 9-10", x: "M6 6l12 12M18 6L6 18", down: "M6 9l6 6 6-6", right: "M9 6l6 6-6 6", left: "M15 6l-6 6 6 6",
  home: "M4 11l8-7 8 7v9H4z", user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21c0-4 4-6 8-6s8 2 8 6", bell: "M6 16V11a6 6 0 1 1 12 0v5l2 2H4zM10 21h4",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6", calendar: "M5 6h14v14H5zM5 10h14M9 3v4M15 3v4", upload: "M12 16V5M7 10l5-5 5 5M5 20h14", trash: "M5 7h14M10 4h4M7 7l1 13h8l1-13", gear: "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2",
};
export type IconName = keyof typeof paths;
export const Icon = ({ name }: { name: IconName }) => <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name]} /></svg>;

export const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
export const Spin = () => <i className="spin" />;

export function Set({ name, count, wide, children }: { name: string; count: number; wide?: boolean; children: ReactNode }) {
  return (
    <div className="set" data-wide={wide || undefined}>
      <h4>{name}<small>{count} variants</small></h4>
      <div className="set-body">{children}</div>
    </div>
  );
}
export const V = ({ label, children }: { label: string; children: ReactNode }) => <figure className="v">{children}<figcaption>{label}</figcaption></figure>;

export const Btn = ({ type = "primary", state = "default", size = "md", children = "Button" }: { type?: string; state?: string; size?: string; children?: ReactNode }) => (
  <span className="b" data-type={type} data-state={state} data-size={size}>{state === "loading" ? <><Spin />Loading</> : children}</span>
);

export const Input = ({ state = "default", size = "md", label, helper, lead, trail, value, placeholder = "Enter text" }: { state?: string; size?: string; label?: string; helper?: string; lead?: IconName; trail?: IconName; value?: string; placeholder?: string }) => (
  <div className="f" data-state={state}>
    {label && <label>{label}</label>}
    <div className="f-box" data-size={size}>{lead && <Icon name={lead} />}<span className={value ? "" : "ph"}>{value ?? placeholder}</span>{trail && <Icon name={trail} />}</div>
    {helper && <small>{helper}</small>}
  </div>
);

export const Avatar = ({ text = "AR", size = 36, tone = 0 }: { text?: string; size?: number; tone?: number }) => <span className="av" data-tone={tone} style={{ "--s": `${size}px` } as CSSProperties}>{text}</span>;
export const Badge = ({ tone = "primary", children }: { tone?: string; children: ReactNode }) => <span className="bdg" data-tone={tone}>{children}</span>;
export const Bars = ({ values, on = 4 }: { values: number[]; on?: number }) => <div className="bars">{values.map((v, i) => <i key={i} style={{ height: `${v}%` }} data-on={i === on || undefined} />)}</div>;
export const Progress = ({ value, tone = "primary" }: { value: number; tone?: string }) => <div className="pg" data-tone={tone}><i style={{ width: `${value}%` }} /></div>;

const types = ["primary", "secondary", "outline", "ghost", "danger"];
const states = ["default", "hover", "pressed", "disabled", "loading"];

const Nav = ({ children }: { children: ReactNode }) => <div className="navbar"><b>Saksham AI</b>{children}</div>;
const Side = ({ tone }: { tone?: "dark" | "mini" }) => (
  <div className="side" data-tone={tone}>
    {([["home", "Home"], ["user", "People"], ["calendar", "Calendar"], ["gear", "Settings"]] as const).map(([icon, label], i) => <span key={label} data-on={i === 0 || undefined}><Icon name={icon} />{tone !== "mini" && label}</span>)}
  </div>
);
const Pages = ({ children }: { children: ReactNode }) => <div className="pages">{children}</div>;
export const Menu = ({ items }: { items: [IconName | null, string, boolean?][] }) => <div className="menu">{items.map(([icon, label, danger]) => <span key={label} data-danger={danger || undefined}>{icon && <Icon name={icon} />}{label}</span>)}</div>;

export const Buttons = () => (
  <>
      <Set name="Button" count={types.length * states.length} wide>
        <div className="matrix">
          <b />{states.map((s) => <b key={s}>{cap(s)}</b>)}
          {types.map((t) => [<b key={t}>{cap(t)}</b>, ...states.map((s) => <span key={t + s}><Btn type={t} state={s} /></span>)])}
        </div>
        <V label="Small"><Btn size="sm" /></V><V label="Medium"><Btn /></V><V label="Large"><Btn size="lg" /></V>
        <V label="Left icon"><Btn><Icon name="plus" />Button</Btn></V><V label="Right icon"><Btn>Button<Icon name="arrow" /></Btn></V><V label="Icon only"><Btn><Icon name="plus" /></Btn></V>
      </Set>
  </>
);

export const Inputs = () => (
  <>
      <Set name="Input field" count={6} wide>
        <div className="grid3">
          <Input label="Default" helper="Helper text" />
          <Input label="Focused" helper="Helper text" state="focused" value="Typing" />
          <Input label="Filled" helper="Helper text" value="Avi Sharma" />
          <Input label="Error" helper="Enter a valid email" state="error" value="avi@" />
          <Input label="Disabled" helper="Helper text" state="disabled" />
          <Input label="Success" helper="Looks good" state="success" value="avi@example.com" trail="check" />
        </div>
        <div className="grid3">
          <Input size="sm" placeholder="Small text" /><Input placeholder="Medium email" lead="mail" /><Input size="lg" placeholder="Large password" value="••••••••" />
          <Input placeholder="Search" lead="search" /><Input placeholder="Number" value="24" trail="down" /><Input placeholder="Both icons" lead="user" trail="x" />
        </div>
      </Set>
  </>
);

export const Forms = () => (
  <>
      <Set name="Checkbox" count={4}>{["unchecked", "checked", "error", "disabled"].map((s) => <span key={s} className="choice" data-state={s}><i>{s === "checked" && <Icon name="check" />}</i>{cap(s)}</span>)}</Set>
      <Set name="Radio button" count={3}>{["unselected", "selected", "disabled"].map((s) => <span key={s} className="choice radio" data-state={s}><i />{cap(s)}</span>)}</Set>
      <Set name="Toggle switch" count={2}><V label="Off"><span className="tg" /></V><V label="On"><span className="tg" data-on /></V></Set>
      <Set name="Dropdown" count={5}>
        <Input label="Default" placeholder="Select option" trail="down" />
        <div><Input label="Open" state="focused" placeholder="Select option" trail="down" /><Menu items={[[null, "Design"], [null, "Research"]]} /></div>
        <Input label="Selected" value="Design" trail="down" />
        <Input label="Error" state="error" placeholder="Select option" trail="down" helper="Choose one" />
        <Input label="Disabled" state="disabled" placeholder="Select option" trail="down" />
      </Set>
      <Set name="Search field" count={4}>
        <Input lead="search" placeholder="Search" /><Input lead="search" state="focused" value="Dash" trail="x" /><Input lead="search" value="Dashboard" trail="x" /><Input lead="search" state="disabled" placeholder="Search" />
      </Set>
      <Set name="Textarea" count={4}>
        {([["default", "Write a message"], ["focused", "Hello team"], ["error", "Message is too short"], ["disabled", "Write a message"]] as const).map(([s, t]) => <div key={s} className="f" data-state={s}><label>{cap(s)}</label><div className="f-box area">{t}</div></div>)}
      </Set>
      <Set name="Date picker" count={3}>
        <Input label="Closed" placeholder="DD / MM / YYYY" trail="calendar" />
        <div className="cal"><b>December 2026</b>{Array.from({ length: 28 }, (_, i) => <span key={i} data-on={i === 14 || undefined}>{i + 1}</span>)}</div>
        <Input label="Selected" value="15 / 12 / 2026" trail="calendar" />
      </Set>
      <Set name="File upload" count={4}>
        <div className="drop"><Icon name="upload" />Drop a file here</div>
        <div className="drop">cover.png<Progress value={55} /></div>
        <div className="drop" data-tone="success"><Icon name="check" />cover.png uploaded</div>
        <div className="drop" data-tone="error"><Icon name="x" />File is too large</div>
      </Set>
  </>
);

export const Navigation = () => (
  <>
      <Set name="Navbar" count={3} wide>
        <Nav><span>Home</span><span>Projects</span><Btn size="sm">Sign in</Btn></Nav>
        <Nav><Input size="sm" lead="search" placeholder="Search" /><Avatar size={30} /></Nav>
        <Nav><Icon name="bell" /><Icon name="gear" /></Nav>
      </Set>
      <Set name="Sidebar" count={3}><Side /><Side tone="dark" /><Side tone="mini" /></Set>
      <Set name="Navigation item" count={4}>{["default", "hover", "active", "disabled"].map((s) => <span key={s} className="item" data-state={s}><Icon name="home" />{cap(s)}</span>)}</Set>
      <Set name="Tabs" count={3}>{["line", "pill", "segment"].map((s) => <div key={s} className="tabs" data-style={s}><span data-on>Overview</span><span>Activity</span><span>Files</span></div>)}</Set>
      <Set name="Breadcrumb" count={2}>
        <div className="crumbs">Home <Icon name="right" /> Projects <Icon name="right" /> <b>Details</b></div>
        <div className="crumbs"><Icon name="home" /> / Projects / <b>Details</b></div>
      </Set>
      <Set name="Pagination" count={3}>
        <Pages><span><Icon name="left" /></span><span data-on>1</span><span>2</span><span>3</span><span>…</span><span>12</span><span><Icon name="right" /></span></Pages>
        <Pages><span className="wide">Previous</span><span className="wide">Next</span></Pages>
        <div className="dots"><i data-on /><i /><i /><i /></div>
      </Set>
      <Set name="Menu dropdown" count={3}>
        <Menu items={[[null, "Profile"], [null, "Billing"], [null, "Log out"]]} />
        <Menu items={[["user", "Profile"], ["gear", "Settings"], ["mail", "Messages"]]} />
        <Menu items={[["plus", "Duplicate"], ["upload", "Export"], ["trash", "Delete", true]]} />
      </Set>
  </>
);

export const Cards = () => (
  <>
      <Set name="Basic card" count={3}>
        <div className="card"><b>Plain card</b><p>A title and a short line of text.</p></div>
        <div className="card"><div className="media" /><b>With image</b><p>An image above the text.</p></div>
        <div className="card"><b>With action</b><p>Text followed by a button.</p><Btn size="sm">Open</Btn></div>
      </Set>
      <Set name="Stats card" count={3}>
        <div className="card"><p>Open tasks</p><strong>24</strong></div>
        <div className="card"><p>Growth rate</p><strong>21.4%</strong><Badge tone="success">+4.2% vs last month</Badge></div>
        <div className="card"><p>Sales goal</p><strong>$60,000</strong><Progress value={72} /></div>
      </Set>
      <Set name="Profile card" count={2}>
        <div className="card row"><Avatar /><div><b>Asha Rao</b><p>Product designer</p></div><Btn size="sm" type="secondary">Follow</Btn></div>
        <div className="card center"><Avatar size={56} tone={1} /><b>Kabir Mehta</b><p>Frontend developer</p><div className="line"><Btn size="sm" type="secondary">Follow</Btn><Btn size="sm">Message</Btn></div></div>
      </Set>
      <Set name="Product card" count={3}>
        {([["Desk lamp", "$48", null], ["Notebook", "$12", "New"], ["Headphones", "$90", "Sold out"]] as const).map(([n, p, tag]) => <div key={n} className="card"><div className="media" /><div className="line between"><b>{n}</b>{tag && <Badge tone={tag === "New" ? "success" : "neutral"}>{tag}</Badge>}</div><p>{p}</p><Btn size="sm" state={tag === "Sold out" ? "disabled" : "default"}>Add to cart</Btn></div>)}
      </Set>
      <Set name="Pricing card" count={3}>
        {([["Free", "$0", "outline"], ["Pro", "$12", "primary"], ["Team", "$40", "secondary"]] as const).map(([n, p, t]) => <div key={n} className="card" data-featured={n === "Pro" || undefined}><p>{n}</p><strong>{p}<small>/month</small></strong><p>✓ Projects<br />✓ Support</p><Btn size="sm" type={t}>Choose {n}</Btn></div>)}
      </Set>
      <Set name="Notification card" count={3}>
        {([["mail", "New message", "2 minutes ago"], ["check", "Payment received", "1 hour ago"], ["bell", "Reminder: review", "Tomorrow"]] as const).map(([i, t, w]) => <div key={t} className="card row"><span className="dot"><Icon name={i} /></span><div><b>{t}</b><p>{w}</p></div></div>)}
      </Set>
      <Set name="Analytics card" count={3}>
        <div className="card"><p>Visits</p><strong>15.4k</strong><Bars values={[40, 55, 35, 70, 92, 60, 48, 66]} /></div>
        <div className="card"><p>Followers</p><strong>200k</strong><svg className="spark" viewBox="0 0 120 40" aria-hidden="true"><path d="M2 32C14 6 24 6 36 22S56 30 66 16s22-10 30 4 14 8 22-12" /></svg></div>
        <div className="card"><p>Devices</p><span>Phone</span><Progress value={52} /><span>Desktop</span><Progress value={63} tone="success" /><span>Tablet</span><Progress value={23} tone="warning" /></div>
      </Set>
      <Set name="Information card" count={2}>
        <div className="card row"><span className="dot"><Icon name="bell" /></span><div><b>Did you know?</b><p>Modes switch the whole theme.</p></div></div>
        <div className="card info"><b>Tip</b><p>Name variables by their job, not their colour.</p></div>
      </Set>
  </>
);

export const Feedback = () => (
  <>
      <Set name="Alert" count={4}>{[["info", "A new version is ready."], ["success", "Changes saved."], ["warning", "Storage is almost full."], ["error", "Upload failed."]].map(([t, m]) => <p key={t} className="alert" data-tone={t}>{m}</p>)}</Set>
      <Set name="Toast" count={4}>{[["info", "Sync started"], ["success", "Task created"], ["warning", "You are offline"], ["error", "Could not send"]].map(([t, m]) => <div key={t} className="toast" data-tone={t}><i />{m}<Icon name="x" /></div>)}</Set>
      <Set name="Modal" count={3} wide>
        {([["Invite your team", "Send an invite by email.", "primary", "Send invite"], ["Delete project?", "This cannot be undone.", "danger", "Delete"], ["All done", "Your project is live.", "primary", "Close"]] as const).map(([t, m, type, a]) => <div key={t} className="modal"><b>{t}</b><p>{m}</p><div className="line"><Btn size="sm" type="ghost">Cancel</Btn><Btn size="sm" type={type}>{a}</Btn></div></div>)}
      </Set>
      <Set name="Tooltip" count={4}>{["top", "right", "bottom", "left"].map((s) => <span key={s} className="tip" data-side={s}>{cap(s)}</span>)}</Set>
      <Set name="Badge" count={5}>{["primary", "neutral", "success", "warning", "error"].map((t) => <Badge key={t} tone={t}>{cap(t)}</Badge>)}</Set>
      <Set name="Progress bar" count={3}>
        <Progress value={40} />
        <div className="line"><Progress value={68} tone="success" /><span>68%</span></div>
        <div className="steps"><i data-on /><i data-on /><i data-on /><i /><i /></div>
      </Set>
      <Set name="Skeleton loader" count={3}>
        <div className="sk"><i /><i /><i /></div>
        <div className="sk row"><i className="round" /><div><i /><i /></div></div>
        <div className="sk"><i className="block" /><i /><i /></div>
      </Set>
  </>
);

export const Others = () => (
  <>
      <Set name="Avatar" count={5}>{[24, 32, 40, 48, 56].map((s, i) => <Avatar key={s} size={s} tone={i % 3} />)}</Set>
      <Set name="Avatar group" count={3}>
        {[3, 4, 5].map((n) => <div key={n} className="group">{["AR", "KM", "SN", "DP", "+6"].slice(5 - n).map((t, i) => <Avatar key={t} text={t} tone={i % 3} />)}</div>)}
      </Set>
      <Set name="Icon button" count={4}>{["primary", "secondary", "outline", "ghost"].map((t) => <V key={t} label={cap(t)}><Btn type={t}><Icon name="plus" /></Btn></V>)}</Set>
      <Set name="Divider" count={2}><hr className="hr" /><div className="hr-text">or</div></Set>
      <Set name="Accordion" count={3}>
        <div className="acc"><span>What is a variable?<Icon name="down" /></span></div>
        <div className="acc"><span>What is a mode?<Icon name="down" /></span><p>A second set of values for the same variables.</p></div>
        <div className="acc" data-state="disabled"><span>Coming later<Icon name="down" /></span></div>
      </Set>
      <Set name="Table" count={3} wide>
        {["plain", "striped", "select"].map((kind) => (
          <table key={kind} className="tbl" data-kind={kind}>
            <thead><tr>{kind === "select" && <th />}<th>Name</th><th>Role</th><th>Status</th></tr></thead>
            <tbody>{[["Asha Rao", "Designer", "Active", "success"], ["Kabir Mehta", "Developer", "Away", "warning"], ["Sana Noor", "Marketer", "Offline", "neutral"]].map(([n, r, s, t], i) => <tr key={n}>{kind === "select" && <td><span className="choice" data-state={i ? "unchecked" : "checked"}><i>{!i && <Icon name="check" />}</i></span></td>}<td>{n}</td><td>{r}</td><td><Badge tone={t}>{s}</Badge></td></tr>)}</tbody>
          </table>
        ))}
      </Set>
      <Set name="Empty state" count={3} wide>
        {([["plus", "No projects yet", "Create project"], ["search", "No results found", "Clear search"], ["x", "Something went wrong", "Try again"]] as const).map(([i, t, a]) => <div key={t} className="empty"><span className="dot"><Icon name={i} /></span><b>{t}</b><Btn size="sm">{a}</Btn></div>)}
      </Set>
      <Set name="Stepper" count={3} wide>
        {[0, 1, 2].map((at) => <ol key={at} className="stepper">{["Account", "Profile", "Done"].map((s, i) => <li key={s} data-state={i < at ? "done" : i === at ? "now" : "next"}><i>{i < at ? <Icon name="check" /> : i + 1}</i>{s}</li>)}</ol>)}
      </Set>
  </>
);

export function Components() {
  return (
    <div className="lib">
      <h3>Buttons</h3><Buttons />
      <h3>Input fields</h3><Inputs />
      <h3>Form components</h3><Forms />
      <h3>Navigation</h3><Navigation />
      <h3>Cards</h3><Cards />
      <h3>Feedback</h3><Feedback />
      <h3>Other components</h3><Others />
    </div>
  );
}
