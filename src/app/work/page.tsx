import { ProjectPage } from "@/components/project-page";
import { projects } from "@/lib/portfolio";
export const metadata = {
  title: projects[0].name,
  description: projects[0].description,
};
export default function Work() {
  return <ProjectPage project={projects[0]} />;
}
