import ProjectImages from "../../components/ProjectImages";
import type { Metadata } from "next";
import CaseStudy, { CaseChapter } from "../../components/CaseStudy";

export const metadata: Metadata = {
  title: "Night Light | Fahri Can Genc",
  description: "A team project with Studio Krom exploring nightlife stories through a 3D street.",
};

export default function WhoOwnsTheNightPage() {
  return (
    <CaseStudy href="/projects/who-owns-the-night"
      hero={<ProjectImages project="who-owns-the-night" shape="hero" screens={[
          ["hero","Night Light’s fictional street in Eindhoven"],
        ]} />}
      facts={[
        { label: "Project type", value: "Team project" },
        { label: "Studio", value: "Studio Krom" },
        { label: "My contribution", value: "Map API research & interaction planning" },
      ]}
      introduction={<p>Night Light is a team project with Studio Krom. Visitors explore a 3D street to discover stories about nightlife.</p>}>
      <CaseChapter id="question" depth={20} label="The idea" title="Who owns the night?">
        <p>Studio Krom asked us “Who Owns the Night?” Our team focused on the positive side of nightlife in Eindhoven: the moments of kindness people remember after a night out.</p>
      </CaseChapter>
      <CaseChapter id="experience" depth={40} label="Inside the experience" title="A street of nightlife stories">
        <p>The street loops through a station, a bar street and an alley. At a story bubble, visitors can stop to listen or keep walking. In the alley, footsteps, voices and a passing train layer over the sound of night traffic.</p>
        <ProjectImages project="who-owns-the-night" shape="wide" screens={[
          ["station","Station entrance in Street View"],
          ["story","Story bubble with listening and walking options"],
          ["alley","Night-time view of the alley"],
        ]} />
      </CaseChapter>
      <CaseChapter id="contribution" depth={60} label="Research & planning" title="My part in the project">
        <div className="case-columns">
          <div>
            <h3>Map research</h3>
            <p>I researched map APIs for the project. The technical question was how a map could represent the places behind the stories.</p>
          </div>
          <div>
            <h3>Interaction planning</h3>
            <p>I also worked on how visitors might interact with a map. The design question was how someone could go from exploring a place to discovering a story there.</p>
          </div>
        </div>
        <p>My work focused on that research and planning. The 3D street was a team effort.</p>
      </CaseChapter>
      <CaseChapter id="outcome" depth={80} label="Outcome" title="Listen to a story or share your own">
        <p>We completed Night Light as a web experience. Visitors can explore the street on desktop or mobile and contribute a story from their own night out.</p>
        <a href="https://studio-krom-3.vercel.app/">Explore Night Light ↗</a>
      </CaseChapter>
    </CaseStudy>
  );
}
