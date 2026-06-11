"use client";

import { useEffect, useState } from "react";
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
        <div className="container">
          {/* Title */}
          <section className="text-center mb-5">
            <h1 className="fw-bold">Dashboard</h1>
          </section>

          {/* About */}
          <section className="mb-5">
            <div className="card shadow-sm">
              <div className="card-body">
                <h2 className="card-title">About</h2>
                <p className="card-text">
                  This application allows you to create and edit projects that
                  have milestones, tasks, checklist items, comments and users.
                  Click on the sections below to navigate to these items.
                </p>
                {/* Statistics */}
                <section>
                  <div className="row g-4">
                    <div className="col-6 col-md-4 col-xl-2">
                      <Link href="/projects" className="text-decoration-none">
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
                        className="text-decoration-none"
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
                      <Link href="/tasks" className="text-decoration-none">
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
                        className="text-decoration-none"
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
                      <Link href="/comments" className="text-decoration-none">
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
                      <Link href="/users" className="text-decoration-none">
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
        </div>
      )}
    </>
  );
}
