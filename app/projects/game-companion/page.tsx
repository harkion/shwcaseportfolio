import type { Metadata } from "next";
import CaseStudy, { CaseChapter } from "../../components/CaseStudy";

export const metadata: Metadata = {
  title: "Game companion app | Fahri Can Genc",
  description: "My work on game flows, Settings, and a live text-size preview in a group project.",
};

export default function GameCompanionPage() {
  return (
    <CaseStudy href="/projects/game-companion"
      facts={[
        { label: "Project type", value: "Group project" },
        { label: "My contribution", value: "Flow sketches, Figma designs & Settings" },
        { label: "Technology", value: "Flutter" },
      ]}>
      <CaseChapter id="flows" depth={20} label="The idea" title="Making the game flows clearer">
        <p>I sketched missing flows and explored the designs in Figma, including creating or joining a game, choosing an avatar, and adjusting settings.</p>
      </CaseChapter>
      <CaseChapter id="settings" depth={40} label="Inside the app" title="Making text size easier to judge">
        <p>I built the Settings screen from my Figma design. The text-size control let players change the setting, but it was not clear how large the text would look. I added sample text that resized in place so players could judge the result before leaving Settings.</p>
      </CaseChapter>
      <CaseChapter id="testing" depth={60} label="Testing" title="Hands-on testing at HAN University">
        <p>I prepared a Flutter debug build for the hands-on session. The team observed that double-click selection was unclear and avatars became crowded with larger groups.</p>
      </CaseChapter>
      <CaseChapter id="reflection" depth={80} label="Reflection" title="Separating findings from fixes">
        <p>The session identified issues to address. The observations above are testing findings, not claims that those issues were resolved.</p>
      </CaseChapter>
    </CaseStudy>
  );
}
