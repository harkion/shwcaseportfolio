import ContactLinks, { emailHref } from "./components/ContactLinks";
import ProjectCard from "./components/ProjectCard";
import Link from "next/link";
import { projects } from "./data/projects";

export default function Home() {
  return (
    <main className="home-page">
        <section className="hero" aria-labelledby="hero-title">
          <p className="section-label"><span>0 M</span> Portfolio · 2026</p>
          <h1 id="hero-title" aria-label="Fahri Can Genc" className="hero-title">
            <span>Fahri</span> <span>Can</span> <span>Genc</span>
          </h1>
          <strong>Web &amp; mobile developer</strong>
          <p>I build web and mobile experiences, from Flik, an app that helps people choose a meal, to Night Light, a 3D street of nightlife stories created with Studio Krom.</p>
          <div className="actions"><Link className="cta" href="#work">View work</Link>
            <Link href="#about">About me</Link></div>
          <a className="scroll" href="#work">Scroll</a>
        </section>

        <section id="work" aria-labelledby="work-title">
          <h2 className="section-label" id="work-title"><span>−20 M</span> Selected work</h2>


          <div className="project-grid">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.href}
                index={index}
                title={project.title}
                status={project.status}
                description={project.description}
                href={project.href}
                logoSrc={project.logoSrc}
                previewAlt={project.previewAlt}
              />
            ))}

            {process.env.NODE_ENV === "development" && (
              <article className="project-card project-card--draft">
                <div className="project-preview">
                  <span>Future project preview</span>
                </div>

                <div className="project-content">
                  <p className="project-status">Draft · Development only</p>
                  <h3>Project template</h3>
                  <p>Replace this content when adding a new project.</p>
                </div>
              </article>
            )}
          </div>
          <p>
            <Link href="/previous-work">Browse previous work →</Link>
          </p>
        </section>

        <section id="about" aria-labelledby="about-title">
          <h2 className="section-label" id="about-title"><span>−50 M</span> About</h2>
          <p>I’m Fahri Can Genc, a web and mobile developer interested in building thoughtful, useful digital experiences.</p>
          <Link className="cta" href="#contact">Get in touch</Link>
        </section>
        <section id="contact" aria-labelledby="contact-title">
          <p className="section-label"><span>−100 M</span> Contact</p>
          <h2 id="contact-title">Have something worth building?</h2>
          <p>I’m open to web and mobile projects, collaborations, and conversations about new ideas.</p>
          <a className="cta" href={emailHref}>Send an email</a>
          <ContactLinks />
        </section>
      </main>
  );
}
