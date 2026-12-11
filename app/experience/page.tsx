import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageShell } from "../components";
import { experiences } from "../content";

export default function Experience() {
  return (
    <PageShell>
      <section className="page-intro clean-shell">
        <p>Experience</p>
        <h1>Working, learning,<br />and contributing.</h1>
        <span>Internships and engineering experiences that shaped how I approach software, users, and data.</span>
      </section>
      <section className="experience-list clean-shell">
        {experiences.map((experience, index) => (
          <Link className="experience-card" href={`/experience/${experience.slug}`} key={experience.slug}>
            <div className="experience-card-number">{String(index + 1).padStart(2, "0")}</div>
            <div className="experience-card-main"><time>{experience.year}</time><h2>{experience.role}</h2><p className="company">{experience.company}</p></div>
            <p className="experience-summary">{experience.summary}</p>
            <i><ArrowRight /></i>
          </Link>
        ))}
      </section>
    </PageShell>
  );
}
