import ProjectDetails from "@/components/dashboard/projects/ProjectDetails";
import { firstParam, type SearchParams } from "@/lib/params";

export default async function ProjectDetailsRoute({
  params,
  searchParams,
}: {
  params: Promise<{ projectId: string }>;
  searchParams: SearchParams;
}) {
  const { projectId } = await params;
  const { paid } = await searchParams;

  return <ProjectDetails orderId={projectId} returnedFromPayment={firstParam(paid) === "1"} />;
}
