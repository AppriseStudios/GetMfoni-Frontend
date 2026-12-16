import ProjectsBrowser from "@/components/dashboard/projects/ProjectsBrowser";
import ProjectsHeader from "@/components/dashboard/projects/ProjectsHeader";

export default function ProjectsPage() {
  return (
    <main className="flex min-h-[calc(100dvh-71px)] w-full min-w-0 flex-col gap-8 bg-[#12121f] px-4 py-7 text-white sm:px-6 xl:px-8">
      <ProjectsHeader />
      <ProjectsBrowser />
    </main>
  );
}
