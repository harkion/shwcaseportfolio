import ProjectImages from "../../components/ProjectImages";
import type { Metadata } from "next";
import CaseStudy, { CaseChapter } from "../../components/CaseStudy";

export const metadata: Metadata = {
  title: "Adim | Fahri Can Genc",
  description: "An in-progress SwiftUI language-learning app for my Turkish-speaking mother.",
};

export default function AdimPage() {
  return (
    <CaseStudy href="/projects/adim" endDepth={80}
      artwork={
        <div className="device-hero">
          <ProjectImages project="adim" shape="phone" screens={[["lesson", "Dutch phrase practice in Turkish"]]} />
          <ProjectImages project="adim" shape="tablet" screens={[["garden", "Flower collection on iPad"]]} />
          <ProjectImages project="adim" shape="phone" screens={[["badge", "First lesson badge"]]} />
        </div>
      }
      media={<ProjectImages project="adim" shape="phone" screens={[
          ["lesson","Filiz responds to a Dutch phrase matched to its Turkish meaning","Filiz gives feedback in Turkish after an answer."],
          ["badge","First-step badge and a Dutch phrase on the completion screen","The first badge appears alongside a phrase from the lesson."],
        ]} />}
      facts={[
        { label: "Project type", value: "Personal project" },
        { label: "Technology", value: "SwiftUI" },
        { label: "Stage", value: "In development" },
      ]}>
      <CaseChapter id="motivation" depth={20} label="The motivation" title="Designing for my mother">
        <p>When I think about how Adim should work, I picture my mother opening the app to practise a little Dutch or English. She speaks Turkish. What should she see first, and how much should she have to read before she can start?</p>
      </CaseChapter>
      <CaseChapter id="experience" depth={40} label="The learning experience" title="Making the next lesson easier to find">
        <div className="case-columns">
          <div>
            <h3>Coming back to Home</h3>
            <p>A list of lessons shows what’s available, but it leaves my mother with another question: which one was I doing?</p>
          </div>
          <div>
            <h3>Putting the next lesson first</h3>
            <p>I put a shortcut to the next lesson above the lesson list. My mother can tap “Devam et” (Continue) without remembering which lesson she finished last.</p>
          </div>
        </div>
        <h3>Feedback in Turkish</h3>
        <p>I gave Filiz, the lesson guide, a Turkish voice and small gestures. I kept her painted expression and dropped the lip animation. In the Dutch lessons, a correct answer, a completed lesson and a new badge now have distinct reactions. I’m still checking how noticeable the sounds and animations are on iPad.</p>
      </CaseChapter>
      <CaseChapter id="development" depth={60} label="Development notes" title="A flower for each practice day">
        <p>In the current SwiftUI build, a small orchid sits under each date in the weekly and monthly calendars. An outline marks a day without practice. Completing a lesson fills the petals with purple.</p>
        <ProjectImages project="adim" shape="tablet" carousel="Adim on iPad" screens={[
          ["completion","Turkish lesson summary with Filiz, a badge and the phrase Ik ben moe","iPad preview: a learner can revisit a phrase before continuing."],
          ["garden","Nine labelled flowers in the Turkish flower collection","iPad preview: the collection shows the flowers a learner can discover."],
        ]} />
      </CaseChapter>
    </CaseStudy>
  );
}
