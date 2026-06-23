"use client";

import { useAppContext } from "@/app/contexts/AppContext";
import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import LoadStatusComponent from "@/app/components/LoadStatusComponent";
import LoadingComponent from "@/app/components/LoadingComponent";

export default function ProjectsPage() {
  const {
    projects,
    fetchProjects,
    createProject,
    deleteProject,
    error,
    success,
    createDelay,
  } = useAppContext();

  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: "", description: "" });
  const [formVisible, setFormVisible] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);
  const [projectSearch, setProjectSearch] = useState("");

  // Handle the add project form submission
  const handleSubmit = (event) => {
    event.preventDefault();

    createProject(form);

    setForm({ name: "", description: "" });
    handleFormVisible();
  };

  // Handle the delete project button
  const handleDelete = async (id) => {
    deleteProject(id);
  };

  // Toggle create a new project form visability
  const handleFormVisible = () => {
    setFormVisible(!formVisible);
  };

  // Filter projects
  const filteredProjects = useMemo(() => {
    return projects.filter((project) =>
      project.name.toLowerCase().includes(projectSearch.toLowerCase()),
    );
  }, [projects, projectSearch]);

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / pageSize));

  // Pagination
  const paginatedProjects = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredProjects.slice(start, start + pageSize);
  }, [page, pageSize, filteredProjects]);

  useEffect(() => {
    setPage(1);
  }, [projectSearch]);

  const goToPage = (page) => {
    setPage(Math.min(Math.max(page, 1), totalPages));
  };

  // Fetch data
  useEffect(() => {
    async function loadData() {
      setLoading(true);

      const fetchFunctions = [fetchProjects];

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
  }, [fetchProjects, createDelay]);

  // Loading Screen While Waiting For API
  if (loading) {
    return <LoadingComponent message="Loading projects..." />;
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
        {/* Create A New Project Form */}
        {formVisible && (
          <div className="col-lg-4">
            <form
              onSubmit={handleSubmit}
              className="card shadow border border-dark border-1 p-4 h-100"
            >
              <div className="mb-4">
                <h5 className="fw-semibold mb-1">Create A New Project</h5>
                <p className="text-muted mb-0">
                  Give the project a name and a description.
                </p>
              </div>

              <div className="mb-3">
                <label className="form-label fw-medium">Project Name</label>
                <input
                  type="text"
                  placeholder="Enter a project name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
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

              <div className="d-flex flex-wrap gap-2">
                <button type="submit" className="btn btn-primary">
                  Add Project
                </button>
              </div>
            </form>
          </div>
        )}

        <div className={`${formVisible ? "col-lg-8" : "col-lg-12"}`}>
          <div className="row g-3 mb-4">
            {/* Current Projects */}
            <div className="col-12 col-lg-6">
              <div className="card shadow-sm mb-4 h-100">
                <div className="card-body">
                  <h5 className="fw-semibold mb-1">Current Projects</h5>
                  <p className="text-muted mb-0">
                    Click on a project to view it&apos;s details or edit it.
                  </p>
                </div>
                <button
                  className="btn btn-primary ms-3 me-3 mb-3"
                  onClick={handleFormVisible}
                >
                  {formVisible ? "Hide New Project Form" : "Add A New Project"}
                </button>
              </div>
            </div>

            {/* Current Projects Filtering */}
            <div className="col-12 col-lg-6">
              <div className="card shadow-sm mb-4 h-100">
                <div className="card-body">
                  <h5 className="fw-semibold mb-1">Filter Current Projects</h5>
                  <p className="text-muted mb-0">
                    Change the projects per page or search for a project&apos;s
                    name.
                  </p>
                  <div className="mt-3">
                    <p className="m-0">Projects Per Page</p>
                    <input
                      type="radio"
                      id="3"
                      name="Projects-Amount"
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
                      name="Projects-Amount"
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
                      name="Projects-Amount"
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
                      name="Projects-Amount"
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
                  placeholder="Search Projects..."
                  value={projectSearch}
                  onChange={(e) => setProjectSearch(e.target.value)}
                  className="mb-3 ms-3 me-3 border border-secondary rounded"
                  style={{
                    padding: "6px",
                  }}
                />
              </div>
            </div>
          </div>

          <div className="row g-3">
            {paginatedProjects.length === 0 ? (
              <div className="col-12">
                <div className="border border-secondary-subtle border-dashed rounded p-5 text-center bg-light">
                  <p className="fw-medium mb-1">No projects yet.</p>
                  <p className="text-muted mb-0">
                    Create a project by clicking on the &quot;Add A New
                    Project&quot; button and then using the form on the left.
                  </p>
                </div>
              </div>
            ) : (
              paginatedProjects.map((project) => (
                <div
                  key={project.id}
                  className={`${formVisible ? "col-md-6" : "col-lg-4 col-md-6"}`}
                >
                  <div className="card shadow-sm h-100">
                    <div className="card-body d-flex flex-column">
                      <Link
                        href={`/projects/${project.id}`}
                        className="h5 text-decoration-none card-title-link"
                      >
                        {project.name}
                      </Link>
                      <p className="text-muted">
                        <i className="bi bi-calendar me-2"></i>
                        {project?.created?.human}
                      </p>

                      <p className="text-muted mt-2 mb-4">
                        {project.description.slice(0, 80)}...
                      </p>

                      <div className="d-flex gap-2 mt-auto">
                        <Link
                          href={`/projects/${project.id}`}
                          className="btn btn-primary btn-sm"
                        >
                          View
                        </Link>

                        <button
                          onClick={() => handleDelete(project.id)}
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
