"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import Link from "next/link";
import LoadStatusComponent from "@/app/components/LoadStatusComponent";

export default function IndividualChecklistItem({ checklistItemId }) {
  const [checklistItem, setChecklistItem] = useState({});
  const [checklistItemsTask, setChecklistItemsTask] = useState({});
  const [error, setError] = useState(null);
  const [form, setForm] = useState({
    task_id: "",
    label: "",
    completed: false,
  });
  const router = useRouter();

  // API Call to get current checklist item
  function getChecklistItem(id) {
    return api
      .get(`/checklist-items/${id}`)
      .then((res) => {
        setChecklistItem(res.data.data || res.data);
      })
      .catch((err) => {
        setError(err.message);
      });
  }

  // API Call to get current checklist item's task
  function getChecklistItemsTask(id) {
    return api
      .get(`/tasks/${id}`)
      .then((res) => {
        setChecklistItemsTask(res.data.data || res.data);
      })
      .catch((err) => {
        setError(err.message);
      });
  }

  // Delete a checklist item from API
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this checklist item?"))
      return;
    try {
      await api.delete(`/checklist-items/${id}`);
      alert("Checklist Item deleted successfully");
      router.push("/tasks/checklist-items");
    } catch (err) {
      setError(err.message);
    }
  };

  // API call to put checklist item
  const handleSubmit = (event) => {
    event.preventDefault();

    api
      .put(`/checklist-items/${checklistItem.id}`, form)
      .then(() => {
        return getChecklistItem(checklistItemId);
      })
      .then(() => {
        alert("Checklist Item updated successfully");
      })
      .catch((err) => {
        setError(err.message);
      });
  };

  // Fetch current checklist item on page load
  useEffect(() => {
    getChecklistItem(checklistItemId);
  }, [checklistItemId]);

  // Fetch current checklist item's task on page load
  useEffect(() => {
    if (checklistItem.task_id) {
      getChecklistItemsTask(checklistItem?.task_id);
    }
  }, [checklistItem]);

  // After checklist item has been fetched update form state
  useEffect(() => {
    if (checklistItem.id) {
      setForm({
        task_id: checklistItem.task_id || "",
        label: checklistItem.label || "",
        completed: checklistItem.completed ? true : false || false,
      });
    }
  }, [checklistItem]);

  return (
    <>
      {/* Error Message */}
      {error && (
        <LoadStatusComponent key={error} error={true} message={error} />
      )}

      {!error && (
        <div className="row g-4">
          {/* Edit Checklist Item Form */}
          <div className="col-lg-4">
            <form onSubmit={handleSubmit} className="card shadow-sm p-4 h-100">
              <div className="mb-4">
                <h1 className="fw-semibold fs-5 mb-1">
                  Edit Current Checklist Item
                </h1>
                <p className="text-muted mb-0">
                  Change the checklistItem&apos;s description and completed
                  status.
                </p>
              </div>

              <div className="mb-4">
                <label className="form-label fw-medium">Description</label>
                <textarea
                  placeholder="Describe the checklist item"
                  value={form.label}
                  onChange={(e) => setForm({ ...form, label: e.target.value })}
                  className="form-control"
                  rows={5}
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold">
                  Is The Checklist Item Completed Or Not
                </label>
                <br />
                <div className="form-check">
                  <input
                    type="radio"
                    id="Yes"
                    name="completed"
                    checked={form.completed === true}
                    onChange={() => setForm({ ...form, completed: true })}
                    className="form-check-input"
                  />
                  <label className="form-check-label" htmlFor="Yes">
                    Yes
                  </label>
                </div>

                <div className="form-check">
                  <input
                    type="radio"
                    id="No"
                    name="completed"
                    checked={form.completed === false}
                    onChange={() => setForm({ ...form, completed: false })}
                    className="form-check-input"
                  />
                  <label className="form-check-label" htmlFor="No">
                    No
                  </label>
                </div>
              </div>

              <div className="d-flex flex-wrap gap-2">
                <button type="submit" className="btn btn-primary">
                  Update Checklist Item
                </button>
                <span
                  onClick={() => handleDelete(checklistItem.id)}
                  className="btn btn-danger"
                >
                  Delete Checklist Item
                </span>
              </div>
            </form>
          </div>

          {/* Current Checklist Item */}
          <div className="col-lg-8">
            <div className="row g-3">
              <div
                className={`card shadow-sm h-100 ${checklistItem.completed ? "bg-success-subtle" : "bg-warning-subtle"}`}
                key={checklistItem.id}
              >
                <div className="card-body d-flex flex-column">
                  <h2 className="h5 fs-5 fw-semibold text-decoration-none">
                    {checklistItem.label}
                  </h2>

                  <p className="text-muted">
                    Belongs To Task:{" "}
                    <Link
                      href={`/tasks/${checklistItem.task_id}`}
                      className="text-decoration-none card-title-link"
                    >
                      {checklistItemsTask.name}
                    </Link>
                  </p>

                  <p className="text-muted">
                    Completed: {checklistItem.completed ? "Yes" : "No"}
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
