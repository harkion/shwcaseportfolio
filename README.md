# Fahri Can Genc · Web & Mobile Developer

[Visit my portfolio](https://www.fahricangenc.com/) · [Read how I built it](https://www.fahricangenc.com/projects/portfolio)

I built this portfolio to show how I design and develop websites and mobile apps. Each case study walks through a project using screenshots, device mockups and notes on the decisions behind the interface.

![Fahri Can Genc above a wave pattern on a navy background](public/social/home.png)

## Explore the work

- [Flik](https://www.fahricangenc.com/projects/flik) — A recipe app that turns a quick mood check into a meal suggestion.
- [Night Light](https://www.fahricangenc.com/projects/who-owns-the-night) — An interactive 3D street where visitors can listen to stories about Eindhoven nightlife, created with Studio Krom.
- [Adim](https://www.fahricangenc.com/projects/adim) — A SwiftUI app I’m building to help my Turkish-speaking mother practise Dutch and English.
- [Building this portfolio](https://www.fahricangenc.com/projects/portfolio) — How I used Next.js to turn repeated layouts into reusable components.

[Previous work](https://www.fahricangenc.com/previous-work) includes [Zest Zoo](https://www.fahricangenc.com/projects/zest-zoo), a fitness app with animal coaches, and [Sociality](https://www.fahricangenc.com/projects/game-companion), a game companion with a live text-size preview.

## Design and development

The homepage follows a descent from the ocean surface to the contact section at −100 m. Waves, scroll-linked depth markers and subtle heading reveals carry the theme through the site. The interface supports light and dark themes and respects reduced-motion preferences.

Built with Next.js 16 (App Router), React 19, TypeScript, CSS and Motion. Vercel hosts the site and Cloudflare manages DNS.

## Run locally

From the repository root, using Node.js 20.9 or later and npm:

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The [development-only preview gallery](http://localhost:3000/social-preview) shows the social image, public URL, title and description for each of the eight public pages.

To lint the code and test a production build, stop the development server and run:

```sh
npm run lint
npm run build
npm start
```

## Update the portfolio

| To change | Edit |
| --- | --- |
| Homepage and previous work | [app/page.tsx](app/page.tsx) and [app/previous-work/page.tsx](app/previous-work/page.tsx) |
| Project cards and ordering | [app/data/projects.ts](app/data/projects.ts) |
| Case studies and screenshots | [app/projects/](app/projects/) and [public/projects/](public/projects/) |
| Shared layouts, device frames and motion | [app/components/](app/components/) |
| Page titles, descriptions and canonical domain | [app/seo.ts](app/seo.ts) |
| Social preview artwork | [public/social/](public/social/) — 1200 × 630 PNGs named by page key |

When adding a case study, add its metadata to `pages` in [app/seo.ts](app/seo.ts) and call `pageMetadata` with the same key in the route. The [sitemap](app/sitemap.ts) and preview gallery use that list, so check both before publishing.
