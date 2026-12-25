import type { Metadata } from "next";

export const origin = "https://www.fahricangenc.com";

export const pages = {
  "home": {
    path: "/",
    title: "Fahri Can Genc | Web & Mobile Developer",
    description: "Explore Fahri Can Genc’s web and mobile projects, from a recipe app and a language tutor to an interactive 3D street in Eindhoven.",
    alt: "Fahri Can Genc, web and mobile developer, above ocean waves.",
  },
  "flik": {
    path: "/projects/flik",
    title: "Flik — Recipe Discovery App | Fahri Can Genc",
    description: "See how I designed and developed Flik, a mobile app that turns a quick mood check into a meal suggestion and a recipe you can cook.",
    alt: "Flik meal selection and recipe screens on two phones.",
  },
  "who-owns-the-night": {
    path: "/projects/who-owns-the-night",
    title: "Night Light — 3D Eindhoven Stories | Fahri Can Genc",
    description: "Explore Night Light, a 3D street of Eindhoven nightlife stories. My work with Studio Krom included map research, navigation and spatial audio.",
    alt: "Night Light’s interactive Eindhoven street on a laptop.",
  },
  "adim": {
    path: "/projects/adim",
    title: "Adim — SwiftUI Language Learning App | Fahri Can Genc",
    description: "I’m building Adim for my Turkish-speaking mother. See how short lessons, listening practice and matching cards help her practise Dutch and English.",
    alt: "Adim’s language lessons and badges on iPhone and iPad.",
  },
  "portfolio": {
    path: "/projects/portfolio",
    title: "Building a Portfolio with Next.js | Fahri Can Genc",
    description: "See how I built my ocean-inspired portfolio with Next.js, TypeScript and CSS, from reusable project cards to interactive waves and depth labels.",
    alt: "The ocean-inspired portfolio homepage on a laptop.",
  },
  "previous-work": {
    path: "/previous-work",
    title: "Previous Work — Mobile App Projects | Fahri Can Genc",
    description: "Browse my earlier mobile projects: Zest Zoo, a SwiftUI fitness app with animal coaches, and a game companion with adjustable text size.",
    alt: "Previous work featuring Zest Zoo and Sociality.",
  },
  "zest-zoo": {
    path: "/projects/zest-zoo",
    title: "Zest Zoo — SwiftUI Fitness App | Fahri Can Genc",
    description: "Discover how I designed a five-question quiz that pairs you with an animal coach and personalises the colours of the Zest Zoo fitness app.",
    alt: "Zest Zoo’s animal coach and fitness dashboard on mobile.",
  },
  "game-companion": {
    path: "/projects/game-companion",
    title: "Sociality — Game Companion App | Fahri Can Genc",
    description: "See how I redesigned game setup and avatar selection for Sociality and built a live text-size preview so players can check readability in Settings.",
    alt: "Sociality game companion on an angled Galaxy phone.",
  },
};

export function pageMetadata(key: keyof typeof pages): Metadata {
  const { path, title, description, alt } = pages[key];
  const url = new URL(path, origin);
  const image = new URL(`/social/${key}.png`, origin);
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: {
      type: "website", siteName: "Fahri Can Genc", url, title, description,
      images: [{ url: image, width: 1200, height: 630, alt, type: "image/png" }],
    },
    twitter: {
      card: "summary_large_image", title, description,
      images: [{ url: image, alt }],
    },
  };
}
