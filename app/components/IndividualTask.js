"use client";

import { useAppContext } from "@/app/contexts/AppContext";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import formatDateString from "@/lib/formatDateString";
import Link from "next/link";
import LoadStatusComponent from "@/app/components/LoadStatusComponent";
import LoadingComponent from "@/app/components/LoadingComponent";
import Accordion from "react-bootstrap/Accordion";

export default function IndividualTask({ taskId }) {
  const {
    task,
    fetchTask,
    taskComments,
    fetchTaskComments,
    editTask,
    deleteTask,
    error,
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
  const router = useRouter();

  // Handle the delete project button
  const handleDelete = async (id) => {
    await deleteTask(id);
    router.push("/tasks");
  };

  // Handle the edit project form submission
  const handleSubmit = (event) => {
    event.preventDefault();

    editTask(form);

    alert("Task updated successfully");
  };

  // Fetch data
  useEffect(() => {
    async function loadData() {
      setLoading(true);

      const fetchFunctions = [fetchTask, fetchTaskComments];

      let restartFetches = true;

      while (restartFetches) {
        restartFetches = false;

        for (let i = 0; i < fetchFunctions.length; i++) {
          let retries = 0;
          let success = false;

          while (retries < 15) {
            const result = await fetchFunctions[i](taskId);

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
  }, [taskId, createDelay, fetchTask, fetchTaskComments]);

  // After task has been fetched update form state
  useEffect(() => {
    if (task.id) {
      setForm({
        project_id: task?.project?.id || "",
        name: task.name || "",
        description: task.description || "",
        status: task.status || "",
        due_date: task.due_date || "",
        assigned_to: task?.assigned_to?.id || "",
      });
    }
  }, [task]);

  // Loading Screen While Waiting For API
  if (loading) {
    return <LoadingComponent message="Loading task..." />;
  }

  return (
    <>
      {/* Error Message */}
      {error && (
        <LoadStatusComponent key={error} error={true} message={error} />
      )}

      {!error && (
        <div className="row g-4">
          {/* Edit task Form */}
          <div className="col-lg-4">
            <form onSubmit={handleSubmit} className="card shadow-sm p-4 h-100">
              <div className="mb-4">
                <h1 className="fw-semibold fs-5 mb-1">Edit ({task.name})</h1>
                <p className="text-muted mb-0">
                  Change the task&apos;s name, description, status or due date.
                </p>
              </div>

              <div className="mb-3">
                <label className="form-label fw-medium">Task Name</label>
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
                    Select A Project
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
                  Update task
                </button>
                <span
                  onClick={() => handleDelete(task.id)}
                  className="btn btn-danger"
                >
                  Delete task
                </span>
              </div>
            </form>
          </div>

          {/* Current task */}
          <div className="col-lg-8">
            <div className="row g-3">
              <div
                className={`card shadow-sm h-100 ${task.status === "done" ? "bg-success-subtle" : "bg-warning-subtle"}`}
                key={task.id}
              >
                <div className="card-body d-flex flex-column">
                  <h2 className="h5 fs-5 fw-semibold text-decoration-none">
                    {task.name}
                  </h2>

                  <p className="text-muted m-0">
                    Belongs To Project:{" "}
                    <Link
                      href={`/projects/${task?.project?.id}`}
                      className="text-decoration-none card-title-link"
                    >
                      {task?.project?.name}
                    </Link>
                  </p>
                  <p className="text-muted">
                    Assigned To:{" "}
                    {task?.assigned_to?.id ? (
                      <Link
                        href={`/users/${task?.assigned_to?.id}`}
                        className="text-decoration-none card-title-link"
                      >
                        {task?.assigned_to?.name}
                      </Link>
                    ) : (
                      "No One"
                    )}
                  </p>

                  <p className="text-muted m-0">Status: {task.status}</p>
                  {task.due_date && (
                    <p className="text-muted">
                      Due Date: {formatDateString(task.due_date)}
                    </p>
                  )}

                  <p className="text-muted mt-3 mb-4">{task.description}</p>

                  <Accordion flush alwaysOpen>
                    <Accordion.Item eventKey="0">
                      <Accordion.Header>
                        {task?.checklist_items?.length === 1
                          ? `${task?.checklist_items?.length} Checklist Item`
                          : `${task?.checklist_items?.length} Checklist Items`}
                      </Accordion.Header>
                      <Accordion.Body>
                        <div className="container-fluid">
                          <div className="row">
                            {task?.checklist_items &&
                              (task?.checklist_items?.length === 0 ? (
                                <p className="text-muted">
                                  {task.name} does not have any checklist items
                                </p>
                              ) : (
                                task?.checklist_items.map((checklistItem) => (
                                  <div
                                    className="col-12 col-md-6 mb-4"
                                    key={checklistItem.id}
                                  >
                                    <div
                                      className={`card p-2 h-100 ${checklistItem.completed ? "bg-success-subtle" : "bg-warning-subtle"}`}
                                    >
                                      <p className="card-title fw-semibold">
                                        {checklistItem.label}
                                      </p>
                                      <p className="text-muted">
                                        Completed:{" "}
                                        {checklistItem.completed ? "Yes" : "No"}
                                      </p>
                                      <div className="d-flex flex-wrap mt-auto gap-2">
                                        <Link
                                          href={`/tasks/checklist-items/${checklistItem.id}`}
                                          className="btn btn-primary"
                                        >
                                          View Checklist Item
                                        </Link>
                                      </div>
                                    </div>
                                  </div>
                                ))
                              ))}
                          </div>
                        </div>
                      </Accordion.Body>
                    </Accordion.Item>
                    <Accordion.Item eventKey="1">
                      <Accordion.Header>
                        {taskComments.length === 1
                          ? `${taskComments.length} Comment`
                          : `${taskComments.length} Comments`}
                      </Accordion.Header>
                      <Accordion.Body>
                        <div className="container-fluid">
                          <div className="row">
                            {taskComments &&
                              (taskComments.length === 0 ? (
                                <p className="text-muted">
                                  {task.name} does not have any comments
                                </p>
                              ) : (
                                taskComments.map((taskComment) => (
                                  <div
                                    className="col-12 col-md-6 mb-4"
                                    key={taskComment.id}
                                  >
                                    <div className="card p-2 h-100">
                                      <p className="card-title fw-semibold">
                                        {taskComment?.user?.name}
                                      </p>
                                      <p className="text-muted">
                                        {taskComment.content.slice(0, 70)}...
                                      </p>
                                      <div className="d-flex flex-wrap mt-auto gap-2">
                                        <Link
                                          href={`/comments/${taskComment.id}`}
                                          className="btn btn-primary"
                                        >
                                          View Comment
                                        </Link>
                                      </div>
                                    </div>
                                  </div>
                                ))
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
      )}
    </>
  );
}
