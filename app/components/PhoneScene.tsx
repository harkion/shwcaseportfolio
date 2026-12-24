import Image from "next/image";

// Screen corners, clockwise from top left in the frame's 3669 × 2752 viewBox.
const galaxy = [1891, 401, 2854, 591, 1756, 2254, 793, 2064];
const left = [911, 390, 1460, 526, 1786, 1844, 1214, 1850];
const right = [2131, 789, 2760, 698, 2446, 2303, 1759, 2249];

// Project a flat screenshot onto the glass, including perspective foreshortening.
function projection([a,b,c,d,e,f,g,h]: number[]) {
  const x = c-e, y = g-e, u = d-f, v = h-f;
  const s = a-c+e-g, t = b-d+f-h;
  const p = (s*v-y*t)/(x*v-y*u), q = (x*t-s*u)/(x*v-y*u);
  return `matrix3d(${[
    (c-a+c*p)/1000, (d-b+d*p)/1000, 0, p/1000,
    (g-a+g*q)/2174, (h-b+h*q)/2174, 0, q/2174,
    0,0,1,0,a,b,0,1,
  ].join(",")})`;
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
    <div style={{ background: "white", borderRadius: detail ? 16 : 0, overflow: "hidden" }}>
      <svg role="img" aria-label={alt} viewBox={detail ? "640 250 2390 2252" : "0 0 3669 2752"}
        style={{ display: "block", width: "100%", maxWidth: detail ? "none" : "50rem", margin: "auto" }}>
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
