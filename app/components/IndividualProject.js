"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import LoadStatusComponent from "@/app/components/LoadStatusComponent";
import Accordion from "react-bootstrap/Accordion";

export default function IndividualProject({
  projectId,
  projectTasks,
  projectMilestones,
  projectComments,
}) {
  const [project, setProject] = useState({});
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

      <div className="row g-4">
        {/* Edit Project Form */}
        <div className="col-lg-4">
          <form onSubmit={handleSubmit} className="card shadow-sm p-4 h-100">
            <div className="mb-4">
              <h5 className="fw-semibold mb-1">Edit Current Project</h5>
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
                <h5 className="fw-semibold text-decoration-none mb-0">
                  {project.name}
                </h5>
                <p className="text-muted">
                  {/* <i class="bi bi-alarm me-2"></i> */}
                  {/* {project.created.human} */}
                </p>
                <p className="text-muted">{project.description}</p>

                <Accordion flush alwaysOpen>
                  <Accordion.Item eventKey="0">
                    <Accordion.Header>Tasks</Accordion.Header>
                    <Accordion.Body>
                      <div className="container-fluid">
                        <div className="row">
                          {projectTasks.map((task) => (
                            <div className="col-12 col-md-6 mb-4" key={task.id}>
                              <div className="card p-2 h-100">
                                <p className="text-muted mt-2 mb-4">
                                  NAME: {task.name}
                                </p>
                                <p className="text-muted mt-2 mb-4">
                                  DESCRIPTION: {task.description}
                                </p>
                                <p className="text-muted mt-2 mb-4">
                                  STATUS: {task.status}
                                </p>
                                {/* <p className="text-muted mt-2 mb-4">DUE_DATE: {task.due_date}</p> */}
                                <p className="text-muted mt-2 mb-4">
                                  CREATED_HUMAN: {task.created.human}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </Accordion.Body>
                  </Accordion.Item>
                  <Accordion.Item eventKey="1">
                    <Accordion.Header>Milestones</Accordion.Header>
                    <Accordion.Body>
                      <div className="container-fluid">
                        <div className="row">
                          {projectMilestones.map((milestone) => (
                            <div
                              className="col-12 col-md-6 mb-4"
                              key={milestone.id}
                            >
                              <div className="card p-2 h-100">
                                <p className="text-muted mt-2 mb-4">
                                  TITLE: {milestone.title}
                                </p>
                                <p className="text-muted mt-2 mb-4">
                                  DESCRIPTION: {milestone.description}
                                </p>
                                <p className="text-muted mt-2 mb-4">
                                  DUE_DATE: {milestone.due_date}
                                </p>
                                {/* <p className="text-muted mt-2 mb-4">COMPLETED_AT: {milestone.completed_at}</p> */}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </Accordion.Body>
                  </Accordion.Item>
                  <Accordion.Item eventKey="2">
                    <Accordion.Header>Comments</Accordion.Header>
                    <Accordion.Body>
                      <div className="container-fluid">
                        <div className="row">
                          {projectComments.map((comment) => (
                            <div
                              className="col-12 col-md-6 mb-4"
                              key={comment.id}
                            >
                              <div className="card p-2 h-100">
                                <p className="text-muted mt-2 mb-4">
                                  CONTENT: {comment.content}
                                </p>
                                <p className="text-muted mt-2 mb-4">
                                  USER_NAME: {comment.user.name}
                                </p>
                              </div>
                            </div>
                          ))}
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
    </>
  );
}
