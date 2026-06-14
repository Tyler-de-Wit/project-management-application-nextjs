"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import api from "@/lib/api";
import formatDateString from "@/lib/formatDateString";
import LoadStatusComponent from "@/app/components/LoadStatusComponent";
import Accordion from "react-bootstrap/Accordion";

export default function IndividualProject({ projectId }) {
  const [project, setProject] = useState({});
  const [projectTasks, setProjectTasks] = useState([]);
  const [projectMilestones, setProjectMilestones] = useState([]);
  const [projectComments, setProjectComments] = useState([]);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({ name: "", description: "" });
  const router = useRouter();

  // API Call to get current project
  function getProject(id) {
    return api
      .get(`/projects/${id}`)
      .then((res) => {
        setProject(res.data.data || res.data);
      })
      .catch((err) => {
        setError(err.message);
      });
  }

  // API Call To Get Project Tasks
  function getProjectTasks(id) {
    return api
      .get(`/tasks/projects/${id}`)
      .then((res) => {
        setProjectTasks(res.data.data || res.data);
      })
      .catch((err) => {
        setError(err.message);
      });
  }

  // API Call To Get Project Milestones
  function getProjectMilestones(id) {
    return api
      .get(`/milestones/projects/${id}`)
      .then((res) => {
        setProjectMilestones(res.data.data || res.data);
      })
      .catch((err) => {
        setError(err.message);
      });
  }

  // API Call To Get Project Comments
  function getProjectComments(id) {
    return api
      .get(`/comments/projects/${id}`)
      .then((res) => {
        setProjectComments(res.data.data || res.data);
      })
      .catch((err) => {
        setError(err.message);
      });
  }

  // Delete a project from API
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this project?")) return;
    try {
      await api.delete(`/projects/${id}`);
      alert("Project deleted successfully");
      router.push("/projects");
    } catch (err) {
      setError(err.message);
    }
  };

  // API call to put project
  const handleSubmit = (event) => {
    event.preventDefault();

    api
      .put(`/projects/${project.id}`, form)
      .then(() => {
        return getProject(projectId);
      })
      .then(() => {
        alert("Project updated successfully");
      })
      .catch((err) => {
        setError(err.message);
      });
  };

  // Fetch current project on page load
  useEffect(() => {
    getProject(projectId);
  }, [projectId]);

  // Fetch current project's tasks on page load
  useEffect(() => {
    getProjectTasks(projectId);
  }, [projectId]);

  // Fetch current project's milestones on page load
  useEffect(() => {
    getProjectMilestones(projectId);
  }, [projectId]);

  // Fetch current project's comments on page load
  useEffect(() => {
    getProjectComments(projectId);
  }, [projectId]);

  // After project has been fetched update form state
  useEffect(() => {
    if (project.id) {
      setForm({
        name: project.name || "",
        description: project.description || "",
      });
    }
  }, [project]);

  return (
    <>
      {/* Error Message */}
      {error && (
        <LoadStatusComponent key={error} error={true} message={error} />
      )}

      {!error && (
        <div className="row g-4">
          {/* Edit Project Form */}
          <div className="col-lg-4">
            <form onSubmit={handleSubmit} className="card shadow-sm p-4 h-100">
              <div className="mb-4">
                <h1 className="fw-semibold mb-1 fs-5">Edit ({project.name})</h1>
                <p className="text-muted mb-0">
                  Change the project&apos;s name and description.
                </p>
              </div>

              <div className="mb-3">
                <label className="form-label fw-medium">Project Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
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

              <div className="d-flex flex-wrap gap-2">
                <button type="submit" className="btn btn-primary">
                  Update Project
                </button>
                <span
                  onClick={() => handleDelete(project.id)}
                  className="btn btn-danger"
                >
                  Delete Project
                </span>
              </div>
            </form>
          </div>

          {/* Current Project */}
          <div className="col-lg-8">
            <div className="row g-3">
              <div className="card shadow-sm h-100" key={project.id}>
                <div className="card-body d-flex flex-column">
                  <h2 className="fw-semibold fs-5 text-decoration-none mb-0">
                    {project?.name}
                  </h2>
                  <p className="text-muted">
                    <i className="bi bi-calendar me-2"></i>
                    {project?.created?.human}
                  </p>
                  <p className="text-muted">{project.description}</p>

                  <Accordion flush alwaysOpen>
                    <Accordion.Item eventKey="0">
                      <Accordion.Header>
                        {projectTasks.length === 1
                          ? `${projectTasks.length} Task`
                          : `${projectTasks.length} Tasks`}
                      </Accordion.Header>
                      <Accordion.Body>
                        <div className="container-fluid">
                          <div className="row">
                            {projectTasks.length === 0 ? (
                              <p className="text-muted">
                                {project.name} does not have any tasks
                              </p>
                            ) : (
                              projectTasks.map((task) => (
                                <div
                                  className="col-12 col-md-6 mb-4"
                                  key={task.id}
                                >
                                  <div
                                    className={`card p-2 h-100 ${task.status === "done" ? "bg-success-subtle" : "bg-warning-subtle"}`}
                                  >
                                    <p className="card-title fw-semibold">
                                      {task.name}
                                    </p>
                                    <p>
                                      Assigned To:{" "}
                                      {task?.assigned_to?.name ? (
                                        <Link
                                          href={`/users/${task?.assigned_to?.id}`}
                                          className="text-decoration-none card-title-link"
                                        >
                                          {task?.assigned_to?.name}
                                        </Link>
                                      ) : (
                                        "No one"
                                      )}
                                    </p>
                                    <p className="m-0">Status: {task.status}</p>
                                    <p>Created: {task.created.human}</p>
                                    <p className="text-muted">
                                      {task.description}
                                    </p>
                                    <div className="d-flex flex-wrap mt-auto gap-2">
                                      <Link
                                        href={`/tasks/${task.id}`}
                                        className="btn btn-primary"
                                      >
                                        View Task
                                      </Link>
                                    </div>
                                  </div>
                                </div>
                              ))
                            )}
                          </div>
                        </div>
                      </Accordion.Body>
                    </Accordion.Item>
                    <Accordion.Item eventKey="1">
                      <Accordion.Header>
                        {projectMilestones.length === 1
                          ? `${projectMilestones.length} Milestone`
                          : `${projectMilestones.length} Milestones`}
                      </Accordion.Header>
                      <Accordion.Body>
                        <div className="container-fluid">
                          <div className="row">
                            {projectMilestones.length === 0 ? (
                              <p className="text-muted">
                                {project.name} does not have any milestones
                              </p>
                            ) : (
                              projectMilestones.map((milestone) => (
                                <div
                                  className="col-12 col-md-6 mb-4"
                                  key={milestone.id}
                                >
                                  <div className="card p-2 h-100">
                                    <p className="card-title fw-semibold">
                                      {milestone.title}
                                    </p>
                                    <p className="m-0">
                                      Due Date:{" "}
                                      {formatDateString(milestone.due_date)}
                                    </p>
                                    <p className="text-muted mt-2">
                                      {milestone.description}
                                    </p>
                                    <div className="d-flex flex-wrap mt-auto gap-2">
                                      <Link
                                        href={`/projects/milestones/${milestone.id}`}
                                        className="btn btn-primary"
                                      >
                                        View Milestone
                                      </Link>
                                    </div>
                                  </div>
                                </div>
                              ))
                            )}
                          </div>
                        </div>
                      </Accordion.Body>
                    </Accordion.Item>
                    <Accordion.Item eventKey="2">
                      <Accordion.Header>
                        {" "}
                        {projectComments.length === 1
                          ? `${projectComments.length} Comment`
                          : `${projectComments.length} Comments`}
                      </Accordion.Header>
                      <Accordion.Body>
                        <div className="container-fluid">
                          <div className="row">
                            {projectComments.length === 0 ? (
                              <p className="text-muted">
                                {project.name} does not have any comments
                              </p>
                            ) : (
                              projectComments.map((comment) => (
                                <div
                                  className="col-12 col-md-6 mb-4"
                                  key={comment.id}
                                >
                                  <div className="card p-2 h-100">
                                    <p className="card-title fw-semibold">
                                      User: {comment.user.name}
                                    </p>
                                    <p className="text-muted mt-2">
                                      {comment.content.slice(0, 80)}...
                                    </p>
                                    <div className="d-flex flex-wrap mt-auto gap-2">
                                      <Link
                                        href={`/comments/${comment.id}`}
                                        className="btn btn-primary"
                                      >
                                        View Comment
                                      </Link>
                                    </div>
                                  </div>
                                </div>
                              ))
                            )}
                          </div>
                        </div>
                      </Accordion.Body>
                    </Accordion.Item>
                  </Accordion>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
