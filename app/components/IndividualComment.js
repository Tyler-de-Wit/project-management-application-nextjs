"use client";

import { useAppContext } from "@/app/contexts/AppContext";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import LoadStatusComponent from "@/app/components/LoadStatusComponent";
import LoadingComponent from "@/app/components/LoadingComponent";

export default function IndividualComment({ commentId }) {
  const {
    comment,
    commentsProject,
    commentsTask,
    fetchComment,
    fetchCommentsTask,
    fetchCommentsProject,
    editComment,
    deleteComment,
    error,
    createDelay,
  } = useAppContext();

  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    commentable_id: "",
    commentable_type: "",
    content: "",
  });
  const router = useRouter();

  // Handle the delete project button
  const handleDelete = async (id) => {
    await deleteComment(id);
    router.push("/comments");
  };

  // Handle the edit project form submission
  const handleSubmit = (event) => {
    event.preventDefault();

    editComment(form);

    alert("Comment updated successfully");
  };

  // Fetch data
  useEffect(() => {
    async function loadData() {
      setLoading(true);

      let restartFetches = true;

      while (restartFetches) {
        restartFetches = false;

        let retries = 0;
        let commentData = null;

        // Fetch comment
        while (retries < 15) {
          commentData = await fetchComment(commentId);

          if (commentData) {
            break;
          }

          retries++;
          await createDelay(6000);
        }

        if (!commentData) {
          console.log("Comment fetch failed after 15 attempts");
          setLoading(false);
          return;
        }

        // If retries were needed, restart all fetches
        if (retries > 0) {
          restartFetches = true;
          continue;
        }

        // Fetch associated project or task
        if (commentData?.commentable?.type === "Project") {
          retries = 0;
          let projectData = null;

          while (retries < 15) {
            projectData = await fetchCommentsProject(
              commentData.commentable.id,
            );

            if (projectData) {
              break;
            }

            retries++;
            await createDelay(6000);
          }

          if (!projectData) {
            console.log("Project fetch failed after 15 attempts");
            setLoading(false);
            return;
          }

          if (retries > 0) {
            restartFetches = true;
          }
        }

        if (commentData?.commentable?.type === "Task") {
          retries = 0;
          let taskData = null;

          while (retries < 15) {
            taskData = await fetchCommentsTask(commentData.commentable.id);

            if (taskData) {
              break;
            }

            retries++;
            await createDelay(6000);
          }

          if (!taskData) {
            console.log("Task fetch failed after 15 attempts");
            setLoading(false);
            return;
          }

          if (retries > 0) {
            restartFetches = true;
          }
        }
      }

      setLoading(false);
    }

    loadData();
  }, [
    commentId,
    createDelay,
    fetchComment,
    fetchCommentsProject,
    fetchCommentsTask,
  ]);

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

  // Loading Screen While Waiting For API
  if (loading) {
    return <LoadingComponent message="Loading comment..." />;
  }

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
