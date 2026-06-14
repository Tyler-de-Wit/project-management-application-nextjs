"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import formatDateString from "@/lib/formatDateString";
import Link from "next/link";
import LoadStatusComponent from "@/app/components/LoadStatusComponent";

export default function IndividualMilestone({ milestoneId }) {
  const [milestone, setMilestone] = useState({});
  const [error, setError] = useState(null);
  const [form, setForm] = useState({
    project_id: "",
    workspace_id: "01k3gattbz496kdbw7t6rxprjw", // Hardcode workspace id as it never changes
    title: "",
    description: "",
    due_date: "",
    completed_at: "",
  });
  const router = useRouter();

  // API Call to get current milestone
  function getMilestone(id) {
    return api
      .get(`/milestones/${id}`)
      .then((res) => {
        setMilestone(res.data.data || res.data);
      })
      .catch((err) => {
        setError(err.message);
      });
  }

  // Delete a milestone from API
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this milestone?")) return;
    try {
      await api.delete(`/milestones/${id}`);
      alert("Milestone deleted successfully");
      router.push("/projects/milestones");
    } catch (err) {
      setError(err.message);
    }
  };

  // API call to put milestone
  const handleSubmit = (event) => {
    event.preventDefault();

    api
      .put(`/milestones/${milestone.id}`, form)
      .then(() => {
        return getMilestone(milestoneId);
      })
      .then(() => {
        alert("Milestone updated successfully");
      })
      .catch((err) => {
        setError(err.message);
      });
  };

  // Fetch current milestone on page load
  useEffect(() => {
    getMilestone(milestoneId);
  }, [milestoneId]);

  // After milestone has been fetched update form state
  useEffect(() => {
    if (milestone.id) {
      let formattedCompletedDate;
      if (milestone.completed_at) {
        formattedCompletedDate = milestone.completed_at.slice(0, 10);
      } else {
        formattedCompletedDate = milestone.completed_at;
      }

      setForm({
        project_id: milestone?.project?.id || "",
        workspace_id: "01k3gattbz496kdbw7t6rxprjw", // Hardcode workspace id as it never changes
        title: milestone.title || "",
        description: milestone.description || "",
        due_date: milestone.due_date || "",
        completed_at: formattedCompletedDate || "",
      });
    }
  }, [milestone]);

  return (
    <>
      {/* Error Message */}
      {error && (
        <LoadStatusComponent key={error} error={true} message={error} />
      )}

      {!error && (
        <div className="row g-4">
          {/* Edit milestone Form */}
          <div className="col-lg-4">
            <form onSubmit={handleSubmit} className="card shadow-sm p-4 h-100">
              <div className="mb-4">
                <h1 className="fw-semibold fs-5 mb-1">
                  Edit ({milestone.title})
                </h1>
                <p className="text-muted mb-0">
                  Change the milestone&apos;s title, description, due date or
                  set the date that it was completed.
                </p>
              </div>

              <div className="mb-3">
                <label className="form-label fw-medium">Milestone Title</label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="form-control"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-medium">Description</label>
                <textarea
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="form-control"
                  rows={5}
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-medium">Due Date</label>
                <input
                  type="date"
                  value={form.due_date}
                  onChange={(e) =>
                    setForm({ ...form, due_date: e.target.value })
                  }
                  className="form-control"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-medium">Date Completed</label>
                <input
                  type="date"
                  value={form.completed_at}
                  onChange={(e) =>
                    setForm({ ...form, completed_at: e.target.value })
                  }
                  className="form-control"
                />
              </div>

              <div className="d-flex flex-wrap gap-2">
                <button type="submit" className="btn btn-primary">
                  Update milestone
                </button>
                <span
                  onClick={() => handleDelete(milestone.id)}
                  className="btn btn-danger"
                >
                  Delete milestone
                </span>
              </div>
            </form>
          </div>

          {/* Current milestone */}
          <div className="col-lg-8">
            <div className="row g-3">
              <div className="card shadow-sm h-100" key={milestone.id}>
                <div className="card-body d-flex flex-column">
                  <h2 className="h5 fs-5 fw-semibold text-decoration-none">
                    {milestone.title}
                  </h2>

                  <p className="text-muted">
                    Belongs To Project:{" "}
                    <Link
                      href={`/projects/${milestone?.project?.id}`}
                      className="text-decoration-none card-title-link"
                    >
                      {milestone?.project?.name}
                    </Link>
                  </p>

                  {milestone?.completed_at && (
                    <p className="text-muted m-0">
                      Date Completed:{" "}
                      {formatDateString(milestone.completed_at.slice(0, 10))}
                    </p>
                  )}
                  {milestone?.due_date && (
                    <p className="text-muted">
                      Due Date: {formatDateString(milestone?.due_date)}
                    </p>
                  )}

                  <p className="text-muted mt-2 mb-4">
                    {milestone.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
