import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  reportsApi,
  CATEGORIES,
  CATEGORY_ICONS,
} from "../services/api";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  CheckCircle2,
  HeartPulse,
  Loader2,
  MapPin,
  Navigation,
  ShieldCheck,
  Sparkles,
  Upload,
} from "lucide-react";

const DEFAULT_CENTER = {
  lat: 11.0055,
  lng: 76.9528,
};

export default function ReportIssue() {
  const navigate = useNavigate();

  const [category, setCategory] =
    useState(CATEGORIES[0]);

  const [description, setDescription] =
    useState("");

  const [address, setAddress] =
    useState("");

  const [coords, setCoords] =
    useState(null);

  const [locating, setLocating] =
    useState(false);

  const [image, setImage] =
    useState(null);

  const [submitting, setSubmitting] =
    useState(false);

  const [error, setError] =
    useState("");

  const [result, setResult] =
    useState(null);

  function useCurrentLocation() {
    setLocating(true);

    if (!navigator.geolocation) {
      setCoords(DEFAULT_CENTER);
      setLocating(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });

        setLocating(false);
      },

      () => {
        setCoords(DEFAULT_CENTER);
        setLocating(false);
      },

      {
        timeout: 4000,
      }
    );
  }

  function handleImage(e) {
    const file = e.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () =>
      setImage(reader.result);

    reader.readAsDataURL(file);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setError("");

    const loc =
      coords || DEFAULT_CENTER;

    if (!description.trim()) {
      setError(
        "Please describe the problem."
      );

      return;
    }

    setSubmitting(true);

    try {
      const res =
        await reportsApi.create({
          category,
          description,
          image,
          latitude: loc.lat,
          longitude: loc.lng,
          address:
            address ||
            "Current location",
        });

      setResult(res.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to submit report"
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (result) {
    return (
      <div
        className="min-h-screen px-5 py-12"
        style={{
          background:
            "radial-gradient(circle at 50% 0%, rgba(215,25,32,0.18), transparent 34%), linear-gradient(145deg, #070707, #100806 55%, #080808)",
        }}
      >
        <div className="max-w-xl mx-auto">
          <div
            className="rounded-[30px] border p-7 sm:p-9 text-center relative overflow-hidden"
            style={{
              background:
                "linear-gradient(145deg, rgba(25,18,14,0.97), rgba(10,10,10,0.98))",
              borderColor:
                "rgba(245,185,66,0.17)",
              boxShadow:
                "0 30px 80px rgba(0,0,0,0.45)",
            }}
          >
            <div
              className="absolute top-0 left-[15%] right-[15%] h-px"
              style={{
                background:
                  "linear-gradient(90deg, transparent, #D71920, #F5B942, transparent)",
              }}
            />

            <div
              className="w-20 h-20 mx-auto rounded-[26px] flex items-center justify-center mb-5"
              style={{
                background: result.merged
                  ? "linear-gradient(145deg, rgba(245,185,66,0.14), rgba(245,185,66,0.04))"
                  : "linear-gradient(145deg, rgba(215,25,32,0.15), rgba(215,25,32,0.04))",

                border: result.merged
                  ? "1px solid rgba(245,185,66,0.25)"
                  : "1px solid rgba(215,25,32,0.28)",

                boxShadow: result.merged
                  ? "0 0 32px rgba(245,185,66,0.12)"
                  : "0 0 32px rgba(215,25,32,0.15)",
              }}
            >
              {result.merged ? (
                <ShieldCheck
                  size={32}
                  style={{
                    color:
                      "var(--gold)",
                  }}
                />
              ) : (
                <CheckCircle2
                  size={32}
                  style={{
                    color:
                      "var(--red-bright)",
                  }}
                />
              )}
            </div>

            <div
              className="text-[10px] uppercase tracking-[0.2em] font-semibold"
              style={{
                color:
                  "var(--gold)",
              }}
            >
              Civic Report Status
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-semibold mt-2">
              {result.merged
                ? "Matched with an existing issue"
                : "Report received"}
            </h1>

            <p
              className="text-sm leading-relaxed mt-3 max-w-md mx-auto"
              style={{
                color:
                  "var(--muted)",
              }}
            >
              {result.merged
                ? `CityPulse found this issue matches one already reported by ${
                    result.incident.supportCount -
                    1
                  } other citizen(s). Your report has been added as supporting evidence with ${result.similarity}% similarity.`
                : "Your report has been converted into a civic incident and is now available for authority review and community tracking."}
            </p>

            <div className="city-pulse-line my-6" />

            <div
              className="text-xs mb-6"
              style={{
                color:
                  "var(--gold)",
              }}
            >
              மக்கள் குரல் • நடவடிக்கைக்கான முதல் படி
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <button
                onClick={() =>
                  navigate(
                    `/incidents/${result.incident.id}`
                  )
                }
                className="focus-ring btn-city-primary py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2"
              >
                View Incident
                <ArrowRight size={16} />
              </button>

              <button
                onClick={() =>
                  navigate("/")
                }
                className="focus-ring py-3 rounded-xl font-semibold text-sm border"
                style={{
                  background:
                    "rgba(245,185,66,0.04)",
                  borderColor:
                    "rgba(245,185,66,0.16)",
                  color:
                    "var(--gold)",
                }}
              >
                Back Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen pb-24"
      style={{
        background:
          "radial-gradient(circle at 15% 5%, rgba(215,25,32,0.16), transparent 30%), radial-gradient(circle at 90% 20%, rgba(245,185,66,0.07), transparent 28%), linear-gradient(145deg, #070707, #100806 60%, #080808)",
      }}
    >
      <div className="max-w-3xl mx-auto px-5 pt-5">
        {/* TOP BAR */}
        <div className="flex items-center justify-between mb-5">
          <button
            type="button"
            onClick={() =>
              navigate("/")
            }
            className="focus-ring flex items-center gap-2 text-xs font-semibold px-3 py-2 rounded-xl border"
            style={{
              background:
                "rgba(255,255,255,0.02)",
              borderColor:
                "rgba(245,185,66,0.12)",
              color:
                "var(--muted)",
            }}
          >
            <ArrowLeft size={14} />
            Home
          </button>

          <div
            className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em]"
            style={{
              color:
                "var(--gold)",
            }}
          >
            <HeartPulse size={14} />
            Civic Report Portal
          </div>
        </div>

        {/* HERO */}
        <section
          className="rounded-[28px] border p-5 sm:p-7 relative overflow-hidden mb-5"
          style={{
            background:
              "linear-gradient(135deg, rgba(43,16,14,0.95), rgba(13,13,13,0.98) 70%)",
            borderColor:
              "rgba(215,25,32,0.22)",
            boxShadow:
              "0 25px 65px rgba(0,0,0,0.38), 0 0 35px rgba(215,25,32,0.08)",
          }}
        >
          <div
            className="absolute -right-12 -top-20 w-60 h-60 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(215,25,32,0.28), transparent 70%)",
              filter:
                "blur(12px)",
            }}
          />

          <div className="relative z-10">
            <div
              className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 border text-[10px] uppercase tracking-wider font-semibold"
              style={{
                background:
                  "rgba(215,25,32,0.09)",
                borderColor:
                  "rgba(215,25,32,0.20)",
                color:
                  "#FF7A7E",
              }}
            >
              <Sparkles size={12} />
              Report • Support • Resolve
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-semibold mt-4">
              Report a Civic Problem
            </h1>

            <p
              className="text-sm mt-2 leading-relaxed max-w-xl"
              style={{
                color:
                  "var(--muted)",
              }}
            >
              Tell CityPulse what happened,
              where it happened and add visual
              evidence if available.
            </p>

            <div className="city-pulse-line mt-5" />
          </div>
        </section>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5"
        >
          {/* CATEGORY */}
          <section
            className="rounded-[24px] border p-4 sm:p-5"
            style={{
              background:
                "linear-gradient(145deg, rgba(21,17,14,0.94), rgba(10,10,10,0.96))",
              borderColor:
                "rgba(245,185,66,0.12)",
            }}
          >
            <div className="flex items-center justify-between gap-3 mb-4">
              <div>
                <div
                  className="text-[10px] uppercase tracking-[0.16em]"
                  style={{
                    color:
                      "var(--gold)",
                  }}
                >
                  Step 01
                </div>

                <h2 className="font-display text-base font-semibold mt-1">
                  Choose Issue Category
                </h2>
              </div>

              <div
                className="text-xs"
                style={{
                  color:
                    "var(--muted-2)",
                }}
              >
                Select one
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {CATEGORIES.map((c) => {
                const active =
                  category === c;

                return (
                  <button
                    type="button"
                    key={c}
                    onClick={() =>
                      setCategory(c)
                    }
                    className="focus-ring rounded-2xl border px-3 py-3 text-left transition-all duration-200 hover:-translate-y-0.5"
                    style={{
                      borderColor: active
                        ? "rgba(215,25,32,0.45)"
                        : "rgba(245,185,66,0.10)",

                      background: active
                        ? "linear-gradient(145deg, rgba(215,25,32,0.15), rgba(215,25,32,0.05))"
                        : "rgba(255,255,255,0.015)",

                      boxShadow: active
                        ? "0 0 22px rgba(215,25,32,0.09)"
                        : "none",
                    }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xl">
                        {CATEGORY_ICONS[c]}
                      </span>

                      {active && (
                        <CheckCircle2
                          size={15}
                          style={{
                            color:
                              "var(--red-bright)",
                          }}
                        />
                      )}
                    </div>

                    <div
                      className="text-xs font-semibold mt-2 truncate"
                      style={{
                        color: active
                          ? "var(--text)"
                          : "var(--muted)",
                      }}
                    >
                      {c}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* DESCRIPTION */}
          <section
            className="rounded-[24px] border p-4 sm:p-5"
            style={{
              background:
                "linear-gradient(145deg, rgba(19,17,14,0.94), rgba(10,10,10,0.96))",
              borderColor:
                "rgba(245,185,66,0.11)",
            }}
          >
            <div
              className="text-[10px] uppercase tracking-[0.16em]"
              style={{
                color:
                  "var(--gold)",
              }}
            >
              Step 02
            </div>

            <h2 className="font-display text-base font-semibold mt-1">
              Describe What Happened
            </h2>

            <textarea
              required
              rows={5}
              value={description}
              onChange={(e) =>
                setDescription(
                  e.target.value
                )
              }
              placeholder="Example: Large pothole near the bus stop causing vehicles to suddenly brake..."
              className="focus-ring city-input w-full mt-4 px-4 py-3 rounded-2xl text-sm resize-none"
            />

            <div
              className="text-[10px] mt-2 text-right"
              style={{
                color:
                  "var(--muted-2)",
              }}
            >
              {description.length} characters
            </div>
          </section>

          {/* PHOTO */}
          <section
            className="rounded-[24px] border p-4 sm:p-5"
            style={{
              background:
                "linear-gradient(145deg, rgba(18,16,14,0.94), rgba(10,10,10,0.96))",
              borderColor:
                "rgba(245,185,66,0.11)",
            }}
          >
            <div
              className="text-[10px] uppercase tracking-[0.16em]"
              style={{
                color:
                  "var(--gold)",
              }}
            >
              Step 03
            </div>

            <h2 className="font-display text-base font-semibold mt-1">
              Add Photo Evidence
            </h2>

            <label
              className="focus-ring mt-4 rounded-2xl border border-dashed min-h-32 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all"
              style={{
                background:
                  image
                    ? "rgba(215,25,32,0.04)"
                    : "rgba(245,185,66,0.025)",

                borderColor:
                  image
                    ? "rgba(215,25,32,0.28)"
                    : "rgba(245,185,66,0.18)",
              }}
            >
              {!image && (
                <>
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center"
                    style={{
                      background:
                        "rgba(215,25,32,0.08)",
                      color:
                        "var(--red-bright)",
                    }}
                  >
                    <Upload size={19} />
                  </div>

                  <div className="text-sm font-semibold">
                    Add Photo
                  </div>

                  <div
                    className="text-[10px]"
                    style={{
                      color:
                        "var(--muted-2)",
                    }}
                  >
                    Tap to choose an image
                  </div>
                </>
              )}

              {image && (
                <div className="w-full">
                  <img
                    src={image}
                    alt="Report preview"
                    className="w-full max-h-72 object-cover rounded-xl"
                  />

                  <div
                    className="flex items-center justify-center gap-2 text-xs mt-3"
                    style={{
                      color:
                        "var(--gold)",
                    }}
                  >
                    <Camera size={14} />
                    Photo added — tap to change
                  </div>
                </div>
              )}

              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImage}
              />
            </label>
          </section>

          {/* LOCATION */}
          <section
            className="rounded-[24px] border p-4 sm:p-5"
            style={{
              background:
                "linear-gradient(145deg, rgba(20,16,13,0.94), rgba(10,10,10,0.96))",
              borderColor:
                coords
                  ? "rgba(245,185,66,0.18)"
                  : "rgba(245,185,66,0.11)",
            }}
          >
            <div
              className="text-[10px] uppercase tracking-[0.16em]"
              style={{
                color:
                  "var(--gold)",
              }}
            >
              Step 04
            </div>

            <h2 className="font-display text-base font-semibold mt-1">
              Confirm Location
            </h2>

            <button
              type="button"
              onClick={useCurrentLocation}
              className="focus-ring mt-4 flex items-center justify-between gap-3 px-4 py-3 rounded-2xl border text-sm w-full"
              style={{
                borderColor:
                  coords
                    ? "rgba(245,185,66,0.35)"
                    : "rgba(245,185,66,0.14)",

                background:
                  coords
                    ? "rgba(245,185,66,0.06)"
                    : "rgba(255,255,255,0.015)",
              }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background:
                      coords
                        ? "rgba(245,185,66,0.10)"
                        : "rgba(215,25,32,0.07)",
                  }}
                >
                  {locating ? (
                    <Loader2
                      size={17}
                      className="animate-spin"
                      style={{
                        color:
                          "var(--gold)",
                      }}
                    />
                  ) : (
                    <MapPin
                      size={17}
                      style={{
                        color:
                          coords
                            ? "var(--gold)"
                            : "var(--red-bright)",
                      }}
                    />
                  )}
                </div>

                <div className="text-left min-w-0">
                  <div className="font-semibold text-xs sm:text-sm">
                    {locating
                      ? "Capturing location..."
                      : coords
                      ? "Location captured"
                      : "Use Current Location"}
                  </div>

                  <div
                    className="text-[10px] mt-1 truncate"
                    style={{
                      color:
                        "var(--muted-2)",
                    }}
                  >
                    {coords
                      ? `${coords.lat.toFixed(
                          4
                        )}, ${coords.lng.toFixed(
                          4
                        )}`
                      : "GPS or default civic map position"}
                  </div>
                </div>
              </div>

              <Navigation
                size={16}
                style={{
                  color:
                    "var(--gold)",
                }}
              />
            </button>

            <input
              type="text"
              value={address}
              onChange={(e) =>
                setAddress(
                  e.target.value
                )
              }
              placeholder="Landmark or address (optional)"
              className="focus-ring city-input w-full mt-3 px-4 py-3 rounded-xl text-sm"
            />
          </section>

          {error && (
            <div
              className="text-xs rounded-xl border px-4 py-3"
              style={{
                background:
                  "rgba(215,25,32,0.08)",
                borderColor:
                  "rgba(215,25,32,0.20)",
                color:
                  "#FF8589",
              }}
            >
              {error}
            </div>
          )}

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={submitting}
            className="focus-ring btn-city-primary w-full py-4 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2
                  size={17}
                  className="animate-spin"
                />
                Submitting Report...
              </>
            ) : (
              <>
                <ShieldCheck size={17} />
                Submit Civic Report
                <ArrowRight size={16} />
              </>
            )}
          </button>

          <div
            className="text-center text-[10px] leading-relaxed"
            style={{
              color:
                "var(--muted-2)",
            }}
          >
            CityPulse intelligently checks for similar
            reports before creating a new incident.
          </div>
        </form>
      </div>
    </div>
  );
}