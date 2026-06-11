import Link from "next/link";
import api from "@/lib/api";
import IndividualComment from "@/app/components/IndividualComment";

export default async function CommentPage({ params }) {
  const { id } = await params;

  return (
    <>
      <IndividualComment commentId={id} />

      <Link href="/comments" className="btn btn-primary w-100 mt-4">
        View All Comments
      </Link>
    </>
  );
}

export async function generateStaticParams() {
  if (!process.env.NEXT_PUBLIC_API_URL || !process.env.NEXT_PUBLIC_API_TOKEN) {
    return [];
  }
  try {
    const res = await api.get("/comments");
    const comments = res.data.data || res.data || [];
    return comments
      .filter((comment) => comment?.id)
      .map((comment) => ({ id: comment.id.toString() }));
  } catch (error) {
    console.warn("Unable to pre-generate comment pages:", error.message);
    return [];
  }
}
