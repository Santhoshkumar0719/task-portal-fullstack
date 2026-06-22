const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-3">
      <div className="w-8 h-8 border-2 border-ink/15 dark:border-paper/15 border-t-accent-amber rounded-full animate-spin" />
      <p className="font-mono text-xs text-ink/40 dark:text-paper/40">
        loading tasks...
      </p>
    </div>
  );
};

export default LoadingSpinner;
