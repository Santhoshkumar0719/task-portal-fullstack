import { NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

const navClass = ({ isActive }) =>
  `px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
    isActive
      ? "bg-accent-amber text-ink"
      : "text-ink/70 hover:text-ink dark:text-paper/70 dark:hover:text-paper"
  }`;

const Navbar = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="border-b border-ink/10 dark:border-paper/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <div>
          <p className="font-mono text-xs text-ink/50 dark:text-paper/40 leading-none">
            ~/projects/task-portal
          </p>
          <h1 className="font-display font-700 text-xl sm:text-2xl mt-0.5">
            Task Portal
          </h1>
        </div>

        <nav className="flex items-center gap-2">
          <NavLink to="/" className={navClass} end>
            Dashboard
          </NavLink>
          <NavLink to="/add" className={navClass}>
            + Add Task
          </NavLink>

          {/* Terminal-style toggle: a blinking cursor that "types" the active mode */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="ml-2 flex items-center gap-1.5 font-mono text-xs px-2.5 py-1.5 rounded-md border border-ink/15 dark:border-paper/20 hover:border-accent-amber transition-colors"
          >
            <span
              className={`inline-block w-1.5 h-3 ${
                isDark ? "bg-accent-amber" : "bg-ink/70"
              } animate-pulse`}
            />
            {isDark ? "dark" : "light"}
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
