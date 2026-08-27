import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { incidentsApi } from "../services/api";
import IssueCard from "../components/IssueCard";
import {
  Camera,
  ChevronRight,
  HeartPulse,
  MapPin,
  Navigation,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

const DEFAULT_CENTER = {
  lat: 11.0055,
  lng: 76.9528,
};

function distanceMeters(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const toRad = (d) => (d * Math.PI) / 180;

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) ** 2;

  return (
    R *
    2 *
    Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  );
}

export default function Home() {
  const { user } = useAuth();

  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [coords, setCoords] = useState(DEFAULT_CENTER);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) =>
          setCoords({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          }),
        () => {},
        {
          timeout: 3000,
        }
      );
    }
  }, []);

  useEffect(() => {
    setLoading(true);

    incidentsApi
      .list({
        nearLat: coords.lat,
        nearLng: coords.lng,
        radius: 5000,
      })
      .then((res) =>
        setIncidents(res.data.incidents || [])
      )
      .finally(() => setLoading(false));
  }, [coords]);

  const greeting = (() => {
    const h = new Date().getHours();

    if (h < 12) return "Good Morning";
    if (h < 17) return "Good Afternoon";
    return "Good Evening";
  })();

  const firstName =
    user?.name?.split(" ")[0] || "Citizen";

  const activeCount = incidents.filter(
    (inc) => inc.status !== "RESOLVED"
  ).length;

  const resolvedCount = incidents.filter(
    (inc) => inc.status === "RESOLVED"
  ).length;

  const totalSupport = useMemo(
    () =>
      incidents.reduce(
        (sum, inc) =>
          sum + (inc.supportCount || 0),
        0
      ),
    [incidents]
  );

  return (
    <div
      className="min-h-screen pb-24"
      style={{
        background:
          "radial-gradient(circle at 85% 5%, rgba(215,25,32,0.16), transparent 28%), radial-gradient(circle at 10% 25%, rgba(245,185,66,0.08), transparent 28%), linear-gradient(145deg, #070707, #100906 55%, #080808)",
      }}
    >
      <div className="max-w-3xl mx-auto px-5 pt-6">
        {/* HERO */}
        <section
          className="relative overflow-hidden rounded-[30px] border p-5 sm:p-7"
          style={{
            background:
              "linear-gradient(135deg, rgba(31,16,13,0.96), rgba(12,12,12,0.98) 65%)",
            borderColor:
              "rgba(245,185,66,0.16)",
            boxShadow:
              "0 24px 65px rgba(0,0,0,0.35), 0 0 32px rgba(215,25,32,0.08)",
          }}
        >
          <div
            className="absolute -right-16 -top-20 w-64 h-64 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(215,25,32,0.22), transparent 68%)",
              filter: "blur(16px)",
            }}
          />

          <div
            className="absolute right-6 bottom-[-48px] text-[180px] font-black leading-none pointer-events-none select-none hidden sm:block"
            style={{
              color: "transparent",
              WebkitTextStroke:
                "1px rgba(245,185,66,0.045)",
            }}
          >
            ம
          </div>

          <div className="relative z-10">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div
                  className="text-[10px] uppercase tracking-[0.18em] font-semibold"
                  style={{
                    color: "var(--gold)",
                  }}
                >
                  Citizen Network
                </div>

                <h1 className="font-display text-2xl sm:text-3xl font-semibold mt-1">
                  {greeting}, {firstName}
                </h1>
              </div>

              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                style={{
                  background:
                    "linear-gradient(145deg, #25100F, #090909)",
                  border:
                    "1px solid rgba(245,185,66,0.26)",
                  boxShadow:
                    "0 0 24px rgba(215,25,32,0.14)",
                }}
              >
                <HeartPulse
                  size={21}
                  style={{
                    color: "var(--red-bright)",
                  }}
                />
              </div>
            </div>

            <p
              className="mt-3 text-sm sm:text-base leading-relaxed max-w-xl"
              style={{
                color: "var(--muted)",
              }}
            >
              Notice a civic problem near you? Report it,
              support existing issues and help the city act
              faster.
            </p>

            <div className="city-pulse-line mt-5" />

            <div
              className="mt-5 flex items-center gap-2 text-xs"
              style={{
                color: "var(--gold)",
              }}
            >
              <Users size={14} />
              மக்கள் குரல் • நகரத்தின் மாற்றம்
            </div>
          </div>
        </section>

        {/* REPORT CTA */}
        <Link
          to="/report"
          className="focus-ring group mt-4 relative overflow-hidden flex items-center justify-between gap-4 w-full rounded-[24px] p-4 sm:p-5 border transition-all duration-200 hover:-translate-y-0.5"
          style={{
            background:
              "linear-gradient(135deg, #A80F14, #D71920 55%, #9B1115)",
            borderColor:
              "rgba(255,150,150,0.22)",
            boxShadow:
              "0 18px 40px rgba(215,25,32,0.22)",
          }}
        >
          <div
            className="absolute -right-8 -top-14 w-40 h-40 rounded-full"
            style={{
              background:
                "rgba(255,255,255,0.06)",
              filter: "blur(6px)",
            }}
          />

          <div className="flex items-center gap-4 relative z-10">
            <div
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center shrink-0"
              style={{
                background:
                  "rgba(0,0,0,0.18)",
                border:
                  "1px solid rgba(255,255,255,0.15)",
              }}
            >
              <Camera size={23} />
            </div>

            <div className="text-left">
              <div className="font-display font-semibold text-base sm:text-lg">
                Report an Issue
              </div>

              <div
                className="text-xs mt-1"
                style={{
                  color: "rgba(255,255,255,0.72)",
                }}
              >
                Photo • Location • Description
              </div>
            </div>
          </div>

          <div
            className="relative z-10 w-9 h-9 rounded-full flex items-center justify-center transition-transform group-hover:translate-x-1"
            style={{
              background:
                "rgba(255,255,255,0.12)",
            }}
          >
            <ChevronRight size={18} />
          </div>
        </Link>

        {/* COMMUNITY STATS */}
        <section className="grid grid-cols-3 gap-3 mt-5">
          {[
            {
              label: "Nearby",
              value: incidents.length,
              icon: MapPin,
              accent: "var(--gold)",
            },
            {
              label: "Active",
              value: activeCount,
              icon: Navigation,
              accent: "var(--red-bright)",
            },
            {
              label: "Support",
              value: totalSupport,
              icon: ShieldCheck,
              accent: "#F0C46B",
            },
          ].map(
            ({ label, value, icon: Icon, accent }) => (
              <div
                key={label}
                className="rounded-2xl border p-3 sm:p-4"
                style={{
                  background:
                    "linear-gradient(145deg, rgba(23,18,15,0.92), rgba(11,11,11,0.95))",
                  borderColor:
                    "rgba(245,185,66,0.11)",
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <Icon
                    size={15}
                    style={{
                      color: accent,
                    }}
                  />

                  <span
                    className="font-mono text-lg sm:text-xl font-semibold"
                    style={{
                      color: "var(--text)",
                    }}
                  >
                    {value}
                  </span>
                </div>

                <div
                  className="text-[10px] sm:text-xs mt-2"
                  style={{
                    color: "var(--muted-2)",
                  }}
                >
                  {label}
                </div>
              </div>
            )
          )}
        </section>

        {/* NEARBY HEADER */}
        <div className="mt-8 flex items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles
                size={15}
                style={{
                  color: "var(--gold)",
                }}
              />

              <h2 className="font-display text-lg font-semibold">
                Nearby Civic Issues
              </h2>
            </div>

            <p
              className="text-xs mt-1"
              style={{
                color: "var(--muted-2)",
              }}
            >
              Issues reported around your current area
            </p>
          </div>

          <span
            className="text-[10px] font-mono rounded-full px-3 py-1.5 border shrink-0"
            style={{
              color: "var(--gold)",
              borderColor:
                "rgba(245,185,66,0.15)",
              background:
                "rgba(245,185,66,0.04)",
            }}
          >
            within 5km
          </span>
        </div>

        {/* ISSUES */}
        <div className="mt-4 flex flex-col gap-3">
          {loading && (
            <div
              className="text-sm py-12 text-center rounded-2xl border"
              style={{
                color: "var(--muted)",
                borderColor:
                  "rgba(245,185,66,0.10)",
                background:
                  "rgba(15,15,15,0.72)",
              }}
            >
              Finding civic issues near you…
            </div>
          )}

          {!loading && incidents.length === 0 && (
            <div
              className="py-12 px-5 text-center rounded-[24px] border"
              style={{
                background:
                  "linear-gradient(145deg, rgba(24,18,14,0.88), rgba(10,10,10,0.92))",
                borderColor:
                  "rgba(245,185,66,0.12)",
              }}
            >
              <div
                className="w-12 h-12 mx-auto rounded-2xl flex items-center justify-center"
                style={{
                  background:
                    "rgba(215,25,32,0.08)",
                  color: "var(--red-bright)",
                }}
              >
                <MapPin size={20} />
              </div>

              <div className="font-display font-semibold mt-4">
                No issues nearby
              </div>

              <p
                className="text-sm mt-1"
                style={{
                  color: "var(--muted)",
                }}
              >
                Be the first citizen to report a problem
                in this area.
              </p>
            </div>
          )}

          {incidents.map((inc) => (
            <IssueCard
              key={inc.id}
              incident={inc}
              distanceMeters={distanceMeters(
                coords.lat,
                coords.lng,
                inc.location.latitude,
                inc.location.longitude
              )}
            />
          ))}
        </div>

        {!loading && incidents.length > 0 && (
          <div
            className="mt-5 rounded-2xl border p-4 flex items-center justify-between gap-4"
            style={{
              background:
                "rgba(245,185,66,0.035)",
              borderColor:
                "rgba(245,185,66,0.10)",
            }}
          >
            <div>
              <div
                className="text-[10px] uppercase tracking-wider"
                style={{
                  color: "var(--muted-2)",
                }}
              >
                Community Pulse
              </div>

              <div className="text-sm font-medium mt-1">
                {resolvedCount} nearby issue
                {resolvedCount === 1 ? "" : "s"} resolved
              </div>
            </div>

            <HeartPulse
              size={20}
              style={{
                color: "var(--gold)",
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}