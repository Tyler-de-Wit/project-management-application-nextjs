"use client";

import { useEffect, useState, useMemo } from "react";
import api from "@/lib/api";
import LoadingComponent from "@/app/components/LoadingComponent";
import LoadStatusComponent from "@/app/components/LoadStatusComponent";
import Link from "next/link";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState("");
  const [page, setPage] = useState(1);

  // Amount of users shown on each pagination
  const PAGE_SIZE = 6;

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

  // Pagination
  const totalPages = Math.max(1, Math.ceil(users.length / PAGE_SIZE));
  const paginatedUsers = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return users.slice(start, start + PAGE_SIZE);
  }, [page, users]);

  const goToPage = (page) => {
    setPage(Math.min(Math.max(page, 1), totalPages));
  };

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

      {/* Heading */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="fw-semibold mb-1">All Users</h5>
          <p className="text-muted mb-0">
            Click on a user to view their tasks and comments.
          </p>
        </div>
      </div>

      {/* User Cards */}
      <div className="row g-3">
        {paginatedUsers.map((data) => (
          <div className="col-lg-6 col-md-12" key={data.id}>
            <div className="card shadow-sm h-100">
              <div className="card-body d-flex flex-column">
                <Link
                  href={`/users/${data.id}`}
                  className="h5 text-decoration-none card-title-link"
                >
                  {data.name}
                </Link>

                <p className="text-muted">
                  Email: {data.email.address}
                  <br />
                  Verified:
                  <i
                    className={`ms-1 bi ${data.email.verified ? "bi-check" : "bi-x"}`}
                  ></i>
                </p>
                <p className="text-muted">Date created: {data.created.human}</p>

                <div className="d-flex gap-2 mt-auto">
                  <Link href={`/users/${data.id}`} className="btn btn-primary">
                    View User
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Buttons */}
      <div className="mt-3">
        <p>
          Page {page} of {totalPages}
        </p>
        <nav aria-label="Users table pagination buttons">
          <ul className="pagination">
            <li className="page-item">
              <button
                className="page-link"
                onClick={() => goToPage(page - 1)}
                disabled={page === 1}
              >
                Previous
              </button>
            </li>
            <li className="page-item">
              <button
                className="page-link"
                onClick={() => goToPage(page + 1)}
                disabled={page === totalPages}
              >
                Next
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
}
