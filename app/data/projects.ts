export type ProjectSummary = {
  title: string;
  status: string;
  description: string;
  href: string;
  repository?: string;
  logoSrc?: string;
  previewAlt?: string;
};

export const projects: ProjectSummary[] = [
  {
    title: "Flik",
    status: "Completed · Mobile app",
    description:
      "A mobile app that helps people decide what to eat. Designed and developed independently.",
    href: "/projects/flik",
    logoSrc: "/projects/flik/flik - light mode 1.png",
  },
  {
    title: "Night Light",
    repository: "https://github.com/harkion/studio-krom-3",
    status: "Completed · Studio Krom",
    description: "Our team explored “Who Owns the Night?” through a 3D street filled with stories from Eindhoven’s nightlife.",
    href: "/projects/who-owns-the-night",
    logoSrc: "/projects/who-owns-the-night/night light logo.png",
  },
  {
    title: "Adim",
    status: "In development · Personal project",
    description:
      "I’m building a SwiftUI app for my Turkish-speaking mother to practise Dutch and English.",
    href: "/projects/adim",
    logoSrc: "/projects/adim/app-icon-original.png",
  },
  {
    title: "Building this portfolio",
    repository: "https://github.com/harkion/shwcaseportfolio",
    status: "Live · Personal project",
    description:
      "I built this Next.js portfolio around an ocean descent, with reusable project cards and depth markers that respond to scrolling.",
    href: "/projects/portfolio",
    logoSrc: "/projects/portfolio/portfolio-preview.png",
    previewAlt: "Portfolio hero with the name Fahri Can Genc in three staggered lines on a navy background.",
  },
];

export const previousProjects: ProjectSummary[] = [
  {
    title: "Zest Zoo",
    repository: "https://github.com/harkion/Zest-Zoo",
    status: "Personal project",
    description:
      "I designed and built a SwiftUI fitness app where a short quiz pairs you with an animal coach. The squirrel, koala, and panda each have their own colour palette.",
    href: "/projects/zest-zoo",
    logoSrc: "/projects/zest-zoo/AppIcon - Light.png",
  },
  {
    title: "Game companion app",
    repository: "https://github.com/TiesVreeswijk/InnerGames2",
    status: "Group project",
    description:
      "I redesigned game setup and avatar selection, then built a live text-size preview so players could check readability without leaving Settings.",
    href: "/projects/game-companion",
    logoSrc: "/projects/game-companion/gamelogo 1.png",
  },
];
