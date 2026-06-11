import Link from "next/link";
import api from "@/lib/api";
import IndividualChecklistItem from "@/app/components/IndividualChecklistItem";

export default async function ChecklistItemPage({ params }) {
  const { id } = await params;

  return (
    <>
      <IndividualChecklistItem checklistItemId={id} />

      <Link
        href="/tasks/checklist-items"
        className="btn btn-primary w-100 mt-4"
      >
        View All Checklist Items
      </Link>
    </>
  );
}

export async function generateStaticParams() {
  if (!process.env.NEXT_PUBLIC_API_URL || !process.env.NEXT_PUBLIC_API_TOKEN) {
    return [];
  }
  try {
    const res = await api.get("/checklist-items");
    const checklistItems = res.data.data || res.data || [];
    return checklistItems
      .filter((checklistItem) => checklistItem?.id)
      .map((checklistItem) => ({ id: checklistItem.id.toString() }));
  } catch (error) {
    console.warn("Unable to pre-generate checklist item pages:", error.message);
    return [];
  }
}
