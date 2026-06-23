"use client";

import { useAppContext } from "@/app/contexts/AppContext";
import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import LoadStatusComponent from "@/app/components/LoadStatusComponent";
import LoadingComponent from "@/app/components/LoadingComponent";

export default function TasksPage() {
  const {
    tasks,
    fetchTasks,
    createTask,
    deleteTask,
    projects,
    fetchProjects,
    users,
    fetchUsers,
    error,
    success,
    createDelay,
  } = useAppContext();

  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    project_id: "",
    name: "",
    description: "",
    status: "",
    due_date: "",
    assigned_to: "",
  });
  const [formVisible, setFormVisible] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);
  const [taskSearch, setTaskSearch] = useState("");

  // Handle the add task form submission to post to API
  const handleSubmit = (event) => {
    event.preventDefault();

    createTask(form);

    setForm({
      project_id: "",
      name: "",
      description: "",
      status: "",
      due_date: "",
      assigned_to: "",
    });
    handleFormVisible();
  };

  // Delete a task from API
  const handleDelete = async (id) => {
    deleteTask(id);
  };

  // Toggle create a new task form visability
  const handleFormVisible = () => {
    setFormVisible(!formVisible);
  };

  // Filter tasks
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) =>
      task.name.toLowerCase().includes(taskSearch.toLowerCase()),
    );
  }, [tasks, taskSearch]);

  const totalPages = Math.max(1, Math.ceil(filteredTasks.length / pageSize));

  // Pagination
  const paginatedTasks = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredTasks.slice(start, start + pageSize);
  }, [page, pageSize, filteredTasks]);

  useEffect(() => {
    setPage(1);
  }, [taskSearch]);

  const goToPage = (page) => {
    setPage(Math.min(Math.max(page, 1), totalPages));
  };

  // Fetch data
  useEffect(() => {
    async function loadData() {
      setLoading(true);

      const fetchFunctions = [fetchTasks, fetchProjects, fetchUsers];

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
  }, [fetchTasks, fetchProjects, fetchUsers, createDelay]);

  // Loading Screen While Waiting For API
  if (loading) {
    return <LoadingComponent message="Loading tasks..." />;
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
        {/* Create A New Task Form */}
        {formVisible && (
          <div className="col-lg-4">
            <form
              onSubmit={handleSubmit}
              className="card shadow border border-dark border-1 p-4 h-100"
            >
              <div className="mb-4">
                <h5 className="fw-semibold mb-1">Create A New Task</h5>
                <p className="text-muted mb-0">
                  Choose the project and user that the task is assigned to, then
                  give it a name, description, status and a due date.
                </p>
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold">
                  Select The Task&apos;s Project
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

              <div className="mb-4">
                <label className="form-label fw-semibold">
                  Select The Task&apos;s User
                </label>
                <select
                  className="form-select text-muted"
                  value={form.assigned_to}
                  onChange={(e) =>
                    setForm({ ...form, assigned_to: e.target.value })
                  }
                  required
                >
                  <option value="" disabled>
                    Select A User
                  </option>
                  {users.map((user) => (
                    <option value={user.id} key={user.id} className="text-dark">
                      {user.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label fw-medium">Task Name</label>
                <input
                  type="text"
                  placeholder="Enter the task's name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="form-control"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-medium">Description</label>
                <textarea
                  placeholder="Describe the task"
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
                <label className="form-label fw-medium">
                  Select The Task&apos;s Status
                </label>
                <select
                  className="form-select text-muted"
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  required
                >
                  <option value="" disabled>
                    Select The Task&apos;s Status
                  </option>
                  <option value="todo">todo</option>
                  <option value="in_progress">in_progress</option>
                  <option value="done">done</option>
                </select>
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

              <div className="d-flex flex-wrap gap-2">
                <button type="submit" className="btn btn-primary">
                  Add Task
                </button>
              </div>
            </form>
          </div>
        )}

        <div className={`${formVisible ? "col-lg-8" : "col-lg-12"}`}>
          <div className="row g-3 mb-4">
            {/* Current tasks */}
            <div className="col-12 col-lg-6">
              <div className="card shadow-sm mb-4 h-100">
                <div className="card-body">
                  <h5 className="fw-semibold mb-1">Current Tasks</h5>
                  <p className="text-muted mb-0">
                    Click on a task to view it&apos;s details or edit it.
                  </p>
                </div>
                <button
                  className="btn btn-primary ms-3 me-3 mb-3"
                  onClick={handleFormVisible}
                >
                  {formVisible ? "Hide New Task Form" : "Add A New Task"}
                </button>
              </div>
            </div>

            {/* Current Tasks Filtering */}
            <div className="col-12 col-lg-6">
              <div className="card shadow-sm mb-4 h-100">
                <div className="card-body">
                  <h5 className="fw-semibold mb-1">Filter Current Tasks</h5>
                  <p className="text-muted mb-0">
                    Change the tasks per page or search for a task&apos;s name.
                  </p>
                  <div className="mt-3">
                    <p className="m-0">Tasks Per Page</p>
                    <input
                      type="radio"
                      id="3"
                      name="Tasks-Amount"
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
                      name="Tasks-Amount"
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
                      name="Tasks-Amount"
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
                      name="Tasks-Amount"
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
                  name="task-search"
                  type="text"
                  placeholder="Search Tasks..."
                  value={taskSearch}
                  onChange={(e) => setTaskSearch(e.target.value)}
                  className="mb-3 ms-3 me-3 border border-secondary rounded"
                  style={{
                    padding: "6px",
                  }}
                />
              </div>
            </div>
          </div>

          <div className="row g-3">
            {paginatedTasks.length === 0 ? (
              <div className="col-12">
                <div className="border border-secondary-subtle border-dashed rounded p-5 text-center bg-light">
                  <p className="fw-medium mb-1">No tasks yet.</p>
                  <p className="text-muted mb-0">
                    Create a task by clicking on the &quot;Add A New Task&quot;
                    button and then using the form on the left.
                  </p>
                </div>
              </div>
            ) : (
              paginatedTasks.map((task) => (
                <div
                  key={task.id}
                  className={`${formVisible ? "col-md-6" : "col-lg-4 col-md-6"}`}
                >
                  <div
                    className={`card shadow-sm h-100 ${task.status === "done" ? "bg-success-subtle" : "bg-warning-subtle"}`}
                  >
                    <div className="card-body d-flex flex-column">
                      <Link
                        href={`/tasks/${task.id}`}
                        className="h5 text-decoration-none card-title-link"
                      >
                        {task.name}
                      </Link>
                      <p className="text-muted">
                        <i className="bi bi-calendar me-2"></i>
                        {task?.created?.human}
                      </p>

                      <p className="text-muted mt-2 mb-4">
                        {task.description.slice(0, 80)}...
                      </p>

                      <div className="d-flex gap-2 mt-auto">
                        <Link
                          href={`/tasks/${task.id}`}
                          className="btn btn-primary btn-sm"
                        >
                          View
                        </Link>

                        <button
                          onClick={() => handleDelete(task.id)}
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
