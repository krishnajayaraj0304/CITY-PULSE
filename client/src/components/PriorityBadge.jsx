const STYLES = {
  CRITICAL: {
    bg: "rgba(215,25,32,0.14)",
    fg: "#FF4B50",
    border: "rgba(215,25,32,0.30)",
    glow: "0 0 12px rgba(215,25,32,0.18)",
    label: "Critical",
  },

  HIGH: {
    bg: "rgba(245,185,66,0.10)",
    fg: "#F5B942",
    border: "rgba(245,185,66,0.26)",
    glow: "0 0 12px rgba(245,185,66,0.12)",
    label: "High",
  },

  MEDIUM: {
    bg: "rgba(183,115,51,0.12)",
    fg: "#D7834B",
    border: "rgba(215,131,75,0.24)",
    glow: "0 0 12px rgba(215,131,75,0.10)",
    label: "Medium",
  },

  LOW: {
    bg: "rgba(197,165,106,0.09)",
    fg: "#C5A56A",
    border: "rgba(197,165,106,0.22)",
    glow: "0 0 12px rgba(197,165,106,0.08)",
    label: "Low",
  },
};

export default function PriorityBadge({
  level,
  score,
  size = "md",
}) {
  const normalizedLevel = String(level || "LOW").toUpperCase();
  const style = STYLES[normalizedLevel] || STYLES.LOW;

  const padding =
    size === "sm"
      ? "px-2 py-1 text-[10px]"
      : "px-2.5 py-1.5 text-xs";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-semibold font-mono ${padding}`}
      style={{
        background: style.bg,
        color: style.fg,
        border: `1px solid ${style.border}`,
        boxShadow: style.glow,
      }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full"
        style={{
          background: style.fg,
          boxShadow: `0 0 7px ${style.fg}`,
        }}
      />

      {style.label}

      {typeof score === "number" && (
        <span
          style={{
            opacity: 0.7,
          }}
        >
          · {score}
        </span>
      )}
    </span>
  );
}