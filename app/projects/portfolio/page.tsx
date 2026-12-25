import ProjectImages from "../../components/ProjectImages";
import DeviceScene from "../../components/DeviceScene";
import { pageMetadata } from "../../seo";
import CaseStudy, { CaseChapter } from "../../components/CaseStudy";

export const metadata = pageMetadata("portfolio");

export default function PortfolioPage() {
  return (
    <CaseStudy href="/projects/portfolio"
      media={false}
      artwork={<DeviceScene src="/projects/portfolio/portfolio-preview.png" alt="Fahri Can Genc portfolio homepage on a MacBook" />}
      facts={[
        { label: "Project type", value: "Personal project" },
        { label: "Stack", value: "Next.js · TypeScript · Plain CSS · Motion" },
        { label: "Hosting", value: "Vercel · Cloudflare DNS" },
      ]}
      introduction={<p>I built this site to learn Next.js and show the decisions behind my work. The homepage starts at the ocean surface and ends 100 metres down, at the contact section.</p>}>
      <CaseChapter id="idea" depth={20} label="The idea" title="Learning by building something of my own">
        <p>I wanted visitors to see a few projects on the homepage without losing access to earlier work. That gave me a concrete Next.js problem: how could I build a second project grid without maintaining a second version of every card?</p>
      </CaseChapter>
      <CaseChapter id="cards" depth={40} label="Inside the site" title="From three copies to one card">
        <div className="case-columns">
          <div><h3>Before</h3><p>My first project grid repeated the same markup for each project. To change the card layout, I had to edit it in three places.</p></div>
          <div>
            <h3>After</h3>
            <p>I moved the markup into <code>ProjectCard</code>. Each project now supplies a title, status, description and link through a TypeScript type called <code>ProjectSummary</code>.</p>
          </div>
        </div>
        <ProjectImages project="portfolio" shape="wide" screens={[
          ["selected","Selected work on the homepage"],
          ["archive","Previous work using the same project cards"],
        ]} />
      </CaseChapter>
      <CaseChapter id="structure" depth={60} label="Development decisions" title="Shared structure, individual stories">
        <p>The homepage and Previous work each read a list from <code>projects.ts</code>. Adding Zest Zoo to the archive meant writing a summary and a case study. The card layout was already there.</p>
        <p>I gave the six case studies a shared structure for project facts, chapters and navigation, but kept the choice of media open.</p>
        <h3>When to use a device frame</h3>
        <p>My teachers suggested showing each interface on the device it was designed for. I tried that with Sociality, but cropping a portrait photo of a phone in two hands to fit a wide hero cut off both ends of the phone. I switched to an angled Galaxy so the whole device would fit.</p>
        <p>For Adim, two iPhones side by side show how a correct answer leads to a first lesson badge. For larger Figma boards, I left the frames out so the details stay readable.</p>
      </CaseChapter>
      <CaseChapter id="progress" depth={80} label="Launch" title="From the surface to a shared link">
        <h3>Making depth useful</h3>
        <p>The depth labels on this page change as you scroll. Each chapter takes you another 20 metres down, with navigation to the next project at −100 m. If your device requests reduced motion, each label shows its final depth without counting through the numbers.</p>
        <h3>Sharing individual projects</h3>
        <p>Someone opening a link to Adim should see the language app in the preview, not a generic picture of my homepage. I gave all eight pages their own title, description and sharing image. The sitemap and my local preview gallery use the same list of pages, so I can check every card before publishing.</p>
      </CaseChapter>
    </CaseStudy>
  );
}
