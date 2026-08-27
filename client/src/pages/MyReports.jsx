import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  reportsApi,
  CATEGORY_ICONS,
} from "../services/api";
import StatusBadge from "../components/StatusBadge";
import {
  FileText,
  CheckCircle2,
  Clock3,
  ChevronRight,
  Plus,
  Sparkles,
} from "lucide-react";

export default function MyReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    reportsApi
      .list(true)
      .then((res) =>
        setReports(res.data.reports || [])
      )
      .catch((error) => {
        console.error(
          "Failed to load reports:",
          error
        );
        setReports([]);
      })
      .finally(() => setLoading(false));
  }, []);

  const resolvedCount = reports.filter(
    (r) =>
      String(r.status || "").toUpperCase() ===
      "RESOLVED"
  ).length;

  const activeCount = reports.filter(
    (r) =>
      String(r.status || "").toUpperCase() !==
      "RESOLVED"
  ).length;

  function formatDate(date) {
    if (!date) return "Recently reported";

    return new Date(date).toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "short",
        year: "numeric",
      }
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-5 pt-6 pb-32">

      {/* HERO */}
      <div
        className="relative overflow-hidden rounded-[26px] border p-5 mb-5"
        style={{
          background:
            "linear-gradient(135deg, rgba(215,25,32,0.11), rgba(245,185,66,0.05) 55%, rgba(10,10,10,0.9))",
          borderColor:
            "rgba(245,185,66,0.16)",
          boxShadow:
            "0 20px 45px rgba(0,0,0,0.22)",
        }}
      >
        <div
          className="absolute -right-12 -top-12 w-40 h-40 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(215,25,32,0.15), transparent 68%)",
          }}
        />

        <div className="relative z-10">
          <div
            className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.18em] uppercase mb-2"
            style={{ color: "#F5B942" }}
          >
            <Sparkles size={12} />
            Citizen Impact
          </div>

          <h1 className="font-display text-2xl font-bold">
            My Civic Journey
          </h1>

          <p
            className="text-sm mt-2 max-w-md leading-relaxed"
            style={{ color: "var(--muted)" }}
          >
            Every report is a voice for a safer,
            cleaner and better city.
          </p>

          <div
            className="text-xs mt-3 font-medium"
            style={{ color: "#D8B96B" }}
          >
            மக்கள் குரல் • நகரத்தின் மாற்றம்
          </div>
        </div>
      </div>

      {/* STATS */}
      {!loading && reports.length > 0 && (
        <div className="grid grid-cols-3 gap-2.5 mb-6">

          <div
            className="rounded-2xl border p-3"
            style={{
              background: "var(--surface)",
              borderColor:
                "rgba(245,185,66,0.14)",
            }}
          >
            <FileText
              size={16}
              style={{ color: "#F5B942" }}
            />

            <div className="font-mono text-xl font-bold mt-3">
              {reports.length}
            </div>

            <div
              className="text-[10px] mt-1"
              style={{ color: "var(--muted)" }}
            >
              Total Reports
            </div>
          </div>

          <div
            className="rounded-2xl border p-3"
            style={{
              background: "var(--surface)",
              borderColor:
                "rgba(215,25,32,0.14)",
            }}
          >
            <Clock3
              size={16}
              style={{ color: "#FF555A" }}
            />

            <div className="font-mono text-xl font-bold mt-3">
              {activeCount}
            </div>

            <div
              className="text-[10px] mt-1"
              style={{ color: "var(--muted)" }}
            >
              Active
            </div>
          </div>

          <div
            className="rounded-2xl border p-3"
            style={{
              background: "var(--surface)",
              borderColor:
                "rgba(216,185,107,0.16)",
            }}
          >
            <CheckCircle2
              size={16}
              style={{ color: "#D8B96B" }}
            />

            <div className="font-mono text-xl font-bold mt-3">
              {resolvedCount}
            </div>

            <div
              className="text-[10px] mt-1"
              style={{ color: "var(--muted)" }}
            >
              Resolved
            </div>
          </div>

        </div>
      )}

      {/* SECTION TITLE */}
      <div className="flex items-end justify-between mb-3">
        <div>
          <div
            className="text-[9px] uppercase tracking-[0.18em]"
            style={{ color: "#B7985B" }}
          >
            Report History
          </div>

          <h2 className="font-display font-semibold mt-1">
            Issues you've raised
          </h2>
        </div>

        {!loading && (
          <span
            className="font-mono text-xs"
            style={{ color: "var(--muted-2)" }}
          >
            {reports.length} total
          </span>
        )}
      </div>

      {/* LOADING */}
      {loading && (
        <div
          className="text-sm py-14 text-center rounded-2xl border"
          style={{
            color: "var(--muted)",
            borderColor: "var(--border)",
          }}
        >
          Loading your civic journey…
        </div>
      )}

      {/* EMPTY */}
      {!loading && reports.length === 0 && (
        <div
          className="rounded-[24px] border px-6 py-10 text-center"
          style={{
            background: "var(--surface)",
            borderColor:
              "rgba(245,185,66,0.14)",
          }}
        >
          <div
            className="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center mb-4"
            style={{
              background:
                "rgba(215,25,32,0.08)",
              border:
                "1px solid rgba(215,25,32,0.14)",
            }}
          >
            <FileText
              size={24}
              style={{ color: "#FF555A" }}
            />
          </div>

          <h3 className="font-display font-semibold">
            Your voice starts here
          </h3>

          <p
            className="text-xs mt-2 leading-relaxed"
            style={{ color: "var(--muted)" }}
          >
            You haven't reported any civic
            issues yet.
          </p>

          <Link
            to="/report"
            className="focus-ring inline-flex items-center gap-2 mt-5 px-4 py-2.5 rounded-xl text-xs font-semibold"
            style={{
              background:
                "linear-gradient(135deg, #D71920, #A80F15)",
              color: "#FFFFFF",
              boxShadow:
                "0 8px 24px rgba(215,25,32,0.20)",
            }}
          >
            <Plus size={15} />
            Report an Issue
          </Link>
        </div>
      )}

      {/* REPORT CARDS */}
      <div className="flex flex-col gap-3">
        {reports.map((r, index) => {
          const hasIncident = Boolean(
            r.incidentId
          );

          return (
            <Link
              key={r.id}
              to={
                hasIncident
                  ? `/incidents/${r.incidentId}`
                  : "#"
              }
              onClick={(e) => {
                if (!hasIncident)
                  e.preventDefault();
              }}
              className="focus-ring group relative overflow-hidden rounded-[20px] border p-4 transition-all duration-200"
              style={{
                background:
                  "linear-gradient(135deg, var(--surface), rgba(20,14,12,0.96))",
                borderColor:
                  "rgba(245,185,66,0.12)",
              }}
            >
              {/* LEFT ACCENT */}
              <div
                className="absolute left-0 top-4 bottom-4 w-[2px] rounded-full"
                style={{
                  background:
                    index % 2 === 0
                      ? "linear-gradient(#D71920,#F5B942)"
                      : "linear-gradient(#F5B942,#8F6C30)",
                }}
              />

              <div className="flex items-start gap-3">

                {/* ICON */}
                <div
                  className="w-11 h-11 rounded-2xl flex items-center justify-center text-xl shrink-0"
                  style={{
                    background:
                      "rgba(245,185,66,0.06)",
                    border:
                      "1px solid rgba(245,185,66,0.12)",
                  }}
                >
                  {CATEGORY_ICONS[
                    r.category
                  ] || "📍"}
                </div>

                {/* DETAILS */}
                <div className="flex-1 min-w-0">

                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-sm font-semibold">
                        {r.category ||
                          "Civic Issue"}
                      </h3>

                      <div
                        className="text-[10px] mt-1 font-mono"
                        style={{
                          color:
                            "var(--muted-2)",
                        }}
                      >
                        {formatDate(
                          r.createdAt
                        )}
                      </div>
                    </div>

                    <StatusBadge
                      status={r.status}
                    />
                  </div>

                  <p
                    className="text-xs mt-3 line-clamp-2 leading-relaxed"
                    style={{
                      color:
                        "var(--muted)",
                    }}
                  >
                    {r.description ||
                      "No description provided."}
                  </p>

                  {hasIncident && (
                    <div
                      className="flex items-center gap-1 mt-3 text-[10px] font-semibold"
                      style={{
                        color: "#D8B96B",
                      }}
                    >
                      Track incident
                      <ChevronRight
                        size={12}
                      />
                    </div>
                  )}
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* FOOTER MESSAGE */}
      {!loading && reports.length > 0 && (
        <div
          className="mt-7 text-center text-[10px] tracking-wide"
          style={{
            color: "var(--muted-2)",
          }}
        >
          YOUR VOICE • YOUR CITY • OUR FUTURE
        </div>
      )}
    </div>
  );
}