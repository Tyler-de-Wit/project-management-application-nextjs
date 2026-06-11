import Link from "next/link";
import api from "@/lib/api";
import IndividualProject from "@/app/components/IndividualProject";

export default async function ProjectPage({ params }) {
  const { id } = await params;

  return (
    <>
      <IndividualProject projectId={id} />

      <Link href="/projects" className="btn btn-primary w-100 mt-4">
        View All Projects
      </Link>
    </>
  );
}

export async function generateStaticParams() {
  if (!process.env.NEXT_PUBLIC_API_URL || !process.env.NEXT_PUBLIC_API_TOKEN) {
    return [];
  }
  try {
    const res = await api.get("/projects");
    const projects = res.data.data || res.data || [];
    return projects
      .filter((project) => project?.id)
      .map((project) => ({ id: project.id.toString() }));
  } catch (error) {
    console.warn("Unable to pre-generate project pages:", error.message);
    return [];
  }
}
