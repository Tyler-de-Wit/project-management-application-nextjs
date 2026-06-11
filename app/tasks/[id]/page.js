import Link from "next/link";
import api from "@/lib/api";
import IndividualTask from "@/app/components/IndividualTask";

export default async function TaskPage({ params }) {
  const { id } = await params;

  return (
    <>
      <IndividualTask taskId={id} />

      <Link href="/tasks" className="btn btn-primary w-100 mt-4">
        View All Tasks
      </Link>
    </>
  );
}

export async function generateStaticParams() {
  if (!process.env.NEXT_PUBLIC_API_URL || !process.env.NEXT_PUBLIC_API_TOKEN) {
    return [];
  }
  try {
    const res = await api.get("/tasks");
    const tasks = res.data.data || res.data || [];
    return tasks
      .filter((task) => task?.id)
      .map((task) => ({ id: task.id.toString() }));
  } catch (error) {
    console.warn("Unable to pre-generate task pages:", error.message);
    return [];
  }
}
