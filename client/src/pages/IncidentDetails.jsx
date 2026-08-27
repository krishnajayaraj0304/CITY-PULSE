import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { incidentsApi, CATEGORY_ICONS } from "../services/api";
import { useAuth } from "../context/AuthContext";
import PriorityBadge from "../components/PriorityBadge";
import StatusBadge from "../components/StatusBadge";
import MapView from "../components/MapView";
import {
  Users,
  ArrowLeft,
  HeartHandshake,
  ShieldCheck,
  Loader2,
  MapPin,
  FileText,
  Activity,
  Clock3,
  CheckCircle2,
} from "lucide-react";

export default function IncidentDetails() {
  const { id } = useParams();
  const { user } = useAuth();

  const [incident, setIncident] = useState(null);
  const [reports, setReports] = useState([]);
  const [supporting, setSupporting] = useState(false);
  const [supported, setSupported] = useState(false);

  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [statusError, setStatusError] = useState("");
  const [statusSuccess, setStatusSuccess] = useState("");

  const role = String(
    user?.role ||
      user?.user?.role ||
      user?.accountType ||
      user?.type ||
      ""
  ).toLowerCase();

  const isAdmin =
    role === "admin" ||
    user?.isAdmin === true ||
    user?.user?.isAdmin === true;

  function load() {
    incidentsApi
      .getById(id)
      .then((res) => {
        setIncident(res.data.incident);
        setReports(res.data.reports || []);
      })
      .catch((error) => {
        console.error("Failed to load incident:", error);
      });
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function handleSupport() {
    if (supporting || supported) return;

    setSupporting(true);

    try {
      const res = await incidentsApi.support(id);

      if (res.data.incident) {
        setIncident(res.data.incident);
      }

      setSupported(true);
    } catch (error) {
      console.error("Support failed:", error);
    } finally {
      setSupporting(false);
    }
  }

  async function handleStatusChange(newStatus) {
    if (!isAdmin || updatingStatus) return;

    setUpdatingStatus(true);
    setStatusError("");
    setStatusSuccess("");

    try {
      const res = await incidentsApi.updateStatus(id, {
        status: newStatus,
      });

      if (res.data.incident) {
        setIncident(res.data.incident);
      } else {
        setIncident((current) => ({
          ...current,
          status: newStatus,
        }));
      }

      const readableStatus =
        newStatus === "UNDER_REVIEW"
          ? "Under Review"
          : newStatus === "IN_PROGRESS"
          ? "In Progress"
          : newStatus === "RESOLVED"
          ? "Resolved"
          : newStatus;

      setStatusSuccess(`Status changed to ${readableStatus}`);

      setTimeout(() => {
        setStatusSuccess("");
      }, 2500);
    } catch (error) {
      console.error("Status update failed:", error);

      setStatusError(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Unable to update incident status."
      );
    } finally {
      setUpdatingStatus(false);
    }
  }

  if (!incident) {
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
          <Loader2 size={16} className="animate-spin" />
          Loading civic case…
        </div>
      </div>
    );
  }

  const latitude = Number(incident.location?.latitude);
  const longitude = Number(incident.location?.longitude);

  const hasValidLocation =
    Number.isFinite(latitude) &&
    Number.isFinite(longitude);

  const currentStatus = String(incident.status || "").toUpperCase();

  return (
    <div
      className="min-h-screen pb-24"
      style={{
        background:
          "radial-gradient(circle at 85% 5%, rgba(215,25,32,0.14), transparent 30%), radial-gradient(circle at 10% 30%, rgba(245,185,66,0.07), transparent 28%), linear-gradient(145deg, #070707, #100906 58%, #080808)",
      }}
    >
      <div className="max-w-4xl mx-auto px-5 pt-6">
        <Link
          to={isAdmin ? "/admin" : "/"}
          className="focus-ring inline-flex items-center gap-2 text-xs font-semibold px-3 py-2 rounded-xl border mb-5"
          style={{
            color: "var(--muted)",
            borderColor: "rgba(245,185,66,0.12)",
            background: "rgba(255,255,255,0.02)",
          }}
        >
          <ArrowLeft size={14} />
          {isAdmin ? "Back to Admin Dashboard" : "Back to Home"}
        </Link>

        {/* CASE HEADER */}
        <section
          className="rounded-[28px] border p-5 sm:p-7 relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, rgba(38,16,13,0.96), rgba(12,12,12,0.98) 70%)",
            borderColor: "rgba(215,25,32,0.22)",
            boxShadow:
              "0 25px 65px rgba(0,0,0,0.38), 0 0 35px rgba(215,25,32,0.08)",
          }}
        >
          <div
            className="absolute -right-14 -top-20 w-64 h-64 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(215,25,32,0.26), transparent 70%)",
              filter: "blur(14px)",
            }}
          />

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
            <div className="flex items-center gap-4">
              <div
                className="w-16 h-16 rounded-[22px] flex items-center justify-center text-3xl shrink-0"
                style={{
                  background:
                    "linear-gradient(145deg, rgba(245,185,66,0.10), rgba(215,25,32,0.08))",
                  border: "1px solid rgba(245,185,66,0.17)",
                }}
              >
                {CATEGORY_ICONS[incident.category] || "⚠️"}
              </div>

              <div>
                <div
                  className="text-[10px] uppercase tracking-[0.18em] font-semibold"
                  style={{ color: "var(--gold)" }}
                >
                  Civic Case File
                </div>

                <h1 className="font-display text-2xl sm:text-3xl font-semibold mt-1">
                  {incident.category}
                </h1>

                <div className="mt-2">
                  <StatusBadge status={incident.status} />
                </div>
              </div>
            </div>

            <div
              className="rounded-2xl border px-4 py-3"
              style={{
                background: "rgba(255,255,255,0.02)",
                borderColor: "rgba(245,185,66,0.12)",
              }}
            >
              <div
                className="text-[10px] uppercase tracking-wider"
                style={{ color: "var(--muted-2)" }}
              >
                Case ID
              </div>

              <div
                className="font-mono text-xs mt-1"
                style={{ color: "var(--gold)" }}
              >
                {incident.id?.slice(0, 8).toUpperCase()}
              </div>
            </div>
          </div>

          <div className="city-pulse-line mt-6" />
        </section>

        {/* QUICK STATS */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
          <div
            className="rounded-2xl border p-4"
            style={{
              background: "rgba(16,16,16,0.92)",
              borderColor: "rgba(245,185,66,0.11)",
            }}
          >
            <Activity size={15} style={{ color: "var(--red-bright)" }} />

            <div
              className="text-[10px] uppercase tracking-wide mt-3"
              style={{ color: "var(--muted-2)" }}
            >
              Priority
            </div>

            <div className="mt-2">
              <PriorityBadge
                level={incident.priorityLabel}
                score={incident.priorityScore}
              />
            </div>
          </div>

          <div
            className="rounded-2xl border p-4"
            style={{
              background: "rgba(16,16,16,0.92)",
              borderColor: "rgba(245,185,66,0.11)",
            }}
          >
            <Users size={15} style={{ color: "var(--gold)" }} />

            <div
              className="text-[10px] uppercase tracking-wide mt-3"
              style={{ color: "var(--muted-2)" }}
            >
              Citizens
            </div>

            <div className="font-mono text-xl font-semibold mt-1">
              {incident.supportCount || 0}
            </div>
          </div>

          <div
            className="rounded-2xl border p-4"
            style={{
              background: "rgba(16,16,16,0.92)",
              borderColor: "rgba(245,185,66,0.11)",
            }}
          >
            <FileText size={15} style={{ color: "var(--gold)" }} />

            <div
              className="text-[10px] uppercase tracking-wide mt-3"
              style={{ color: "var(--muted-2)" }}
            >
              Reports
            </div>

            <div className="font-mono text-xl font-semibold mt-1">
              {reports.length}
            </div>
          </div>

          <div
            className="rounded-2xl border p-4"
            style={{
              background: "rgba(16,16,16,0.92)",
              borderColor: "rgba(245,185,66,0.11)",
            }}
          >
            <Clock3 size={15} style={{ color: "var(--red-bright)" }} />

            <div
              className="text-[10px] uppercase tracking-wide mt-3"
              style={{ color: "var(--muted-2)" }}
            >
              Status
            </div>

            <div className="text-xs font-semibold mt-2">
              {currentStatus.replaceAll("_", " ")}
            </div>
          </div>
        </section>

        {/* CASE DETAILS */}
        <section
          className="mt-4 rounded-[24px] border p-5"
          style={{
            background:
              "linear-gradient(145deg, rgba(22,17,14,0.94), rgba(10,10,10,0.96))",
            borderColor: "rgba(245,185,66,0.12)",
          }}
        >
          <div className="flex items-center gap-2">
            <MapPin size={16} style={{ color: "var(--gold)" }} />

            <h2 className="font-display text-sm font-semibold">
              Incident Location
            </h2>
          </div>

          <div className="text-sm mt-3">
            {incident.location?.address || "Location unavailable"}
          </div>

          <div className="city-pulse-line my-4 opacity-50" />

          <div
            className="text-[10px] uppercase tracking-wider"
            style={{ color: "var(--muted-2)" }}
          >
            Citizen Description
          </div>

          <p
            className="text-sm mt-2 leading-relaxed"
            style={{ color: "var(--muted)" }}
          >
            {incident.description || "No description provided."}
          </p>
        </section>

        {/* MAP */}
        {hasValidLocation && (
          <section
            className="mt-4 rounded-[24px] border p-3 overflow-hidden"
            style={{
              background: "rgba(10,10,10,0.94)",
              borderColor: "rgba(215,25,32,0.16)",
            }}
          >
            <div className="flex items-center justify-between px-2 py-2 mb-2">
              <div>
                <div
                  className="text-[10px] uppercase tracking-wider"
                  style={{ color: "var(--gold)" }}
                >
                  Geo Intelligence
                </div>

                <div className="font-display text-sm font-semibold mt-1">
                  Incident Map
                </div>
              </div>

              <MapPin size={18} style={{ color: "var(--red-bright)" }} />
            </div>

            <MapView
              points={[
                {
                  id: incident.id,
                  latitude,
                  longitude,
                  risk: incident.priorityLabel,
                  label: incident.category,
                  weight: incident.supportCount || 1,
                },
              ]}
              center={[latitude, longitude]}
              zoom={15}
              height={240}
            />
          </section>
        )}

        {/* ADMIN CONTROL */}
        {isAdmin && (
          <section
            className="mt-5 rounded-[26px] border p-5"
            style={{
              background:
                "linear-gradient(145deg, rgba(29,16,14,0.95), rgba(10,10,10,0.97))",
              borderColor: "rgba(215,25,32,0.20)",
              boxShadow: "0 18px 45px rgba(0,0,0,0.28)",
            }}
          >
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{
                  background: "rgba(215,25,32,0.08)",
                  border: "1px solid rgba(215,25,32,0.18)",
                }}
              >
                <ShieldCheck
                  size={19}
                  style={{ color: "var(--red-bright)" }}
                />
              </div>

              <div>
                <div
                  className="text-[10px] uppercase tracking-[0.16em]"
                  style={{ color: "var(--gold)" }}
                >
                  Authority Access
                </div>

                <h2 className="font-display text-base font-semibold mt-1">
                  Incident Control
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                onClick={() =>
                  handleStatusChange("UNDER_REVIEW")
                }
                disabled={
                  updatingStatus ||
                  currentStatus === "UNDER_REVIEW"
                }
                className="focus-ring rounded-xl px-3 py-3 text-xs font-semibold border disabled:opacity-50"
                style={{
                  borderColor: "rgba(245,185,66,0.35)",
                  color: "var(--gold)",
                  background:
                    currentStatus === "UNDER_REVIEW"
                      ? "rgba(245,185,66,0.09)"
                      : "rgba(255,255,255,0.01)",
                }}
              >
                Under Review
              </button>

              <button
                onClick={() =>
                  handleStatusChange("IN_PROGRESS")
                }
                disabled={
                  updatingStatus ||
                  currentStatus === "IN_PROGRESS"
                }
                className="focus-ring rounded-xl px-3 py-3 text-xs font-semibold border disabled:opacity-50"
                style={{
                  borderColor: "rgba(215,25,32,0.35)",
                  color: "#FF777B",
                  background:
                    currentStatus === "IN_PROGRESS"
                      ? "rgba(215,25,32,0.10)"
                      : "rgba(255,255,255,0.01)",
                }}
              >
                In Progress
              </button>

              <button
                onClick={() =>
                  handleStatusChange("RESOLVED")
                }
                disabled={
                  updatingStatus ||
                  currentStatus === "RESOLVED"
                }
                className="focus-ring rounded-xl px-3 py-3 text-xs font-semibold border disabled:opacity-50"
                style={{
                  borderColor: "rgba(91,200,120,0.35)",
                  color: "var(--green)",
                  background:
                    currentStatus === "RESOLVED"
                      ? "rgba(91,200,120,0.10)"
                      : "rgba(255,255,255,0.01)",
                }}
              >
                Resolved
              </button>
            </div>

            {updatingStatus && (
              <div
                className="flex items-center justify-center gap-2 text-xs mt-4"
                style={{ color: "var(--muted)" }}
              >
                <Loader2 size={14} className="animate-spin" />
                Updating case status…
              </div>
            )}

            {statusSuccess && (
              <div
                className="text-xs text-center mt-4 flex items-center justify-center gap-2"
                style={{ color: "var(--green)" }}
              >
                <CheckCircle2 size={14} />
                {statusSuccess}
              </div>
            )}

            {statusError && (
              <div
                className="text-xs text-center mt-4"
                style={{ color: "#FF7A7E" }}
              >
                {statusError}
              </div>
            )}
          </section>
        )}

        {/* CITIZEN SUPPORT */}
        {!isAdmin && (
          <section className="mt-5">
            <button
              onClick={handleSupport}
              disabled={supporting || supported}
              className="focus-ring w-full flex items-center justify-center gap-2 py-4 rounded-2xl font-semibold text-sm disabled:opacity-60"
              style={{
                background: supported
                  ? "linear-gradient(145deg, rgba(245,185,66,0.08), rgba(15,15,15,0.96))"
                  : "linear-gradient(135deg, #A80F14, #D71920)",

                color: supported
                  ? "var(--gold)"
                  : "#FFFFFF",

                border: supported
                  ? "1px solid rgba(245,185,66,0.18)"
                  : "1px solid rgba(255,130,130,0.20)",
              }}
            >
              <HeartHandshake size={18} />

              {supported
                ? "Your Voice Added"
                : supporting
                ? "Adding your support…"
                : "Support This Civic Issue"}
            </button>

            <p
              className="text-[11px] mt-3 text-center leading-relaxed"
              style={{ color: "var(--muted-2)" }}
            >
              Support an existing incident instead of creating a duplicate.
              Every citizen voice strengthens the issue priority.
            </p>
          </section>
        )}

        {/* REPORTS TIMELINE */}
        {reports.length > 0 && (
          <section className="mt-8">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div>
                <div
                  className="text-[10px] uppercase tracking-[0.16em]"
                  style={{ color: "var(--gold)" }}
                >
                  Evidence Trail
                </div>

                <h2 className="font-display text-base font-semibold mt-1">
                  Reports in this Incident
                </h2>
              </div>

              <span
                className="font-mono text-xs rounded-full px-3 py-1.5 border"
                style={{
                  color: "var(--gold)",
                  borderColor: "rgba(245,185,66,0.15)",
                  background: "rgba(245,185,66,0.04)",
                }}
              >
                {reports.length}
              </span>
            </div>

            <div className="flex flex-col gap-3">
              {reports.map((r, index) => (
                <div
                  key={r.id}
                  className="rounded-2xl border p-4 relative"
                  style={{
                    background:
                      "linear-gradient(145deg, rgba(19,16,14,0.94), rgba(10,10,10,0.96))",
                    borderColor: "rgba(245,185,66,0.10)",
                  }}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="w-8 h-8 rounded-xl flex items-center justify-center text-[10px] font-mono shrink-0"
                      style={{
                        background: "rgba(215,25,32,0.08)",
                        color: "var(--red-bright)",
                        border: "1px solid rgba(215,25,32,0.15)",
                      }}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <div className="min-w-0">
                      <div className="text-sm leading-relaxed">
                        “{r.description}”
                      </div>

                      <div
                        className="text-[10px] mt-2"
                        style={{ color: "var(--muted-2)" }}
                      >
                        {r.createdAt
                          ? new Date(r.createdAt).toLocaleDateString()
                          : ""}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <div
          className="mt-8 text-center text-[10px] tracking-wider"
          style={{ color: "var(--muted-2)" }}
        >
          CITYPULSE • மக்கள் • புகார் • நடவடிக்கை • மாற்றம்
        </div>
      </div>
    </div>
  );
}