import type { Metadata } from "next";
import CaseStudy, { CaseChapter, CaseImage, CaseVideo } from "../../components/CaseStudy";

export const metadata: Metadata = {
  title: "ZEST ZOO | Fahri Can Genc",
  description: "A personal fitness app design exploring a five-question coach quiz and three animal-themed interfaces.",
};

export default function ZestZooPage() {
  return (
    <CaseStudy href="/projects/zest-zoo"
      facts={[
        { label: "Project type", value: "Personal project · App design" },
        { label: "Scope", value: "Coach quiz & themed interfaces" },
        { label: "Tools", value: "Paper sketches & Figma" },
      ]}
      introduction={<p>I designed a fitness app around a question: what if the coach you met during onboarding stayed with you when it was time to get up and move?</p>}
      media={<CaseImage src="/projects/zest-zoo/coach-themes.png" width={1066} height={2036}
        alt="Grey koala, green panda, and orange squirrel interface designs."
        caption="Three coaches, each with a distinct colour palette that follows the user through the interface." />}>
      <CaseChapter id="idea" depth={20} label="The idea" title="From paper to a five-question quiz">
        <div className="case-columns">
          <p>I started with paper sketches before moving into Figma. In the onboarding design, five questions ask about time spent sitting, movement breaks, energy, exercise habits, and motivation. The result pairs the user with a squirrel, koala, or panda coach.</p>
          <CaseImage src="/projects/zest-zoo/coach-quiz.png" width={2110} height={1578}
            alt="Five quiz screens with blue selected answers above the same questions in their unanswered states."
            caption="The Continue button is grey before an answer is selected and blue afterward. The final question changes the action to “See My Coach.”" />
        </div>
      </CaseChapter>
      <CaseChapter id="experience" depth={40} label="Inside the experience" title="Project walkthrough">
        <div className="case-columns">
          <p>The colour follows the coach from the greeting to the timer and reward. The koala flow shows a seated spinal twist; the squirrel flow shows a quick energy burst.</p>
          <CaseVideo src="/projects/zest-zoo/demo.mp4" poster="/projects/zest-zoo/coach-quiz.png" label="ZEST ZOO walkthrough" />
        </div>
      </CaseChapter>
      <CaseChapter id="decisions" depth={60} label="Design decisions" title="Why the panda is green">
        <p>I used orange for the squirrel and grey for the koala. For the panda, I chose green instead of black because black looked too close to the koala’s grey. I wanted the three coaches to feel distinct even after the welcome screen was gone.</p>
      </CaseChapter>
      <CaseChapter id="practice" depth={80} label="Related practice" title="Exploring SwiftUI with Zone In">
        <p>Zone In was a related SwiftUI practice experiment. The screenshots shown here document the ZEST ZOO design in Figma.</p>
      </CaseChapter>
    </CaseStudy>
  );
}
