import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Award, Code2, FileText } from "lucide-react";
import { PageShell } from "../../components";
import { projects } from "../../content";

export function generateStaticParams() { return projects.map((project) => ({ slug: project.slug })); }

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <PageShell>
      <article className="detail clean-shell">
        <Link className="back" href="/projects"><ArrowLeft /> All projects</Link>
        <header className="detail-hero">
          <div className="detail-hero-copy">
            <p>{project.type} · {project.year}</p>
            <h1>{project.title}</h1>
            <span>{project.summary}</span>
          </div>
          <aside className="detail-meta-card">
            <div><small>Status</small><b>{project.status}</b></div>
            <div><small>My role</small><b>{project.role}</b></div>
          </aside>
        </header>

        <div className="detail-layout">
          <aside className="detail-index" aria-label="Project sections">
            <span>Project story</span>
            <a href="#overview">01 Overview</a>
            <a href="#tools">02 Tools</a>
            {project.dataset && <a href="#data">03 Data used</a>}
            <a href="#contribution">04 What I did</a>
            <a href="#challenges">05 Challenges</a>
            <a href="#outcome">06 Outcome</a>
          </aside>
          <div className="detail-content">
            <section id="overview" className="detail-card"><span>01</span><div><h2>Overview</h2><p>{project.overview}</p></div></section>
            <section id="tools" className="detail-card"><span>02</span><div><h2>Tools & technologies</h2><div className="tags large">{project.stack.map((item) => <b key={item}>{item}</b>)}</div></div></section>
            {project.dataset && <section id="data" className="detail-card"><span>03</span><div><h2>Data used</h2><p>{project.dataset}</p></div></section>}
            <section id="contribution" className="detail-card"><span>04</span><div><h2>What I did</h2><ol>{project.contributions.map((item) => <li key={item}>{item}</li>)}</ol></div></section>
            <section id="challenges" className="detail-card"><span>05</span><div><h2>Challenges</h2><ol>{project.challenges.map((item) => <li key={item}>{item}</li>)}</ol></div></section>
            <section id="outcome" className="detail-card outcome-card"><span>06</span><div><h2>Outcome</h2><p>{project.outcome}</p></div></section>
          </div>
        </div>

        <section className="project-actions">
          {project.github && <a href={project.github} target="_blank"><Code2 /> View code <ArrowUpRight /></a>}
          {project.demo && <a href={project.demo} target="_blank">Live demo <ArrowUpRight /></a>}
          {project.paper && <a href={project.paper} target="_blank"><FileText /> Research paper <ArrowUpRight /></a>}
          {project.certificate && <a href={project.certificate} target="_blank"><Award /> Presentation certificate <ArrowUpRight /></a>}
        </section>
      </article>
    </PageShell>
  );
}
