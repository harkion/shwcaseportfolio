import Link from "next/link";
import type { ProjectSummary } from "../data/projects";
import Image from "next/image";

export default function ProjectCard({
  title,
  status,
  description,
  href,
  logoSrc,
  previewAlt,
  index,
}: ProjectSummary & { index?: number }) {
  const [state, category] = status.split(" · ");
  return (
    <article className="project-card">
      <div className="project-preview">
        {logoSrc ? (
          <Image
            src={logoSrc}
            alt={previewAlt ?? ""}
            fill
            sizes={previewAlt ? "(max-width: 60rem) 95vw, 45rem" : "15rem"}
            className={previewAlt ? "project-screenshot" : "project-logo"}
          />
        ) : (
          <span>{title} preview — coming soon</span>
        )}
      </div>

      <div className="project-content">
        {index !== undefined && <small>−{20 + index * 2} M · 0{index + 1}</small>}
        <div className="card-heading"><h3>{title}</h3>
          {category && <span className="badge" data-state={state}>{state}</span>}
        </div>
        <small>{category ?? state}</small>
        <p>{description}</p>
        <Link aria-label={`View project: ${title}`} href={href}>View project</Link>
      </div>
    </article>
  );
}
