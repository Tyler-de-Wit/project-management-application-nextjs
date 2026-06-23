"use client";

import { useAppContext } from "@/app/contexts/AppContext";
import { useEffect, useState, useMemo } from "react";
import formatDateString from "@/lib/formatDateString";
import Link from "next/link";
import LoadStatusComponent from "@/app/components/LoadStatusComponent";
import LoadingComponent from "@/app/components/LoadingComponent";

export default function MilestonesPage() {
  const {
    milestones,
    fetchMilestones,
    createMilestone,
    deleteMilestone,
    projects,
    fetchProjects,
    error,
    success,
    createDelay,
  } = useAppContext();

  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    project_id: "",
    workspace_id: "01k3gattbz496kdbw7t6rxprjw", // Hardcode workspace id as it never changes
    title: "",
    description: "",
    due_date: "",
    completed_at: "",
  });
  const [formVisible, setFormVisible] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);
  const [milestoneSearch, setMilestoneSearch] = useState("");

  // Handle the add milestone form submission to post to API
  const handleSubmit = (event) => {
    event.preventDefault();

    createMilestone(form);

    setForm({
      project_id: "",
      workspace_id: "01k3gattbz496kdbw7t6rxprjw",
      title: "",
      description: "",
      due_date: "",
      completed_at: "",
    });
    handleFormVisible();
  };

  // Delete a milestone from API
  const handleDelete = async (id) => {
    deleteMilestone(id);
  };

  // Toggle create a new milestone form visability
  const handleFormVisible = () => {
    setFormVisible(!formVisible);
  };

  // Filter milestones
  const filteredMilestones = useMemo(() => {
    return milestones.filter((milestone) =>
      milestone.title.toLowerCase().includes(milestoneSearch.toLowerCase()),
    );
  }, [milestones, milestoneSearch]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredMilestones.length / pageSize),
  );

  // Pagination
  const paginatedMilestones = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredMilestones.slice(start, start + pageSize);
  }, [page, pageSize, filteredMilestones]);

  useEffect(() => {
    setPage(1);
  }, [milestoneSearch]);

  const goToPage = (page) => {
    setPage(Math.min(Math.max(page, 1), totalPages));
  };

  // Fetch data
  useEffect(() => {
    async function loadData() {
      setLoading(true);

      const fetchFunctions = [fetchMilestones, fetchProjects];

      let restartFetches = true;

      while (restartFetches) {
        restartFetches = false;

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
            console.log(`Fetch ${i} failed after 10 attempts`);
            setLoading(false);
            return;
          }

          // If a fetch failed then after some retries it succeeded restart all fetches so all data is loaded
          if (retries > 0) {
            restartFetches = true;
            break;
          }
        }
      }

      setLoading(false);
    }

    loadData();
  }, [fetchMilestones, fetchProjects, createDelay]);

  // Loading Screen While Waiting For API
  if (loading) {
    return <LoadingComponent message="Loading milestones..." />;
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
        {/* Create A New Milestone Form */}
        {formVisible && (
          <div className="col-lg-4">
            <form
              onSubmit={handleSubmit}
              className="card shadow border border-dark border-1 p-4 h-100"
            >
              <div className="mb-4">
                <h5 className="fw-semibold mb-1">Create A New Milestone</h5>
                <p className="text-muted mb-0">
                  Select the project that the milestone belongs to, then give
                  the milestone a title, description, due date and an optional
                  completed date
                </p>
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold">
                  Select The Milestone&apos;s Project
                </label>
                <select
                  className="form-select text-muted"
                  value={form.project_id}
                  onChange={(e) =>
                    setForm({ ...form, project_id: e.target.value })
                  }
                  required
                >
                  <option value="" disabled>
                    Select A Project
                  </option>
                  {projects.map((project) => (
                    <option
                      value={project.id}
                      key={project.id}
                      className="text-dark"
                    >
                      {project.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label fw-medium">Milestone Title</label>
                <input
                  type="text"
                  placeholder="Enter a milestone title"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="form-control"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-medium">Description</label>
                <textarea
                  placeholder="Describe the project"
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
                  Add Milestone
                </button>
              </div>
            </form>
          </div>
        )}

        <div className={`${formVisible ? "col-lg-8" : "col-lg-12"}`}>
          <div className="row g-3 mb-4">
            {/* Current Milestones */}
            <div className="col-12 col-lg-6">
              <div className="card shadow-sm mb-4 h-100">
                <div className="card-body">
                  <h5 className="fw-semibold mb-1">Current Milestones</h5>
                  <p className="text-muted mb-0">
                    Click on a milestone to view it&apos;s details or edit it.
                  </p>
                </div>
                <button
                  className="btn btn-primary ms-3 me-3 mb-3"
                  onClick={handleFormVisible}
                >
                  {formVisible
                    ? "Hide New Milestone Form"
                    : "Add A New Milestone"}
                </button>
              </div>
            </div>

            {/* Current Milestones Filtering */}
            <div className="col-12 col-lg-6">
              <div className="card shadow-sm mb-4 h-100">
                <div className="card-body">
                  <h5 className="fw-semibold mb-1">
                    Filter Current Milestones
                  </h5>
                  <p className="text-muted mb-0">
                    Change the milestones per page or search for a
                    milestone&apos;s title.
                  </p>
                  <div className="mt-3">
                    <p className="m-0">Milestones Per Page</p>
                    <input
                      type="radio"
                      id="3"
                      name="Milestones-Amount"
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
                      name="Milestones-Amount"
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
                      name="Milestones-Amount"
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
                      name="Milestones-Amount"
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
                  name="project-search"
                  type="text"
                  placeholder="Search Milestones..."
                  value={milestoneSearch}
                  onChange={(e) => setMilestoneSearch(e.target.value)}
                  className="mb-3 ms-3 me-3 border border-secondary rounded"
                  style={{
                    padding: "6px",
                  }}
                />
              </div>
            </div>
          </div>

          <div className="row g-3">
            {paginatedMilestones.length === 0 ? (
              <div className="col-12">
                <div className="border border-secondary-subtle border-dashed rounded p-5 text-center bg-light">
                  <p className="fw-medium mb-1">No milestones yet.</p>
                  <p className="text-muted mb-0">
                    Create a milestone by clicking on the &quot;Add A New
                    milestone&quot; button and then using the form on the left.
                  </p>
                </div>
              </div>
            ) : (
              paginatedMilestones.map((milestone) => (
                <div
                  key={milestone.id}
                  className={`${formVisible ? "col-md-6" : "col-lg-4 col-md-6"}`}
                >
                  <div className="card shadow-sm h-100">
                    <div className="card-body d-flex flex-column">
                      <Link
                        href={`/projects/milestones/${milestone.id}`}
                        className="h5 text-decoration-none card-title-link"
                      >
                        {milestone.title}
                      </Link>
                      <p className="text-muted">
                        Due Date: {formatDateString(milestone?.due_date)}
                      </p>
                      {milestone.description && (
                        <p className="text-muted mt-2 mb-4">
                          {milestone.description.slice(0, 80)}...
                        </p>
                      )}

                      <div className="d-flex gap-2 mt-auto">
                        <Link
                          href={`/projects/milestones/${milestone.id}`}
                          className="btn btn-primary btn-sm"
                        >
                          View
                        </Link>

                        <button
                          onClick={() => handleDelete(milestone.id)}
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
