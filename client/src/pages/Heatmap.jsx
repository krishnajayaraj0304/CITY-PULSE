import { useEffect, useMemo, useState } from "react";
import { adminApi } from "../services/api";
import MapView from "../components/MapView";
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Flame,
  MapPinned,
  Radar,
  ShieldAlert,
  Sparkles,
} from "lucide-react";

export default function Heatmap() {
  const [hotspots, setHotspots] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    adminApi
      .hotspots()
      .then((res) =>
        setHotspots(res.data.hotspots || [])
      )
      .catch((error) => {
        console.error("Failed to load hotspots:", error);
        setHotspots([]);
      });
  }, []);

  const points = hotspots.map((h, i) => ({
    id: i,
    latitude: h.latitude,
    longitude: h.longitude,
    risk: h.riskLevel,
    label: h.address,
    sublabel: `${h.totalIncidents} incident(s) · ${h.riskLevel}`,
    weight: h.totalIncidents,
    raw: h,
  }));

  const totals = useMemo(() => {
    return hotspots.reduce(
      (acc, item) => {
        acc.incidents += Number(item.totalIncidents || 0);

        const risk = String(
          item.riskLevel || ""
        ).toUpperCase();

        if (risk === "CRITICAL") acc.critical += 1;
        if (risk === "HIGH") acc.high += 1;

        return acc;
      },
      {
        incidents: 0,
        critical: 0,
        high: 0,
      }
    );
  }, [hotspots]);

  const highestRisk = useMemo(() => {
    const order = {
      CRITICAL: 4,
      HIGH: 3,
      MEDIUM: 2,
      LOW: 1,
    };

    return [...hotspots].sort(
      (a, b) =>
        (order[String(b.riskLevel).toUpperCase()] || 0) -
        (order[String(a.riskLevel).toUpperCase()] || 0)
    )[0];
  }, [hotspots]);

  function riskColor(riskLevel) {
    const risk = String(riskLevel || "").toUpperCase();

    if (risk === "CRITICAL") return "#FF3A3F";
    if (risk === "HIGH") return "#F5B942";
    if (risk === "MEDIUM") return "#D7834B";

    return "#C5A56A";
  }

  return (
    <div
      className="min-h-screen"
      style={{
        background:
          "radial-gradient(circle at 50% -5%, rgba(215,25,32,0.17), transparent 28%), radial-gradient(circle at 95% 25%, rgba(245,185,66,0.06), transparent 26%), linear-gradient(145deg, #050505, #0D0807 58%, #070707)",
      }}
    >
      <div className="p-5 sm:p-6 max-w-7xl mx-auto">
        {/* HERO */}
        <section
          className="rounded-[30px] border p-5 sm:p-7 relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, rgba(35,13,12,0.96), rgba(8,8,8,0.99) 72%)",
            borderColor: "rgba(215,25,32,0.22)",
            boxShadow:
              "0 26px 70px rgba(0,0,0,0.40), 0 0 38px rgba(215,25,32,0.08)",
          }}
        >
          <div
            className="absolute -right-20 -top-24 w-72 h-72 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(215,25,32,0.28), transparent 70%)",
              filter: "blur(16px)",
            }}
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <div
                className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] font-semibold"
                style={{
                  background: "rgba(215,25,32,0.08)",
                  borderColor: "rgba(215,25,32,0.20)",
                  color: "#FF777B",
                }}
              >
                <Radar size={13} />
                Geo Intelligence
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-semibold mt-4">
                Civic Heatmap
              </h1>

              <p
                className="text-sm sm:text-base mt-2 max-w-2xl leading-relaxed"
                style={{ color: "var(--muted)" }}
              >
                A live geographic view of where civic incidents
                are clustering, escalating and demanding faster
                authority attention.
              </p>

              <div className="city-pulse-line mt-5 max-w-2xl" />

              <div
                className="text-xs mt-4"
                style={{ color: "var(--gold)" }}
              >
                நகரத்தின் துடிப்பு • இடம் • அபாயம் • நடவடிக்கை
              </div>
            </div>

            <div
              className="rounded-2xl border px-4 py-3 min-w-[220px]"
              style={{
                background: "rgba(255,255,255,0.02)",
                borderColor: "rgba(245,185,66,0.12)",
              }}
            >
              <div
                className="text-[10px] uppercase tracking-[0.16em]"
                style={{ color: "var(--muted-2)" }}
              >
                Highest Risk Zone
              </div>

              <div className="flex items-center gap-2 mt-2">
                <ShieldAlert
                  size={16}
                  style={{
                    color: highestRisk
                      ? riskColor(highestRisk.riskLevel)
                      : "var(--gold)",
                  }}
                />

                <span className="text-xs font-semibold truncate">
                  {highestRisk?.address || "No hotspot data"}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* SUMMARY STRIP */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
          <div
            className="rounded-[22px] border p-4"
            style={{
              background: "rgba(14,14,14,0.94)",
              borderColor: "rgba(245,185,66,0.11)",
            }}
          >
            <MapPinned size={16} style={{ color: "var(--gold)" }} />

            <div
              className="text-[10px] uppercase tracking-wide mt-3"
              style={{ color: "var(--muted-2)" }}
            >
              Hotspots
            </div>

            <div className="font-mono text-2xl font-semibold mt-1">
              {hotspots.length}
            </div>
          </div>

          <div
            className="rounded-[22px] border p-4"
            style={{
              background: "rgba(14,14,14,0.94)",
              borderColor: "rgba(245,185,66,0.11)",
            }}
          >
            <BarChart3 size={16} style={{ color: "var(--gold)" }} />

            <div
              className="text-[10px] uppercase tracking-wide mt-3"
              style={{ color: "var(--muted-2)" }}
            >
              Incidents
            </div>

            <div
              className="font-mono text-2xl font-semibold mt-1"
              style={{ color: "var(--gold)" }}
            >
              {totals.incidents}
            </div>
          </div>

          <div
            className="rounded-[22px] border p-4"
            style={{
              background: "rgba(14,14,14,0.94)",
              borderColor: "rgba(255,58,63,0.14)",
            }}
          >
            <AlertTriangle size={16} style={{ color: "#FF3A3F" }} />

            <div
              className="text-[10px] uppercase tracking-wide mt-3"
              style={{ color: "var(--muted-2)" }}
            >
              Critical Zones
            </div>

            <div
              className="font-mono text-2xl font-semibold mt-1"
              style={{ color: "#FF3A3F" }}
            >
              {totals.critical}
            </div>
          </div>

          <div
            className="rounded-[22px] border p-4"
            style={{
              background: "rgba(14,14,14,0.94)",
              borderColor: "rgba(245,185,66,0.14)",
            }}
          >
            <Flame size={16} style={{ color: "var(--gold)" }} />

            <div
              className="text-[10px] uppercase tracking-wide mt-3"
              style={{ color: "var(--muted-2)" }}
            >
              High Risk
            </div>

            <div
              className="font-mono text-2xl font-semibold mt-1"
              style={{ color: "var(--gold)" }}
            >
              {totals.high}
            </div>
          </div>
        </section>

        {/* MAP PANEL */}
        <section
          className="mt-5 rounded-[28px] border p-3 sm:p-4 overflow-hidden relative"
          style={{
            background:
              "linear-gradient(145deg, rgba(11,11,11,0.98), rgba(16,9,8,0.98))",
            borderColor: "rgba(215,25,32,0.17)",
            boxShadow:
              "0 25px 65px rgba(0,0,0,0.34)",
          }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-2 py-2 mb-2">
            <div>
              <div
                className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em]"
                style={{ color: "var(--gold)" }}
              >
                <Activity size={13} />
                Live Civic Radar
              </div>

              <h2 className="font-display text-base font-semibold mt-1">
                City Risk Distribution
              </h2>
            </div>

            <div
              className="flex items-center gap-2 text-[10px] rounded-full px-3 py-1.5 border w-fit"
              style={{
                background: "rgba(215,25,32,0.04)",
                borderColor: "rgba(215,25,32,0.14)",
                color: "var(--muted)",
              }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{
                  background: "#FF3A3F",
                  boxShadow: "0 0 8px rgba(255,58,63,0.7)",
                }}
              />
              Select a marker for intelligence
            </div>
          </div>

          <div
            className="rounded-[20px] overflow-hidden border"
            style={{
              borderColor: "rgba(245,185,66,0.10)",
            }}
          >
            <MapView
              points={points}
              onMarkerClick={(p) => setSelected(p.raw)}
              height={480}
              zoom={12}
            />
          </div>
        </section>

        {/* SELECTED HOTSPOT */}
        {selected && (
          <section
            className="mt-5 rounded-[28px] border p-5 sm:p-6 relative overflow-hidden"
            style={{
              background:
                "linear-gradient(145deg, rgba(30,16,13,0.96), rgba(10,10,10,0.97))",
              borderColor: `${riskColor(selected.riskLevel)}33`,
              boxShadow: "0 20px 55px rgba(0,0,0,0.30)",
            }}
          >
            <div
              className="absolute -right-12 -top-14 w-44 h-44 rounded-full"
              style={{
                background: `radial-gradient(circle, ${riskColor(
                  selected.riskLevel
                )}18, transparent 70%)`,
              }}
            />

            <div className="relative z-10">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div>
                  <div
                    className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em]"
                    style={{ color: "var(--gold)" }}
                  >
                    <Sparkles size={13} />
                    Hotspot Intelligence
                  </div>

                  <h2 className="font-display text-xl sm:text-2xl font-semibold mt-2">
                    {selected.address}
                  </h2>
                </div>

                <div
                  className="rounded-xl border px-3 py-2 text-xs font-mono font-semibold w-fit"
                  style={{
                    color: riskColor(selected.riskLevel),
                    borderColor: `${riskColor(selected.riskLevel)}44`,
                    background: `${riskColor(selected.riskLevel)}0D`,
                  }}
                >
                  {selected.riskLevel}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-5">
                <div
                  className="rounded-2xl border p-4"
                  style={{
                    background: "rgba(255,255,255,0.015)",
                    borderColor: "rgba(245,185,66,0.10)",
                  }}
                >
                  <div
                    className="text-[10px] uppercase tracking-wide"
                    style={{ color: "var(--muted-2)" }}
                  >
                    Total Incidents
                  </div>

                  <div
                    className="font-mono text-2xl font-semibold mt-2"
                    style={{ color: "var(--gold)" }}
                  >
                    {selected.totalIncidents}
                  </div>
                </div>

                <div
                  className="rounded-2xl border p-4"
                  style={{
                    background: "rgba(255,255,255,0.015)",
                    borderColor: `${riskColor(selected.riskLevel)}22`,
                  }}
                >
                  <div
                    className="text-[10px] uppercase tracking-wide"
                    style={{ color: "var(--muted-2)" }}
                  >
                    Risk Level
                  </div>

                  <div
                    className="font-mono text-lg font-semibold mt-2"
                    style={{
                      color: riskColor(selected.riskLevel),
                    }}
                  >
                    {selected.riskLevel}
                  </div>
                </div>
              </div>

              <div className="city-pulse-line my-5 opacity-60" />

              <div
                className="text-[10px] uppercase tracking-[0.16em]"
                style={{ color: "var(--muted-2)" }}
              >
                Most Common Issues
              </div>

              <div className="flex flex-col gap-2 mt-3">
                {(selected.topCategories || []).map((c, index) => (
                  <div
                    key={`${c.category}-${index}`}
                    className="flex items-center justify-between gap-3 rounded-xl border px-3 py-3"
                    style={{
                      background: "rgba(255,255,255,0.012)",
                      borderColor: "rgba(245,185,66,0.08)",
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-mono"
                        style={{
                          color: "var(--red-bright)",
                          background: "rgba(215,25,32,0.07)",
                        }}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </div>

                      <span className="text-sm">
                        {c.category}
                      </span>
                    </div>

                    <span
                      className="font-mono text-sm font-semibold"
                      style={{ color: "var(--gold)" }}
                    >
                      {c.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {!selected && hotspots.length > 0 && (
          <div
            className="mt-4 text-center text-[10px] tracking-wide"
            style={{ color: "var(--muted-2)" }}
          >
            Select any hotspot marker to reveal detailed civic intelligence.
          </div>
        )}
      </div>
    </div>
  );
}