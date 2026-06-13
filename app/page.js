"use client";

import { useEffect, useState, useMemo } from "react";
import api from "@/lib/api";
import Link from "next/link";
import LoadStatusComponent from "@/app/components/LoadStatusComponent";

export default function HomePage() {
  const [projects, setProjects] = useState([]);
  const [milestones, setMilestones] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [checklistItems, setChecklistItems] = useState([]);
  const [comments, setComments] = useState([]);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [taskSearch, setTaskSearch] = useState("");
  const [checklistItemSearch, setChecklistItemSearch] = useState("");

  // API call get all projects
  const fetchProjects = () => {
    return api
      .get("/projects")
      .then((res) => {
        setProjects(res.data.data || res.data);
        setError(null);
      })
      .catch((err) => {
        setError(err.message);
      });
  };

  // API call get all milestones
  const fetchMilestones = () => {
    return api
      .get("/milestones")
      .then((res) => {
        setMilestones(res.data.data || res.data);
        setError(null);
      })
      .catch((err) => {
        setError(err.message);
      });
  };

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
      });
  };

  // API call get all checklist items
  const fetchChecklistItems = () => {
    return api
      .get("/checklist-items")
      .then((res) => {
        setChecklistItems(res.data.data || res.data);
        setError(null);
      })
      .catch((err) => {
        setError(err.message);
      });
  };

  // API call get all comments
  const fetchComments = () => {
    return api
      .get("/comments")
      .then((res) => {
        setComments(res.data.data || res.data);
        setError(null);
      })
      .catch((err) => {
        setError(err.message);
      });
  };

  // API call get all users
  const fetchUsers = () => {
    return api
      .get("/users")
      .then((res) => {
        setUsers(res.data.data || res.data);
        setError(null);
      })
      .catch((err) => {
        setError(err.message);
      });
  };

  // Filter tasks
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => task.status.includes(taskSearch));
  }, [tasks, taskSearch]);

  // Filter checklist items
  const filteredChecklistItems = useMemo(() => {
    if (checklistItemSearch === "") {
      return checklistItems;
    }

    return checklistItems.filter(
      (checklistItem) =>
        String(checklistItem.completed) === checklistItemSearch,
    );
  }, [checklistItems, checklistItemSearch]);

  // Fetch data on page load
  useEffect(() => {
    fetchProjects();
    fetchMilestones();
    fetchTasks();
    fetchChecklistItems();
    fetchComments();
    fetchUsers();
    setLoading(false);
  }, []);

  return (
    <>
      {/* Error Message */}
      {error && (
        <LoadStatusComponent key={error} error={true} message={error} />
      )}

      {!error && !loading && (
        <div className="container-fluid">
          {/* Title */}
          <section className="text-center mb-5">
            <h1 className="fw-bold">Dashboard</h1>
          </section>

          {/* About */}
          <section className="mb-4">
            <div className="card shadow-sm">
              <div className="card-body">
                <h2 className="card-title">About</h2>
                <p className="card-text">
                  This application allows you to create and edit projects that
                  have milestones, tasks, checklist items, comments and users.
                  Click on any of the sections below to navigate to those items.
                </p>
                {/* Statistics */}
                <section>
                  <div className="row g-4">
                    <div className="col-6 col-md-4 col-xl-2">
                      <Link
                        href="/projects"
                        className="text-decoration-none hover-darken"
                      >
                        <div className="card text-center shadow-sm h-100">
                          <div className="card-body">
                            <i className="bi bi-folder fs-1 text-primary"></i>
                            <h3 className="mt-2 mb-0">{projects.length}</h3>
                            <p className="text-muted mb-0">Projects</p>
                          </div>
                        </div>
                      </Link>
                    </div>

                    <div className="col-6 col-md-4 col-xl-2">
                      <Link
                        href="/projects/milestones"
                        className="text-decoration-none hover-darken"
                      >
                        <div className="card text-center shadow-sm h-100">
                          <div className="card-body">
                            <i className="bi bi-flag fs-1 text-success"></i>
                            <h3 className="mt-2 mb-0">{milestones.length}</h3>
                            <p className="text-muted mb-0">Milestones</p>
                          </div>
                        </div>
                      </Link>
                    </div>

                    <div className="col-6 col-md-4 col-xl-2">
                      <Link
                        href="/tasks"
                        className="text-decoration-none hover-darken"
                      >
                        <div className="card text-center shadow-sm h-100">
                          <div className="card-body">
                            <i className="bi bi-clipboard-check fs-1 text-warning"></i>
                            <h3 className="mt-2 mb-0">{tasks.length}</h3>
                            <p className="text-muted mb-0">Tasks</p>
                          </div>
                        </div>
                      </Link>
                    </div>

                    <div className="col-6 col-md-4 col-xl-2">
                      <Link
                        href="/tasks/checklist-items"
                        className="text-decoration-none hover-darken"
                      >
                        <div className="card text-center shadow-sm h-100">
                          <div className="card-body">
                            <i className="bi bi-list-check fs-1 text-info"></i>
                            <h3 className="mt-2 mb-0">
                              {checklistItems.length}
                            </h3>
                            <p className="text-muted mb-0">Checklist Items</p>
                          </div>
                        </div>
                      </Link>
                    </div>

                    <div className="col-6 col-md-4 col-xl-2">
                      <Link
                        href="/comments"
                        className="text-decoration-none hover-darken"
                      >
                        <div className="card text-center shadow-sm h-100">
                          <div className="card-body">
                            <i className="bi bi-chat fs-1 text-danger"></i>
                            <h3 className="mt-2 mb-0">{comments.length}</h3>
                            <p className="text-muted mb-0">Comments</p>
                          </div>
                        </div>
                      </Link>
                    </div>

                    <div className="col-6 col-md-4 col-xl-2">
                      <Link
                        href="/users"
                        className="text-decoration-none hover-darken"
                      >
                        <div className="card text-center shadow-sm h-100">
                          <div className="card-body">
                            <i className="bi bi-people fs-1 text-secondary"></i>
                            <h3 className="mt-2 mb-0">{users.length}</h3>
                            <p className="text-muted mb-0">Users</p>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </section>

          {/* Tasks And Checklist Items */}
          <section className="mb-4">
            <div className="card shadow-sm">
              <div className="card-body">
                <div className="row justify-content-center">
                  {/* Tasks */}
                  <div className="col-12 col-lg-6">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <h2>Tasks</h2>

                      <select
                        className="form-select w-auto"
                        id="statusFilter"
                        value={taskSearch}
                        onChange={(e) => setTaskSearch(e.target.value)}
                      >
                        {/* Leave value empty so nothing is filtered out */}
                        <option value="">All</option>
                        <option value="todo">To Do</option>
                        <option value="in_progress">In Progress</option>
                        <option value="done">Done</option>
                      </select>
                    </div>

                    <div className="card shadow-sm">
                      <div
                        className="list-group list-group-flush"
                        id="taskList"
                      >
                        {filteredTasks.map((task) => (
                          <Link
                            href={`/tasks/${task.id}`}
                            className="text-decoration-none hover-darken"
                            key={task.id}
                          >
                            <div className="list-group-item task-item">
                              <div className="d-flex justify-content-between align-items-center">
                                <div>
                                  <h6 className="mb-1">{task.name}</h6>
                                  <small className="text-muted">
                                    {task.description}
                                  </small>
                                </div>

                                {task.status === "todo" && (
                                  <span className="badge bg-secondary">
                                    To Do
                                  </span>
                                )}
                                {task.status === "in_progress" && (
                                  <span className="badge bg-warning text-dark">
                                    In Progress
                                  </span>
                                )}
                                {task.status === "done" && (
                                  <span className="badge bg-success">Done</span>
                                )}
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>

                    {/* Statistics */}
                    <div className="row text-center mt-4">
                      <div className="col-md-4 mt-3 mt-md-0">
                        <div className="card">
                          <div className="card-body">
                            <h5 id="totalTasks">
                              {
                                tasks.filter((task) =>
                                  task.status.includes("todo"),
                                ).length
                              }
                            </h5>
                            <small className="text-muted">To Do</small>
                          </div>
                        </div>
                      </div>

                      <div className="col-md-4 mt-3 mt-md-0">
                        <div className="card">
                          <div className="card-body">
                            <h5 id="todoCount">
                              {
                                tasks.filter((task) =>
                                  task.status.includes("in_progress"),
                                ).length
                              }
                            </h5>
                            <small className="text-muted">In Progress</small>
                          </div>
                        </div>
                      </div>

                      <div className="col-md-4 mt-3 mt-md-0">
                        <div className="card">
                          <div className="card-body">
                            <h5 id="doneCount">
                              {
                                tasks.filter((task) =>
                                  task.status.includes("done"),
                                ).length
                              }
                            </h5>
                            <small className="text-muted">Done</small>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Checklist Items */}
                  <div className="col-12 col-lg-6">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <h2>Checklist Items</h2>

                      <select
                        className="form-select w-auto"
                        id="statusFilter"
                        value={checklistItemSearch}
                        onChange={(e) => setChecklistItemSearch(e.target.value)}
                      >
                        {/* Leave value empty so nothing is filtered out */}
                        <option value="">All</option>
                        <option value={0}>Not Completed</option>
                        <option value={1}>Completed</option>
                      </select>
                    </div>

                    <div className="card shadow-sm">
                      <div
                        className="list-group list-group-flush"
                        id="taskList"
                      >
                        <div
                          className="list-group list-group-flush"
                          id="taskList"
                        >
                          {filteredChecklistItems.map((checklistItem) => (
                            <Link
                              href={`/tasks/checklist-items/${checklistItem.id}`}
                              className="text-decoration-none hover-darken"
                              key={checklistItem.id}
                            >
                              <div
                                className="list-group-item task-item"
                                key={checklistItem.id}
                              >
                                <div className="d-flex justify-content-between align-items-center">
                                  <div>
                                    <h6 className="mb-1">
                                      {checklistItem.label}
                                    </h6>
                                  </div>

                                  {checklistItem.completed === 0 && (
                                    <span className="badge bg-warning text-dark">
                                      Not Completed
                                    </span>
                                  )}
                                  {checklistItem.completed === 1 && (
                                    <span className="badge bg-success">
                                      Completed
                                    </span>
                                  )}
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Statistics */}
                    <div className="row text-center mt-4">
                      <div className="col-md-6 mt-3 mt-md-0">
                        <div className="card">
                          <div className="card-body">
                            <h5 id="totalTasks">
                              {
                                checklistItems.filter(
                                  (checklistItem) =>
                                    checklistItem.completed === 1,
                                ).length
                              }
                            </h5>
                            <small className="text-muted">Completed</small>
                          </div>
                        </div>
                      </div>

                      <div className="col-md-6 mt-3 mt-md-0">
                        <div className="card">
                          <div className="card-body">
                            <h5 id="todoCount">
                              {
                                checklistItems.filter(
                                  (checklistItem) =>
                                    checklistItem.completed === 0,
                                ).length
                              }
                            </h5>
                            <small className="text-muted">Not Completed</small>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
