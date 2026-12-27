export default function StatusBadge({ status }) {
  const value = String(status || "").toLowerCase();

  let className = "status-neutral";

  if (
    ["on track", "completed", "approved", "delivered", "resolved"].includes(value)
  ) {
    className = "status-success";
  } else if (
    ["at risk", "in review", "in transit", "in progress"].includes(value)
  ) {
    className = "status-warning";
  } else if (
    ["delayed", "open", "high", "rejected"].includes(value)
  ) {
    className = "status-danger";
  }

  return <span className={`status-badge ${className}`}>{status}</span>;
}