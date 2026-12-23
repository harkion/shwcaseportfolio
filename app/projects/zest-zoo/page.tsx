import ProjectImages from "../../components/ProjectImages";
import type { Metadata } from "next";
import CaseStudy, { CaseChapter, CaseImage, CaseVideo } from "../../components/CaseStudy";

export const metadata: Metadata = {
  title: "ZEST ZOO | Fahri Can Genc",
  description: "A personal fitness app design exploring a five-question coach quiz and three animal-themed interfaces.",
};

export default function ZestZooPage() {
  return (
    <CaseStudy href="/projects/zest-zoo"
      hero={<ProjectImages project="zest-zoo" shape="hero" screens={[
          ["hero","Squirrel, koala and panda coach designs"],
        ]} />}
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
          <div>
            <p>I started with paper sketches of the path from the first question to meeting a coach. In Figma, I turned that path into a five-question quiz about sitting time, movement breaks, energy, exercise habits and motivation.</p>
            <p>The result pairs the person taking the quiz with a squirrel, koala or panda. The final button changes from “Continue” to “See My Coach” to signal what comes next.</p>
          </div>
          <CaseImage src="/projects/zest-zoo/coach-quiz.png" width={2110} height={1578}
            alt="Five quiz screens with blue selected answers above the same questions in their unanswered states."
            caption="The Continue button is grey before an answer is selected and blue afterward. The final question changes the action to “See My Coach.”" />
        </div>
      </CaseChapter>
      <CaseChapter id="experience" depth={40} label="Inside the experience" title="From the coach quiz to a workout">
        <div className="case-columns">
          <div>
            <h3>From a greeting to a movement break</h3>
            <p>The koala guides a seated spinal twist. The squirrel offers a quick energy burst. Each coach’s colour carries through Home, the exercise timer and the reward screen.</p>
            <p>I also explored how someone could look back at their progress and achievements, then manage their profile and settings in the same visual style.</p>
          </div>
          <CaseVideo src="/projects/zest-zoo/demo.mp4" poster="/projects/zest-zoo/coach-quiz.png" label="ZEST ZOO walkthrough" />
        </div>
      </CaseChapter>
      <CaseChapter id="decisions" depth={60} label="Design decisions" title="Why the panda is green">
        <p>I used orange for the squirrel and grey for the koala. For the panda, I chose green instead of black because black looked too close to the koala’s grey. I wanted the three coaches to feel distinct even after the welcome screen was gone.</p>
        <ProjectImages project="zest-zoo" shape="phone" screens={[
          ["squirrel","Orange Staircase Sprint timer with Coach Squirrel","The squirrel’s orange theme carries into the four-minute workout."],
          ["koala","Grey koala stretch"],
          ["panda","Green panda Home screen"],
        ]} />
      </CaseChapter>
      <CaseChapter id="practice" depth={80} label="Related practice" title="Exploring SwiftUI with Zone In">
        <p>ZEST ZOO is a Figma design. Alongside it, I used a separate experiment called Zone In to practise SwiftUI. The walkthrough here shows the ZEST ZOO prototype.</p>
      </CaseChapter>
    </CaseStudy>
  );
}
