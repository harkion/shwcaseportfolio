import type { Metadata } from "next";
import CaseStudy, { CaseChapter } from "../../components/CaseStudy";

export const metadata: Metadata = {
  title: "Night Light | Fahri Can Genc",
  description: "A team project with Krom Studio exploring nightlife stories through a 3D street.",
};

export default function WhoOwnsTheNightPage() {
  return (
    <CaseStudy href="/projects/who-owns-the-night"
      facts={[
        { label: "Project type", value: "Team project" },
        { label: "Studio", value: "Krom Studio" },
        { label: "My contribution", value: "Map API research & interaction planning" },
      ]}
      introduction={<p>“Who Owns the Night?” was our project question. Our team’s answer was Night Light, an experience where visitors explore nightlife stories through a 3D street.</p>}>
      <CaseChapter id="question" depth={20} label="The idea" title="Who owns the night?">
        <p>Night Light explores this question through nightlife stories. The project question and the experience have different names: “Who Owns the Night?” is the question; Night Light is our team’s project.</p>
      </CaseChapter>
      <CaseChapter id="experience" depth={40} label="Inside the experience" title="A street of nightlife stories">
        <p>Visitors explore stories through a 3D street. This experience is the team’s work, rather than an independently built project.</p>
      </CaseChapter>
      <CaseChapter id="contribution" depth={60} label="Research & planning" title="My part in the project">
        <p>My contribution included map API research and planning map interactions. That research and planning are separate from the team’s implementation of the experience.</p>
      </CaseChapter>
    </CaseStudy>
  );
}
