import Image from "next/image";
import { projects, projectHref, cover } from "@/lib/portfolio";
export const metadata = { title: "Project index" };

export default function Index() {
  return (
    <main id="content" className="index">
      <h1>Project index</h1>
      {projects.map((p, i) => (
        <a key={p.slug} href={projectHref(p)}>
          <small>{String(i + 1).padStart(2, "0")}</small>
          <Image src={cover(p)} alt="" width={54} height={40} />
          <span>{p.name}</span>
          <small>{p.category}</small>
          <span aria-hidden="true">↗</span>
        </a>
      ))}
    </main>
  );
}
