import { useEffect, useState, useCallback } from "react";
import {
  fetchTasks,
  updateTaskStatus,
  deleteTask as deleteTaskApi,
} from "../services/taskService";
import TaskCard from "../components/TaskCard";
import FilterBar from "../components/FilterBar";
import LoadingSpinner from "../components/LoadingSpinner";
import EmptyState from "../components/EmptyState";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("All");
  const [actionError, setActionError] = useState("");

  const loadTasks = useCallback(async (status) => {
    setIsLoading(true);
    setError("");
    try {
      const data = await fetchTasks(status);
      setTasks(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not reach the server. Is the backend running on the configured API URL?"
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks(filter);
  }, [filter, loadTasks]);

  const handleComplete = async (id) => {
    setActionError("");
    try {
      const updated = await updateTaskStatus(id, "Completed");
      setTasks((prev) =>
        filter !== "All" && filter !== "Completed"
          ? prev.filter((t) => t._id !== id)
          : prev.map((t) => (t._id === id ? updated : t))
      );
    } catch (err) {
      setActionError(err.response?.data?.message || "Failed to update task");
    }
  };

  const handleDelete = async (id) => {
    setActionError("");
    try {
      await deleteTaskApi(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      setActionError(err.response?.data?.message || "Failed to delete task");
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="font-display font-700 text-2xl">Dashboard</h2>
          <p className="text-sm text-ink/50 dark:text-paper/50 mt-1">
            {tasks.length} task{tasks.length !== 1 ? "s" : ""} shown
          </p>
        </div>
        <FilterBar activeFilter={filter} onFilterChange={setFilter} />
      </div>

      {actionError && (
        <div className="mb-4 text-sm text-accent-coral bg-accent-coral/10 border border-accent-coral/30 rounded-md px-3 py-2">
          {actionError}
        </div>
      )}

      {isLoading ? (
        <LoadingSpinner />
      ) : error ? (
        <div className="text-sm text-accent-coral bg-accent-coral/10 border border-accent-coral/30 rounded-md px-4 py-3">
          {error}
        </div>
      ) : tasks.length === 0 ? (
        <EmptyState filtered={filter !== "All"} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onComplete={handleComplete}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
