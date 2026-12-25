import Link from "next/link";
import ProjectCard from "../components/ProjectCard";
import { previousProjects } from "../data/projects";
import { pageMetadata } from "../seo";

export const metadata = pageMetadata("previous-work");

export default function PreviousWorkPage() {
  return (
    <main id="main" tabIndex={-1} className="previous-work">
      <section aria-labelledby="previous-work-title">
        <Link className="case-back" href="/#work">← Back to selected work</Link>

        <h1 id="previous-work-title">Previous work</h1>
        <p>A look at my earlier personal and group projects.</p>

        <div className="archive-grid">
          {previousProjects.map((project) => (
            <ProjectCard key={project.href} heading="h2" {...project} />
          ))}
        </div>
      </section>
    </main>
  );
}
