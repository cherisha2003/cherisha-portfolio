import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageShell } from "../../components";
import { experiences } from "../../content";

export function generateStaticParams() { return experiences.map((experience) => ({ slug: experience.slug })); }

export default async function ExperienceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const experience = experiences.find((item) => item.slug === slug);
  if (!experience) notFound();

  return (
    <PageShell>
      <article className="detail clean-shell experience-detail">
        <Link className="back" href="/experience"><ArrowLeft /> All experience</Link>
        <header className="detail-hero">
          <div className="detail-hero-copy"><p>{experience.year} · {experience.company}</p><h1>{experience.role}</h1><span>{experience.summary}</span></div>
          <aside className="detail-meta-card"><div><small>Company</small><b>{experience.company}</b></div><div><small>Focus</small><b>{experience.tools.join(" · ")}</b></div></aside>
        </header>
        <div className="experience-detail-grid">
          <section className="detail-card"><span>01</span><div><h2>What I contributed</h2><ol>{experience.details.map((item) => <li key={item}>{item}</li>)}</ol></div></section>
          <section className="detail-card"><span>02</span><div><h2>Skills used</h2><div className="tags large">{experience.tools.map((item) => <b key={item}>{item}</b>)}</div></div></section>
        </div>
      </article>
    </PageShell>
  );
}
