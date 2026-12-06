import type { Metadata } from "next";
import CaseStudy, { CaseChapter } from "../../components/CaseStudy";

export const metadata: Metadata = {
  title: "Building this portfolio | Fahri Can Genc",
  description: "Learning Next.js, TypeScript, plain CSS, and reusable components through this portfolio.",
};

export default function PortfolioPage() {
  return (
    <CaseStudy href="/projects/portfolio"
      facts={[
        { label: "Project type", value: "Personal project" },
        { label: "Stack", value: "Next.js · TypeScript · Plain CSS · Motion" },
        { label: "Stage", value: "In progress" },
      ]}
      introduction={<p>I am learning Next.js by building this site with TypeScript and plain CSS.</p>}>
      <CaseChapter id="idea" depth={20} label="The idea" title="Learning by building something of my own">
        <p>This portfolio brings a curated selection of my work together, with a separate Previous work page for earlier projects.</p>
      </CaseChapter>
      <CaseChapter id="cards" depth={40} label="Inside the site" title="From three copies to one card">
        <div className="case-columns">
          <div><h3>Before</h3><p>My first project grid repeated the same markup for each project. To change the card layout, I had to edit it in three places.</p></div>
          <div><h3>After</h3><p>Now each project is an entry in a typed list, and one component renders the cards. I can reuse that component for Previous work while keeping the homepage selection separate.</p></div>
        </div>
      </CaseChapter>
      <CaseChapter id="structure" depth={60} label="Development decisions" title="Shared structure, individual stories">
        <p>The project pages now use shared case-study components. The visual structure and CSS stay consistent, while each page keeps its own text, media, and chapters.</p>
      </CaseChapter>
      <CaseChapter id="progress" depth={80} label="In progress" title="Continuing to learn">
        <p>This site remains a work in progress as I learn Next.js and develop the individual case studies.</p>
      </CaseChapter>
    </CaseStudy>
  );
}
