"use client";

import { useEffect, useState, useMemo } from "react";
import api from "@/lib/api";
import Link from "next/link";
import LoadStatusComponent from "@/app/components/LoadStatusComponent";
import LoadingComponent from "@/app/components/LoadingComponent";

export default function CommentsPage() {
  const [comments, setComments] = useState([]);
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({
    commentable_id: "",
    commentable_type: "",
    content: "",
  });
  const [formVisible, setFormVisible] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);
  const [commentSearch, setCommentSearch] = useState("");

  // API call get all comments
  const fetchComments = (message = "") => {
    return api
      .get("/comments")
      .then((res) => {
        setComments(res.data.data || res.data);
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

  // Fetch comments on page load
  useEffect(() => {
    fetchComments("Comments loaded successfully.");
  }, []);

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
      })
      .finally(() => setLoading(false));
  };

  // Fetch projects on page load
  useEffect(() => {
    fetchProjects();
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

  // Handle the add comment form submission to post to API
  const handleSubmit = (event) => {
    event.preventDefault();

    api
      .post("/comments", form)
      .then(() => {
        return fetchComments(`Comment created successfully.`);
      })
      .then(() => {
        setForm({
          commentable_id: "",
          commentable_type: "",
          content: "",
        });
        handleFormVisible();
      })
      .catch((err) => {
        setError(err.message);
        setSuccess("");
      });
  };

  // Delete a comment from API
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this comment?")) return;
    try {
      await api.delete(`/comments/${id}`);
      setComments((prev) => prev.filter((comment) => comment.id !== id));
      await fetchComments("Comment deleted successfully.");
    } catch (err) {
      setError(err.message);
      setSuccess("");
    }
  };

  // Toggle create a new comment form visability
  const handleFormVisible = () => {
    setFormVisible(!formVisible);
  };

  // Filter comments
  const filteredComments = useMemo(() => {
    return comments.filter((comment) =>
      comment.content.toLowerCase().includes(commentSearch.toLowerCase()),
    );
  }, [comments, commentSearch]);

  const totalPages = Math.max(1, Math.ceil(filteredComments.length / pageSize));

  // Pagination
  const paginatedComments = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredComments.slice(start, start + pageSize);
  }, [page, pageSize, filteredComments]);

  useEffect(() => {
    setPage(1);
  }, [commentSearch]);

  const goToPage = (page) => {
    setPage(Math.min(Math.max(page, 1), totalPages));
  };

  // Loading Screen While Waiting For API
  if (loading) {
    return <LoadingComponent message="Loading comments..." />;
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
        {/* Create A New Comment Form */}
        {formVisible && (
          <div className="col-lg-4">
            <form
              onSubmit={handleSubmit}
              className="card shadow border border-dark border-1 p-4 h-100"
            >
              <div className="mb-4">
                <h5 className="fw-semibold mb-1">Create A New Comment</h5>
                <p className="text-muted mb-0">
                  Choose the project or task that the comment is assigned to,
                  then write the comment.
                </p>
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold">
                  Does The Comment Belong To A Project Or Task
                </label>
                <br />
                <div className="form-check">
                  <input
                    type="radio"
                    id="Project"
                    name="commentable_type"
                    value="Project"
                    onChange={(e) =>
                      setForm({ ...form, commentable_type: e.target.value })
                    }
                    className="form-check-input"
                  />
                  <label className="form-check-label" htmlFor="Project">
                    Project
                  </label>
                </div>

                <div className="form-check">
                  <input
                    type="radio"
                    id="Task"
                    name="commentable_type"
                    value="Task"
                    onChange={(e) =>
                      setForm({ ...form, commentable_type: e.target.value })
                    }
                    className="form-check-input"
                  />
                  <label className="form-check-label" htmlFor="Task">
                    Task
                  </label>
                </div>
              </div>

              {form.commentable_type === "Project" && (
                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    Select The Comment&apos;s Project
                  </label>
                  <select
                    className="form-select text-muted"
                    value={form.commentable_id}
                    onChange={(e) =>
                      setForm({ ...form, commentable_id: e.target.value })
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
              )}

              {form.commentable_type === "Task" && (
                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    Select The Comment&apos;s Task
                  </label>
                  <select
                    className="form-select text-muted"
                    value={form.commentable_id}
                    onChange={(e) =>
                      setForm({ ...form, commentable_id: e.target.value })
                    }
                    required
                  >
                    <option value="" disabled>
                      Select A Task
                    </option>

                    {tasks.map((task) => (
                      <option
                        value={task.id}
                        key={task.id}
                        className="text-dark"
                      >
                        {task.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="mb-4">
                <label className="form-label fw-medium">Content</label>
                <textarea
                  placeholder="Write the comment"
                  value={form.content}
                  onChange={(e) =>
                    setForm({ ...form, content: e.target.value })
                  }
                  className="form-control"
                  rows={5}
                  required
                />
              </div>

              <div className="d-flex flex-wrap gap-2">
                <button type="submit" className="btn btn-primary">
                  Add Comment
                </button>
              </div>
            </form>
          </div>
        )}

        <div className={`${formVisible ? "col-lg-8" : "col-lg-12"}`}>
          <div className="row g-3 mb-4">
            {/* Current Comments */}
            <div className="col-12 col-lg-6">
              <div className="card shadow-sm mb-4 h-100">
                <div className="card-body">
                  <h5 className="fw-semibold mb-1">Current Comments</h5>
                  <p className="text-muted mb-0">
                    Click on a comment to view it&apos;s details or edit it.
                  </p>
                </div>
                <button
                  className="btn btn-primary ms-3 me-3 mb-3"
                  onClick={handleFormVisible}
                >
                  {formVisible ? "Hide New Comment Form" : "Add A New Comment"}
                </button>
              </div>
            </div>

            {/* Current Comments Filtering */}
            <div className="col-12 col-lg-6">
              <div className="card shadow-sm mb-4 h-100">
                <div className="card-body">
                  <h5 className="fw-semibold mb-1">Filter Current Comments</h5>
                  <p className="text-muted mb-0">
                    Change the comments per page or search for a comment&apos;s
                    name.
                  </p>

                  <div className="mt-3">
                    <p className="m-0">Comments Per Page</p>
                    <input
                      type="radio"
                      id="3"
                      name="Comments-Amount"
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
                      name="Comments-Amount"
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
                      name="Comments-Amount"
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
                      name="Comments-Amount"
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
                <p className="m-0 ms-3">Search Current Comments</p>
                <input
                  name="comment-search"
                  type="text"
                  placeholder="Search Comments..."
                  value={commentSearch}
                  onChange={(e) => setCommentSearch(e.target.value)}
                  className="mb-3 ms-3 me-3 border border-secondary rounded"
                  style={{
                    padding: "6px",
                  }}
                />
              </div>
            </div>
          </div>

          <div className="row g-3">
            {paginatedComments.length === 0 ? (
              <div className="col-12">
                <div className="border border-secondary-subtle border-dashed rounded p-5 text-center bg-light">
                  <p className="fw-medium mb-1">No comments yet.</p>
                  <p className="text-muted mb-0">
                    Create a comment by clicking on the &quot;Add A New
                    Comment&quot; button and then using the form on the left.
                  </p>
                </div>
              </div>
            ) : (
              paginatedComments.map((comment) => (
                <div
                  key={comment.id}
                  className={`${formVisible ? "col-md-6" : "col-lg-4 col-md-6"}`}
                >
                  <div className="card shadow-sm h-100">
                    <div className="card-body d-flex flex-column">
                      <h5 className="h5">{comment?.user?.name}:</h5>

                      <p className="text-muted mt-2 mb-4">
                        {comment.content.slice(0, 50)}...
                      </p>

                      <div className="d-flex gap-2 mt-auto">
                        <Link
                          href={`/comments/${comment.id}`}
                          className="btn btn-primary btn-sm"
                        >
                          View
                        </Link>

                        <button
                          onClick={() => handleDelete(comment.id)}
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
