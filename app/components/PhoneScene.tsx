import Image from "next/image";
import styles from "./DeviceScene.module.css";

// Screen corners, clockwise from top left in the frame's 3669 × 2752 viewBox.
const galaxy = [1891, 401, 2854, 591, 1756, 2254, 793, 2064];
const left = [911, 390, 1460, 526, 1786, 1844, 1214, 1850];
const right = [2131, 789, 2760, 698, 2446, 2303, 1759, 2249];

// Project a flat screenshot onto the glass, including perspective foreshortening.
function projection([a,b,c,d,e,f,g,h]: number[], width = 1000, height = 2174) {
  const x = c-e, y = g-e, u = d-f, v = h-f;
  const s = a-c+e-g, t = b-d+f-h;
  const p = (s*v-y*t)/(x*v-y*u), q = (x*t-s*u)/(x*v-y*u);
  return `matrix3d(${[
    (c-a+c*p)/width, (d-b+d*p)/width, 0, p/width,
    (g-a+g*q)/height, (h-b+h*q)/height, 0, q/height,
    0,0,1,0,a,b,0,1,
  ].join(",")})`;
}

export function AdimHands() {
  // The template separates the fingers from the tablet so they overlap the glass.
  const glass = projection([127,124,329,81,371,233,169,282], 1668, 1210);
  return (
    <figure className={styles.held}>
      <svg viewBox="0 0 500 375" role="img" aria-label="Hands holding an iPad with a side-by-side comparison of Adim lesson feedback and completion">
        <foreignObject width="500" height="375">
          <div style={{ position: "relative", width: 500, height: 375 }}>
            <Image src="/projects/adim/ipad-held.png" alt="" fill sizes="(max-width: 800px) 100vw, 800px" />
            <div style={{ display: "flex", width: 1668, height: 1210, transform: glass, transformOrigin: "0 0", borderRadius: 32, overflow: "hidden" }}>
              {["ipad-feedback", "ipad-completion"].map(screen => (
                <Image key={screen} alt="" src={`/projects/adim/${screen}.png`} width={834} height={1210} />
              ))}
            </div>
            <Image src="/projects/adim/ipad-hands.png" alt="" fill sizes="(max-width: 800px) 100vw, 800px" />
          </div>
        </foreignObject>
      </svg>
    </figure>
  );
}

type Props = {
  project: string;
  screens: [string] | [string, string];
  alt: string;
  detail?: boolean;
};

export default function PhoneScene({ project, screens, alt, detail }: Props) {
  const duo = screens.length === 2;
  const frame = duo ? "duo-iphone-17-pro-silver-mockup" : "galaxy-s26-ultra-mockup-angle-left";
  return (
    <div className={detail ? `${styles.phones} ${styles.detail}` : styles.phones}>
      <svg role="img" aria-label={alt} viewBox={detail ? "640 250 2390 2252" : "320 190 3029 2372"}>
        <foreignObject width="3669" height="2752">
          <div style={{ position: "relative", width: 3669, height: 2752 }}>
            <Image src={`/projects/${frame}.png`} alt="" fill sizes="(max-width: 800px) 100vw, 800px" />
            {screens.map((name, i) => (
              <Image key={name} src={`/projects/${project}/${name}.png`} alt="" width={1000} height={2174}
                style={{ position: "absolute", left: 0, top: 0, width: 1000, height: 2174,
                  transformOrigin: "0 0", transform: projection(duo ? [left, right][i] : galaxy),
                  borderRadius: duo ? 155 : 82 }} />
            ))}
          </div>
        </foreignObject>
      </svg>
    </div>
  );
}
