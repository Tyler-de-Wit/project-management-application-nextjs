"use client";

import { useState, useEffect } from "react";
import api from "@/lib/api";
import Link from "next/link";
import LoadStatusComponent from "@/app/components/LoadStatusComponent";
import Accordion from "react-bootstrap/Accordion";

export default function IndividualUser({ userId }) {
  const [user, setUser] = useState({});
  const [usersTasks, setUsersTasks] = useState([]);
  const [usersComments, setUsersComments] = useState([]);
  const [error, setError] = useState(null);

  // API Call to get current user
  async function getUser(id) {
    try {
      let res = await api.get("/users");
      res = res.data.data || res.data;
      const currentUser = res.find((currentValue) => {
        return currentValue.id === id;
      });
      if (!currentUser) {
        throw new Error("Request failed with status code 404");
      }
      setUser(currentUser);
    } catch (err) {
      setError(err.message);
    }
  }

  // API Call To Get current user's tasks
  async function getUsersTasks(id) {
    try {
      let res = await api.get("/tasks");
      res = res.data.data || res.data;
      const currentUsersTasks = res.filter((currentValue) => {
        return currentValue?.assigned_to?.id === id;
      });
      if (!currentUsersTasks) {
        throw new Error("Request failed with status code 404");
      }
      setUsersTasks(currentUsersTasks);
    } catch (err) {
      setError(err.message);
    }
  }

  // API Call To Get current user's comments
  async function getUsersComments(id) {
    try {
      let res = await api.get("/comments");
      res = res.data.data || res.data;
      const currentUsersComments = res.filter((currentValue) => {
        return currentValue?.user?.id === id;
      });
      if (!currentUsersComments) {
        throw new Error("Request failed with status code 404");
      }
      setUsersComments(currentUsersComments);
    } catch (err) {
      setError(err.message);
    }
  }

  // Fetch current user on page load
  useEffect(() => {
    getUser(userId);
  }, [userId]);

  // Fetch current user's tasks on page load
  useEffect(() => {
    getUsersTasks(userId);
  }, [userId]);

  // Fetch current user's comments on page load
  useEffect(() => {
    getUsersComments(userId);
  }, [userId]);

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
