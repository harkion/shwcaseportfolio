import ProjectImages from "../../components/ProjectImages";
import type { Metadata } from "next";
import CaseStudy, { CaseChapter } from "../../components/CaseStudy";

export const metadata: Metadata = {
  title: "Adim | Fahri Can Genc",
  description: "An in-progress SwiftUI language-learning app for my Turkish-speaking mother.",
};

export default function AdimPage() {
  return (
    <CaseStudy href="/projects/adim" endDepth={80}
      hero={<ProjectImages project="adim" shape="hero" screens={[
          ["hero","Adim language practice overview"],
        ]} />}
      media={<ProjectImages project="adim" shape="phone" screens={[
          ["home","Home with the next lesson first"],
          ["lesson","A language lesson in Adim"],
        ]} />}
      facts={[
        { label: "Project type", value: "Personal project" },
        { label: "Technology", value: "SwiftUI" },
        { label: "Stage", value: "In development" },
      ]}>
      <CaseChapter id="motivation" depth={20} label="The motivation" title="Designing for my mother">
        <p>When I think about how Adim should work, I picture my mother opening the app to practise a little Dutch or English. She speaks Turkish. What should she see first, and how much should she have to read before she can start?</p>
      </CaseChapter>
      <CaseChapter id="experience" depth={40} label="The learning experience" title="Making the next lesson easier to find">
        <div className="case-columns">
          <div>
            <h3>Coming back to Home</h3>
            <p>A list of lessons shows what’s available, but it leaves my mother with another question: which one was I doing?</p>
          </div>
          <div>
            <h3>Putting the next lesson first</h3>
            <p>My plan is to move the next lesson to the top of Home. That gives her a starting point even if she doesn’t remember the title of the last lesson.</p>
          </div>
        </div>
      </CaseChapter>
      <CaseChapter id="development" depth={60} label="Development notes" title="A flower for each practice day">
        <p>In the current SwiftUI build, a small orchid sits under each date in the weekly and monthly calendars. An outline marks a day without practice. Completing a lesson fills the petals with purple.</p>
        <ProjectImages project="adim" shape="phone" screens={[
          ["week","Weekly practice with the potted orchid"],
          ["month","Monthly calendar with purple orchids on practice days"],
        ]} />
      </CaseChapter>
    </CaseStudy>
  );
}
