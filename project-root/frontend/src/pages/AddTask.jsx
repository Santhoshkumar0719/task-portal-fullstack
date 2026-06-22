import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createTask } from "../services/taskService";

const MIN_DESCRIPTION_LENGTH = 20;

const AddTask = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "Pending",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) {
      newErrors.title = "Title is required";
    }
    if (form.description.trim().length < MIN_DESCRIPTION_LENGTH) {
      newErrors.description = `Description must be at least ${MIN_DESCRIPTION_LENGTH} characters (currently ${form.description.trim().length})`;
    }
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    setServerError("");
    try {
      await createTask(form);
      navigate("/");
    } catch (err) {
      setServerError(
        err.response?.data?.message || "Failed to create task. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-8">
      <h2 className="font-display font-700 text-2xl mb-1">Add Task</h2>
      <p className="text-sm text-ink/50 dark:text-paper/50 mb-6">
        New tasks start as Pending or In Progress.
      </p>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-5 bg-white dark:bg-surface-darkcard border border-ink/10 dark:border-paper/10 rounded-xl p-5 sm:p-6"
      >
        <div>
          <label htmlFor="title" className="block text-sm font-medium mb-1.5">
            Task Title
          </label>
          <input
            id="title"
            name="title"
            type="text"
            value={form.title}
            onChange={handleChange}
            placeholder="e.g. Build login page"
            className="w-full rounded-md border border-ink/15 dark:border-paper/20 bg-transparent px-3 py-2 text-sm focus:border-accent-amber outline-none"
          />
          {errors.title && (
            <p className="text-xs text-accent-coral mt-1">{errors.title}</p>
          )}
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium mb-1.5">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            rows={4}
            value={form.description}
            onChange={handleChange}
            placeholder="Describe what needs to be done (min. 20 characters)"
            className="w-full rounded-md border border-ink/15 dark:border-paper/20 bg-transparent px-3 py-2 text-sm focus:border-accent-amber outline-none resize-none"
          />
          <div className="flex justify-between mt-1">
            {errors.description ? (
              <p className="text-xs text-accent-coral">{errors.description}</p>
            ) : (
              <span />
            )}
            <span className="font-mono text-xs text-ink/40 dark:text-paper/40">
              {form.description.trim().length}/{MIN_DESCRIPTION_LENGTH}
            </span>
          </div>
        </div>

        <div>
          <label htmlFor="status" className="block text-sm font-medium mb-1.5">
            Status
          </label>
          <select
            id="status"
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full rounded-md border border-ink/15 dark:border-paper/20 bg-transparent px-3 py-2 text-sm focus:border-accent-amber outline-none"
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
          </select>
        </div>

        {serverError && (
          <p className="text-sm text-accent-coral bg-accent-coral/10 border border-accent-coral/30 rounded-md px-3 py-2">
            {serverError}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-1 w-full sm:w-auto self-start px-5 py-2.5 rounded-md bg-accent-amber text-ink font-medium text-sm hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {isSubmitting ? "Saving..." : "Create Task"}
        </button>
      </form>
    </div>
  );
};

export default AddTask;
