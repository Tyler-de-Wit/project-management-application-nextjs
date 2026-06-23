"use client";

import { createContext, useContext, useState, useCallback } from "react";
import api from "@/lib/api";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [projects, setProjects] = useState([]);
  const [project, setProject] = useState({});
  const [projectTasks, setProjectTasks] = useState([]);
  const [projectMilestones, setProjectMilestones] = useState([]);
  const [projectComments, setProjectComments] = useState([]);
  const [milestones, setMilestones] = useState([]);
  const [milestone, setMilestone] = useState({});
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState({});
  const [taskComments, setTaskComments] = useState([]);
  const [checklistItems, setChecklistItems] = useState([]);
  const [checklistItem, setChecklistItem] = useState({});
  const [checklistItemsTask, setChecklistItemsTask] = useState({});
  const [comments, setComments] = useState([]);
  const [comment, setComment] = useState({});
  const [commentsProject, setCommentsProject] = useState({});
  const [commentsTask, setCommentsTask] = useState({});
  const [users, setUsers] = useState([]);
  const [user, setUser] = useState({});
  const [usersTasks, setUsersTasks] = useState([]);
  const [usersComments, setUsersComments] = useState([]);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState("");

  // Delay function to try and prevent timeout of API
  const createDelay = useCallback(
    (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
    [],
  );

  // -------------------- Projects -------------------- //
  // API call get all projects
  const fetchProjects = useCallback(async (message = "") => {
    try {
      const res = await api.get("/projects");
      setProjects(res.data.data || res.data);
      if (message) {
        setSuccess(message);
      }
      setError(null);
      return "success";
    } catch (err) {
      setError(err.message);
    }
  }, []);

  // API call get current project
  const fetchProject = useCallback(async (id) => {
    try {
      const res = await api.get(`/projects/${id}`);
      setProject(res.data.data || res.data);
      setError(null);
      return "success";
    } catch (err) {
      setError(err.message);
    }
  }, []);

  // API call get current project's tasks
  const fetchProjectTasks = useCallback(async (id) => {
    try {
      const res = await api.get(`/tasks/projects/${id}`);
      setProjectTasks(res.data.data || res.data);
      setError(null);
      return "success";
    } catch (err) {
      setError(err.message);
    }
  }, []);

  // API call get current project's milestones
  const fetchProjectMilestones = useCallback(async (id) => {
    try {
      const res = await api.get(`/milestones/projects/${id}`);
      setProjectMilestones(res.data.data || res.data);
      setError(null);
      return "success";
    } catch (err) {
      setError(err.message);
    }
  }, []);

  // API call get current project's comments
  const fetchProjectComments = useCallback(async (id) => {
    try {
      const res = await api.get(`/comments/projects/${id}`);
      setProjectComments(res.data.data || res.data);
      setError(null);
      return "success";
    } catch (err) {
      setError(err.message);
    }
  }, []);

  // API call create new project
  const createProject = async (form) => {
    try {
      await api.post("/projects", form);
      return await fetchProjects("Project created successfully.");
    } catch (err) {
      setError(err.message);
      setSuccess("");
    }
  };

  // API call edit a project
  const editProject = async (form) => {
    try {
      await api.put(`/projects/${project.id}`, form);
      return await fetchProject(project.id);
    } catch (err) {
      setError(err.message);
      setSuccess("");
    }
  };

  // API call delete a project
  const deleteProject = async (id) => {
    if (!confirm("Are you sure you want to delete this project?")) return;
    try {
      await api.delete(`/projects/${id}`);
      setProjects((prev) => prev.filter((project) => project.id !== id));
      await fetchProjects("Project deleted successfully.");
    } catch (err) {
      setError(err.message);
      setSuccess("");
    }
  };

  // -------------------- Milestones -------------------- //
  // API call get all milestones
  const fetchMilestones = useCallback(async (message = "") => {
    try {
      const res = await api.get("/milestones");
      setMilestones(res.data.data || res.data);
      if (message) {
        setSuccess(message);
      }
      setError(null);
      return "success";
    } catch (err) {
      setError(err.message);
    }
  }, []);

  // API call get current milestone
  const fetchMilestone = useCallback(async (id) => {
    try {
      const res = await api.get(`/milestones/${id}`);
      setMilestone(res.data.data || res.data);
      setError(null);
      return "success";
    } catch (err) {
      setError(err.message);
    }
  }, []);

  // API call create new milestone
  const createMilestone = async (form) => {
    try {
      await api.post("/milestones", form);
      return await fetchMilestones("Milestone created successfully.");
    } catch (err) {
      setError(err.message);
      setSuccess("");
    }
  };

  // API call edit a milestone
  const editMilestone = async (form) => {
    try {
      await api.put(`/milestones/${milestone.id}`, form);
      return await fetchMilestone(milestone.id);
    } catch (err) {
      setError(err.message);
      setSuccess("");
    }
  };

  // API call delete a milestone
  const deleteMilestone = async (id) => {
    if (!confirm("Are you sure you want to delete this milestone?")) return;
    try {
      await api.delete(`/milestones/${id}`);
      setMilestones((prev) => prev.filter((milestone) => milestone.id !== id));
      await fetchMilestones("Milestone deleted successfully.");
    } catch (err) {
      setError(err.message);
      setSuccess("");
    }
  };

  // -------------------- Tasks -------------------- //
  // API call get all tasks
  const fetchTasks = useCallback(async (message = "") => {
    try {
      const res = await api.get("/tasks");
      setTasks(res.data.data || res.data);
      if (message) {
        setSuccess(message);
      }
      setError(null);
      return "success";
    } catch (err) {
      setError(err.message);
    }
  }, []);

  // API call get current task
  const fetchTask = useCallback(async (id) => {
    try {
      const res = await api.get(`/tasks/${id}`);
      setTask(res.data.data || res.data);
      setError(null);
      return "success";
    } catch (err) {
      setError(err.message);
    }
  }, []);

  // API call get current task's comments
  const fetchTaskComments = useCallback(async (id) => {
    try {
      const res = await api.get(`/comments/tasks/${id}`);
      setTaskComments(res.data.data || res.data);
      setError(null);
      return "success";
    } catch (err) {
      setError(err.message);
    }
  }, []);

  // API call create new task
  const createTask = async (form) => {
    try {
      await api.post("/tasks", form);
      return await fetchTasks("Task created successfully.");
    } catch (err) {
      setError(err.message);
      setSuccess("");
    }
  };

  // API call edit a task
  const editTask = async (form) => {
    try {
      await api.put(`/tasks/${task.id}`, form);
      return await fetchTask(task.id);
    } catch (err) {
      setError(err.message);
      setSuccess("");
    }
  };

  // API call delete a task
  const deleteTask = async (id) => {
    if (!confirm("Are you sure you want to delete this task?")) return;
    try {
      await api.delete(`/tasks/${id}`);
      setTasks((prev) => prev.filter((task) => task.id !== id));
      await fetchTasks("Task deleted successfully.");
    } catch (err) {
      setError(err.message);
      setSuccess("");
    }
  };

  // -------------------- Checklist Items -------------------- //
  // API call get all checklist items
  const fetchChecklistItems = useCallback(async (message = "") => {
    try {
      const res = await api.get("/checklist-items");
      setChecklistItems(res.data.data || res.data);
      if (message) {
        setSuccess(message);
      }
      setError(null);
      return "success";
    } catch (err) {
      setError(err.message);
    }
  }, []);

  // API call get current checklist item
  const fetchChecklistItem = useCallback(async (id) => {
    try {
      const res = await api.get(`/checklist-items/${id}`);
      setChecklistItem(res.data.data || res.data);
      setError(null);
      return "success";
    } catch (err) {
      setError(err.message);
    }
  }, []);

  // API call get current checklist item's task
  const fetchChecklistItemsTask = useCallback(async (id) => {
    try {
      const res = await api.get(`/tasks/${id}`);
      setChecklistItemsTask(res.data.data || res.data);
      setError(null);
      return "success";
    } catch (err) {
      setError(err.message);
    }
  }, []);

  // API call create new checklist item
  const createChecklistItem = async (form) => {
    try {
      await api.post("/checklist-items", form);
      return await fetchChecklistItems("Checklist Item created successfully.");
    } catch (err) {
      setError(err.message);
      setSuccess("");
    }
  };

  // API call edit a checklist item
  const editChecklistItem = async (form) => {
    try {
      await api.put(`/checklist-items/${checklistItem.id}`, form);
      return await fetchChecklistItem(checklistItem.id);
    } catch (err) {
      setError(err.message);
      setSuccess("");
    }
  };

  // API call delete a checklist item
  const deleteChecklistItem = async (id) => {
    if (!confirm("Are you sure you want to delete this checklist item?"))
      return;
    try {
      await api.delete(`/checklist-items/${id}`);
      setChecklistItems((prev) =>
        prev.filter((checklistItem) => checklistItem.id !== id),
      );
      await fetchChecklistItems("Checklist Item deleted successfully.");
    } catch (err) {
      setError(err.message);
      setSuccess("");
    }
  };

  // -------------------- Comments -------------------- //
  // API call get all comments
  const fetchComments = useCallback(async (message = "") => {
    try {
      const res = await api.get("/comments");
      setComments(res.data.data || res.data);
      if (message) {
        setSuccess(message);
      }
      setError(null);
      return "success";
    } catch (err) {
      setError(err.message);
    }
  }, []);

  // API call get current comment
  const fetchComment = useCallback(async (id) => {
    try {
      const res = await api.get(`/comments/${id}`);
      const commentData = res.data.data || res.data;
      setComment(commentData);
      setError(null);
      return commentData;
    } catch (err) {
      setError(err.message);
    }
  }, []);

  // API call get current comment's task
  const fetchCommentsTask = useCallback(async (id) => {
    try {
      const res = await api.get(`/tasks/${id}`);
      const commentsTaskData = res.data.data || res.data;
      setCommentsTask(commentsTaskData);
      setError(null);
      return commentsTaskData;
    } catch (err) {
      setError(err.message);
    }
  }, []);

  // API call get current comment's project
  const fetchCommentsProject = useCallback(async (id) => {
    try {
      const res = await api.get(`/projects/${id}`);
      const commentsProjectData = res.data.data || res.data;
      setCommentsProject(commentsProjectData);
      setError(null);
      return commentsProjectData;
    } catch (err) {
      setError(err.message);
    }
  }, []);

  // API call create new comment
  const createComment = async (form) => {
    try {
      await api.post("/comments", form);
      return await fetchComments("Comment created successfully.");
    } catch (err) {
      setError(err.message);
      setSuccess("");
    }
  };

  // API call edit a comment
  const editComment = async (form) => {
    try {
      await api.put(`/comments/${comment.id}`, form);
      return await fetchComment(comment.id);
    } catch (err) {
      setError(err.message);
      setSuccess("");
    }
  };

  // API call delete a comment
  const deleteComment = async (id) => {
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

  // -------------------- Users -------------------- //
  // API call get all users
  const fetchUsers = useCallback(async (message = "") => {
    try {
      const res = await api.get("/users");
      setUsers(res.data.data || res.data);
      if (message) {
        setSuccess(message);
      }
      setError(null);
      return "success";
    } catch (err) {
      setError(err.message);
    }
  }, []);

  // API call get current user
  const fetchUser = useCallback(async (id) => {
    try {
      let res = await api.get("users");
      res = res.data.data || res.data;
      const currentUser = res.find((currentValue) => {
        return currentValue.id === id;
      });
      setUser(currentUser);
      setError(null);
      return "success";
    } catch (err) {
      setError(err.message);
    }
  }, []);

  // API call get current user's tasks
  const fetchUsersTasks = useCallback(async (id) => {
    try {
      let res = await api.get("tasks");
      res = res.data.data || res.data;
      const currentUsersTasks = res.filter((currentValue) => {
        return currentValue?.assigned_to?.id === id;
      });
      setUsersTasks(currentUsersTasks);
      setError(null);
      return "success";
    } catch (err) {
      setError(err.message);
    }
  }, []);

  // API call get current user's comments
  const fetchUsersComments = useCallback(async (id) => {
    try {
      let res = await api.get("comments");
      res = res.data.data || res.data;
      const currentUsersComments = res.filter((currentValue) => {
        return currentValue?.user?.id === id;
      });
      setUsersComments(currentUsersComments);
      setError(null);
      return "success";
    } catch (err) {
      setError(err.message);
    }
  }, []);

  return (
    <AppContext.Provider
      value={{
        projects,
        fetchProjects,
        project,
        fetchProject,
        projectTasks,
        fetchProjectTasks,
        projectMilestones,
        fetchProjectMilestones,
        projectComments,
        fetchProjectComments,
        createProject,
        editProject,
        deleteProject,
        milestones,
        fetchMilestones,
        milestone,
        fetchMilestone,
        createMilestone,
        editMilestone,
        deleteMilestone,
        tasks,
        fetchTasks,
        task,
        fetchTask,
        taskComments,
        fetchTaskComments,
        createTask,
        editTask,
        deleteTask,
        checklistItems,
        fetchChecklistItems,
        checklistItem,
        fetchChecklistItem,
        checklistItemsTask,
        fetchChecklistItemsTask,
        createChecklistItem,
        editChecklistItem,
        deleteChecklistItem,
        comments,
        fetchComments,
        comment,
        fetchComment,
        commentsTask,
        fetchCommentsTask,
        commentsProject,
        fetchCommentsProject,
        createComment,
        editComment,
        deleteComment,
        users,
        fetchUsers,
        user,
        fetchUser,
        usersTasks,
        fetchUsersTasks,
        usersComments,
        fetchUsersComments,
        error,
        success,
        createDelay,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
