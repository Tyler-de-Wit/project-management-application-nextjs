"use client";

import { useAppContext } from "@/app/contexts/AppContext";
import { useState, useEffect } from "react";
import Link from "next/link";
import LoadStatusComponent from "@/app/components/LoadStatusComponent";
import LoadingComponent from "@/app/components/LoadingComponent";
import Accordion from "react-bootstrap/Accordion";

export default function IndividualUser({ userId }) {
  const {
    user,
    usersTasks,
    usersComments,
    fetchUser,
    fetchUsersTasks,
    fetchUsersComments,
    error,
    createDelay,
  } = useAppContext();

  const [loading, setLoading] = useState(true);

  // Fetch data
  useEffect(() => {
    async function loadData() {
      setLoading(true);

      const fetchFunctions = [fetchUser, fetchUsersTasks, fetchUsersComments];

      let restartFetches = true;

      while (restartFetches) {
        restartFetches = false;

        for (let i = 0; i < fetchFunctions.length; i++) {
          let retries = 0;
          let success = false;

          while (retries < 15) {
            const result = await fetchFunctions[i](userId);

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
  }, [userId, createDelay, fetchUser, fetchUsersComments, fetchUsersTasks]);

  // Loading Screen While Waiting For API
  if (loading) {
    return <LoadingComponent message="Loading user..." />;
  }

  return (
    <>
      {/* Error Message */}
      {error && (
        <LoadStatusComponent key={error} error={true} message={error} />
      )}

      {!error && (
        <div className="row g-4">
          {/* Current user */}
          <div className="col-lg-4">
            <div className="card shadow-sm h-100" key={user.id}>
              <div className="card-body d-flex flex-column">
                <h1 className="fw-semibold fs-5 text-decoration-none">
                  {user.name}
                </h1>
                <p className="text-muted">
                  Date created: {user?.created?.human}
                </p>

                <p className="text-muted">
                  Email: {user?.email?.address}
                  <br />
                  Verified:
                  <i
                    className={`ms-1 bi ${user?.email?.verified ? "bi-check" : "bi-x"}`}
                  ></i>
                </p>
              </div>
            </div>
          </div>

          {/* User's tasks and comments */}
          <div className="col-lg-8">
            <div className="card shadow-sm h-100" key={user.id}>
              <div className="card-body d-flex flex-column">
                <h2 className="fw-semibold fs-5 text-decoration-none">
                  {user.name}&apos;s Tasks and Comments
                </h2>

                <Accordion flush alwaysOpen>
                  <Accordion.Item eventKey="0">
                    <Accordion.Header>
                      {usersTasks.length === 1
                        ? `${usersTasks.length} Task`
                        : `${usersTasks.length} Tasks`}
                    </Accordion.Header>
                    <Accordion.Body>
                      <div className="container-fluid">
                        <div className="row">
                          {usersTasks.length === 0 ? (
                            <p className="text-muted">
                              {user.name} does not have any tasks
                            </p>
                          ) : (
                            usersTasks.map((task) => (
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
                      {usersComments.length === 1
                        ? `${usersComments.length} Comment`
                        : `${usersComments.length} Comments`}
                    </Accordion.Header>
                    <Accordion.Body>
                      <div className="container-fluid">
                        <div className="row">
                          {usersComments.length === 0 ? (
                            <p className="text-muted">
                              {user.name} does not have any comments
                            </p>
                          ) : (
                            usersComments.map((comment) => (
                              <div
                                className="col-12 col-md-6 mb-4"
                                key={comment.id}
                              >
                                <div className="card p-2 h-100">
                                  <p className="card-title fw-semibold">
                                    User: {comment.user.name}
                                  </p>
                                  <p className="text-muted mt-2">
                                    {comment.content}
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
      )}
    </>
  );
}
