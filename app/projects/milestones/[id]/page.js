import Link from "next/link";
import api from "@/lib/api";
import IndividualMilestone from "@/app/components/IndividualMilestone";

export default async function MilestonePage({ params }) {
  const { id } = await params;

  return (
    <>
      <IndividualMilestone milestoneId={id} />

      <Link href="/projects/milestones" className="btn btn-primary w-100 mt-4">
        View All Milestones
      </Link>
    </>
  );
}

export async function generateStaticParams() {
  if (!process.env.NEXT_PUBLIC_API_URL || !process.env.NEXT_PUBLIC_API_TOKEN) {
    return [];
  }
  try {
    const res = await api.get("/milestones");
    const milestones = res.data.data || res.data || [];
    return milestones
      .filter((milestone) => milestone?.id)
      .map((milestone) => ({ id: milestone.id.toString() }));
  } catch (error) {
    console.warn("Unable to pre-generate milestone pages:", error.message);
    return [];
  }
}
