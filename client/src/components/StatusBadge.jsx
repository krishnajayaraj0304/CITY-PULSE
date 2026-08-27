const STATUS_STYLES = {
  PENDING: {
    fg: "#A99C8A",
    bg: "rgba(169,156,138,0.08)",
    border: "rgba(169,156,138,0.18)",
    label: "Pending",
  },

  UNDER_REVIEW: {
    fg: "#F5B942",
    bg: "rgba(245,185,66,0.09)",
    border: "rgba(245,185,66,0.22)",
    label: "Under Review",
  },

  ASSIGNED: {
    fg: "#D7834B",
    bg: "rgba(215,131,75,0.10)",
    border: "rgba(215,131,75,0.22)",
    label: "Assigned",
  },

  IN_PROGRESS: {
    fg: "#E7C67C",
    bg: "rgba(231,198,124,0.09)",
    border: "rgba(231,198,124,0.22)",
    label: "In Progress",
  },

  RESOLVED: {
    fg: "#D8B96B",
    bg: "rgba(216,185,107,0.09)",
    border: "rgba(216,185,107,0.22)",
    label: "Resolved",
  },
};

export default function StatusBadge({ status }) {
  const normalizedStatus = String(
    status || "PENDING"
  ).toUpperCase();

  const style =
    STATUS_STYLES[normalizedStatus] ||
    STATUS_STYLES.PENDING;

  return (
    <span
      className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-[10px] font-semibold"
      style={{
        color: style.fg,
        background: style.bg,
        border: `1px solid ${style.border}`,
      }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full shrink-0"
        style={{
          background: style.fg,
          boxShadow: `0 0 6px ${style.fg}`,
        }}
      />

      {style.label}
    </span>
  );
}