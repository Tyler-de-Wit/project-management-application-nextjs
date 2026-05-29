import { notFound } from "next/navigation";
import Link from "next/link";
import api from "@/lib/api";

// API Call
async function getUser(id) {
  // Filter users response for the user's id that matches the current routes id
  try {
    let res = await api.get("/users");
    res = res.data.data || res.data;
    const user = res.filter((currentValue) => {
      return currentValue.id === id;
    });
    return user;
  } catch (error) {
    if (error.response?.status === 404) {
      notFound();
    }
    throw error;
  }
}

export default async function UserPage({ params }) {
  const { id } = await params;
  const user = await getUser(id);

  return (
    <>
      {/* Users Table */}
      <div className="data-table">
        <table className="table">
          <thead>
            <tr>
              <th scope="col">Verified</th>
              <th scope="col">Name</th>
              <th scope="col">Email</th>
              <th scope="col">Date Created</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <i
                  className={`bi ${user[0].email.verified ? "bi-check" : "bi-x"}`}
                ></i>
              </td>
              <td>{user[0].name}</td>
              <td>{user[0].email.address}</td>
              <td>{user[0].created.human}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Link href="/users" className="btn primary-button">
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
