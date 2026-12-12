import ProjectImages from "../../components/ProjectImages";
import type { Metadata } from "next";
import CaseStudy, { CaseChapter } from "../../components/CaseStudy";

export const metadata: Metadata = {
  title: "Building this portfolio | Fahri Can Genc",
  description: "Learning Next.js, TypeScript, plain CSS, and reusable components through this portfolio.",
};

export default function PortfolioPage() {
  return (
    <CaseStudy href="/projects/portfolio"
      hero={<ProjectImages project="portfolio" shape="hero" screens={[
          ["hero","Portfolio homepage at desktop width"],
        ]} />}
      facts={[
        { label: "Project type", value: "Personal project" },
        { label: "Stack", value: "Next.js · TypeScript · Plain CSS · Motion" },
        { label: "Stage", value: "In progress" },
      ]}
      introduction={<p>I am learning Next.js by building this site with TypeScript and plain CSS.</p>}>
      <CaseChapter id="idea" depth={20} label="The idea" title="Learning by building something of my own">
        <p>I wanted visitors to see a few projects on the homepage without losing access to earlier work. That gave me a concrete Next.js problem: how could I build a second project grid without maintaining a second version of every card?</p>
      </CaseChapter>
      <CaseChapter id="cards" depth={40} label="Inside the site" title="From three copies to one card">
        <div className="case-columns">
          <div><h3>Before</h3><p>My first project grid repeated the same markup for each project. To change the card layout, I had to edit it in three places.</p></div>
          <div>
            <h3>After</h3>
            <p>I moved the markup into <code>ProjectCard</code>. Each project now supplies a title, status, description and link through a TypeScript type called <code>ProjectSummary</code>.</p>
          </div>
        </div>
        <ProjectImages project="portfolio" shape="wide" screens={[
          ["selected","Selected work on the homepage"],
          ["archive","Previous work using the same project cards"],
        ]} />
      </CaseChapter>
      <CaseChapter id="structure" depth={60} label="Development decisions" title="Shared structure, individual stories">
        <p>The homepage and Previous work each read their own list from <code>projects.ts</code>. Both use the same card. Adding ZEST ZOO to the archive meant giving it an entry and a detail page, without adding another card layout to the homepage.</p>
        <p>I used the same approach for the case studies. The shared component handles project facts and navigation. Each page chooses its chapters, so Flik can show a completed walkthrough while Adim ends with development notes.</p>
      </CaseChapter>
      <CaseChapter id="progress" depth={80} label="In progress" title="Continuing to learn">
        <p>The hero image is a good example of where the template needed more flexibility. It originally reused the card logo. Now a page can supply its own hero, and the other projects can keep their existing artwork.</p>
      </CaseChapter>
    </CaseStudy>
  );
}
