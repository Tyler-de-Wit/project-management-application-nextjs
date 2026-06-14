"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import Link from "next/link";
import LoadStatusComponent from "@/app/components/LoadStatusComponent";

export default function IndividualComment({ commentId }) {
  const [comment, setComment] = useState({});
  const [commentsProject, setCommentsProject] = useState({});
  const [commentsTask, setCommentsTask] = useState({});
  const [error, setError] = useState(null);
  const [form, setForm] = useState({
    commentable_id: "",
    commentable_type: "",
    content: "",
  });
  const router = useRouter();

  // API Call to get current comment
  function getComment(id) {
    return api
      .get(`/comments/${id}`)
      .then((res) => {
        setComment(res.data.data || res.data);
      })
      .catch((err) => {
        setError(err.message);
      });
  }

  // API Call to get project that current comment belongs to
  function getCommentsProject(id) {
    return api
      .get(`/projects/${id}`)
      .then((res) => {
        setCommentsProject(res.data.data || res.data);
      })
      .catch((err) => {
        setError(err.message);
      });
  }

  // API Call to get task that current comment belongs to
  function getCommentsTask(id) {
    return api
      .get(`/tasks/${id}`)
      .then((res) => {
        setCommentsTask(res.data.data || res.data);
      })
      .catch((err) => {
        setError(err.message);
      });
  }

  // Delete a comment from API
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this comment?")) return;
    try {
      await api.delete(`/comments/${id}`);
      alert("Comment deleted successfully");
      router.push("/comments");
    } catch (err) {
      setError(err.message);
    }
  };

  // API call to put comment
  const handleSubmit = (event) => {
    event.preventDefault();

    api
      .put(`/comments/${comment.id}`, form)
      .then(() => {
        return getComment(commentId);
      })
      .then(() => {
        alert("Comment updated successfully");
      })
      .catch((err) => {
        setError(err.message);
      });
  };

  // Fetch current comment on page load
  useEffect(() => {
    getComment(commentId);
  }, [commentId]);

  // Fetch the current comments project once comment has been fetched only if it belongs to a project
  useEffect(() => {
    if (comment?.commentable?.type === "Project") {
      getCommentsProject(comment?.commentable?.id);
    }
  }, [comment]);

  // Fetch the current comments task once comment has been fetched only if it belongs to a task
  useEffect(() => {
    if (comment?.commentable?.type === "Task") {
      getCommentsTask(comment?.commentable?.id);
    }
  }, [comment]);

  // After comment has been fetched update form state
  useEffect(() => {
    if (comment.id) {
      setForm({
        commentable_id: comment?.commentable?.id || "",
        commentable_type: comment.commentable?.type || "",
        content: comment.content || "",
      });
    }
  }, [comment]);

  return (
    <>
      {/* Error Message */}
      {error && (
        <LoadStatusComponent key={error} error={true} message={error} />
      )}

      {!error && (
        <div className="row g-4">
          {/* Edit Comment Form */}
          <div className="col-lg-4">
            <form onSubmit={handleSubmit} className="card shadow-sm p-4 h-100">
              <div className="mb-4">
                <h1 className="fw-semibold fs-5 mb-1">Edit Current Comment</h1>
                <p className="text-muted mb-0">
                  Change the comment&apos;s content.
                </p>
              </div>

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
                  Update comment
                </button>
                <span
                  onClick={() => handleDelete(comment.id)}
                  className="btn btn-danger"
                >
                  Delete comment
                </span>
              </div>
            </form>
          </div>

          {/* Current comment */}
          <div className="col-lg-8">
            <div className="row g-3">
              <div className="card shadow-sm h-100" key={comment.id}>
                <div className="card-body d-flex flex-column">
                  <h2 className="h5 fs-5 fw-semibold text-decoration-none">
                    <Link
                      href={`/users/${comment?.user?.id}`}
                      className="text-decoration-none card-title-link"
                    >
                      {comment?.user?.name}
                    </Link>
                  </h2>

                  {comment?.commentable?.type === "Project" && (
                    <p className="text-muted">
                      Belongs To Project:{" "}
                      <Link
                        href={`/projects/${comment?.commentable?.id}`}
                        className="text-decoration-none card-title-link"
                      >
                        {commentsProject.name}
                      </Link>
                    </p>
                  )}

                  {comment?.commentable?.type === "Task" && (
                    <p className="text-muted">
                      Belongs To Task:{" "}
                      <Link
                        href={`/tasks/${comment?.commentable?.id}`}
                        className="text-decoration-none card-title-link"
                      >
                        {commentsTask.name}
                      </Link>
                    </p>
                  )}

                  <p className="text-muted mt-2 mb-4">{comment.content}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
