import { useEffect, useState } from "react";
import { adminApi, incidentsApi, CATEGORY_ICONS } from "../services/api";
import PriorityBadge from "../components/PriorityBadge";
import StatusBadge from "../components/StatusBadge";
import { Link } from "react-router-dom";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Clock3,
  FileText,
  HeartPulse,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

function StatCard({ label, value, accent, icon: Icon, sub }) {
  return (
    <div
      className="rounded-[22px] border p-4 sm:p-5 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(145deg, rgba(22,17,14,0.96), rgba(10,10,10,0.97))",
        borderColor: "rgba(245,185,66,0.11)",
        boxShadow: "0 14px 34px rgba(0,0,0,0.22)",
      }}
    >
      <div
        className="absolute -right-8 -top-8 w-24 h-24 rounded-full"
        style={{
          background: accent
            ? `radial-gradient(circle, ${accent}20, transparent 70%)`
            : "transparent",
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-3">
          <div
            className="text-[10px] uppercase tracking-[0.14em]"
            style={{ color: "var(--muted-2)" }}
          >
            {label}
          </div>

          {Icon && (
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{
                background: accent
                  ? `${accent}12`
                  : "rgba(255,255,255,0.02)",
                border: accent
                  ? `1px solid ${accent}22`
                  : "1px solid rgba(255,255,255,0.03)",
              }}
            >
              <Icon
                size={15}
                style={{
                  color: accent || "var(--gold)",
                }}
              />
            </div>
          )}
        </div>

        <div
          className="font-mono text-2xl sm:text-3xl font-semibold mt-2"
          style={{
            color: accent || "var(--text)",
          }}
        >
          {value}
        </div>

        {sub && (
          <div
            className="text-[10px] mt-2"
            style={{ color: "var(--muted-2)" }}
          >
            {sub}
          </div>
        )}
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [incidents, setIncidents] = useState([]);

  useEffect(() => {
    adminApi
      .dashboard()
      .then((res) => setStats(res.data));

    incidentsApi
      .list()
      .then((res) =>
        setIncidents((res.data.incidents || []).slice(0, 8))
      );
  }, []);

  if (!stats) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{
          background:
            "linear-gradient(145deg, #070707, #100806 60%, #080808)",
        }}
      >
        <div
          className="text-sm flex items-center gap-2"
          style={{ color: "var(--muted)" }}
        >
          <HeartPulse
            size={16}
            style={{ color: "var(--red-bright)" }}
          />
          Loading civic command centre…
        </div>
      </div>
    );
  }

  const priorityOrder = [
    {
      key: "CRITICAL",
      label: "Critical",
      color: "#FF3A3F",
      icon: AlertTriangle,
    },
    {
      key: "HIGH",
      label: "High",
      color: "#F5B942",
      icon: Activity,
    },
    {
      key: "MEDIUM",
      label: "Medium",
      color: "#D7834B",
      icon: Clock3,
    },
    {
      key: "LOW",
      label: "Low",
      color: "#C5A56A",
      icon: CheckCircle2,
    },
  ];

  return (
    <div
      className="min-h-screen"
      style={{
        background:
          "radial-gradient(circle at 85% 0%, rgba(215,25,32,0.16), transparent 30%), radial-gradient(circle at 10% 30%, rgba(245,185,66,0.07), transparent 28%), linear-gradient(145deg, #070707, #100806 60%, #080808)",
      }}
    >
      <div className="p-5 sm:p-6 max-w-7xl mx-auto">
        {/* COMMAND HERO */}
        <section
          className="rounded-[30px] border p-5 sm:p-7 relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, rgba(44,17,14,0.96), rgba(12,12,12,0.98) 72%)",
            borderColor: "rgba(215,25,32,0.22)",
            boxShadow:
              "0 25px 70px rgba(0,0,0,0.38), 0 0 40px rgba(215,25,32,0.08)",
          }}
        >
          <div
            className="absolute -right-12 -top-24 w-72 h-72 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(215,25,32,0.30), transparent 70%)",
              filter: "blur(16px)",
            }}
          />

          <div
            className="absolute right-8 bottom-[-58px] text-[200px] font-black leading-none hidden lg:block pointer-events-none select-none"
            style={{
              color: "transparent",
              WebkitTextStroke:
                "1px rgba(245,185,66,0.045)",
            }}
          >
            ந
          </div>

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <div
                className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 border text-[10px] uppercase tracking-[0.18em] font-semibold"
                style={{
                  background: "rgba(215,25,32,0.08)",
                  borderColor: "rgba(215,25,32,0.20)",
                  color: "#FF7A7E",
                }}
              >
                <ShieldCheck size={13} />
                Authority Command Centre
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-semibold mt-4">
                CityPulse Admin
              </h1>

              <p
                className="text-sm sm:text-base mt-2 max-w-2xl leading-relaxed"
                style={{ color: "var(--muted)" }}
              >
                City-wide civic intelligence, priority monitoring
                and authority action in one command view.
              </p>

              <div className="city-pulse-line mt-5 max-w-2xl" />

              <div
                className="text-xs mt-4"
                style={{ color: "var(--gold)" }}
              >
                மக்கள் • நகரம் • நடவடிக்கை • மாற்றம்
              </div>
            </div>

            <div
              className="rounded-2xl border px-4 py-3 min-w-[210px]"
              style={{
                background: "rgba(255,255,255,0.02)",
                borderColor: "rgba(245,185,66,0.13)",
              }}
            >
              <div
                className="text-[10px] uppercase tracking-[0.16em]"
                style={{ color: "var(--muted-2)" }}
              >
                System Status
              </div>

              <div className="flex items-center gap-2 mt-2">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{
                    background: "var(--green)",
                    boxShadow:
                      "0 0 10px rgba(91,200,120,0.65)",
                  }}
                />

                <span className="text-xs font-semibold">
                  Civic Network Online
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* MAIN STATS */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
          <StatCard
            label="Total Incidents"
            value={stats.totalIncidents}
            accent="var(--text)"
            icon={MapPin}
            sub="Active civic case registry"
          />

          <StatCard
            label="Total Reports"
            value={stats.totalReports}
            accent="var(--gold)"
            icon={FileText}
            sub="Citizen reports received"
          />

          <StatCard
            label="Resolved Today"
            value={stats.resolvedToday}
            accent="var(--green)"
            icon={CheckCircle2}
            sub="Completed authority actions"
          />

          <StatCard
            label="Pending"
            value={stats.pending}
            accent="var(--red-bright)"
            icon={Clock3}
            sub="Requires further action"
          />
        </section>

        {/* PRIORITY INTELLIGENCE */}
        <div className="mt-7 flex items-end justify-between gap-4">
          <div>
            <div
              className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em]"
              style={{ color: "var(--gold)" }}
            >
              <Sparkles size={13} />
              Priority Intelligence
            </div>

            <h2 className="font-display text-lg font-semibold mt-1">
              Incident Severity Overview
            </h2>
          </div>

          <span
            className="text-[10px]"
            style={{ color: "var(--muted-2)" }}
          >
            Live ranking
          </span>
        </div>

        <section className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3">
          {priorityOrder.map(
            ({ key, label, color, icon: Icon }) => (
              <div
                key={key}
                className="rounded-[22px] border p-4 relative overflow-hidden"
                style={{
                  background:
                    "linear-gradient(145deg, rgba(20,16,14,0.94), rgba(10,10,10,0.96))",
                  borderColor: `${color}22`,
                }}
              >
                <div
                  className="absolute -right-7 -top-7 w-24 h-24 rounded-full"
                  style={{
                    background: `radial-gradient(circle, ${color}16, transparent 68%)`,
                  }}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <div
                      className="flex items-center gap-2 text-xs"
                      style={{ color: "var(--muted)" }}
                    >
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{
                          background: color,
                          boxShadow: `0 0 8px ${color}`,
                        }}
                      />

                      {label}
                    </div>

                    <Icon
                      size={15}
                      style={{ color }}
                    />
                  </div>

                  <div
                    className="font-mono text-2xl sm:text-3xl font-semibold mt-3"
                    style={{ color }}
                  >
                    {stats.byPriority?.[key] ?? 0}
                  </div>
                </div>
              </div>
            )
          )}
        </section>

        {/* TOP PRIORITY INCIDENTS */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <div>
            <div
              className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em]"
              style={{ color: "var(--gold)" }}
            >
              <BarChart3 size={13} />
              Action Queue
            </div>

            <h2 className="font-display text-lg font-semibold mt-1">
              Top Priority Incidents
            </h2>

            <p
              className="text-xs mt-1"
              style={{ color: "var(--muted-2)" }}
            >
              Ranked by CityPulse priority score
            </p>
          </div>

          <div
            className="text-[10px] rounded-full px-3 py-1.5 border w-fit"
            style={{
              color: "var(--gold)",
              borderColor: "rgba(245,185,66,0.15)",
              background: "rgba(245,185,66,0.04)",
            }}
          >
            Top {incidents.length} incidents
          </div>
        </div>

        <section
          className="mt-4 rounded-[26px] border overflow-hidden"
          style={{
            borderColor: "rgba(245,185,66,0.12)",
            background: "rgba(10,10,10,0.88)",
          }}
        >
          {incidents.length === 0 && (
            <div
              className="py-12 text-center text-sm"
              style={{ color: "var(--muted)" }}
            >
              No civic incidents available.
            </div>
          )}

          {incidents.map((inc, i) => (
            <Link
              key={inc.id}
              to={`/incidents/${inc.id}`}
              className="focus-ring group flex items-center gap-3 sm:gap-4 px-4 sm:px-5 py-4 transition-all duration-200"
              style={{
                background:
                  i % 2 === 0
                    ? "rgba(255,255,255,0.012)"
                    : "rgba(245,185,66,0.012)",
                borderTop:
                  i > 0
                    ? "1px solid rgba(245,185,66,0.08)"
                    : "none",
              }}
            >
              <div
                className="font-mono text-[10px] w-7 shrink-0"
                style={{ color: "var(--muted-2)" }}
              >
                {String(i + 1).padStart(2, "0")}
              </div>

              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
                style={{
                  background:
                    "linear-gradient(145deg, rgba(215,25,32,0.08), rgba(245,185,66,0.04))",
                  border:
                    "1px solid rgba(245,185,66,0.10)",
                }}
              >
                {CATEGORY_ICONS[inc.category] || "⚠️"}
              </div>

              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold truncate">
                  {inc.category}
                </div>

                <div
                  className="flex items-center gap-2 text-[10px] mt-1 truncate"
                  style={{ color: "var(--muted-2)" }}
                >
                  <MapPin size={11} />
                  <span className="truncate">
                    {inc.location?.address || "Location unavailable"}
                  </span>

                  <span>•</span>

                  <Users size={11} />

                  <span>
                    {inc.supportCount || 0} reports
                  </span>
                </div>
              </div>

              <div className="hidden md:block">
                <StatusBadge status={inc.status} />
              </div>

              <div className="hidden sm:block">
                <PriorityBadge
                  level={inc.priorityLabel}
                  score={inc.priorityScore}
                  size="sm"
                />
              </div>

              <ArrowUpRight
                size={16}
                className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                style={{ color: "var(--gold)" }}
              />
            </Link>
          ))}
        </section>

        {/* FOOTER STRIP */}
        <section
          className="mt-5 rounded-2xl border px-4 py-3 flex items-center justify-between gap-4"
          style={{
            background:
              "linear-gradient(90deg, rgba(215,25,32,0.05), rgba(245,185,66,0.025))",
            borderColor: "rgba(245,185,66,0.10)",
          }}
        >
          <div className="flex items-center gap-2">
            <Activity
              size={14}
              style={{ color: "var(--red-bright)" }}
            />

            <span
              className="text-[10px] uppercase tracking-wider"
              style={{ color: "var(--muted-2)" }}
            >
              CityPulse Civic Intelligence Active
            </span>
          </div>

          <span
            className="text-[10px]"
            style={{ color: "var(--gold)" }}
          >
            மக்கள் சேவை
          </span>
        </section>
      </div>
    </div>
  );
}