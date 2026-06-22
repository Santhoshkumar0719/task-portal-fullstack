import { Link } from "react-router-dom";

const EmptyState = ({ filtered }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center gap-3 border border-dashed border-ink/15 dark:border-paper/15 rounded-xl">
      <span className="font-mono text-3xl text-ink/20 dark:text-paper/20">
        [ ]
      </span>
      <p className="font-display font-600 text-lg">
        {filtered ? "No tasks match this filter" : "No tasks yet"}
      </p>
      <p className="text-sm text-ink/50 dark:text-paper/50 max-w-xs">
        {filtered
          ? "Try a different status, or clear the filter to see everything."
          : "Create your first task to start tracking progress."}
      </p>
      {!filtered && (
        <Link
          to="/add"
          className="mt-1 text-sm font-medium px-4 py-2 rounded-md bg-accent-amber text-ink hover:opacity-90 transition-opacity"
        >
          + Add a task
        </Link>
      )}
    </div>
  );
};

export default EmptyState;
