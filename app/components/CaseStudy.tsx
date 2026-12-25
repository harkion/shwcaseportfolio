import HeroWater from "./HeroWater";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { projects, previousProjects } from "../data/projects";
import CaseReveal from "./CaseReveal";
import Depth from "./Depth";
import DemoVideo from "./DemoVideo";
import ContactLinks from "./ContactLinks";

type Fact = { label: string; value: string };

// Project identity stays in projects.ts; each page owns its case-study content.
export default function CaseStudy({
  href,
  facts,
  introduction,
  media,
  artwork,
  children,
  endDepth = 100,
}: {
  href: string;
  facts: Fact[];
  introduction?: ReactNode;
  media?: ReactNode;
  children: ReactNode;
  endDepth?: 80 | 100;
  artwork?: ReactNode;
}) {
  const allProjects = [...projects, ...previousProjects];
  const index = allProjects.findIndex((project) => project.href === href);
  const project = allProjects[index];
  if (!project) throw new Error(`Missing project summary: ${href}`);
  const [status, category] = project.status.split(" · ");
  const prev = allProjects[(index + allProjects.length - 1) % allProjects.length];
  const next = allProjects[(index + 1) % allProjects.length];
  const previous = previousProjects.some((item) => item.href === href);
  const backHref = previous ? "/previous-work" : "/#work";
  const backLabel = previous ? "Previous work" : "Selected work";

  return (
    <main id="main" tabIndex={-1} className="case-study">
      {artwork ?? (
        <div className={`case-hero${project.previewAlt ? " case-hero--screen" : ""}`}>
          {project.previewAlt && project.logoSrc ? (
            <div data-device="wide" className="portfolio-device">
              <Image src={project.logoSrc} alt={project.previewAlt} fill sizes="70vw" />
            </div>
          ) : project.logoSrc && (
            <Image
              src={project.logoSrc}
              alt=""
              fill
              loading="eager"
              sizes="320px"
            />
          )}
        </div>
      )}

      <section className="case-band case-intro" aria-labelledby="project-title">
        <HeroWater zone="about" />
        <div className="case-container">
          <Link className="case-back" href={backHref}>
            ← {backLabel}
          </Link>
          <div className="case-columns">
            <header>
              <p className="case-depth">
                <span>0 M</span>
              </p>
              <h1 id="project-title">{project.title}</h1>
              <div className="case-meta">
                <span className="badge" data-state={status}>{status}</span>
                {category}
              </div>
              <div className="case-lead">
                {introduction ?? <p>{project.description}</p>}
              </div>
              <dl className="case-facts">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
              {project.repository && (
                <a className="case-repo" href={project.repository}>View code on GitHub ↗</a>
              )}
            </header>
            <div className="case-intro-media">
              {media ??
                (project.logoSrc && (
                  <div className="case-artwork">
                    <Image
                      src={project.logoSrc}
                      alt=""
                      fill
                      sizes="(max-width: 800px) 80vw, 480px"
                    />
                  </div>
                ))}
            </div>
          </div>
        </div>
      </section>

      {children}

      <section
        className="case-band case-onward"
        aria-labelledby="continue-title"
      >
        <HeroWater zone="contact" />
        <div className="case-container">
          <p className="case-depth" id="continue-title">
            <Depth from={endDepth - 20} to={endDepth} /> Continue exploring
          </p>
          <nav className="case-columns case-navigation" aria-label="Project navigation">
            {[
              { label: "Previous project", item: prev, rel: "prev" },
              { label: "Next project", item: next, rel: "next" },
            ].map(({ label, item, rel }) => (
              <div key={rel}>
                <h2>{label}</h2>
                <Link className="case-next" href={item.href} rel={rel}
                  aria-label={`${label}: ${item.title}`}>
                  <span className="case-next-title">{item.title}</span>
                  <span>{item.status}</span>
                  <span className="case-next-action">
                    View project <span aria-hidden="true">↗</span>
                  </span>
                </Link>
              </div>
            ))}
          </nav>
          <div>
              <h2>Get in touch</h2>
              <ContactLinks />
          </div>
          <Link className="case-back case-back-bottom" href={backHref}>
            ← {backLabel}
          </Link>
        </div>
      </section>
    </main>
  );
}

export function CaseChapter({
  id,
  depth,
  label,
  title,
  children,
}: {
  id: string;
  depth: 20 | 40 | 60 | 80;
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      className={`case-band case-depth-${depth}`}
      aria-labelledby={`${id}-title`}
    >
      <div className="case-container">
        <p className="case-depth">
          <Depth from={depth - 20} to={depth} /> {label}
        </p>
        <CaseReveal>
          <h2 id={`${id}-title`} className="case-chapter-title">
            {title}
          </h2>
          {children}
        </CaseReveal>
      </div>
    </section>
  );
}

export function CaseImage({
  src,
  alt,
  width,
  height,
  caption,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
}) {
  return (
    <figure className="case-image">
      <div className="case-image-frame">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(max-width: 800px) 90vw, 580px"
        />
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function CaseVideo({
  src,
  label,
  poster,
  autoPlay = false,
}: {
  src: string;
  label: string;
  poster?: string;
  autoPlay?: boolean;
}) {
  return (
    <div className="video-device" data-device="phone">
      <DemoVideo
        className="project-video"
        autoPlay={autoPlay}
        loop
        src={src}
        poster={poster}
        aria-label={label}
      >
        <a href={src}>Open {label}</a>
      </DemoVideo>
    </div>
  );
}
