"use client";

import { createContext, useContext, useEffect, useState } from "react";
import api from "@/lib/api";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [projects, setProjects] = useState([]);
  const [milestones, setMilestones] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [checklistItems, setChecklistItems] = useState([]);
  const [comments, setComments] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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

  // Fetch data
  useEffect(() => {
    async function loadData() {
      setLoading(true);

      try {
        await Promise.all([
          fetchProjects(),
          fetchMilestones(),
          fetchTasks(),
          fetchChecklistItems(),
          fetchComments(),
          fetchUsers(),
        ]);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  return (
    <AppContext.Provider
      value={{
        projects,
        milestones,
        tasks,
        checklistItems,
        comments,
        users,
        loading,
        error,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
