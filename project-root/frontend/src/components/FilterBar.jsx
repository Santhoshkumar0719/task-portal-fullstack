const FILTERS = ["All", "Pending", "In Progress", "Completed"];

const FilterBar = ({ activeFilter, onFilterChange }) => {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="font-mono text-xs text-ink/40 dark:text-paper/40 mr-1">
        filter:
      </span>
      {FILTERS.map((filter) => (
        <button
          key={filter}
          onClick={() => onFilterChange(filter)}
          className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${
            activeFilter === filter
              ? "bg-ink text-paper border-ink dark:bg-accent-amber dark:text-ink dark:border-accent-amber"
              : "border-ink/15 text-ink/60 hover:border-ink/40 dark:border-paper/20 dark:text-paper/60 dark:hover:border-paper/40"
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
};

export default FilterBar;
