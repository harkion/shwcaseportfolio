import ProjectImages from "../../components/ProjectImages";
import DeviceScene from "../../components/DeviceScene";
import type { Metadata } from "next";
import CaseStudy, { CaseChapter } from "../../components/CaseStudy";

export const metadata: Metadata = {
  title: "Building this portfolio | Fahri Can Genc",
  description: "Learning Next.js, TypeScript, plain CSS, and reusable components through this portfolio.",
};

export default function PortfolioPage() {
  return (
    <CaseStudy href="/projects/portfolio"
      media={false}
      artwork={<DeviceScene src="/projects/portfolio/portfolio-preview.png" alt="Fahri Can Genc portfolio homepage on a MacBook" />}
      facts={[
        { label: "Project type", value: "Personal project" },
        { label: "Stack", value: "Next.js · TypeScript · Plain CSS · Motion" },
        { label: "Stage", value: "In progress" },
      ]}
      introduction={<p>I’m learning Next.js by building this site with TypeScript and plain CSS.</p>}>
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
        <p>The homepage and Previous work each read their own list from <code>projects.ts</code>. Both use the same card. Adding Zest Zoo to the archive meant giving it an entry and a detail page, without adding another card layout to the homepage.</p>
        <p>I used the same approach for the case studies. The shared component handles project facts and navigation. Each page chooses its chapters, so Flik can show a completed walkthrough while Adim ends with development notes.</p>
      </CaseChapter>
      <CaseChapter id="progress" depth={80} label="In progress" title="Continuing to learn">
        <p>At first, every project reused its card logo as the hero image. That worked for an app icon, but I wanted to show the full homepage here. Each project can now use a wide image without changing its card.</p>
        <h3>Choosing how to show the work</h3>
        <p>My teachers suggested showing each interface on the device it was designed for. I compared flat screenshots, exported mockups and frames built with CSS.</p>
        <p>Flat images leave the most room for detail, so I kept the multi-screen Figma boards flat. An exported mockup gives a still image a realistic setting, but I’d have to recreate it for each new screenshot and video.</p>
        <p>I chose reusable CSS frames for individual screens. The same phone frame holds a screenshot or a playable demo, and I can swap in a new recording without rebuilding the frame. The trade-off is less space for the interface, so I kept the bezels thin and the screens facing forward.</p>
      </CaseChapter>
    </CaseStudy>
  );
}
