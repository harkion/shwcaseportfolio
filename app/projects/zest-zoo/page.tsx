import ProjectImages from "../../components/ProjectImages";
import type { Metadata } from "next";
import CaseStudy, { CaseChapter, CaseVideo } from "../../components/CaseStudy";

export const metadata: Metadata = {
  title: "Zest Zoo | Fahri Can Genc",
  description: "A personal SwiftUI fitness app exploring a five-question coach quiz and three animal-themed interfaces.",
};

export default function ZestZooPage() {
  return (
    <CaseStudy href="/projects/zest-zoo"
      artwork={
        <div className="device-hero">
          <ProjectImages project="zest-zoo" shape="phone" screens={[["quiz", "Workout preferences"]]} />
          <ProjectImages project="zest-zoo" shape="phone" screens={[["dashboard", "Zest Zoo workout dashboard"]]} />
          <ProjectImages project="zest-zoo" shape="phone" screens={[["coach", "Zipi the squirrel coach"]]} />
        </div>
      }

      facts={[
        { label: "Project type", value: "Personal project · iOS app" },
        { label: "Scope", value: "Coach quiz & themed interfaces" },
        { label: "Tools", value: "Paper sketches, Figma & SwiftUI" },
      ]}
      introduction={<p>I designed a fitness app around a question: what if the coach you met during onboarding stayed with you when it was time to get up and move?</p>}
      media={<ProjectImages project="zest-zoo" shape="phone" screens={[
        ["quiz", "Quiz asking how much time is available for movement each day"],
        ["coach", "Zipi the squirrel introduces short, active workouts"],
      ]} />}>
      <CaseChapter id="idea" depth={20} label="The idea" title="From a paper sketch to a personal coach">
        <div>
          <p>I sketched the path from the opening question to meeting a coach. In Figma, I explored how sitting time, energy and exercise habits could shape that choice.</p>
          <p>The app asks how much time someone can realistically spare. In this example, the result is Zipi, a squirrel who suggests short bursts of activity.</p>
          <a href="/projects/zest-zoo/coach-quiz.png">View the original quiz designs ↗</a>
        </div>
      </CaseChapter>
      <CaseChapter id="experience" depth={40} label="Inside the app" title="A four-minute movement break">
        <div className="workout-flow">
          <ProjectImages project="zest-zoo" shape="phone" carousel="Workout screens" screens={[
            ["dashboard", "Home with Coach Squirrel and a Start Movement button", "Start a session from Home and see weekly progress."],
            ["squirrel", "Staircase Sprint timer showing 3:59 remaining", "Pause the countdown or skip the exercise."],
          ]} />
          <figure>
            <CaseVideo autoPlay src="/projects/zest-zoo/demo.mp4" poster="/projects/zest-zoo/coach.png" label="Zest Zoo walkthrough" />
            <figcaption>Play the walkthrough from the last question to the workout.</figcaption>
          </figure>
        </div>
      </CaseChapter>
      <CaseChapter id="decisions" depth={60} label="Design decisions" title="Why the panda is green">
        <div className="case-columns">
          <p>I used orange for the squirrel and grey for the koala. Black looked too close to the koala’s grey, so I chose green for the panda. Each colour carries through Home, the timer and the reward screen.</p>
          <div>
            <p>The koala guides a seated spinal twist. The squirrel offers a quick energy burst. I wanted people to recognise their coach even after the welcome screen was gone.</p>
            <a href="/projects/zest-zoo/coach-themes.png">Compare all three coach designs ↗</a>
          </div>
        </div>
      </CaseChapter>
      <CaseChapter id="practice" depth={80} label="Related practice" title="Exploring SwiftUI with Zone In">
        <p>I practised SwiftUI in a separate experiment called Zone In. In Zest Zoo, I used SwiftUI to connect the quiz to the coach’s Home screen. The walkthrough shows the squirrel’s timed workout running in the iPhone simulator.</p>
      </CaseChapter>
    </CaseStudy>
  );
}
