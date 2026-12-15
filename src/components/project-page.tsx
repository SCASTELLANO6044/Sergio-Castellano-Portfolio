import Image from "next/image";
import { projects, projectHref, cover, type Project } from "@/lib/portfolio";
import { Exhibit } from "./exhibit";

export function ProjectPage({ project }: { project: Project }) {
  const slides = [
    {
      image: cover(project),
      website: project.website,
      alt: project.imageAlt,
      title: project.category,
      body: project.description,
    },
    ...(project.slides ?? []),
  ];
  return (
    <main className={`case ${project.tone}`} id="content">
      <Exhibit
        key={project.slug}
        slides={slides}
        name={project.name}
        repository={project.website ? undefined : project.repository}
      />
      <div className="identity">
        <h1>{project.name}</h1>
        <p>{project.stack.join(" · ")}</p>
      </div>
      <div className="sources">
        <a href={project.repository}>View code ↗</a>
        {project.website && <a href={project.website}>Visit website ↗</a>}
      </div>
      <nav className="strip" aria-label="Select a project">
        {projects.map((item) => (
          <a
            key={item.slug}
            href={projectHref(item)}
            aria-label={item.name}
            aria-current={item.slug === project.slug ? "page" : undefined}
          >
            <Image
              src={cover(item)}
              width={64}
              height={48}
              loading="eager"
              alt=""
              draggable={false}
            />
          </a>
        ))}
      </nav>
    </main>
  );
}
