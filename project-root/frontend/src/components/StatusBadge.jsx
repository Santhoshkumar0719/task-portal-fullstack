const STATUS_STYLES = {
  Pending: "text-accent-amber border-accent-amber/40 bg-accent-amber/10",
  "In Progress": "text-accent-teal border-accent-teal/40 bg-accent-teal/10",
  Completed: "text-accent-sage border-accent-sage/40 bg-accent-sage/10",
};

const STATUS_LABEL = {
  Pending: "PENDING",
  "In Progress": "IN-PROGRESS",
  Completed: "DONE",
};

const StatusBadge = ({ status }) => {
  const style = STATUS_STYLES[status] || STATUS_STYLES.Pending;
  const label = STATUS_LABEL[status] || status;

  return (
    <span
      className={`inline-flex items-center font-mono text-xs px-2 py-0.5 rounded border ${style}`}
    >
      [{label}]
    </span>
  );
};

export default StatusBadge;
