import { Link } from "react-router-dom";
import PriorityBadge from "./PriorityBadge";
import StatusBadge from "./StatusBadge";
import { CATEGORY_ICONS } from "../services/api";
import {
  ArrowUpRight,
  MapPin,
  Users,
} from "lucide-react";

function distanceLabel(meters) {
  if (meters == null) return null;

  if (meters < 1000) {
    return `${Math.round(meters)}m away`;
  }

  return `${(meters / 1000).toFixed(1)}km away`;
}

export default function IssueCard({
  incident,
  distanceMeters,
}) {
  const reportCount =
    incident.supportCount || 0;

  return (
    <Link
      to={`/incidents/${incident.id}`}
      className="focus-ring group relative overflow-hidden flex items-center gap-3 sm:gap-4 p-4 sm:p-5 rounded-[22px] border transition-all duration-200 hover:-translate-y-0.5"
      style={{
        background:
          "linear-gradient(145deg, rgba(24,17,14,0.96), rgba(10,10,10,0.97))",

        borderColor:
          "rgba(245,185,66,0.11)",

        boxShadow:
          "0 14px 34px rgba(0,0,0,0.22)",
      }}
    >
      {/* subtle glow */}
      <div
        className="absolute -right-12 -top-14 w-40 h-40 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(215,25,32,0.10), transparent 70%)",
        }}
      />

      {/* Issue icon */}
      <div
        className="relative z-10 flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-2xl text-xl sm:text-2xl shrink-0"
        style={{
          background:
            "linear-gradient(145deg, rgba(215,25,32,0.09), rgba(245,185,66,0.04))",

          border:
            "1px solid rgba(245,185,66,0.12)",
        }}
      >
        {CATEGORY_ICONS[
          incident.category
        ] || "⚠️"}
      </div>

      {/* Main details */}
      <div className="relative z-10 flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <div className="font-display font-semibold text-sm sm:text-base truncate">
            {incident.category}
          </div>
        </div>

        <div
          className="flex items-center gap-1.5 text-xs mt-1.5 min-w-0"
          style={{
            color: "var(--muted)",
          }}
        >
          <MapPin
            size={12}
            className="shrink-0"
            style={{
              color: "var(--gold)",
            }}
          />

          <span className="truncate">
            {distanceMeters != null
              ? distanceLabel(
                  distanceMeters
                )
              : incident.location
                  ?.address ||
                "Location unavailable"}
          </span>
        </div>

        <div className="mt-2.5 flex items-center gap-2 flex-wrap">
          <StatusBadge
            status={incident.status}
          />

          <div
            className="flex items-center gap-1 text-[10px] font-mono"
            style={{
              color:
                "var(--muted-2)",
            }}
          >
            <Users
              size={11}
              style={{
                color: "var(--gold)",
              }}
            />

            {reportCount} report
            {reportCount === 1
              ? ""
              : "s"}
          </div>
        </div>
      </div>

      {/* Right */}
      <div className="relative z-10 flex flex-col items-end gap-2 shrink-0">
        <PriorityBadge
          level={
            incident.priorityLabel
          }
          size="sm"
        />

        <div
          className="w-8 h-8 rounded-xl flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          style={{
            background:
              "rgba(245,185,66,0.045)",

            border:
              "1px solid rgba(245,185,66,0.10)",

            color: "var(--gold)",
          }}
        >
          <ArrowUpRight
            size={14}
          />
        </div>
      </div>
    </Link>
  );
}