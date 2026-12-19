import { BookOpen, ChefHat, Code2, GraduationCap, Link2, Mail, MapPin } from "lucide-react";
import { PageShell } from "../components";

export default function About() {
  return (
    <PageShell>
      <section className="about-page clean-shell">
        <div className="about-visual">
          <div className="portrait-frame">
            <span className="portrait-index">01 / PROFILE</span>
            <div className="portrait"><img src="/cherisha-professional-portrait.png" alt="Cherisha Killari Giribabu" /></div>
            <span className="portrait-name">CHERISHA K.G.</span>
          </div>
          <div className="photo-caption"><span className="status-dot" /><div><b>Based in Atlanta</b><small>Open to 2027 opportunities</small></div></div>
        </div>
        <div className="about-main">
          <div className="about-heading-row"><p className="overline">About me</p><span>Engineer · Analyst · Builder</span></div>
          <h1>Curious about people,<br />systems, and better<br />ways to build.</h1>
          <p className="about-pullquote">I turn complex ideas into thoughtful, dependable digital experiences.</p>
          <div className="about-story">
            <div><span>01</span><p>I’m Cherisha Killari Giribabu, an MS Computer Science student at Georgia State University in Atlanta and a Software Engineer Intern at Holiday Channel. My work sits at the intersection of software engineering and data analysis: I enjoy understanding a problem, organizing its moving parts, and building an experience that is clear and dependable.</p></div>
            <div><span>02</span><p>I bring experience across full-stack and mobile development, backend APIs, simulation, analytics, computer vision, testing, and technical documentation. I’m especially interested in early-career software engineering opportunities where I can contribute, learn quickly, and grow alongside a thoughtful engineering team.</p></div>
          </div>
          <section className="skills-ledger" aria-label="Technical skills">
            <div><span>Languages</span><p>Python · Java · TypeScript · JavaScript · SQL · HTML/CSS · C/C++ (coursework)</p></div>
            <div><span>Frameworks & data</span><p>Node.js · Express · Flask · Django · React Native · MySQL · PostgreSQL · SQLite · Supabase</p></div>
            <div><span>Engineering</span><p>Data structures · Algorithms · OOP · REST APIs · Git/GitHub · Code review · Agile · SDLC · Unit and integration testing · Debugging · Technical documentation · Docker · Linux · AWS fundamentals · Codex · ChatGPT</p></div>
            <div><span>Certifications</span><p>AWS Academy Cloud Foundations (AWS Academy) · Python for Data Science, AI &amp; Development (Coursera) · Data Analytics and Visualization Job Simulation (Accenture North America)</p></div>
          </section>
          <div className="hobbies"><span><ChefHat /> Cooking</span><span><BookOpen /> Reading novels</span><span><MapPin /> Exploring new places</span></div>
          <div className="education-block">
            <div className="education-icon"><GraduationCap /></div>
            <div><b>MS Computer Science</b><span>Georgia State University · GPA 3.74/4.00 · Expected May 2027</span></div>
            <div><b>B.Tech Computer Science (AI/ML)</b><span>Hindustan Institute of Technology & Science · 7.92/10 · June 2025</span></div>
          </div>
          <div className="about-social"><a href="https://github.com/cherisha2003" target="_blank"><Code2 /> GitHub</a><a href="https://www.linkedin.com/in/cherishakg/" target="_blank"><Link2 /> LinkedIn</a><a href="mailto:cherishakg2003@gmail.com"><Mail /> Email</a></div>
        </div>
      </section>
    </PageShell>
  );
}
