import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

/**
 * Fetch all tasks. Pass a status ("Pending" | "In Progress" | "Completed")
 * to filter server-side, or omit / pass "All" to get everything.
 */
export const fetchTasks = async (status) => {
  const params = status && status !== "All" ? { status } : {};
  const { data } = await api.get("/tasks", { params });
  return data;
};

/**
 * Create a new task.
 * payload: { title, description, status }
 */
export const createTask = async (payload) => {
  const { data } = await api.post("/tasks", payload);
  return data;
};

/**
 * Update a task's status (used for "Mark Complete").
 */
export const updateTaskStatus = async (id, status) => {
  const { data } = await api.put(`/tasks/${id}`, { status });
  return data;
};

/**
 * Delete a task by id.
 */
export const deleteTask = async (id) => {
  const { data } = await api.delete(`/tasks/${id}`);
  return data;
};

export default api;
