import Image from "next/image";
import type { ReactNode } from "react";
import { aiUsed, type CaseStudy } from "../../caseStudies";
import type { Project } from "../../content";
import { Player } from "./Player";
import "./board.css";

const icons = {
  overview: <><circle cx="7" cy="15" r="4" /><circle cx="17" cy="15" r="4" /><path d="M11 15h2M4 13l2-8h3v6M20 13l-2-8h-3v6" /></>,
  problem: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.8.400-1 .9-1 1.700M12 17h0" /></>,
  idea: <><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900c.500.400.500 1 .500 1.600h6c0-.600 0-1.200.500-1.600A6 6 0 0 0 12 3z" /></>,
  heart: <path d="M12 20s-8-4.700-8-10.500A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.500C20 15.300 12 20 12 20z" />,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
  brush: <><path d="M4 4h10v10H4z" /><path d="M20 4l-7 9M13 13c-3 0-2 5-6 6 4 2 8 0 8-4" /></>,
  test: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M7 10l2 2 3-4M14 10h4M7 16h11" /></>,
};

const Icon = ({ name }: { name: keyof typeof icons }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.600" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>
);

const Title = ({ icon, children }: { icon: keyof typeof icons; children: ReactNode }) => (
  <h2><i><Icon name={icon} /></i>{children}</h2>
);

const Bullets = ({ items }: { items: string[] }) => <ul className="dots">{items.map((i) => <li key={i}>{i}</li>)}</ul>;

type Props = {
  project: Project;
  study: CaseStudy;
  story: NonNullable<CaseStudy["story"]>;
  detail: NonNullable<CaseStudy["detail"]>;
};

export function Board({ project, study, story, detail }: Props) {
  const phone = !!study.phone;
  const steps = [
    { icon: "heart", name: "Empathize", text: "Thinking about what users need and where they get stuck." },
    { icon: "target", name: "Define", text: "Framing the key problem to solve." },
    { icon: "idea", name: "Ideate", text: "Sketching the flow and mapping the screens." },
    { icon: "brush", name: "Design", text: "Building wireframes, then final mockups in Figma." },
    { icon: "test", name: "Test", text: study.prototype ? "Clicking through the prototype and fixing confusing steps." : "Reviewing the screens and fixing confusing steps." },
  ] as const;

  return (
    <article className="board">
      <header className="board-head">
        <div>
          <p className="kicker">UI/UX case study</p>
          <span className="logo">{project.name?.[0]}</span>
          <h1>{project.name}</h1>
          <p className="tagline">{story.tagline}</p>
          <Title icon="overview">OVERVIEW</Title>
          <p>{study.overview}</p>
          <dl>
            <div>
              <dt>Tools</dt>
              <dd>{["figma", "illustrator", "photoshop", "chatgpt", "claude", "gemini"].map((t) => <Image key={t} src={`/tools/${t}.svg`} alt={t} width={30} height={30} />)}</dd>
            </div>
            {story.duration && <div><dt>Time duration</dt><dd>{story.duration}</dd></div>}
          </dl>
        </div>
        {study.screens && <Player screens={study.screens} phone={phone} name={project.name ?? project.title} />}
      </header>

      <ul className="glance" aria-label="Case study in short">
        <li><small>The problem</small>{story.intro.replace(/:$/, ".")}</li>
        <li><small>My solution</small>{story.solution}</li>
        <li><small>My role</small>{project.scope?.join(", ")}</li>
      </ul>

      <nav className="jump" aria-label="Sections">
        {[["problem", "Problem"], ["solution", "Solution"], ["process", "Process"], ["flow", "User flow"]].map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
      </nav>

      <section id="problem">
        <div>
          <Title icon="problem">PROBLEM STATEMENT</Title>
          <p><b>{story.intro}</b></p>
          <Bullets items={story.pains} />
          <p><b>This leads to:</b></p>
          <Bullets items={story.leads} />
        </div>
      </section>

      <section id="solution">
        <Title icon="idea">PROPOSED SOLUTION</Title>
        <p>{story.solution}</p>
          <div>
            <h3>Key Features:</h3>
            <div className="features">{story.features.map((f) => <div key={f.title}><b>{f.title}:</b><Bullets items={f.points} /></div>)}</div>
          </div>
      </section>

      <section id="process">
        <Title icon="idea">DESIGN PROCESS</Title>
        <ol className="process">{steps.map((s) => <li key={s.name}><i><Icon name={s.icon} /></i><b>{s.name}</b><p>{s.text}</p></li>)}</ol>
      </section>

      <section>
        <Title icon="overview">PROJECT BREAKDOWN</Title>
        <div className="features">{detail.breakdown.map(([title, text]) => <div key={title}><b>{title}:</b><p>{text}</p></div>)}</div>
      </section>

      <section>
        <Title icon="heart">USER &amp; PRODUCT ANALYSIS</Title>
        <div className="features">
          <div><b>Users:</b><Bullets items={detail.users} /></div>
          <div><b>Product:</b><Bullets items={detail.product} /></div>
        </div>
      </section>

      <section>
        <Title icon="idea">HOW I USED AI</Title>
        <ul className="ai">
          {aiUsed.map((a) => (
            <li key={a.name}>
              <h3><Image src={a.icon} alt="" width={26} height={26} />{a.name}</h3>
              <p><b>Why I used it:</b> {a.why}</p>
              <p><b>How I used it:</b> {a.how}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <Title icon="problem">KEY PROBLEMS &amp; SOLUTIONS</Title>
        <ul className="pairs">
          {study.problems.map((p) => (
            <li key={p.problem}>
              <div><small>Problem</small><p>{p.problem}</p></div>
              <span aria-hidden="true">→</span>
              <div className="fix"><small>Solution</small><p>{p.fix}</p></div>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <Title icon="target">KEY TAKEAWAYS</Title>
        <div className="features">
          <div><b>From analysis:</b><Bullets items={detail.takeaways} /></div>
          {detail.meeting.length > 0 && <div><b>From meetings:</b><Bullets items={detail.meeting} /></div>}
        </div>
      </section>

      <section id="flow">
        <Title icon="test">USER FLOW</Title>
        <ol className="flow">{study.flow.map((step, i) => <li key={step}><div><b>{step}</b><p>{story.flowNotes[i]}</p></div></li>)}</ol>
      </section>

      <section id="screens">
        <Title icon="brush">DESIGN SCREENS</Title>
        {study.whole ? (
          <div className="whole" data-phone={phone || undefined}>
            {study.whole.map((w, i) => <Image key={w.image} src={w.image} alt={`${project.name} design ${i + 1}`} width={w.width} height={w.height} sizes={phone ? "(max-width: 700px) 45vw, 280px" : "(max-width: 1040px) 100vw, 900px"} />)}
          </div>
        ) : study.full ? (
          // Served as the original file, so it is not compressed again. A small export is not stretched past twice its size.
          <Image className="full-ui" style={{ maxWidth: study.full.shown ?? study.full.width * 2 }} src={study.full.image} alt={`${project.name} full design`} width={study.full.width} height={study.full.height} unoptimized />
        ) : project.image && <Image className="all" src={project.image} alt={`All ${project.name} screens`} width={2400} height={1400} sizes="(max-width: 1000px) 100vw, 900px" />}
      </section>
    </article>
  );
}
