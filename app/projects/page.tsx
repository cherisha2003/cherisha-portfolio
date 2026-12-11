import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageShell } from "../components";
import { featuredProjects } from "../content";

export default function Projects() {
  return (
    <PageShell>
      <section className="page-intro clean-shell">
        <p>Selected work</p>
        <h1>Projects built around<br />real problems.</h1>
        <span>Software engineering and data-analysis work, with the decisions, data, contribution, and outcomes behind each project.</span>
      </section>
      <section className="projects-grid clean-shell">
        {featuredProjects.map((project, index) => (
          <Link href={`/projects/${project.slug}`} className={`project-tile tile-${index + 1}`} key={project.slug}>
            <div className="project-tile-inner">
              <article className="project-face project-front">
                <div className="project-tile-top"><span>{String(index + 1).padStart(2, "0")}</span><em>{project.status}</em></div>
                <div className="project-tile-art"><b>{project.title.charAt(0)}</b><i /></div>
                <small>{project.type} · {project.year}</small>
                <h2>{project.title}</h2>
                <div className="flip-cue">View the story <ArrowRight /></div>
              </article>
              <article className="project-face project-back">
                <div className="project-back-head"><span>Project overview</span><b>{String(index + 1).padStart(2, "0")}</b></div>
                <div>
                  <small>{project.type} · {project.year}</small>
                  <h2>{project.title}</h2>
                  <p>{project.summary}</p>
                </div>
                <div>
                  <div className="tags">{project.stack.slice(0, 4).map((item) => <b key={item}>{item}</b>)}</div>
                  <div className="tile-link">Explore full case study <ArrowRight /></div>
                </div>
              </article>
            </div>
          </Link>
        ))}
      </section>
    </PageShell>
  );
}
