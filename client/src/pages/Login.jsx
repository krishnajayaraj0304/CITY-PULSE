import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  ArrowRight,
  Building2,
  HeartPulse,
  Landmark,
  LockKeyhole,
  Mail,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const user = await login(form.email, form.password);

      navigate(
        user.role === "ADMIN" || user.role === "AUTHORITY"
          ? "/admin"
          : "/"
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Login failed"
      );
    } finally {
      setLoading(false);
    }
  }

  function fillDemo(role) {
    if (role === "admin") {
      setForm({
        email: "admin@citypulse.gov",
        password: "password123",
      });
    } else {
      setForm({
        email: "arun.kumar@example.com",
        password: "password123",
      });
    }
  }

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #060606 0%, #100807 45%, #090909 100%)",
      }}
    >
      {/* =========================================
          BACKGROUND ATMOSPHERE
      ========================================== */}

      <div
        className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(215,25,32,0.30), transparent 68%)",
          filter: "blur(20px)",
        }}
      />

      <div
        className="absolute -bottom-52 -right-36 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(245,185,66,0.15), transparent 65%)",
          filter: "blur(25px)",
        }}
      />

      {/* Tamil Nadu inspired outline atmosphere */}
      <div
        className="absolute hidden lg:block right-[7%] top-[8%] text-[420px] leading-none font-black select-none pointer-events-none"
        style={{
          color: "transparent",
          WebkitTextStroke:
            "1px rgba(245,185,66,0.055)",
          transform: "rotate(-4deg)",
        }}
      >
        த
      </div>

      {/* Grid texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(245,185,66,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(215,25,32,0.025) 1px, transparent 1px)",
          backgroundSize: "55px 55px",
          maskImage:
            "linear-gradient(to bottom, black, transparent 90%)",
        }}
      />

      <div className="relative z-10 min-h-screen grid lg:grid-cols-[1.15fr_0.85fr]">
        {/* =========================================
            LEFT HERO SECTION
        ========================================== */}

        <section className="hidden lg:flex flex-col justify-between px-14 xl:px-20 py-12 relative">
          {/* Header */}
          <div className="flex items-center gap-3">
            <div
              className="relative w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{
                background:
                  "linear-gradient(145deg, #24100F, #090909)",
                border:
                  "1px solid rgba(245,185,66,0.35)",
                boxShadow:
                  "0 0 35px rgba(215,25,32,0.22)",
              }}
            >
              <span
                className="font-display text-xl font-bold"
                style={{ color: "#FFF7EA" }}
              >
                C
              </span>

              <span
                className="font-display text-xl font-bold"
                style={{ color: "var(--red-bright)" }}
              >
                P
              </span>

              <HeartPulse
                size={15}
                className="absolute -top-1 -right-1"
                style={{
                  color: "var(--red-bright)",
                }}
              />
            </div>

            <div>
              <div
                className="font-display text-2xl font-bold"
                style={{
                  background:
                    "linear-gradient(90deg, #FFF7EA, #F5B942, #E52F35)",
                  WebkitBackgroundClip: "text",
                  color: "transparent",
                }}
              >
                CityPulse
              </div>

              <div
                className="text-[10px] uppercase tracking-[0.22em]"
                style={{ color: "var(--muted-2)" }}
              >
                Tamil Nadu Civic Network
              </div>
            </div>
          </div>

          {/* Hero */}
          <div className="max-w-2xl">
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 border text-xs font-semibold mb-7"
              style={{
                background:
                  "rgba(215,25,32,0.08)",
                borderColor:
                  "rgba(215,25,32,0.25)",
                color: "var(--gold)",
              }}
            >
              <Sparkles size={14} />
              மக்கள் குரல் • நகரத்தின் மாற்றம்
            </div>

            <h1
              className="font-display font-bold leading-[0.95] mb-6"
              style={{
                fontSize:
                  "clamp(3.6rem, 6vw, 6.6rem)",
              }}
            >
              <span
                style={{
                  color: "#FFF7EA",
                }}
              >
                Your City.
              </span>

              <br />

              <span
                style={{
                  background:
                    "linear-gradient(90deg, #E72E34 0%, #F5B942 78%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                Your Voice.
              </span>
            </h1>

            <p
              className="text-base xl:text-lg max-w-xl leading-relaxed"
              style={{
                color: "var(--muted)",
              }}
            >
              A people-first civic intelligence platform
              connecting citizens and city authorities to
              report, understand and solve everyday urban
              problems.
            </p>

            {/* Pulse line */}
            <div className="relative mt-9 mb-9 max-w-xl">
              <div
                className="h-[2px]"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, #D71920, #FF3434, #F5B942, transparent)",
                  boxShadow:
                    "0 0 15px rgba(215,25,32,0.55)",
                }}
              />

              <HeartPulse
                size={30}
                className="absolute left-[43%] -top-[14px]"
                style={{
                  color: "var(--red-bright)",
                  filter:
                    "drop-shadow(0 0 7px rgba(215,25,32,0.65))",
                }}
              />
            </div>

            {/* Feature row */}
            <div className="grid grid-cols-3 gap-3 max-w-xl">
              {[
                {
                  icon: Users,
                  title: "People First",
                  tamil: "மக்கள்",
                },
                {
                  icon: MapPin,
                  title: "Report Smart",
                  tamil: "புகார்",
                },
                {
                  icon: ShieldCheck,
                  title: "Act Faster",
                  tamil: "நடவடிக்கை",
                },
              ].map(({ icon: Icon, title, tamil }) => (
                <div
                  key={title}
                  className="rounded-2xl border px-4 py-4"
                  style={{
                    background:
                      "linear-gradient(145deg, rgba(26,17,14,0.88), rgba(10,10,10,0.88))",
                    borderColor:
                      "rgba(245,185,66,0.13)",
                  }}
                >
                  <Icon
                    size={20}
                    style={{
                      color: "var(--gold)",
                    }}
                  />

                  <div
                    className="text-xs font-semibold mt-3"
                    style={{
                      color: "var(--text)",
                    }}
                  >
                    {title}
                  </div>

                  <div
                    className="text-[10px] mt-1"
                    style={{
                      color: "var(--muted-2)",
                    }}
                  >
                    {tamil}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cultural footer */}
          <div
            className="flex items-center gap-5 text-xs"
            style={{
              color: "var(--muted-2)",
            }}
          >
            <span className="flex items-center gap-2">
              <Landmark
                size={14}
                style={{
                  color: "var(--gold)",
                }}
              />
              Heritage
            </span>

            <span>•</span>

            <span className="flex items-center gap-2">
              <Building2
                size={14}
                style={{
                  color: "var(--red-bright)",
                }}
              />
              Smart Cities
            </span>

            <span>•</span>

            <span>தமிழ்நாடு</span>
          </div>
        </section>

        {/* =========================================
            LOGIN SECTION
        ========================================== */}

        <section className="flex items-center justify-center px-5 sm:px-8 py-10 relative">
          <div className="w-full max-w-md">
            {/* Mobile brand */}
            <div className="lg:hidden flex flex-col items-center mb-8">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 relative"
                style={{
                  background:
                    "linear-gradient(145deg, #24100F, #090909)",
                  border:
                    "1px solid rgba(245,185,66,0.35)",
                  boxShadow:
                    "0 0 35px rgba(215,25,32,0.22)",
                }}
              >
                <span className="font-display text-xl font-bold">
                  C
                </span>

                <span
                  className="font-display text-xl font-bold"
                  style={{
                    color: "var(--red-bright)",
                  }}
                >
                  P
                </span>
              </div>

              <h1
                className="font-display text-3xl font-bold"
                style={{
                  background:
                    "linear-gradient(90deg, #FFF7EA, #F5B942, #E52F35)",
                  WebkitBackgroundClip: "text",
                  color: "transparent",
                }}
              >
                CityPulse
              </h1>

              <p
                className="text-xs mt-2"
                style={{
                  color: "var(--gold)",
                }}
              >
                மக்கள் குரல் • நகரத்தின் மாற்றம்
              </p>
            </div>

            {/* Login card */}
            <div
              className="rounded-[28px] border p-6 sm:p-8 relative overflow-hidden"
              style={{
                background:
                  "linear-gradient(145deg, rgba(23,17,14,0.96), rgba(10,10,10,0.97))",
                borderColor:
                  "rgba(245,185,66,0.18)",
                boxShadow:
                  "0 30px 80px rgba(0,0,0,0.48), 0 0 45px rgba(215,25,32,0.08)",
                backdropFilter: "blur(18px)",
              }}
            >
              {/* card top glow */}
              <div
                className="absolute top-0 left-[15%] right-[15%] h-px"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, #D71920, #F5B942, transparent)",
                }}
              />

              <div className="mb-7">
                <div
                  className="text-[11px] uppercase tracking-[0.2em] font-semibold mb-2"
                  style={{
                    color: "var(--gold)",
                  }}
                >
                  Welcome to CityPulse
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                  Enter the Civic Network
                </h2>

                <p
                  className="text-sm mt-2 leading-relaxed"
                  style={{
                    color: "var(--muted)",
                  }}
                >
                  Sign in to report issues, track progress
                  and help build a better city.
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4"
              >
                {/* Email */}
                <div>
                  <label
                    className="text-xs font-medium"
                    style={{
                      color: "var(--muted)",
                    }}
                  >
                    Email address
                  </label>

                  <div className="relative mt-1.5">
                    <Mail
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2"
                      style={{
                        color: "var(--gold)",
                      }}
                    />

                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          email: e.target.value,
                        })
                      }
                      className="focus-ring city-input w-full pl-10 pr-4 py-3 rounded-xl text-sm"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label
                    className="text-xs font-medium"
                    style={{
                      color: "var(--muted)",
                    }}
                  >
                    Password
                  </label>

                  <div className="relative mt-1.5">
                    <LockKeyhole
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2"
                      style={{
                        color: "var(--red-bright)",
                      }}
                    />

                    <input
                      type="password"
                      required
                      value={form.password}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          password: e.target.value,
                        })
                      }
                      className="focus-ring city-input w-full pl-10 pr-4 py-3 rounded-xl text-sm"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                {error && (
                  <div
                    className="text-xs rounded-xl px-3 py-2.5 border"
                    style={{
                      color: "#FF8589",
                      background:
                        "rgba(215,25,32,0.08)",
                      borderColor:
                        "rgba(215,25,32,0.2)",
                    }}
                  >
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="focus-ring btn-city-primary w-full py-3.5 rounded-xl font-semibold text-sm mt-1 flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {loading
                    ? "Logging in..."
                    : "Enter CityPulse"}

                  {!loading && (
                    <ArrowRight size={16} />
                  )}
                </button>

                {/* Demo divider */}
                <div
                  className="flex items-center gap-3 text-[10px] uppercase tracking-wider my-1"
                  style={{
                    color: "var(--muted-2)",
                  }}
                >
                  <div
                    className="flex-1 h-px"
                    style={{
                      background:
                        "rgba(245,185,66,0.12)",
                    }}
                  />

                  Demo Access

                  <div
                    className="flex-1 h-px"
                    style={{
                      background:
                        "rgba(245,185,66,0.12)",
                    }}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      fillDemo("citizen")
                    }
                    className="focus-ring rounded-xl border py-3 text-xs font-semibold transition-all hover:-translate-y-0.5"
                    style={{
                      background:
                        "rgba(245,185,66,0.045)",
                      borderColor:
                        "rgba(245,185,66,0.18)",
                      color: "var(--gold)",
                    }}
                  >
                    Citizen Demo
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      fillDemo("admin")
                    }
                    className="focus-ring rounded-xl border py-3 text-xs font-semibold transition-all hover:-translate-y-0.5"
                    style={{
                      background:
                        "rgba(215,25,32,0.06)",
                      borderColor:
                        "rgba(215,25,32,0.20)",
                      color: "#FF777B",
                    }}
                  >
                    Admin Demo
                  </button>
                </div>
              </form>
            </div>

            <p
              className="text-sm text-center mt-6"
              style={{
                color: "var(--muted)",
              }}
            >
              Don't have an account?{" "}
              <Link
                to="/register"
                className="focus-ring font-semibold"
                style={{
                  color: "var(--gold)",
                }}
              >
                Create Account
              </Link>
            </p>

            <div
              className="text-center text-[10px] mt-4 tracking-wider"
              style={{
                color: "var(--muted-2)",
              }}
            >
              CITYPULSE • PEOPLE • CITY • PROGRESS
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}