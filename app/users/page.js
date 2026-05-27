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
    </>
  );
}
