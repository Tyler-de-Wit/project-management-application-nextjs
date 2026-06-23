"use client";

import { useAppContext } from "@/app/contexts/AppContext";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import LoadStatusComponent from "@/app/components/LoadStatusComponent";
import LoadingComponent from "@/app/components/LoadingComponent";

export default function IndividualChecklistItem({ checklistItemId }) {
  const {
    checklistItem,
    checklistItemsTask,
    fetchChecklistItem,
    fetchChecklistItemsTask,
    editChecklistItem,
    deleteChecklistItem,
    error,
    createDelay,
  } = useAppContext();

  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    task_id: "",
    label: "",
    completed: false,
  });
  const router = useRouter();

  // Handle the delete project button
  const handleDelete = async (id) => {
    await deleteChecklistItem(id);
    router.push("/tasks/checklist-items");
  };

  // Handle the edit project form submission
  const handleSubmit = (event) => {
    event.preventDefault();

    editChecklistItem(form);

    alert("Checklist Item updated successfully");
  };

  // Fetch data
  useEffect(() => {
    async function loadData() {
      setLoading(true);

      let restartFetches = true;

      while (restartFetches) {
        restartFetches = false;

        const fetchFunctions = [() => fetchChecklistItem(checklistItemId)];

        for (let i = 0; i < fetchFunctions.length; i++) {
          let retries = 0;
          let success = false;

          while (retries < 15) {
            const result = await fetchFunctions[i]();

            if (result === "success") {
              success = true;
              break;
            }

            retries++;
            await createDelay(6000);
          }

          if (!success) {
            console.log(`Fetch ${i} failed after 15 attempts`);
            setLoading(false);
            return;
          }

          if (retries > 0) {
            restartFetches = true;
            break;
          }
        }

        // Run dependent fetch after checklist item succeeds
        if (!restartFetches && checklistItem?.task_id) {
          let retries = 0;
          let success = false;

          while (retries < 15) {
            const result = await fetchChecklistItemsTask(checklistItem.task_id);

            if (result === "success") {
              success = true;
              break;
            }

            retries++;
            await createDelay(6000);
          }

          if (!success) {
            console.log("Checklist item task fetch failed");
            setLoading(false);
            return;
          }

          if (retries > 0) {
            restartFetches = true;
          }
        }
      }

      setLoading(false);
    }

    loadData();
  }, [checklistItemId]);

  // After checklist item has been fetched update form state
  useEffect(() => {
    if (checklistItem.id) {
      setForm({
        task_id: checklistItem.task_id || "",
        label: checklistItem.label || "",
        completed: checklistItem.completed ? true : false || false,
      });
    }
  }, [
    checklistItem,
    checklistItem.task_id,
    createDelay,
    fetchChecklistItem,
    fetchChecklistItemsTask,
  ]);

  // Loading Screen While Waiting For API
  if (loading) {
    return <LoadingComponent message="Loading checklist item..." />;
  }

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
