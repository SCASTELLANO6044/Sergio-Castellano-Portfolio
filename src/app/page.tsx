import type { CSSProperties } from "react";
import Image from "next/image";
import { ProjectField } from "@/components/project-field";
import { cover, projects, projectHref, profile } from "@/lib/portfolio";

type Frame = [x: number, y: number, width: number, height: number];
type Print = [project: string, frame: Frame, portrait?: Frame, photo?: string];
const label = "mal-de-altura";
const walls: Record<string, Print[]> = {
  back: [
    ["good-meals", [7, 24, 7.3, 15], [7, 30, 13, 10]],
    [label, [14.7, 10, 7.2, 6.7], [9, 9, 13, 6], "sound"],
    ["web7", [14.7, 22.2, 7.2, 7.5], [9, 20, 13, 6], "ember"],
    ["flat-helper", [22.1, 13, 6.2, 15.6], [23, 11, 13, 12]],
    [label, [28.7, 8.6, 13.4, 22.8], [37, 8, 23, 20]],
    ["easy-query", [22.6, 32, 6.1, 12.5], [23, 29, 13, 11]],
    ["about", [49.7, 9.2, 6.3, 12.5], [65, 9, 13, 11]],
    [label, [63.9, 9.2, 6.2, 12.7], [79, 13, 13, 11], "corvus"],
    ["facturas-muji", [75.8, 24.7, 7.6, 14.8], [62, 29, 13, 11]],
    ["dynamic-programming", [86, 20.5, 6.8, 24], [79, 28, 13, 12]],
    ["web7", [24.2, 66.8, 13.7, 23.8], [13, 65, 23, 20]],
    ["ai-coursework", [38.5, 66.8, 6.5, 12.1], [37, 65, 13, 10]],
    ["good-meals", [38.5, 79.6, 13.6, 11], [37, 76, 25, 10], "kitchen"],
    [label, [60.5, 66.5, 6.3, 12.6], [51, 65, 13, 10], "artist"],
    ["tft-ai", [74.4, 66.5, 6.6, 12.6], [66, 65, 13, 10]],
    ["money-calculator", [81.5, 66.5, 5.9, 12.6], [66, 76, 13, 10]],
    [label, [88, 66.5, 5, 12.6], [80, 65, 13, 10], "flag"],
    ["rails-api", [88, 79.6, 5, 10.8], [80, 76, 13, 10]],
    ["formal-verification", [7, 67, 6.6, 12.2], [7, 53, 11, 9]],
  ],
  ceiling: [
    [label, [14, 8, 8, 13], undefined, "coast"],
    ["windows-cleaner", [59, 8, 7, 14]],
    [label, [66.5, 8, 7, 14], undefined, "record"],
    ["clothing-shop", [74, 8, 7, 14]],
  ],
  floor: [
    ["facturas-muji", [16, 91.4, 7.6, 14]],
    ["middleware", [24.2, 91.4, 13.7, 19]],
    [label, [38.5, 91.4, 20, 20], undefined, "booth"],
    ["good-meals", [69.5, 91.4, 13.6, 18], undefined, "meals"],
  ],
  left: [
    [label, [6.5, 31, 12, 14], undefined, "record"],
    ["windows-cleaner", [6.5, 57, 14, 20]],
  ],
  right: [
    ["good-meals", [93.4, 20.5, 16, 13.1], undefined, "menu"],
    [label, [93.4, 48, 16, 12], undefined, "coast"],
    ["clothing-shop", [93.4, 66.5, 13, 24]],
  ],
};

export default function Home() {
  return (
    <main className="home" id="content">
      <ProjectField>
        {Object.entries(walls).flatMap(([wall, prints]) =>
          prints.map(([slug, frame, portrait, photo], i) => {
            const project = projects.find((p) => p.slug === slug);
            const [x, y, w, h] = frame;
            const [mx, my, mw, mh] = portrait ?? frame;
            const title = project?.name ?? "About Sergio";
            const image = photo
              ? `/images/${photo}.webp`
              : project
                ? cover(project)
                : profile.photo;
            return (
              <a
                key={wall + i}
                className={`print ${wall}`}
                href={
                  project
                    ? projectHref(project) + (photo ? "#" + photo : "")
                    : "/about/"
                }
                aria-label={title}
                draggable={false}
                style={
                  {
                    "--x": x + "%",
                    "--y": y + "%",
                    "--w": w + "%",
                    "--h": h + "%",
                    "--mx": mx + "%",
                    "--my": my + "%",
                    "--mw": mw + "%",
                    "--mh": mh + "%",
                  } as CSSProperties
                }
              >
                <Image
                  draggable={false}
                  src={image}
                  alt=""
                  fill
                  loading="eager"
                />
              </a>
            );
          }),
        )}
      </ProjectField>
      <h1>
        {profile.name}
        <span>Software engineer</span>
      </h1>
    </main>
  );
}
