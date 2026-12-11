import { notFound } from "next/navigation";

import ProjectDetails from "@/components/dashboard/projects/ProjectDetails";
import { initialProjects } from "@/components/dashboard/projects/projects.data";

export default async function ProjectDetailsRoute({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;
  const numericId = Number(projectId);
  const project = Number.isInteger(numericId) && numericId > 0
    ? initialProjects[numericId - 1]
    : initialProjects.find((item) => item.id === projectId);

  if (!project) notFound();

  return <ProjectDetails project={project} />;
}
