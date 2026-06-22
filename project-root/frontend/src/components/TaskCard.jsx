import StatusBadge from "./StatusBadge";

const BORDER_COLOR = {
  Pending: "border-l-accent-amber",
  "In Progress": "border-l-accent-teal",
  Completed: "border-l-accent-sage",
};

const formatDate = (isoString) => {
  if (!isoString) return "—";
  const date = new Date(isoString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const TaskCard = ({ task, onComplete, onDelete }) => {
  const borderColor = BORDER_COLOR[task.status] || BORDER_COLOR.Pending;

  return (
    <div
      className={`rounded-lg border border-ink/10 dark:border-paper/10 border-l-4 ${borderColor} bg-white dark:bg-surface-darkcard p-4 sm:p-5 flex flex-col gap-3 shadow-sm`}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display font-600 text-lg leading-snug break-words">
          {task.title}
        </h3>
        <StatusBadge status={task.status} />
      </div>

      <p className="text-sm text-ink/70 dark:text-paper/70 leading-relaxed break-words">
        {task.description}
      </p>

      <div className="flex items-center justify-between mt-1">
        <span className="font-mono text-xs text-ink/40 dark:text-paper/40">
          created {formatDate(task.createdAt)}
        </span>

        <div className="flex items-center gap-2">
          {task.status !== "Completed" && (
            <button
              onClick={() => onComplete(task._id)}
              className="text-xs font-medium px-2.5 py-1.5 rounded-md bg-accent-sage/10 text-accent-sage hover:bg-accent-sage/20 transition-colors"
            >
              Mark complete
            </button>
          )}
          <button
            onClick={() => onDelete(task._id)}
            className="text-xs font-medium px-2.5 py-1.5 rounded-md bg-accent-coral/10 text-accent-coral hover:bg-accent-coral/20 transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
