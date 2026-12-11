import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download, MapPin, Sparkles } from "lucide-react";
import { PageShell } from "./components";
import { experiences, featuredProjects } from "./content";

export default function Home() {
  return (
    <PageShell>
      <section className="hero clean-shell">
        <div className="hero-copy">
          <p className="overline"><span className="status-dot" /> Atlanta, Georgia · Open to 2027 opportunities</p>
          <h1>Software engineer<br />with a <em>data-informed</em><br />way of thinking.</h1>
          <p className="intro">I’m Cherisha, an MS Computer Science student at Georgia State University. I build reliable software and turn complex data into clear, useful experiences.</p>
          <div className="actions">
            <Link className="button dark" href="/projects">View selected work <ArrowRight /></Link>
            <a className="button light" href="/Cherisha_KG_ATS_Resume.pdf" target="_blank">View résumé <Download /></a>
          </div>
        </div>
        <aside className="hero-panel" aria-label="Portfolio overview">
          <div className="hero-monogram">C</div>
          <div className="hero-panel-copy">
            <span>Currently</span>
            <strong>MS Computer Science<br />Georgia State University</strong>
          </div>
          <div className="hero-panel-row"><MapPin /> Atlanta, GA <span>EST</span></div>
          <div className="hero-panel-row"><Sparkles /> Software · Data <ArrowUpRight /></div>
        </aside>
      </section>

      <section className="focus clean-shell" aria-label="Areas of focus">
        <div><span>01</span><div className="focus-icon">&lt;/&gt;</div><h2>Software Engineering</h2><p>Full-stack and mobile products built around usable flows, maintainable systems, and real user needs.</p></div>
        <div><span>02</span><div className="focus-icon">↗</div><h2>Data Analysis</h2><p>Data preparation, modeling, dashboards, and visual explanations that support better decisions.</p></div>
      </section>

      <section className="home-work clean-shell">
        <div className="section-title"><div><p>Selected work</p><h2>A few things I’ve built.</h2></div><Link href="/projects">All projects <ArrowRight /></Link></div>
        <div className="featured-grid">
          {featuredProjects.map((project, index) => (
            <Link className={`project-card project-card-${index + 1}`} href={`/projects/${project.slug}`} key={project.slug}>
              <div className="project-card-art"><span>{String(index + 1).padStart(2, "0")}</span><b>{project.title.charAt(0)}</b><i /></div>
              <div className="project-card-content">
                <span>{project.type}</span>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <div className="card-tags">{project.stack.slice(0, 3).map((item) => <b key={item}>{item}</b>)}</div>
                <small>View project <ArrowRight /></small>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-experience clean-shell">
        <div className="section-title"><div><p>Experience</p><h2>Learning by building.</h2></div><Link href="/experience">Full experience <ArrowRight /></Link></div>
        <div className="experience-table">
          {experiences.slice(0, 3).map((experience) => (
            <Link className="experience-row" href={`/experience/${experience.slug}`} key={experience.slug}>
              <time>{experience.year}</time>
              <div><h3>{experience.role}</h3><p>{experience.company}</p></div>
              <span>{experience.summary}</span>
              <i><ArrowRight /></i>
            </Link>
          ))}
        </div>
      </section>

      <section className="closing clean-shell">
        <div className="closing-mark">C</div>
        <div><p>Have a role or project in mind?</p><h2>Let’s build something useful.</h2></div>
        <a href="https://www.linkedin.com/messaging/" target="_blank">Start a conversation <ArrowRight /></a>
      </section>
    </PageShell>
  );
}
