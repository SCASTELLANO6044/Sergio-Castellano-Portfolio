import type { CSSProperties } from "react";
import Image from "next/image";
import { ProjectField } from "@/components/project-field";
import { cover, projects, projectHref, profile } from "@/lib/portfolio";

type Frame = [x: number, y: number, width: number, height: number];
type Print = [project: string, frame: Frame, portrait?: Frame, photo?: string];
const label = "mal-de-altura";
const walls: Record<string, Print[]> = {
  back: [
    ["facturas-muji", [7, 24, 7.3, 12], [7, 30, 13, 8], "muji-icon"],
    [label, [14.7, 10, 7.2, 6.7], [9, 9, 13, 6], "sound"],
    ["web7", [14.7, 22.2, 7.2, 7.5], [9, 20, 13, 6], "ember"],
    ["ai-coursework", [22.1, 13, 6.2, 15.6], [23, 11, 13, 12], "river-crossing"],
    ["good-meals", [28.7, 8.6, 13.4, 22.8], [37, 8, 23, 20], "good-meals"],
    ["easy-query", [22.6, 32, 6.1, 12.5], [23, 29, 13, 11]],
    ["about", [47, 9.2, 12, 22.2], [61, 8, 15, 14]],
    ["flat-helper", [63.9, 9.2, 6.2, 12.7], [63, 23, 12, 6]],
    ["aristeo", [70.7, 9.2, 13.5, 14], [37, 29, 21, 11]],
    ["goals", [73.8, 24, 10.4, 17], [59, 30, 16, 10], "goals-mark"],
    ["myhome", [85.2, 15, 7.6, 26], [77, 14, 16, 22]],
    ["web7", [24.2, 66.8, 13.7, 23.8], [13, 65, 23, 20]],
    ["ai-coursework", [38.5, 66.8, 6.5, 12.1], [37, 65, 13, 10]],
    ["good-meals", [38.5, 79.6, 13.6, 11], [37, 76, 25, 10]],
    [label, [56, 66.5, 12, 20], [51, 65, 14, 10]],
    ["tft-ai", [73, 66.5, 13.5, 11.6], [66, 65, 27, 8]],
    ["facturas-muji", [73, 79, 13.5, 11.5], [66, 74, 27, 8]],
    [label, [87.1, 66.5, 5.9, 12.1], [66, 83, 13, 7], "flag"],
    ["important-topic", [87.1, 79.6, 5.9, 10.8], [80, 83, 13, 7]],
    ["web7", [7, 67, 7.6, 12.2], [7, 53, 11, 7], "web7-mark"],
  ],
  ceiling: [
    [label, [14, 8, 8, 13], undefined, "artist"],
    ["windows-cleaner", [59, 8, 7, 14]],
    [label, [66.5, 8, 7, 14], undefined, "record"],
    ["web7", [74, 8, 7, 14], undefined, "jose-acosta"],
  ],
  floor: [
    ["goals", [16, 91.4, 7.6, 14]],
    ["middleware", [24.2, 91.4, 13.7, 19]],
    [label, [38.5, 91.4, 20, 20], undefined, "booth"],
    ["good-meals", [69.5, 91.4, 13.6, 18], undefined, "meals"],
  ],
  left: [
    [label, [6.5, 31, 12, 14], undefined, "coast"],
    ["myhome", [6.5, 57, 14, 20], undefined, "myhome-apps"],
  ],
  right: [
    ["good-meals", [93.4, 20.5, 16, 13.1], undefined, "menu"],
    ["myhome", [93.4, 48, 16, 12], undefined, "myhome-mark"],
    ["tft-ai", [93.4, 66.5, 13, 24], undefined, "confusion-matrix"],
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
