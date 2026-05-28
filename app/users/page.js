"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import LoadingComponent from "@/app/components/LoadingComponent";
import LoadStatusComponent from "@/app/components/LoadStatusComponent";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState("");

  // API Call
  useEffect(() => {
    api
      .get("/users")
      .then((res) => {
        setUsers(res.data.data || res.data);
        setSuccess("Users loaded successfully.");
        setError(null);
      })
      .catch((err) => {
        setError(err.message);
        setSuccess("");
      })
      .finally(() => setLoading(false));
  }, []);

  // Loading Screen While Waiting For API
  if (loading) {
    return <LoadingComponent message="Loading users..." />;
  }

  return (
    <>
      {/* Error Message */}
      {error && <LoadStatusComponent error={true} message={error} />}

      {/* Success Message */}
      {!error && success && (
        <LoadStatusComponent error={false} message={success} />
      )}

      <div className="data-table">
        <table className="table">
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">Verified</th>
              <th scope="col">Name</th>
              <th scope="col">Email</th>
              <th scope="col">Date Created</th>
            </tr>
          </thead>
          <tbody>
            {users.map((data, i) => (
              <tr key={data.id}>
                <th scope="row">{i + 1}</th>
                <td>
                  <i
                    class={`bi ${data.email.verified ? "bi-check" : "bi-x"}`}
                  ></i>
                </td>
                <td>{data.name}</td>
                <td>{data.email.address}</td>
                <td>{data.created.human}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
