import ProjectImages from "../../components/ProjectImages";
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
      artwork={
        <div className="device-hero">
          <ProjectImages project="flik" shape="phone" screens={[["meal-selection-screen", "Flik meal suggestions"]]} />
          <ProjectImages project="flik" shape="phone" screens={[["meal", "Chicken shawarma meal details"]]} />
          <ProjectImages project="flik" shape="phone" screens={[["recipe", "Step-by-step recipe instructions"]]} />
        </div>
      }
      facts={[
        { label: "Project type", value: "Mobile application" },
        { label: "Scope", value: "Design & development" },
        { label: "Role", value: "Independent project" },
      ]}
      introduction={<p>Flik helps people decide what to eat, from a quick mood check to a recipe they can cook.</p>}
      media={<ProjectImages project="flik" shape="phone" screens={[
          ["mood-screen","Mood and energy check"],
          ["meal-selection-screen","Meal selection"],
        ]} />}>
      <CaseChapter id="idea" depth={20} label="The idea" title="Making the everyday food decision easier.">
        <p>A survey with 21 responses informed the mood check. I kept dietary needs and favourite cuisines in onboarding, then asked about mood and energy when it was time to choose a meal.</p>
        <div className="idea-facts">
          <div><h3>The problem</h3><p>Knowing which foods you like doesn’t always tell you what you feel like eating today.</p></div>
          <div><h3>Intended audience</h3><p>People choosing a meal around their budget, dietary needs and energy.</p></div>
          <div><h3>My contribution</h3><p>I designed and developed Flik independently.</p></div>
        </div>
      </CaseChapter>
      <CaseChapter id="app" depth={40} label="Inside the app" title="From a mood to a recipe">
        <ProjectImages project="flik" shape="phone" screens={[
          ["meal","Grilled chicken shawarma with nutritional information and quick steps","The meal page explains why Flik suggested this dish."],
          ["ingredients","Ingredient list with quantities for chicken shawarma","The ingredient list shows how much of each item to prepare."],
          ["recipe","Numbered cooking instructions for the chosen meal","The recipe breaks cooking down into numbered steps."],
        ]} />
        <div className="case-columns">
          <div>
            <p>This clip shows the working app. I answer the mood question, choose a meal, and open its recipe.</p>
            <p>In the mood-check designs, someone can choose a face for how they feel, then adjust their energy before tapping “Find my meal.”</p>
          </div>
          <CaseVideo src="/projects/flik/demo.mp4" poster="/projects/flik/meal-selection-screen.png" label="Flik walkthrough: from the mood question to a meal and its recipe" />
        </div>

      </CaseChapter>
      <CaseChapter id="decisions" depth={60} label="Decisions & development" title="Design decisions">
        <div className="case-columns">
          <div>
            <h3>Three ways to choose a budget</h3>
            <p>In my design explorations, I compared buttons, a slider, and a swipe interaction for the same three price ranges: €, €€, and €€€. The question was how to make those choices clear before someone touched the screen.</p>
            <p>Buttons put all three prices in view. A slider needs three clear stops; otherwise it looks like someone can choose a value between € and €€. With a swipe, the screen needs a cue that there are other prices to choose from.</p>
            <p>The Figma board shows the button design. With the middle option selected, both the cheaper and more expensive alternatives remain visible. The slider and swipe were design explorations.</p>
          </div>
          <CaseImage src="/projects/flik/onboarding.png" width={3534} height={1802}
            alt="Flik onboarding designs for dietary needs, cuisine preferences, budget, and cooking habits; the budget screen shows three price buttons."
            caption="This Figma board shows the button version of the budget question. The middle price range is selected." />
        </div>
        <div className="case-columns decision-row">
          <div>
            <h3>Development decisions</h3>
            <p>Onboarding asks about dietary restrictions, cuisine preferences, budget and cooking habits. I kept the mood check separate so it can run again each time someone opens Flik.</p>
          </div>
          {moodMedia}
        </div>
      </CaseChapter>
      <CaseChapter id="outcome" depth={80} label="Outcome & reflection" title="Designed and developed independently.">
        <div className="case-columns">
          <div>
            <h3>What I built</h3>
            <p>I designed and developed the mobile app independently. The walkthrough follows one complete decision: answering the mood question, choosing a meal and opening its recipe.</p>
          </div>
          <div>
            <h3>What I’d test next</h3>
            <p>Can someone tell there are exactly three budget choices before touching the control? That’s the question I’d use to compare the Figma versions with people trying Flik for the first time.</p>
          </div>
        </div>
      </CaseChapter>
    </CaseStudy>
  );
}
