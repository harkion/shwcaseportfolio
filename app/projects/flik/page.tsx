import Image from "next/image";
import ScreenCarousel from "../../components/ScreenCarousel";
import ProjectImages from "../../components/ProjectImages";
import type { Metadata } from "next";
import CaseStudy, { CaseChapter, CaseVideo } from "../../components/CaseStudy";

export const metadata: Metadata = {
  title: "Flik | Fahri Can Genc",
  description: "How I designed and built Flik, a mobile app that helps people decide what to eat.",
};

// Window each original design board to a single screen, in source pixels.
function DesignScreens({ board, slides }: {
  board: "onboarding" | "mood-check";
  slides: [number, number, number, string][];
}) {
  const onboarding = board === "onboarding";
  return (
    <ScreenCarousel label={onboarding ? "Onboarding designs" : "Mood check designs"}>
      {slides.map(([x, y, height, caption]) => (
        <figure key={caption}>
          <div className="design-screen" data-device="phone">
            <svg viewBox={`${x} ${y} 293 ${height}`} role="img" aria-label={caption}>
              <image href={`/projects/flik/${board}.png`} width={onboarding ? 3534 : 1138} height={onboarding ? 1802 : 1774} />
            </svg>
          </div>
          <figcaption>{caption}</figcaption>
        </figure>
      ))}
    </ScreenCarousel>
  );
}

export default function FlikPage() {
  return (
    <CaseStudy href="/projects/flik"
      artwork={
        <div className="flik-hero">
          <Image className="flik-backdrop" src="/projects/flik/handheld.png" alt="" fill sizes="320px" />
          <div className="flik-photo">
            <Image src="/projects/flik/handheld.png" alt="" fill preload sizes="864px" />
            <Image className="flik-display" src="/projects/flik/meal-selection-screen.png"
              alt="Flik suggesting grilled chicken shawarma on an iPhone held in a kitchen"
              width={460} height={996} preload />
          </div>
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
        <ProjectImages project="flik" shape="phone" carousel="Meal and recipe" screens={[
          ["meal","Grilled chicken shawarma with nutritional information and quick steps","The meal page explains why Flik suggested this dish."],
          ["ingredients","Ingredient list with quantities for chicken shawarma","The ingredient list shows how much of each item to prepare."],
          ["recipe","Numbered cooking instructions for the chosen meal","The recipe breaks cooking down into numbered steps."],
        ]} />
        <div className="case-columns">
          <div>
            <p>This clip shows the working app. I answer the mood question, choose a meal, and open its recipe.</p>
            <p>In the mood-check designs, someone can choose a face for how they feel, then adjust their energy before tapping “Find my meal.”</p>
          </div>
          <CaseVideo autoPlay src="/projects/flik/demo.mp4" poster="/projects/flik/meal-selection-screen.png" label="Flik walkthrough: from the mood question to a meal and its recipe" />
        </div>

      </CaseChapter>
      <CaseChapter id="decisions" depth={60} label="Decisions & development" title="Design decisions">
        <div className="decision-row">
          <div>
            <h3>Three ways to choose a budget</h3>
            <p>In my design explorations, I compared buttons, a slider, and a swipe interaction for the same three price ranges: €, €€, and €€€. The question was how to make those choices clear before someone touched the screen.</p>
            <p>Buttons put all three prices in view. A slider needs three clear stops; otherwise it looks like someone can choose a value between € and €€. With a swipe, the screen needs a cue that there are other prices to choose from.</p>
            <p>The Figma board shows the button design. With the middle option selected, both the cheaper and more expensive alternatives remain visible. The slider and swipe were design explorations.</p>
          </div>
          <DesignScreens board="onboarding" slides={[
            [2145,119,636,"Budget: the middle price range is selected."],
            [1305,119,636,"Dietary preferences appear before cuisine choices."],
            [1725,119,714,"Cuisine choices use a grid of illustrated tiles."],
            [2565,1027,636,"Cooking habits complete the preference questions."],
          ]} />
        </div>
        <div className="decision-row">
          <div>
            <h3>Development decisions</h3>
            <p>Onboarding asks about dietary restrictions, cuisine preferences, budget and cooking habits. I kept the mood check separate so it can run again each time someone opens Flik.</p>
            <a href="/projects/flik/flow.png">View the original Flik app flow ↗</a>
          </div>
          <DesignScreens board="mood-check" slides={[
            [193,108,636,"Neutral mood and medium energy."],
            [193,1003,636,"Low mood and low energy."],
            [793,643,636,"High mood and high energy."],
          ]} />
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
