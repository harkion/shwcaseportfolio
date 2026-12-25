import Depth from "./components/Depth";
import HeroWater from "./components/HeroWater";
import ContactLinks, { emailHref } from "./components/ContactLinks";
import CaseReveal from "./components/CaseReveal";
import ProjectCard from "./components/ProjectCard";
import Link from "next/link";
import { projects } from "./data/projects";
import { origin, pageMetadata, pages } from "./seo";

export const metadata = pageMetadata("home");

export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="home-page">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url: origin,
          name: pages.home.title,
          mainEntity: { "@type": "Person", name: "Fahri Can Genc", jobTitle: "Web & Mobile Developer", url: origin },
        }) }} />
        <section className="hero" aria-labelledby="hero-title">
          <HeroWater />
          <p className="section-label"><span>0 M</span> Portfolio · 2026</p>
          <h1 id="hero-title" aria-label="Fahri Can Genc" className="hero-title">
            <span>Fahri<i aria-hidden="true" /></span> <span>Can</span> <span>Genc</span>
          </h1>
          <strong>Web &amp; mobile developer</strong>
          <p>I design and develop mobile apps and interactive websites. My work ranges from Flik, a recipe app, to Night Light, a 3D tour of Eindhoven’s nightlife built with Studio Krom.</p>
          <div className="actions"><Link className="cta" href="#work">Explore projects</Link>
            <Link href="#about">About me</Link></div>
          <a className="scroll" href="#work" aria-label="Scroll to selected work">Scroll</a>
        </section>

        <section id="work" aria-labelledby="work-title">
          <h2 className="section-label" id="work-title"><Depth from={0} to={20} /> Selected work</h2>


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
          <HeroWater zone="about" />
          <h2 className="section-label" id="about-title"><Depth from={20} to={50} /> About</h2>
          <CaseReveal>
            <p>I work across design and development, from sketching the first user flow to refining how each interaction feels in code.</p>
          </CaseReveal>
          <Link className="cta" href="#contact">Contact me</Link>
        </section>
        <section id="contact" aria-labelledby="contact-title">
          <HeroWater zone="contact" />
          <p className="section-label"><Depth from={50} to={100} /> Contact</p>
          <CaseReveal><h2 id="contact-title">Let’s discuss your project.</h2></CaseReveal>
          <p>I’m open to web and mobile projects. Tell me what you’re building and who it’s for.</p>
          <a className="cta" href={emailHref}>Email me</a>
          <ContactLinks />
        </section>
      </main>
  );
}
