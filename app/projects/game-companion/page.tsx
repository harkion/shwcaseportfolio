import ProjectImages from "../../components/ProjectImages";
import type { Metadata } from "next";
import CaseStudy, { CaseChapter } from "../../components/CaseStudy";

export const metadata: Metadata = {
  title: "Game companion app | Fahri Can Genc",
  description: "My work on game flows, Settings, and a live text-size preview in a group project.",
};

export default function GameCompanionPage() {
  return (
    <CaseStudy href="/projects/game-companion"
      artwork={
        <div className="device-hero">
          <ProjectImages project="game-companion" shape="phone" screens={[["settings", "Text size in Settings"]]} />
          <ProjectImages project="game-companion" shape="phone" screens={[["start screen-gc", "Sociality splash screen"]]} />
          <ProjectImages project="game-companion" shape="phone" screens={[["preview", "Larger text in the live preview"]]} />
        </div>
      }
      facts={[
        { label: "Project type", value: "Group project" },
        { label: "My contribution", value: "Flow sketches, Figma designs & Settings" },
        { label: "Technology", value: "Flutter" },
      ]}>
      <CaseChapter id="flows" depth={20} label="The idea" title="Creating or joining a game">
        <p>I started on paper, sketching the steps missing from the game setup. I then explored two paths in Figma: creating a game and joining one that someone else had already started. In my Figma designs, a host can share a QR code or a PIN. A player can scan the code or enter the PIN to join. I also worked on avatar selection and Settings.</p>
      </CaseChapter>
      <CaseChapter id="settings" depth={40} label="Inside the app" title="Making text size easier to judge">
        <div className="case-columns">
          <div>
            <h3>The first version</h3>
            <p>I built Settings from my Figma design. Players could change the text size, but they had to return to the game to see whether they could comfortably read it.</p>
          </div>
          <div>
            <h3>A live preview</h3>
            <p>I added a sample of text beside the control. As players adjusted the size, the sample changed with it. They could compare sizes without leaving Settings.</p>
          </div>
        </div>
        <ProjectImages project="game-companion" shape="phone" carousel="Text size comparison" screens={[
          ["settings","Settings with the default text size","At 100%, the sample shows the starting text size."],
          ["preview","Live preview with larger text","Dragging the slider enlarges the sample before the change is applied."],
        ]} />
      </CaseChapter>
      <CaseChapter id="testing" depth={60} label="Testing" title="Hands-on testing at HAN University">
        <p>I prepared a Flutter debug build so people at HAN University could try the game themselves. During the session, our team saw two problems with avatar selection.</p>
      </CaseChapter>
      <CaseChapter id="reflection" depth={80} label="Testing findings" title="Choosing an avatar in a group">
        <div className="case-columns">
          <div>
            <h3>Confirming a choice</h3>
            <p>Players didn’t always realise they needed to double-click to select an avatar. Seeing an avatar and knowing how to confirm it were two different problems.</p>
          </div>
          <div>
            <h3>Making room for more players</h3>
            <p>As groups grew, the avatars became crowded. A useful follow-up would be to compare the same screen with small and large groups and see when it becomes hard to tell players apart.</p>
          </div>
        </div>
      </CaseChapter>
    </CaseStudy>
  );
}
