import type { Metadata } from "next";
import CaseStudy, { CaseChapter } from "../../components/CaseStudy";

export const metadata: Metadata = {
  title: "Adim | Fahri Can Genc",
  description: "An in-progress SwiftUI language-learning app for my Turkish-speaking mother.",
};

export default function AdimPage() {
  return (
    <CaseStudy href="/projects/adim" endDepth={80}
      facts={[
        { label: "Project type", value: "Personal project" },
        { label: "Technology", value: "SwiftUI" },
        { label: "Stage", value: "In development" },
      ]}>
      <CaseChapter id="motivation" depth={20} label="The motivation" title="A personal reason to build.">
        <p>I’m building a SwiftUI app for my Turkish-speaking mother to practise Dutch and English.</p>
      </CaseChapter>
      <CaseChapter id="experience" depth={40} label="The learning experience" title="Making the next lesson easier to find">
        <p>One design decision is to move the next lesson to the top of Home, making it easier to see where to continue learning.</p>
      </CaseChapter>
      <CaseChapter id="development" depth={60} label="Development notes" title="Still taking shape">
        <p>Adim is in development. These notes describe the direction of the project, not a publicly released app or a finished set of features.</p>
      </CaseChapter>
    </CaseStudy>
  );
}
