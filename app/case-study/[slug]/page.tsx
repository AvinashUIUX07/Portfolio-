import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { aiUsed, caseStudies, slugOf, toolsUsed } from "../../caseStudies";
import { projects } from "../../content";
import { Board } from "./Board";
import "./case.css";

const find = (slug: string) => projects.find((p) => p.name && slugOf(p.name) === slug);

export function generateStaticParams() {
  return Object.keys(caseStudies).map((name) => ({ slug: slugOf(name) }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const project = find((await params).slug);
  return { title: project ? `${project.name} case study` : "Case study", description: project?.description };
}

// The back link shows at once; the part that depends on the URL streams in under it.
export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <main id="top" className="case">
      <Link href="/#projects" className="case-back">← Back to projects</Link>
      <Suspense fallback={<p>Loading case study…</p>}>
        <Study params={params} />
      </Suspense>
      <a href="#top" className="to-top case-top">Back to top <span aria-hidden="true">↑</span></a>
    </main>
  );
}

async function Study({ params }: { params: Promise<{ slug: string }> }) {
  const project = find((await params).slug);
  const study = project?.name ? caseStudies[project.name] : undefined;
  if (!project || !study) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  const isApp = study.phone;
  const kind = isApp ? "app" : "website";
  const cover = study.screens?.[0]?.image;
  const nextLink = next.name && <Link href={`/case-study/${slugOf(next.name)}`} className="case-next"><span>Next case study</span>{next.name} →</Link>;

  if (study.story && study.detail) {
    return (
      <>
        <Board project={project} study={study} story={study.story} detail={study.detail} />
        {study.prototype && (
          <section className="sheet try" id="prototype">
            <h2>Prototype</h2>
            <div className={isApp ? "phone-frame" : "web-frame"}>
              <iframe src={study.prototype} title={`${project.name} clickable prototype`} loading="lazy" allow="fullscreen" />
            </div>
          </section>
        )}
        {nextLink}
      </>
    );
  }

  return (
    <article className="sheet">
      <header className="cover" data-phone={isApp || undefined}>
        <div>
          <h1>{project.name}</h1>
          <p className="badge">{project.category} {project.tag}</p>
          <p className="cover-title"><b>UI/UX</b> Design<em>Case Study</em></p>
          <p className="cover-tools">Designed in <Image src="/tools/figma.svg" alt="Figma" width={34} height={34} /></p>
        </div>
        {cover && <Image className="cover-shot" src={cover} alt={`${project.name} ${kind} screen`} width={isApp ? 414 : 1100} height={isApp ? 867 : 702} sizes={isApp ? "260px" : "(max-width: 700px) 100vw, 480px"} priority />}
      </header>

      <section>
        <h2>A little context before we dive in</h2>
        <div className="about-box">
          <h3>About <span>{project.name}</span></h3>
          <p>{study.overview}</p>
        </div>
        <div className="role">
          <p>As the <b>designer</b> of this project, I worked on <b>{project.scope?.join(", ")}</b>.</p>
          <p>{project.description}</p>
        </div>
        <p className="focus">This case study focuses on the <b>{project.name}</b> {kind}.</p>
      </section>

      {project.image && !study.full && (
        <div className="band">
          <Image src={project.image} alt={`All ${project.name} screens`} width={2400} height={1400} sizes="(max-width: 1000px) 140vw, 1300px" />
        </div>
      )}

      <section>
        <h2>The goal</h2>
        <p className="goal">{study.goal}</p>
      </section>

      <section>
        <h2>{isApp ? "User flow" : "Page flow"}</h2>
        <ol className="case-flow">{study.flow.map((step) => <li key={step}>{step}</li>)}</ol>
      </section>

      <section>
        <h2>Colours</h2>
        <ul className="case-colors">{study.colors.map((c) => <li key={c}><i style={{ background: c }} />{c}</li>)}</ul>
      </section>

      {study.screens && !study.full && (
        <section>
          <h2>Key screens</h2>
          <div className="case-screens" data-phone={isApp || undefined}>
            {study.screens.map((s) => (
              <figure key={s.image}>
                <Image src={s.image} alt={`${project.name}: ${s.title}`} width={isApp ? 414 : 1100} height={isApp ? 867 : 702} sizes={isApp ? "(max-width: 700px) 50vw, 230px" : "(max-width: 700px) 100vw, 480px"} />
                <figcaption><b>{s.title}</b>{s.text}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <section>
        <h2>Tools used</h2>
        <ul className="case-cards">{toolsUsed.map((t) => <li key={t.name}><b>{t.name}</b><p>{t.use}</p></li>)}</ul>
      </section>

      <section>
        <h2>How I used AI</h2>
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
        <h2>Key problems and my solutions</h2>
        <ul className="case-cards">{study.problems.map((p) => <li key={p.problem}><b>{p.problem}</b><p>{p.fix}</p></li>)}</ul>
      </section>

      {!study.prototype && study.full && (
        <section>
          <h2>Full UI design</h2>
          {/* Served as the original file, so it is not compressed again. A small export is not stretched past twice its size. */}
          <Image className="full-ui" style={{ maxWidth: study.full.shown ?? study.full.width * 2 }} src={study.full.image} alt={`${project.name} full design`} width={study.full.width} height={study.full.height} unoptimized />
        </section>
      )}

      {nextLink}
    </article>
  );
}
