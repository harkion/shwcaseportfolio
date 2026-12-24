import PhoneScene from "../../components/PhoneScene";
import ScreenCarousel from "../../components/ScreenCarousel";
import type { Metadata } from "next";
import CaseStudy, { CaseChapter } from "../../components/CaseStudy";

export const metadata: Metadata = {
  title: "Game companion app | Fahri Can Genc",
  description: "My work on game flows, Settings, and a live text-size preview in a group project.",
};

export default function GameCompanionPage() {
  return (
    <CaseStudy href="/projects/game-companion"
      artwork={<PhoneScene project="game-companion" screens={["start screen-gc"]} alt="Galaxy S26 Ultra showing the Sociality launch screen" />}
      facts={[
        { label: "Project type", value: "Group project" },
        { label: "My contribution", value: "Flow sketches, Figma designs & Settings" },
        { label: "Technology", value: "Flutter" },
      ]}>
      <CaseChapter id="flows" depth={20} label="The idea" title="Creating or joining a game">
        <p>I sketched the missing setup steps on paper, then split the flow in Figma by who had the invitation and who needed one.</p>
        <div className="case-columns">
          <div>
            <h3>Hosting a game</h3>
            <p>In my design for the skatepark scenario, the host can see who has joined before pressing Start. The lobby shows six places and a participant count, so the host can tell at a glance who’s still missing.</p>
          </div>
          <div>
            <h3>Joining the group</h3>
            <p>Players in the room can scan a QR code from the host’s screen. If scanning isn’t convenient, the host can switch to a four-digit PIN and copy it to share. Both routes lead to the same group.</p>
          </div>
        </div>
      </CaseChapter>
      <CaseChapter id="settings" depth={40} label="Inside the app" title="Making text size easier to judge">
        <div className="case-columns">
          <div>
            <h3>The first version</h3>
            <p>I built Settings from my Figma design. Players could change the text size, but they had to return to the game to see whether they could comfortably read it.</p>
          </div>
          <div>
            <h3>A live preview</h3>
            <p>I put a sample directly below the slider. Dragging changes the sample, and releasing applies the size across the app. A reset brings the text back to 100%, giving players a starting point for comparison.</p>
          </div>
        </div>
        <ScreenCarousel label="Text size comparison" minWidth={330}>
          <figure>
            <PhoneScene detail project="game-companion" screens={["settings"]} alt="Settings at default text size" />
            <figcaption>At 100%, the sample shows the starting text size.</figcaption>
          </figure>
          <figure>
            <PhoneScene detail project="game-companion" screens={["preview"]} alt="Live preview with larger text" />
            <figcaption>Dragging the slider enlarges the sample before the change is applied.</figcaption>
          </figure>
        </ScreenCarousel>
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
