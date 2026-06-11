"use client";

import { useEffect, useState, useMemo } from "react";
import api from "@/lib/api";
import Link from "next/link";
import LoadStatusComponent from "@/app/components/LoadStatusComponent";
import LoadingComponent from "@/app/components/LoadingComponent";

export default function ChecklistItemsPage() {
  const [checklistItems, setChecklistItems] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({
    task_id: "",
    label: "",
    completed: false,
  });
  const [formVisible, setFormVisible] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);
  const [checklistItemSearch, setChecklistItemSearch] = useState("");

  // API call get all checklist items
  const fetchChecklistItems = (message = "") => {
    return api
      .get("/checklist-items")
      .then((res) => {
        setChecklistItems(res.data.data || res.data);
        if (message) {
          setSuccess(message);
        }
        setError(null);
      })
      .catch((err) => {
        setError(err.message);
        setSuccess("");
      })
      .finally(() => setLoading(false));
  };

  // Fetch checklistItems on page load
  useEffect(() => {
    fetchChecklistItems("Checklist Items loaded successfully.");
  }, []);

  // API call get all tasks
  const fetchTasks = () => {
    return api
      .get("/tasks")
      .then((res) => {
        setTasks(res.data.data || res.data);
        setError(null);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => setLoading(false));
  };

  // Fetch tasks on page load
  useEffect(() => {
    fetchTasks();
  }, []);

  // Handle the add checklist item form submission to post to API
  const handleSubmit = (event) => {
    event.preventDefault();

    api
      .post("/checklist-items", form)
      .then(() => {
        return fetchChecklistItems(`Checklist Item created successfully.`);
      })
      .then(() => {
        setForm({
          task_id: "",
          label: "",
          completed: false,
        });
        handleFormVisible();
      })
      .catch((err) => {
        setError(err.message);
        setSuccess("");
      });
  };

  // Delete a checklist item from API
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this checklist item?"))
      return;
    try {
      await api.delete(`/checklist-items/${id}`);
      setChecklistItems((prev) =>
        prev.filter((checklistItem) => checklistItem.id !== id),
      );
      await fetchChecklistItems("Checklist Item deleted successfully.");
    } catch (err) {
      setError(err.message);
      setSuccess("");
    }
  };

  // Toggle create a new checklist item form visability
  const handleFormVisible = () => {
    setFormVisible(!formVisible);
  };

  // Filter checklist items
  const filteredChecklistItems = useMemo(() => {
    return checklistItems.filter((checklistItem) =>
      checklistItem.label
        .toLowerCase()
        .includes(checklistItemSearch.toLowerCase()),
    );
  }, [checklistItems, checklistItemSearch]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredChecklistItems.length / pageSize),
  );

  // Pagination
  const paginatedChecklistItems = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredChecklistItems.slice(start, start + pageSize);
  }, [page, pageSize, filteredChecklistItems]);

  useEffect(() => {
    setPage(1);
  }, [checklistItemSearch]);

  const goToPage = (page) => {
    setPage(Math.min(Math.max(page, 1), totalPages));
  };

  // Loading Screen While Waiting For API
  if (loading) {
    return <LoadingComponent message="Loading Checklist Items..." />;
  }

  return (
    <section>
      {/* Error Message */}
      {error && (
        <LoadStatusComponent key={error} error={true} message={error} />
      )}

      {/* Success Message */}
      {!error && success && (
        <LoadStatusComponent key={success} error={false} message={success} />
      )}

      <div className="row g-4">
        {/* Create A New Checklist Item Form */}
        {formVisible && (
          <div className="col-lg-4">
            <form
              onSubmit={handleSubmit}
              className="card shadow border border-dark border-1 p-4 h-100"
            >
              <div className="mb-4">
                <h5 className="fw-semibold mb-1">
                  Create A New Checklist Item
                </h5>
                <p className="text-muted mb-0">
                  Choose the task that the checklist item is assigned to, then
                  give it a description and select whether it is completed or
                  not.
                </p>
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold">
                  Select The Checklist Item&apos;s Task
                </label>
                <select
                  className="form-select text-muted"
                  value={form.task_id}
                  onChange={(e) =>
                    setForm({ ...form, task_id: e.target.value })
                  }
                  required
                >
                  <option value="" disabled>
                    Select A Task
                  </option>

                  {tasks.map((task) => (
                    <option value={task.id} key={task.id} className="text-dark">
                      {task.name}
                    </option>
                  ))}
                </select>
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
                  Add Checklist Item
                </button>
              </div>
            </form>
          </div>
        )}

        <div className={`${formVisible ? "col-lg-8" : "col-lg-12"}`}>
          <div className="row g-3 mb-4">
            {/* Current Checklist Items */}
            <div className="col-12 col-lg-6">
              <div className="card shadow-sm mb-4 h-100">
                <div className="card-body">
                  <h5 className="fw-semibold mb-1">Current Checklist Items</h5>
                  <p className="text-muted mb-0">
                    Click on a checklist item to view it&apos;s details or edit
                    it.
                  </p>
                </div>
                <button
                  className="btn btn-primary ms-3 me-3 mb-3"
                  onClick={handleFormVisible}
                >
                  {formVisible
                    ? "Hide New Checklist Item Form"
                    : "Add A New Checklist Item"}
                </button>
              </div>
            </div>

            {/* Current Checklist Items Filtering */}
            <div className="col-12 col-lg-6">
              <div className="card shadow-sm mb-4 h-100">
                <div className="card-body">
                  <h5 className="fw-semibold mb-1">
                    Filter Current Checklist Items
                  </h5>
                  <p className="text-muted mb-0">
                    Change the checklist items per page or search for a
                    checklist item&apos;s label.
                  </p>
                  <div className="mt-3">
                    <p className="m-0">Checklist Items Per Page</p>
                    <input
                      type="radio"
                      id="3"
                      name="Checklist-Items-Amount"
                      value="3"
                      checked={pageSize === 3}
                      onChange={() => setPageSize(3)}
                      className="form-check-input me-1"
                    />
                    <label className="form-check-label me-3" htmlFor="3">
                      3
                    </label>
                    <input
                      type="radio"
                      id="6"
                      name="Checklist-Items-Amount"
                      value="6"
                      checked={pageSize === 6}
                      onChange={() => setPageSize(6)}
                      className="form-check-input me-1"
                    />
                    <label className="form-check-label me-3" htmlFor="6">
                      6
                    </label>
                    <input
                      type="radio"
                      id="12"
                      name="Checklist-Items-Amount"
                      value="12"
                      checked={pageSize === 12}
                      onChange={() => setPageSize(12)}
                      className="form-check-input me-1"
                    />
                    <label className="form-check-label me-3" htmlFor="12">
                      12
                    </label>
                    <input
                      type="radio"
                      id="24"
                      name="Checklist-Items-Amount"
                      value="24"
                      checked={pageSize === 24}
                      onChange={() => setPageSize(24)}
                      className="form-check-input me-1"
                    />
                    <label className="form-check-label me-3" htmlFor="24">
                      24
                    </label>
                  </div>
                </div>

                <input
                  name="checklist-item-search"
                  type="text"
                  placeholder="Search Checklist Items..."
                  value={checklistItemSearch}
                  onChange={(e) => setChecklistItemSearch(e.target.value)}
                  className="mb-3 ms-3 me-3 border border-secondary rounded"
                  style={{
                    padding: "6px",
                  }}
                />
              </div>
            </div>
          </div>

          <div className="row g-3">
            {paginatedChecklistItems.length === 0 ? (
              <div className="col-12">
                <div className="border border-secondary-subtle border-dashed rounded p-5 text-center bg-light">
                  <p className="fw-medium mb-1">No checklist items yet.</p>
                  <p className="text-muted mb-0">
                    Create a checklist item by clicking on the &quot;Add A New
                    Checklist Item&quot; button and then using the form on the
                    left.
                  </p>
                </div>
              </div>
            ) : (
              paginatedChecklistItems.map((checklistItem) => (
                <div
                  key={checklistItem.id}
                  className={`${formVisible ? "col-md-6" : "col-lg-4 col-md-6"}`}
                >
                  <div
                    className={`card shadow-sm h-100 ${checklistItem.completed ? "bg-success-subtle" : "bg-warning-subtle"}`}
                  >
                    <div className="card-body d-flex flex-column">
                      <h5 className="h5">
                        {checklistItem.label.slice(0, 40)}...
                      </h5>

                      <p className="text-muted">
                        Completed: {checklistItem.completed ? "Yes" : "No"}
                      </p>

                      <div className="d-flex gap-2 mt-auto">
                        <Link
                          href={`/tasks/checklist-items/${checklistItem.id}`}
                          className="btn btn-primary btn-sm"
                        >
                          View
                        </Link>

                        <button
                          onClick={() => handleDelete(checklistItem.id)}
                          className="btn btn-danger btn-sm"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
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
    </section>
  );
}
