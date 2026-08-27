import { useEffect, useMemo, useState } from "react";
import { adminApi, CATEGORY_ICONS } from "../services/api";
import {
  Activity,
  BrainCircuit,
  GitMerge,
  Loader2,
  MapPin,
  RefreshCw,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  Waves,
} from "lucide-react";

export default function Intelligence() {
  const [duplicates, setDuplicates] = useState([]);
  const [recurring, setRecurring] = useState([]);
  const [merging, setMerging] = useState(null);
  const [loading, setLoading] = useState(true);

  function load() {
    setLoading(true);

    return Promise.all([
      adminApi.duplicates(),
      adminApi.recurring(),
    ])
      .then(([d, r]) => {
        setDuplicates(d.data.suggestions || []);
        setRecurring(r.data.recurring || []);
      })
      .catch((error) => {
        console.error(
          "Failed to load intelligence data:",
          error
        );

        setDuplicates([]);
        setRecurring([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }

  useEffect(() => {
    load();
  }, []);

  async function handleMerge(a, b) {
    const key = `${a.id}-${b.id}`;

    setMerging(key);

    try {
      await adminApi.merge(a.id, b.id);
      await load();
    } catch (error) {
      console.error("Merge failed:", error);
    } finally {
      setMerging(null);
    }
  }

  const getArea = (incident) =>
    (
      incident?.location?.address ||
      incident?.location?.area ||
      "Unknown location"
    )
      .trim()
      .toLowerCase();

  const cleanedDuplicates = duplicates
    .filter(
      ({ incidentA, incidentB }) =>
        incidentA?.id &&
        incidentB?.id &&
        incidentA.id !== incidentB.id
    )
    .sort(
      (a, b) =>
        (b.similarity || 0) -
        (a.similarity || 0)
    )
    .filter((item, index, arr) => {
      const currentPairKey = [
        item.incidentA.id,
        item.incidentB.id,
      ]
        .sort()
        .join("|");

      const firstPairIndex =
        arr.findIndex((other) => {
          const otherPairKey = [
            other.incidentA.id,
            other.incidentB.id,
          ]
            .sort()
            .join("|");

          return (
            currentPairKey ===
            otherPairKey
          );
        });

      return index === firstPairIndex;
    })
    .filter((item, index, arr) => {
      const currentLocationKey = [
        `${item.incidentA.category}-${getArea(
          item.incidentA
        )}`,
        `${item.incidentB.category}-${getArea(
          item.incidentB
        )}`,
      ]
        .sort()
        .join("|");

      const firstLocationIndex =
        arr.findIndex((other) => {
          const otherLocationKey = [
            `${other.incidentA.category}-${getArea(
              other.incidentA
            )}`,
            `${other.incidentB.category}-${getArea(
              other.incidentB
            )}`,
          ]
            .sort()
            .join("|");

          return (
            currentLocationKey ===
            otherLocationKey
          );
        });

      return index === firstLocationIndex;
    })
    .slice(0, 8);

  const intelligenceStats = useMemo(() => {
    const avgSimilarity =
      cleanedDuplicates.length > 0
        ? Math.round(
            cleanedDuplicates.reduce(
              (sum, item) =>
                sum +
                Number(item.similarity || 0),
              0
            ) /
              cleanedDuplicates.length
          )
        : 0;

    const highestRecurrence =
      recurring.length > 0
        ? Math.max(
            ...recurring.map((r) =>
              Number(r.riskPercent || 0)
            )
          )
        : 0;

    return {
      duplicateGroups:
        cleanedDuplicates.length,
      recurringPatterns:
        recurring.length,
      avgSimilarity,
      highestRecurrence,
    };
  }, [cleanedDuplicates, recurring]);

  function recurrenceColor(value) {
    const risk = Number(value || 0);

    if (risk >= 70) return "#FF3A3F";
    if (risk >= 40) return "#F5B942";

    return "#C5A56A";
  }

  return (
    <div
      className="min-h-screen overflow-x-hidden"
      style={{
        background:
          "radial-gradient(circle at 18% 0%, rgba(245,185,66,0.11), transparent 27%), radial-gradient(circle at 88% 10%, rgba(215,25,32,0.15), transparent 30%), linear-gradient(145deg, #060606, #0D0907 55%, #080808)",
      }}
    >
      <div className="p-5 sm:p-6 max-w-7xl mx-auto">
        {/* HERO */}
        <section
          className="rounded-[30px] border p-5 sm:p-7 relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, rgba(28,21,13,0.97), rgba(13,10,9,0.98) 55%, rgba(25,12,11,0.96))",
            borderColor:
              "rgba(245,185,66,0.18)",
            boxShadow:
              "0 26px 72px rgba(0,0,0,0.42), 0 0 38px rgba(245,185,66,0.05)",
          }}
        >
          <div
            className="absolute -left-20 -top-24 w-72 h-72 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(245,185,66,0.15), transparent 70%)",
              filter: "blur(14px)",
            }}
          />

          <div
            className="absolute -right-24 bottom-[-100px] w-80 h-80 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(215,25,32,0.20), transparent 70%)",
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
                <BrainCircuit size={13} />
                Civic Intelligence Engine
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-semibold mt-4">
                Intelligence Lab
              </h1>

              <p
                className="text-sm sm:text-base mt-2 max-w-2xl leading-relaxed"
                style={{
                  color: "var(--muted)",
                }}
              >
                Detect duplicate complaints,
                discover recurring civic
                patterns and convert scattered
                citizen reports into stronger,
                cleaner incident intelligence.
              </p>

              <div className="city-pulse-line mt-5 max-w-2xl" />

              <div
                className="text-xs mt-4"
                style={{
                  color: "var(--gold)",
                }}
              >
                தரவு • ஒற்றுமை • முறை • தீர்வு
              </div>
            </div>

            <div
              className="rounded-2xl border px-4 py-3 min-w-[220px]"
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
                  color: "var(--muted-2)",
                }}
              >
                Intelligence Status
              </div>

              <div className="flex items-center gap-2 mt-2">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{
                    background: loading
                      ? "var(--gold)"
                      : "var(--green)",
                    boxShadow: loading
                      ? "0 0 10px rgba(245,185,66,0.55)"
                      : "0 0 10px rgba(91,200,120,0.60)",
                  }}
                />

                <span className="text-xs font-semibold">
                  {loading
                    ? "Analyzing Network"
                    : "Intelligence Ready"}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* INTELLIGENCE METRICS */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
          {[
            {
              label: "Duplicate Groups",
              value:
                intelligenceStats.duplicateGroups,
              icon: GitMerge,
              accent: "#FF4B50",
            },
            {
              label: "Avg Similarity",
              value: `${intelligenceStats.avgSimilarity}%`,
              icon: ScanSearch,
              accent: "var(--gold)",
            },
            {
              label: "Recurring Patterns",
              value:
                intelligenceStats.recurringPatterns,
              icon: RefreshCw,
              accent: "#D99A3A",
            },
            {
              label: "Peak Recurrence",
              value: `${intelligenceStats.highestRecurrence}%`,
              icon: Waves,
              accent: recurrenceColor(
                intelligenceStats.highestRecurrence
              ),
            },
          ].map(
            ({
              label,
              value,
              icon: Icon,
              accent,
            }) => (
              <div
                key={label}
                className="rounded-[22px] border p-4"
                style={{
                  background:
                    "linear-gradient(145deg, rgba(20,17,13,0.95), rgba(10,10,10,0.97))",
                  borderColor: `${accent}22`,
                }}
              >
                <Icon
                  size={16}
                  style={{ color: accent }}
                />

                <div
                  className="text-[10px] uppercase tracking-wide mt-3"
                  style={{
                    color:
                      "var(--muted-2)",
                  }}
                >
                  {label}
                </div>

                <div
                  className="font-mono text-2xl font-semibold mt-1"
                  style={{ color: accent }}
                >
                  {value}
                </div>
              </div>
            )
          )}
        </section>

        {/* DUPLICATES SECTION */}
        <section className="mt-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-4">
            <div>
              <div
                className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em]"
                style={{
                  color:
                    "var(--red-bright)",
                }}
              >
                <ScanSearch size={13} />
                Duplicate Detection
              </div>

              <h2 className="font-display text-lg font-semibold mt-1">
                Potential Duplicate Reports
              </h2>

              <p
                className="text-xs mt-1"
                style={{
                  color:
                    "var(--muted-2)",
                }}
              >
                Similar incidents that may be
                consolidated into one stronger
                civic case.
              </p>
            </div>

            <div
              className="text-[10px] rounded-full px-3 py-1.5 border w-fit"
              style={{
                color:
                  "var(--red-bright)",
                background:
                  "rgba(215,25,32,0.04)",
                borderColor:
                  "rgba(215,25,32,0.14)",
              }}
            >
              {cleanedDuplicates.length} suggestion
              {cleanedDuplicates.length === 1
                ? ""
                : "s"}
            </div>
          </div>

          {loading && (
            <div
              className="rounded-[24px] border py-12 flex items-center justify-center gap-2 text-sm"
              style={{
                color: "var(--muted)",
                background:
                  "rgba(12,12,12,0.92)",
                borderColor:
                  "rgba(245,185,66,0.10)",
              }}
            >
              <Loader2
                size={16}
                className="animate-spin"
                style={{
                  color: "var(--gold)",
                }}
              />
              Analyzing incident similarity…
            </div>
          )}

          {!loading &&
            cleanedDuplicates.length ===
              0 && (
              <div
                className="rounded-[24px] border py-12 text-center"
                style={{
                  background:
                    "rgba(12,12,12,0.92)",
                  borderColor:
                    "rgba(245,185,66,0.10)",
                }}
              >
                <ShieldCheck
                  size={28}
                  className="mx-auto"
                  style={{
                    color:
                      "var(--green)",
                  }}
                />

                <div className="font-display font-semibold mt-3">
                  No duplicate conflicts
                </div>

                <div
                  className="text-xs mt-1"
                  style={{
                    color:
                      "var(--muted)",
                  }}
                >
                  The current civic incident
                  network is clean.
                </div>
              </div>
            )}

          {!loading && (
            <div className="flex flex-col gap-4">
              {cleanedDuplicates.map(
                (
                  {
                    incidentA,
                    incidentB,
                    similarity,
                  },
                  index
                ) => {
                  const key = `${incidentA.id}-${incidentB.id}`;

                  return (
                    <div
                      key={key}
                      className="rounded-[26px] border p-4 sm:p-5 relative overflow-hidden"
                      style={{
                        background:
                          "linear-gradient(145deg, rgba(28,14,13,0.96), rgba(10,10,10,0.98))",
                        borderColor:
                          "rgba(215,25,32,0.18)",
                        boxShadow:
                          "0 18px 45px rgba(0,0,0,0.24)",
                      }}
                    >
                      <div
                        className="absolute -right-14 -top-16 w-44 h-44 rounded-full"
                        style={{
                          background:
                            "radial-gradient(circle, rgba(215,25,32,0.14), transparent 70%)",
                        }}
                      />

                      <div className="relative z-10">
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                          <div className="flex items-center gap-3">
                            <div
                              className="w-9 h-9 rounded-xl flex items-center justify-center font-mono text-[10px]"
                              style={{
                                color:
                                  "var(--red-bright)",
                                background:
                                  "rgba(215,25,32,0.07)",
                                border:
                                  "1px solid rgba(215,25,32,0.14)",
                              }}
                            >
                              {String(
                                index + 1
                              ).padStart(
                                2,
                                "0"
                              )}
                            </div>

                            <div>
                              <div
                                className="text-[10px] uppercase tracking-[0.16em]"
                                style={{
                                  color:
                                    "var(--muted-2)",
                                }}
                              >
                                Similarity Match
                              </div>

                              <div
                                className="font-mono text-xl font-semibold mt-1"
                                style={{
                                  color:
                                    similarity >=
                                    90
                                      ? "#FF4B50"
                                      : "var(--gold)",
                                }}
                              >
                                {similarity ?? 0}%
                              </div>
                            </div>
                          </div>

                          <button
                            onClick={() =>
                              handleMerge(
                                incidentA,
                                incidentB
                              )
                            }
                            disabled={
                              merging === key
                            }
                            className="focus-ring flex items-center justify-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl border disabled:opacity-60"
                            style={{
                              background:
                                "linear-gradient(135deg, rgba(215,25,32,0.16), rgba(215,25,32,0.08))",
                              color:
                                "#FF777B",
                              borderColor:
                                "rgba(215,25,32,0.22)",
                            }}
                          >
                            {merging === key ? (
                              <Loader2
                                size={14}
                                className="animate-spin"
                              />
                            ) : (
                              <GitMerge
                                size={14}
                              />
                            )}

                            {merging === key
                              ? "Merging..."
                              : "Merge Reports"}
                          </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-3 items-stretch">
                          {[incidentA].map(
                            (inc) => (
                              <IncidentMatchCard
                                key={inc.id}
                                incident={inc}
                                label="Incident A"
                              />
                            )
                          )}

                          <div className="hidden md:flex items-center justify-center">
                            <div
                              className="w-10 h-10 rounded-full flex items-center justify-center"
                              style={{
                                background:
                                  "rgba(245,185,66,0.06)",
                                border:
                                  "1px solid rgba(245,185,66,0.12)",
                              }}
                            >
                              <Activity
                                size={15}
                                style={{
                                  color:
                                    "var(--gold)",
                                }}
                              />
                            </div>
                          </div>

                          {[incidentB].map(
                            (inc) => (
                              <IncidentMatchCard
                                key={inc.id}
                                incident={inc}
                                label="Incident B"
                              />
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          )}
        </section>

        {/* RECURRING SECTION */}
        <section className="mt-10">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-4">
            <div>
              <div
                className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em]"
                style={{
                  color: "var(--gold)",
                }}
              >
                <RefreshCw size={13} />
                Pattern Recognition
              </div>

              <h2 className="font-display text-lg font-semibold mt-1">
                Recurring Civic Issues
              </h2>

              <p
                className="text-xs mt-1"
                style={{
                  color:
                    "var(--muted-2)",
                }}
              >
                Areas where the same problem
                repeatedly returns over time.
              </p>
            </div>

            <div
              className="text-[10px] rounded-full px-3 py-1.5 border w-fit"
              style={{
                color: "var(--gold)",
                background:
                  "rgba(245,185,66,0.035)",
                borderColor:
                  "rgba(245,185,66,0.13)",
              }}
            >
              {recurring.length} pattern
              {recurring.length === 1
                ? ""
                : "s"}
            </div>
          </div>

          {!loading &&
            recurring.length === 0 && (
              <div
                className="rounded-[24px] border py-12 text-center"
                style={{
                  background:
                    "rgba(12,12,12,0.92)",
                  borderColor:
                    "rgba(245,185,66,0.10)",
                }}
              >
                <Waves
                  size={27}
                  className="mx-auto"
                  style={{
                    color: "var(--gold)",
                  }}
                />

                <div className="font-display font-semibold mt-3">
                  No recurring pattern detected
                </div>

                <div
                  className="text-xs mt-1"
                  style={{
                    color:
                      "var(--muted)",
                  }}
                >
                  Current civic issues do not
                  show a strong recurrence
                  pattern.
                </div>
              </div>
            )}

          <div className="grid lg:grid-cols-2 gap-3">
            {recurring.map((r, i) => {
              const risk =
                Number(
                  r.riskPercent || 0
                );

              const color =
                recurrenceColor(risk);

              return (
                <div
                  key={`${r.category || "issue"}-${r.area || "area"}-${i}`}
                  className="rounded-[24px] border p-5 relative overflow-hidden"
                  style={{
                    background:
                      "linear-gradient(145deg, rgba(24,19,13,0.95), rgba(10,10,10,0.97))",
                    borderColor: `${color}22`,
                  }}
                >
                  <div
                    className="absolute -right-12 -top-12 w-40 h-40 rounded-full"
                    style={{
                      background: `radial-gradient(circle, ${color}14, transparent 70%)`,
                    }}
                  />

                  <div className="relative z-10">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <div
                          className="text-[10px] uppercase tracking-[0.16em]"
                          style={{
                            color:
                              "var(--muted-2)",
                          }}
                        >
                          Pattern{" "}
                          {String(
                            i + 1
                          ).padStart(
                            2,
                            "0"
                          )}
                        </div>

                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-xl">
                            {CATEGORY_ICONS[
                              r.category
                            ] || "📍"}
                          </span>

                          <h3 className="font-display text-base font-semibold truncate">
                            {r.category ||
                              "Unknown Issue"}
                          </h3>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <div
                          className="text-[10px] uppercase tracking-wide"
                          style={{
                            color:
                              "var(--muted-2)",
                          }}
                        >
                          Risk
                        </div>

                        <div
                          className="font-mono text-2xl font-semibold mt-1"
                          style={{
                            color,
                          }}
                        >
                          {risk}%
                        </div>
                      </div>
                    </div>

                    <div
                      className="flex items-center gap-2 text-xs mt-4"
                      style={{
                        color:
                          "var(--muted)",
                      }}
                    >
                      <MapPin
                        size={13}
                        style={{
                          color:
                            "var(--gold)",
                        }}
                      />
                      <span className="truncate">
                        {r.area ||
                          "Area unavailable"}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mt-4">
                      <div
                        className="rounded-xl border p-3"
                        style={{
                          background:
                            "rgba(255,255,255,0.012)",
                          borderColor:
                            "rgba(245,185,66,0.08)",
                        }}
                      >
                        <div
                          className="text-[10px] uppercase"
                          style={{
                            color:
                              "var(--muted-2)",
                          }}
                        >
                          Occurrences
                        </div>

                        <div className="font-mono text-lg font-semibold mt-1">
                          {r.occurrences ||
                            0}
                        </div>
                      </div>

                      <div
                        className="rounded-xl border p-3"
                        style={{
                          background:
                            "rgba(255,255,255,0.012)",
                          borderColor:
                            "rgba(245,185,66,0.08)",
                        }}
                      >
                        <div
                          className="text-[10px] uppercase"
                          style={{
                            color:
                              "var(--muted-2)",
                          }}
                        >
                          Time Span
                        </div>

                        <div className="font-mono text-lg font-semibold mt-1">
                          {r.spanDays || 0}
                          <span
                            className="text-[10px] ml-1"
                            style={{
                              color:
                                "var(--muted-2)",
                            }}
                          >
                            days
                          </span>
                        </div>
                      </div>
                    </div>

                    <div
                      className="mt-4 h-1.5 rounded-full overflow-hidden"
                      style={{
                        background:
                          "rgba(255,255,255,0.04)",
                      }}
                    >
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${Math.min(
                            100,
                            Math.max(
                              0,
                              risk
                            )
                          )}%`,
                          background: `linear-gradient(90deg, ${color}88, ${color})`,
                          boxShadow: `0 0 12px ${color}55`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <div
          className="mt-8 text-center text-[10px] tracking-wider"
          style={{
            color: "var(--muted-2)",
          }}
        >
          CITYPULSE INTELLIGENCE • கண்டறிதல் • இணைப்பு • முன்கணிப்பு
        </div>
      </div>
    </div>
  );
}

function IncidentMatchCard({
  incident,
  label,
}) {
  return (
    <div
      className="rounded-2xl border p-4 min-w-0"
      style={{
        background:
          "linear-gradient(145deg, rgba(255,255,255,0.025), rgba(255,255,255,0.008))",
        borderColor:
          "rgba(245,185,66,0.10)",
      }}
    >
      <div
        className="text-[9px] uppercase tracking-[0.16em]"
        style={{
          color: "var(--muted-2)",
        }}
      >
        {label}
      </div>

      <div className="flex items-center gap-2 mt-3">
        <span className="text-xl">
          {CATEGORY_ICONS[
            incident.category
          ] || "📍"}
        </span>

        <div className="font-semibold text-sm truncate">
          {incident.category ||
            "Unknown Issue"}
        </div>
      </div>

      <div
        className="flex items-start gap-2 text-xs mt-3"
        style={{
          color: "var(--muted)",
        }}
      >
        <MapPin
          size={13}
          className="shrink-0 mt-0.5"
          style={{
            color: "var(--gold)",
          }}
        />

        <span className="break-words">
          {incident.location?.address ||
            incident.location?.area ||
            "Location unavailable"}
        </span>
      </div>

      <div
        className="text-[10px] mt-3 font-mono"
        style={{
          color: "var(--muted-2)",
        }}
      >
        {incident.supportCount || 1} report(s)
      </div>
    </div>
  );
}