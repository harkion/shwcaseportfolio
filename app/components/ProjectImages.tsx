import DeviceScene from "./DeviceScene";
import ScreenCarousel from "./ScreenCarousel";
import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";

type Props = {
  project: string;
  carousel?: string;
  shape?: "phone" | "tablet" | "wide";
  screens: [string, string, string?][];
};

// Server-rendered: missing exports are guides locally and omitted in production.
export default function ProjectImages({ project, carousel, shape = "wide", screens }: Props) {
  const device = project === "game-companion" ? "android" : shape;
  const nativeIsland = project === "flik" || project === "zest-zoo";
  const items = screens.map(([name, description, caption]) => {
    const file = `projects/${project}/${name}.png`;
    const ready = existsSync(path.join(process.cwd(), "public", file));
    if (!ready && process.env.NODE_ENV !== "development") return null;
    return (
      <figure key={file}>
        {ready && shape === "tablet" ? (
          <DeviceScene tablet src={`/${file}`} alt={description} />
        ) : <div className="export-frame" data-native-island={nativeIsland || (project === "adim" && name === "feedback") || undefined} data-device={ready ? device : undefined}>
          {ready ? (
            <Image src={`/${file}`} alt={description} fill
              sizes={shape === "phone" ? "240px" : shape === "tablet" ? "420px" : "100vw"} />
          ) : (
            <div className="export-guide">
              <small>{shape} · PNG</small>
              <strong>{description}</strong>
              <code>{name}.png</code>
            </div>
          )}
        </div>}
        {ready && caption && <figcaption>{caption}</figcaption>}
      </figure>
    );
  });
  if (!items.some(Boolean)) return null;
  if (carousel && items.filter(Boolean).length > 1) {
    return <ScreenCarousel label={carousel} minWidth={shape === "tablet" ? 320 : 205}>{items.map((item, i) => item && (
      <div key={screens[i][0]} className={`export-row export-${shape}`}>{item}</div>
    ))}</ScreenCarousel>;
  }
  return <div className={`export-row export-${shape}`}>{items}</div>;
}
