import { useEffect, useMemo, useState } from "react";
import { adminApi } from "../services/api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  Cell,
} from "recharts";
import {
  Activity,
  AreaChart,
  BarChart3,
  Clock3,
  MapPin,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";

const COLORS = [
  "#D71920",
  "#F5B942",
  "#FF5A5F",
  "#C98A21",
  "#B87333",
  "#E7C67C",
  "#8D5A23",
];

function StatBlock({
  label,
  value,
  sub,
  icon: Icon,
  accent,
}) {
  return (
    <div
      className="rounded-[22px] border p-4 sm:p-5 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(145deg, rgba(22,17,14,0.96), rgba(10,10,10,0.97))",
        borderColor: `${accent}22`,
        boxShadow:
          "0 14px 34px rgba(0,0,0,0.22)",
      }}
    >
      <div
        className="absolute -right-8 -top-8 w-24 h-24 rounded-full"
        style={{
          background: `radial-gradient(circle, ${accent}18, transparent 70%)`,
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-3">
          <div
            className="text-[10px] uppercase tracking-[0.14em]"
            style={{
              color: "var(--muted-2)",
            }}
          >
            {label}
          </div>

          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center"
            style={{
              background: `${accent}12`,
              border: `1px solid ${accent}22`,
            }}
          >
            <Icon
              size={15}
              style={{
                color: accent,
              }}
            />
          </div>
        </div>

        <div
          className="font-mono text-xl sm:text-2xl font-semibold mt-3 truncate"
          style={{
            color: accent,
          }}
        >
          {value}
        </div>

        {sub && (
          <div
            className="text-[10px] mt-2"
            style={{
              color: "var(--muted-2)",
            }}
          >
            {sub}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Analytics() {
  const [data, setData] = useState(null);

  useEffect(() => {
    adminApi
      .analytics()
      .then((res) => setData(res.data))
      .catch((error) => {
        console.error(
          "Failed to load analytics:",
          error
        );
      });
  }, []);

  const sortedMonthlyIncidents = useMemo(() => {
    if (!data) return [];

    return [...(data.monthlyIncidents || [])].sort(
      (a, b) => {
        const parseMonth = (value) => {
          if (!value) return 0;

          const [monthText, yearText] =
            value.split(" ");

          const monthMap = {
            Jan: 0,
            Feb: 1,
            Mar: 2,
            Apr: 3,
            May: 4,
            Jun: 5,
            Jul: 6,
            Aug: 7,
            Sep: 8,
            Oct: 9,
            Nov: 10,
            Dec: 11,
          };

          const month =
            monthMap[monthText] ?? 0;

          let year =
            Number(yearText) || new Date().getFullYear();

          if (year < 100) {
            year += 2000;
          }

          return new Date(
            year,
            month,
            1
          ).getTime();
        };

        return (
          parseMonth(a.month) -
          parseMonth(b.month)
        );
      }
    );
  }, [data]);

  const trendInsight = useMemo(() => {
    if (
      sortedMonthlyIncidents.length < 2
    ) {
      return {
        text: "Insufficient trend data",
        change: 0,
      };
    }

    const last =
      Number(
        sortedMonthlyIncidents[
          sortedMonthlyIncidents.length - 1
        ]?.count || 0
      );

    const previous =
      Number(
        sortedMonthlyIncidents[
          sortedMonthlyIncidents.length - 2
        ]?.count || 0
      );

    if (previous === 0) {
      return {
        text:
          last > 0
            ? "New incident activity detected"
            : "No change",
        change: 0,
      };
    }

    const change = Math.round(
      ((last - previous) / previous) * 100
    );

    return {
      text:
        change > 0
          ? `${change}% increase from previous month`
          : change < 0
          ? `${Math.abs(change)}% decrease from previous month`
          : "No change from previous month",
      change,
    };
  }, [sortedMonthlyIncidents]);

  if (!data) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{
          background:
            "linear-gradient(145deg, #070707, #100806 60%, #080808)",
        }}
      >
        <div
          className="flex items-center gap-2 text-sm"
          style={{
            color: "var(--muted)",
          }}
        >
          <Activity
            size={16}
            style={{
              color:
                "var(--red-bright)",
            }}
          />

          Loading civic analytics…
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen overflow-x-hidden"
      style={{
        background:
          "radial-gradient(circle at 12% 0%, rgba(215,25,32,0.15), transparent 28%), radial-gradient(circle at 92% 25%, rgba(245,185,66,0.08), transparent 28%), linear-gradient(145deg, #070707, #100906 55%, #080808)",
      }}
    >
      <div className="p-5 sm:p-6 w-full max-w-7xl mx-auto">
        {/* HERO */}
        <section
          className="rounded-[30px] border p-5 sm:p-7 relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, rgba(38,16,13,0.97), rgba(11,11,11,0.98) 65%)",
            borderColor:
              "rgba(215,25,32,0.22)",
            boxShadow:
              "0 26px 72px rgba(0,0,0,0.40), 0 0 40px rgba(215,25,32,0.08)",
          }}
        >
          <div
            className="absolute -right-16 -top-20 w-72 h-72 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(215,25,32,0.28), transparent 70%)",
              filter: "blur(16px)",
            }}
          />

          <div
            className="absolute -left-16 bottom-[-120px] w-80 h-80 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(245,185,66,0.10), transparent 70%)",
              filter: "blur(18px)",
            }}
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <div
                className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 border text-[10px] uppercase tracking-[0.18em] font-semibold"
                style={{
                  color: "var(--gold)",
                  background:
                    "rgba(245,185,66,0.05)",
                  borderColor:
                    "rgba(245,185,66,0.16)",
                }}
              >
                <BarChart3 size={13} />
                Civic Performance Observatory
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-semibold mt-4">
                City Analytics
              </h1>

              <p
                className="text-sm sm:text-base mt-2 max-w-2xl leading-relaxed"
                style={{
                  color:
                    "var(--muted)",
                }}
              >
                Measure civic issue patterns,
                resolution performance and city-wide
                trends to support faster, smarter
                decisions.
              </p>

              <div className="city-pulse-line mt-5 max-w-2xl" />

              <div
                className="text-xs mt-4"
                style={{
                  color:
                    "var(--gold)",
                }}
              >
                தரவு • செயல்திறன் • முன்னேற்றம் • தீர்வு
              </div>
            </div>

            <div
              className="rounded-2xl border px-4 py-3 min-w-[225px]"
              style={{
                background:
                  "rgba(255,255,255,0.02)",
                borderColor:
                  "rgba(245,185,66,0.12)",
              }}
            >
              <div
                className="text-[10px] uppercase tracking-[0.16em]"
                style={{
                  color:
                    "var(--muted-2)",
                }}
              >
                Latest Trend
              </div>

              <div className="flex items-center gap-2 mt-2">
                <TrendingUp
                  size={16}
                  style={{
                    color:
                      trendInsight.change > 0
                        ? "var(--red-bright)"
                        : "var(--gold)",
                  }}
                />

                <span className="text-xs font-semibold">
                  {trendInsight.text}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* KPI CARDS */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
          <StatBlock
            label="Most Problematic Area"
            value={
              data.mostProblematicArea ||
              "No data"
            }
            sub="Highest civic incident concentration"
            icon={MapPin}
            accent="#F5B942"
          />

          <StatBlock
            label="Most Frequent Issue"
            value={
              data.mostFrequentIssue ||
              "No data"
            }
            sub="Most reported civic category"
            icon={Target}
            accent="#FF4B50"
          />

          <StatBlock
            label="Avg Resolution Time"
            value={`${data.avgResolutionHours ?? 0}h`}
            sub="Average time to resolve incidents"
            icon={Clock3}
            accent="#D7834B"
          />

          <StatBlock
            label="Resolution Rate"
            value={`${data.resolutionPercentage ?? 0}%`}
            sub="Share of incidents successfully resolved"
            icon={ShieldCheck}
            accent="#E7C67C"
          />
        </section>

        {/* CATEGORY DISTRIBUTION */}
        <section
          className="rounded-[28px] border p-4 sm:p-6 mt-6 relative overflow-hidden"
          style={{
            background:
              "linear-gradient(145deg, rgba(24,17,14,0.95), rgba(10,10,10,0.98))",
            borderColor:
              "rgba(245,185,66,0.12)",
            boxShadow:
              "0 20px 55px rgba(0,0,0,0.28)",
          }}
        >
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-5">
            <div>
              <div
                className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em]"
                style={{
                  color:
                    "var(--gold)",
                }}
              >
                <AreaChart size={13} />
                Issue Composition
              </div>

              <h2 className="font-display text-lg font-semibold mt-1">
                Category Distribution
              </h2>

              <p
                className="text-xs mt-1"
                style={{
                  color:
                    "var(--muted-2)",
                }}
              >
                Which types of civic problems dominate
                the city network.
              </p>
            </div>

            <div
              className="text-[10px] rounded-full px-3 py-1.5 border w-fit"
              style={{
                color:
                  "var(--gold)",
                background:
                  "rgba(245,185,66,0.035)",
                borderColor:
                  "rgba(245,185,66,0.13)",
              }}
            >
              {(data.categoryDistribution || [])
                .length}{" "}
              categories
            </div>
          </div>

          {(data.categoryDistribution || [])
            .length === 0 ? (
            <div
              className="py-14 text-center text-sm"
              style={{
                color:
                  "var(--muted)",
              }}
            >
              No category data available.
            </div>
          ) : (
            <ResponsiveContainer
              width="100%"
              height={300}
            >
              <BarChart
                data={
                  data.categoryDistribution
                }
                layout="vertical"
                margin={{
                  top: 5,
                  right: 20,
                  bottom: 5,
                  left: 15,
                }}
              >
                <CartesianGrid
                  stroke="rgba(245,185,66,0.06)"
                  strokeDasharray="3 3"
                  horizontal={false}
                />

                <XAxis
                  type="number"
                  allowDecimals={false}
                  tick={{
                    fill: "#9F8F7A",
                    fontSize: 11,
                  }}
                  axisLine={{
                    stroke:
                      "rgba(245,185,66,0.10)",
                  }}
                  tickLine={false}
                />

                <YAxis
                  dataKey="category"
                  type="category"
                  width={125}
                  tick={{
                    fill: "#EDE2D1",
                    fontSize: 11,
                  }}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip
                  cursor={{
                    fill:
                      "rgba(245,185,66,0.025)",
                  }}
                  contentStyle={{
                    background: "#13100E",
                    border:
                      "1px solid rgba(245,185,66,0.16)",
                    borderRadius: 12,
                    fontSize: 12,
                    color: "#FFF7EA",
                    boxShadow:
                      "0 15px 35px rgba(0,0,0,0.35)",
                  }}
                  labelStyle={{
                    color: "#F5B942",
                    marginBottom: 4,
                  }}
                />

                <Bar
                  dataKey="count"
                  radius={[0, 8, 8, 0]}
                  barSize={22}
                >
                  {(data.categoryDistribution || []).map(
                    (_, i) => (
                      <Cell
                        key={i}
                        fill={
                          COLORS[
                            i %
                              COLORS.length
                          ]
                        }
                      />
                    )
                  )}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </section>

        {/* MONTHLY TREND */}
        <section
          className="rounded-[28px] border p-4 sm:p-6 mt-5 relative overflow-hidden"
          style={{
            background:
              "linear-gradient(145deg, rgba(20,15,13,0.96), rgba(9,9,9,0.98))",
            borderColor:
              "rgba(215,25,32,0.15)",
            boxShadow:
              "0 20px 55px rgba(0,0,0,0.28)",
          }}
        >
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-5">
            <div>
              <div
                className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em]"
                style={{
                  color:
                    "var(--red-bright)",
                }}
              >
                <TrendingUp size={13} />
                Time Series Intelligence
              </div>

              <h2 className="font-display text-lg font-semibold mt-1">
                Monthly Incident Trend
              </h2>

              <p
                className="text-xs mt-1"
                style={{
                  color:
                    "var(--muted-2)",
                }}
              >
                Track how civic incident volume changes
                over time.
              </p>
            </div>

            <div
              className="text-[10px] rounded-full px-3 py-1.5 border w-fit"
              style={{
                color:
                  trendInsight.change > 0
                    ? "#FF6B70"
                    : "var(--gold)",

                background:
                  trendInsight.change > 0
                    ? "rgba(215,25,32,0.04)"
                    : "rgba(245,185,66,0.035)",

                borderColor:
                  trendInsight.change > 0
                    ? "rgba(215,25,32,0.14)"
                    : "rgba(245,185,66,0.13)",
              }}
            >
              {trendInsight.text}
            </div>
          </div>

          {sortedMonthlyIncidents.length ===
          0 ? (
            <div
              className="py-14 text-center text-sm"
              style={{
                color:
                  "var(--muted)",
              }}
            >
              No monthly trend data available.
            </div>
          ) : (
            <ResponsiveContainer
              width="100%"
              height={280}
            >
              <LineChart
                data={sortedMonthlyIncidents}
                margin={{
                  top: 10,
                  right: 15,
                  left: 0,
                  bottom: 5,
                }}
              >
                <CartesianGrid
                  stroke="rgba(245,185,66,0.06)"
                  strokeDasharray="3 3"
                  vertical={false}
                />

                <XAxis
                  dataKey="month"
                  tick={{
                    fill: "#9F8F7A",
                    fontSize: 11,
                  }}
                  axisLine={{
                    stroke:
                      "rgba(245,185,66,0.10)",
                  }}
                  tickLine={false}
                />

                <YAxis
                  allowDecimals={false}
                  tick={{
                    fill: "#9F8F7A",
                    fontSize: 11,
                  }}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip
                  contentStyle={{
                    background: "#13100E",
                    border:
                      "1px solid rgba(215,25,32,0.18)",
                    borderRadius: 12,
                    fontSize: 12,
                    color: "#FFF7EA",
                    boxShadow:
                      "0 15px 35px rgba(0,0,0,0.35)",
                  }}
                  labelStyle={{
                    color: "#F5B942",
                    marginBottom: 4,
                  }}
                />

                <Line
                  type="monotone"
                  dataKey="count"
                  stroke="#D71920"
                  strokeWidth={3}
                  activeDot={{
                    r: 6,
                    fill: "#F5B942",
                    stroke: "#D71920",
                    strokeWidth: 2,
                  }}
                  dot={{
                    fill: "#F5B942",
                    stroke: "#D71920",
                    strokeWidth: 2,
                    r: 4,
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </section>

        {/* PERFORMANCE FOOTER */}
        <section
          className="mt-5 rounded-[22px] border px-4 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
          style={{
            background:
              "linear-gradient(90deg, rgba(215,25,32,0.05), rgba(245,185,66,0.025))",
            borderColor:
              "rgba(245,185,66,0.10)",
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{
                background:
                  "rgba(215,25,32,0.07)",
                border:
                  "1px solid rgba(215,25,32,0.13)",
              }}
            >
              <Sparkles
                size={16}
                style={{
                  color:
                    "var(--red-bright)",
                }}
              />
            </div>

            <div>
              <div
                className="text-[10px] uppercase tracking-[0.14em]"
                style={{
                  color:
                    "var(--muted-2)",
                }}
              >
                CityPulse Insight
              </div>

              <div className="text-xs sm:text-sm font-medium mt-1">
                Data converts citizen reports into
                measurable city performance.
              </div>
            </div>
          </div>

          <div
            className="text-[10px] tracking-wider"
            style={{
              color:
                "var(--gold)",
            }}
          >
            தரவு → நடவடிக்கை → மாற்றம்
          </div>
        </section>
      </div>
    </div>
  );
}