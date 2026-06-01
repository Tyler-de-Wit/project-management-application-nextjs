import { notFound } from "next/navigation";
import Link from "next/link";
import api from "@/lib/api";
import IndividualProject from "@/app/components/IndividualProject";

// API Call To Get Project Tasks
async function getProjectTasks(id) {
  try {
    const res = await api.get(`/tasks/projects/${id}`);
    return res.data.data || res.data;
  } catch (error) {
    if (error.response?.status === 404) {
      notFound();
    }
    throw error;
  }
}

// API Call To Get Project Milestones
async function getProjectMilestones(id) {
  try {
    const res = await api.get(`/milestones/projects/${id}`);
    return res.data.data || res.data;
  } catch (error) {
    if (error.response?.status === 404) {
      notFound();
    }
    throw error;
  }
}

// API Call To Get Project Comments
async function getProjectComments(id) {
  try {
    const res = await api.get(`/comments/projects/${id}`);
    return res.data.data || res.data;
  } catch (error) {
    if (error.response?.status === 404) {
      notFound();
    }
    throw error;
  }
}

export default async function ProjectPage({ params }) {
  const { id } = await params;
  const projectTasks = await getProjectTasks(id);
  const projectMilestones = await getProjectMilestones(id);
  const projectComments = await getProjectComments(id);

  return (
    <>
      <IndividualProject
        projectId={id}
        projectTasks={projectTasks}
        projectMilestones={projectMilestones}
        projectComments={projectComments}
      />

      <Link href="/projects" className="btn btn-primary w-100 mt-4">
        Go Back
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
