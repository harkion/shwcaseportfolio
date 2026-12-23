import Image from "next/image";

import type { Metadata } from "next";
import CaseStudy, { CaseChapter } from "../../components/CaseStudy";

export const metadata: Metadata = {
  title: "Night Light | Fahri Can Genc",
  description: "A team project with Studio Krom exploring nightlife stories through a 3D street.",
};

function StreetScreen({ scene, alt }: {
  scene: "home" | "bar" | "station" | "story" | "alley";
  alt: string;
}) {
  const src = `/projects/who-owns-the-night/${scene}.jpg`;
  return (
    <a className="street-screen" data-device="wide" href={src} aria-label={`Open full screenshot: ${alt}`}>
      <Image src={src} alt={alt} width={scene === "home" ? 1456 : 1280} height={scene === "home" ? 904 : 720} sizes="(max-width: 800px) 80vw, 680px" />
    </a>
  );
}

export default function WhoOwnsTheNightPage() {
  return (
    <CaseStudy href="/projects/who-owns-the-night"
      artwork={
        <div className="street-hero">
          <StreetScreen scene="home" alt="Night Light home screen with the Follow the Light button" />
        </div>
      }
      facts={[
        { label: "Project type", value: "Team project" },
        { label: "Studio", value: "Studio Krom" },
        { label: "My contribution", value: "Map research, Street View controls & spatial audio" },
      ]}
      introduction={<p>Night Light is a team project with Studio Krom. Visitors explore a 3D street to discover stories about nightlife.</p>}>
      <CaseChapter id="question" depth={20} label="The idea" title="Who owns the night?">
        <p>Studio Krom asked us “Who Owns the Night?” Our team focused on the positive side of nightlife in Eindhoven: the moments of kindness people remember after a night out.</p>
      </CaseChapter>
      <CaseChapter id="experience" depth={40} label="Inside the experience" title="A street of nightlife stories">
        <figure className="street-demo">
          <div className="street-screen" data-device="wide">
            <video controls playsInline autoPlay muted loop poster="/projects/who-owns-the-night/bar.jpg"
              src="/projects/who-owns-the-night/demo.mp4" aria-label="Night Light street walkthrough" />
          </div>
          <figcaption>Silent walkthrough: follow the lights from the station, open a story transcript and reach the story submission form.</figcaption>
        </figure>
        <div className="street-tour">
          <figure>
            <StreetScreen scene="station" alt="A train and a bus on either side of the station platform" />
            <figcaption><h3>Arriving at the station</h3>Walk between the train and the bus. The turquoise lights mark places where someone has left a story.</figcaption>
          </figure>
          <figure>
            <StreetScreen scene="story" alt="Kindness in the Bus with Replay and Read the story buttons" />
            <figcaption><h3>Listening or reading</h3>At every story bubble, visitors can replay the audio, read the transcript or keep walking.</figcaption>
          </figure>
          <figure>
            <StreetScreen scene="alley" alt="Story markers among the coffee shops and streetlights in the alley" />
            <figcaption><h3>Turning into the alley</h3>Beyond the neon of Bar Street, footsteps, voices and a passing train layer over the sound of night traffic.</figcaption>
          </figure>
        </div>
      </CaseChapter>
      <CaseChapter id="contribution" depth={60} label="Research & development" title="My part in the project">
        <div className="case-columns">
          <div>
            <h3>Map research</h3>
            <p>I researched which map APIs could show the places behind the nightlife stories.</p>
          </div>
          <div>
            <h3>Interaction planning</h3>
            <p>I explored how visitors could choose a place on the map and find a story connected to it.</p>
          </div>
        </div>
        <div className="case-columns decision-row">
          <div>
            <h3>Listening on your own terms</h3>
            <p>I made Street View fill the window and added Replay. A story plays automatically once, so walking past it again doesn’t restart it. I also integrated a teammate’s transcript work with the updated street, keeping “Read the story” available on desktop and mobile.</p>
          </div>
          <div>
            <h3>Sound in the alley</h3>
            <p>I placed sounds along the alley so the mix changes as visitors walk. Footsteps, voices and a train give different parts of the route their own sound.</p>
          </div>
        </div>
      </CaseChapter>
      <CaseChapter id="outcome" depth={80} label="Outcome" title="Listen to a story or share your own">
        <p>Our team completed the web experience for desktop and mobile. I added a way to share a story at the end of the walk, so visitors can contribute without searching for a separate form.</p>
        <a href="https://studio-krom-3.vercel.app/">Explore Night Light ↗</a>
      </CaseChapter>
    </CaseStudy>
  );
}
