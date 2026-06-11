import Link from "next/link";
import api from "@/lib/api";
import IndividualUser from "@/app/components/IndividualUser";

export default async function UserPage({ params }) {
  const { id } = await params;

  return (
    <>
      <IndividualUser userId={id} />

      <Link href="/users" className="btn btn-primary w-100 mt-4">
        View All Users
      </Link>
    </>
  );
}

export async function generateStaticParams() {
  if (!process.env.NEXT_PUBLIC_API_URL || !process.env.NEXT_PUBLIC_API_TOKEN) {
    return [];
  }
  try {
    const res = await api.get("/users");
    const users = res.data.data || res.data || [];
    return users
      .filter((user) => user?.id)
      .map((user) => ({ id: user.id.toString() }));
  } catch (error) {
    console.warn("Unable to pre-generate project pages:", error.message);
    return [];
  }
}
