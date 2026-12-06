import type { Metadata } from "next";
import CaseStudy, { CaseChapter, CaseImage, CaseVideo } from "../../components/CaseStudy";

export const metadata: Metadata = {
  title: "Flik | Fahri Can Genc",
  description: "How I designed and built Flik, a mobile app that helps people decide what to eat.",
};

const moodMedia = (
  <CaseImage src="/projects/flik/mood-check.png" width={1138} height={1774}
    alt="Three Flik designs showing selected mood faces and energy slider positions."
    caption="Figma explorations: mood and energy are separate inputs before choosing a meal." />
);

export default function FlikPage() {
  return (
    <CaseStudy href="/projects/flik"
      facts={[
        { label: "Project type", value: "Mobile application" },
        { label: "Scope", value: "Design & development" },
        { label: "Role", value: "Independent project" },
      ]}
      introduction={<p>Flik helps people answer a familiar question: what should I eat today? I designed and developed the app independently.</p>}
      media={moodMedia}>
      <CaseChapter id="idea" depth={20} label="The idea" title="Making the everyday food decision easier.">
        <div className="case-columns">
          <div>
            <h3>What to ask once, and what to ask again</h3>
            <p>I designed onboarding around four questions: what dietary restrictions do you have, which cuisines do you like, what is your budget, and do you usually cook or eat out?</p>
          </div>
          <div>
            <h3>A separate mood check</h3>
            <p>A survey with 21 responses informed the mood check. I kept it separate from onboarding: dietary preferences might stay the same for months, but what someone feels like eating can change from one meal to the next.</p>
          </div>
        </div>
      </CaseChapter>
      <CaseChapter id="app" depth={40} label="Inside the app" title="From a mood to a recipe">
        <div className="case-columns">
          <div>
            <p>This clip shows the working app. I answer the mood question, choose a meal, and open its recipe.</p>
            <p>In the mood-check designs, someone can choose a face for how they feel, then adjust their energy before tapping “Find my meal.”</p>
          </div>
          <CaseVideo src="/projects/flik/demo.mp4" label="Flik walkthrough: from the mood question to a meal and its recipe" />
        </div>
      </CaseChapter>
      <CaseChapter id="decisions" depth={60} label="Decisions & development" title="Three ways to choose a budget">
        <div className="case-columns">
          <div>
            <p>In my design explorations, I compared buttons, a slider, and a swipe interaction for the same three price ranges: €, €€, and €€€. The question was how to make those choices clear before someone touched the screen.</p>
            <p>Buttons put all three prices in view. A slider needs three clear stops; otherwise it looks like someone can choose a value between € and €€. With a swipe, the screen needs a cue that there are other prices to choose from.</p>
            <p>These were design alternatives, not three controls I shipped.</p>
          </div>
          <CaseImage src="/projects/flik/onboarding.png" width={3534} height={1802}
            alt="Flik onboarding designs for dietary needs, cuisine preferences, budget, and cooking habits; the budget screen shows three price buttons."
            caption="This Figma board shows the button version of the budget question. The middle price range is selected." />
        </div>
      </CaseChapter>
      <CaseChapter id="outcome" depth={80} label="Outcome" title="Designed and developed independently.">
        <p>Flik is a completed mobile app. The walkthrough above demonstrates the mood-to-recipe flow; the Figma boards document the design explorations behind it.</p>
      </CaseChapter>
    </CaseStudy>
  );
}
