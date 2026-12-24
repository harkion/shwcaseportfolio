import PhoneScene, { AdimHands } from "../../components/PhoneScene";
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
      artwork={<PhoneScene project="adim" screens={["feedback", "first-lesson"]} alt="A correct answer and the first lesson badge in Adim on two iPhones" />}
      media={<ProjectImages project="adim" shape="phone" screens={[
          ["dashboard","Dutch lessons with the next activity above the A1 list","Devam et takes the learner straight to the next lesson."],
          ["first-lesson","Merhaba, dünya lesson completed with the İlk adım badge","The first lesson earns İlk adım (First step)."],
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
        <AdimHands />
        <h3>Listening and matching cards</h3>
        <ProjectImages project="adim" shape="phone" carousel="Practice and matching cards" screens={[
          ["practice","Pratik with a Dutch sentence and its Turkish translation","Pratik lets my mother replay a sentence at normal speed or slow it down."],
          ["cards","Kartlar topic selection with three difficulty levels","In Kartlar, she can choose a topic and start with three, five or eight pairs."],
          ["matching","Eşini bul with three pictures and three Dutch phrases","She taps a picture and its Dutch phrase, like the suitcase and “Ik heb één koffer.”"],
        ]} />
      </CaseChapter>
      <CaseChapter id="development" depth={60} label="Development notes" title="A flower for each practice day">
        <p>In the current SwiftUI build, a small orchid sits under each date in the weekly and monthly calendars. An outline marks a day without practice. Completing a lesson fills the petals with purple.</p>
        <ProjectImages project="adim" shape="phone" carousel="Lesson feedback and achievements" screens={[
          ["feedback","Adim confirms that Hallo means Merhaba","Filiz gives feedback in Turkish after a correct answer."],
          ["badges","Gelişimim showing the earned İlk adım badge and the next milestones","Gelişimim keeps the first badge alongside the next milestones."],
        ]} />
        <h3>From lesson to progress on iPad</h3>
        <ProjectImages project="adim" shape="tablet" carousel="Adim on iPad" screens={[
          ["ipad-completion","Completed Dutch lesson on iPad with the next lesson available","The summary brings back “Hallo” before offering the next lesson."],
          ["ipad-badges","Gelişimim on iPad with the first orchid and İlk adım badge","The calendar and badge collection show what one lesson changed."],
          ["garden","Nine labelled flowers in the Turkish flower collection","iPad preview: the collection shows the flowers a learner can discover."],
        ]} />
      </CaseChapter>
    </CaseStudy>
  );
}
