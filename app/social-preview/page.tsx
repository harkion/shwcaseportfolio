import Image from "next/image";
import { notFound } from "next/navigation";
import { origin, pages } from "../seo";

export const metadata = {
  title: "Social sharing previews",
  robots: { index: false, follow: false },
};

export default function SocialPreview() {
  if (process.env.NODE_ENV !== "development") notFound();

  return (
    <main id="main" tabIndex={-1} style={{ padding: "3rem var(--edge)" }}>
      <h1>Social sharing previews</h1>
      <p>Open any image to inspect the full 1200 × 630 PNG.</p>
      <div style={{ display: "grid", gap: "2rem", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 26rem), 1fr))" }}>
        {Object.entries(pages).map(([key, page]) => (
          <article key={key}>
            <a href={`/social/${key}.png`} style={{ display: "block" }}>
              <Image unoptimized src={`/social/${key}.png`} width={1200} height={630}
                alt={page.alt} style={{ display: "block", width: "100%", height: "auto" }} />
            </a>
            <p style={{ overflowWrap: "anywhere", fontSize: "0.875rem" }}>{origin}{page.path}</p>
            <h2 style={{ fontSize: "1.1rem" }}><a href={page.path}>{page.title}</a></h2>
            <p>{page.description}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
