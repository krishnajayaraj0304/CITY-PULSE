import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  ArrowLeft,
  ArrowRight,
  HeartPulse,
  LockKeyhole,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  UserRound,
  Users,
} from "lucide-react";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await register(form);
      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  }

  const fields = [
    {
      key: "name",
      label: "Full name",
      type: "text",
      placeholder: "Your name",
      icon: UserRound,
      required: true,
      accent: "var(--gold)",
    },
    {
      key: "email",
      label: "Email address",
      type: "email",
      placeholder: "you@example.com",
      icon: Mail,
      required: true,
      accent: "var(--red-bright)",
    },
    {
      key: "phone",
      label: "Phone number",
      type: "tel",
      placeholder: "98765 43210",
      icon: Phone,
      required: false,
      accent: "var(--gold)",
    },
    {
      key: "password",
      label: "Password",
      type: "password",
      placeholder: "••••••••",
      icon: LockKeyhole,
      required: true,
      accent: "var(--red-bright)",
    },
  ];

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{
        background:
          "linear-gradient(145deg, #070707 0%, #130B08 48%, #090909 100%)",
      }}
    >
      {/* Background glows */}
      <div
        className="absolute top-[-180px] right-[-100px] w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(245,185,66,0.18), transparent 68%)",
          filter: "blur(20px)",
        }}
      />

      <div
        className="absolute bottom-[-200px] left-[-140px] w-[560px] h-[560px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(215,25,32,0.22), transparent 66%)",
          filter: "blur(26px)",
        }}
      />

      {/* background grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(245,185,66,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(215,25,32,0.025) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "linear-gradient(to bottom, black, transparent 90%)",
        }}
      />

      {/* Tamil atmosphere */}
      <div
        className="absolute hidden lg:block left-[4%] bottom-[2%] text-[360px] font-black leading-none select-none pointer-events-none"
        style={{
          color: "transparent",
          WebkitTextStroke:
            "1px rgba(245,185,66,0.045)",
        }}
      >
        ம
      </div>

      <div className="relative z-10 min-h-screen grid lg:grid-cols-[0.9fr_1.1fr]">
        {/* LEFT INFO PANEL */}
        <section className="hidden lg:flex flex-col justify-between px-14 xl:px-20 py-12">
          <button
            onClick={() => navigate("/login")}
            className="focus-ring w-fit flex items-center gap-2 text-xs font-semibold rounded-xl px-3 py-2 border"
            style={{
              color: "var(--muted)",
              borderColor: "rgba(245,185,66,0.12)",
              background: "rgba(255,255,255,0.02)",
            }}
          >
            <ArrowLeft size={14} />
            Back to Login
          </button>

          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-8">
              <div
                className="relative w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(145deg, #26110F, #090909)",
                  border:
                    "1px solid rgba(245,185,66,0.35)",
                  boxShadow:
                    "0 0 32px rgba(215,25,32,0.20)",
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
                      "linear-gradient(90deg, #FFF7EA, #F5B942, #E5363C)",
                    WebkitBackgroundClip: "text",
                    color: "transparent",
                  }}
                >
                  CityPulse
                </div>

                <div
                  className="text-[10px] uppercase tracking-[0.22em]"
                  style={{
                    color: "var(--muted-2)",
                  }}
                >
                  Tamil Nadu Civic Network
                </div>
              </div>
            </div>

            <div
              className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold mb-6"
              style={{
                background:
                  "rgba(245,185,66,0.06)",
                borderColor:
                  "rgba(245,185,66,0.18)",
                color: "var(--gold)",
              }}
            >
              <Users size={14} />
              Join the People-Powered Network
            </div>

            <h1
              className="font-display font-bold leading-[0.98] mb-5"
              style={{
                fontSize:
                  "clamp(3.2rem, 5vw, 5.8rem)",
              }}
            >
              <span style={{ color: "#FFF7EA" }}>
                One citizen.
              </span>

              <br />

              <span
                style={{
                  background:
                    "linear-gradient(90deg, #F5B942, #E52F35)",
                  WebkitBackgroundClip: "text",
                  color: "transparent",
                }}
              >
                One stronger city.
              </span>
            </h1>

            <p
              className="text-base leading-relaxed max-w-lg"
              style={{
                color: "var(--muted)",
              }}
            >
              Every report becomes part of a larger civic
              picture. Join CityPulse and help your city
              respond faster, smarter and more transparently.
            </p>

            <div className="grid grid-cols-3 gap-3 mt-9">
              {[
                {
                  icon: MapPin,
                  number: "01",
                  title: "Report",
                  tamil: "புகார்",
                },
                {
                  icon: ShieldCheck,
                  number: "02",
                  title: "Track",
                  tamil: "நம்பிக்கை",
                },
                {
                  icon: HeartPulse,
                  number: "03",
                  title: "Improve",
                  tamil: "மாற்றம்",
                },
              ].map(({ icon: Icon, number, title, tamil }) => (
                <div
                  key={title}
                  className="rounded-2xl border p-4"
                  style={{
                    background:
                      "linear-gradient(145deg, rgba(25,18,14,0.86), rgba(10,10,10,0.88))",
                    borderColor:
                      "rgba(245,185,66,0.12)",
                  }}
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      size={19}
                      style={{
                        color: "var(--gold)",
                      }}
                    />

                    <span
                      className="font-mono text-[10px]"
                      style={{
                        color: "var(--red-bright)",
                      }}
                    >
                      {number}
                    </span>
                  </div>

                  <div className="text-xs font-semibold mt-4">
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

          <div
            className="text-xs"
            style={{
              color: "var(--muted-2)",
            }}
          >
            மக்கள் குரல் • நகரத்தின் மாற்றம் • தமிழ்நாடு
          </div>
        </section>

        {/* REGISTER PANEL */}
        <section className="flex items-center justify-center px-5 sm:px-8 py-10">
          <div className="w-full max-w-xl">
            {/* Mobile brand */}
            <div className="lg:hidden text-center mb-7">
              <div
                className="mx-auto w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
                style={{
                  background:
                    "linear-gradient(145deg, #26110F, #090909)",
                  border:
                    "1px solid rgba(245,185,66,0.32)",
                  boxShadow:
                    "0 0 30px rgba(215,25,32,0.18)",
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

              <div className="font-display text-3xl font-bold">
                Join CityPulse
              </div>

              <div
                className="text-xs mt-2"
                style={{
                  color: "var(--gold)",
                }}
              >
                மக்கள் குரல் • நகரத்தின் மாற்றம்
              </div>
            </div>

            <div
              className="rounded-[30px] border p-6 sm:p-8 relative overflow-hidden"
              style={{
                background:
                  "linear-gradient(145deg, rgba(24,18,14,0.97), rgba(9,9,9,0.98))",
                borderColor:
                  "rgba(245,185,66,0.18)",
                boxShadow:
                  "0 30px 85px rgba(0,0,0,0.48), 0 0 45px rgba(245,185,66,0.06)",
                backdropFilter: "blur(18px)",
              }}
            >
              <div
                className="absolute top-0 left-[12%] right-[12%] h-px"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, #F5B942, #D71920, transparent)",
                }}
              />

              <div className="mb-7">
                <div
                  className="text-[11px] uppercase tracking-[0.2em] font-semibold mb-2"
                  style={{
                    color: "var(--gold)",
                  }}
                >
                  Citizen Registration
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                  Create your civic identity
                </h2>

                <p
                  className="text-sm mt-2 leading-relaxed"
                  style={{
                    color: "var(--muted)",
                  }}
                >
                  Join CityPulse to report local issues and
                  follow their progress from one place.
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                className="grid sm:grid-cols-2 gap-4"
              >
                {fields.map(
                  ({
                    key,
                    label,
                    type,
                    placeholder,
                    icon: Icon,
                    required,
                    accent,
                  }) => (
                    <div
                      key={key}
                      className={
                        key === "password"
                          ? "sm:col-span-2"
                          : ""
                      }
                    >
                      <label
                        className="text-xs font-medium"
                        style={{
                          color: "var(--muted)",
                        }}
                      >
                        {label}

                        {!required && (
                          <span
                            className="ml-1"
                            style={{
                              color: "var(--muted-2)",
                            }}
                          >
                            (optional)
                          </span>
                        )}
                      </label>

                      <div className="relative mt-1.5">
                        <Icon
                          size={16}
                          className="absolute left-3.5 top-1/2 -translate-y-1/2"
                          style={{
                            color: accent,
                          }}
                        />

                        <input
                          type={type}
                          required={required}
                          value={form[key]}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              [key]: e.target.value,
                            })
                          }
                          className="focus-ring city-input w-full pl-10 pr-4 py-3 rounded-xl text-sm"
                          placeholder={placeholder}
                        />
                      </div>
                    </div>
                  )
                )}

                {error && (
                  <div
                    className="sm:col-span-2 text-xs rounded-xl border px-3 py-2.5"
                    style={{
                      background:
                        "rgba(215,25,32,0.08)",
                      borderColor:
                        "rgba(215,25,32,0.20)",
                      color: "#FF888C",
                    }}
                  >
                    {error}
                  </div>
                )}

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="focus-ring btn-city-primary w-full py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {loading
                      ? "Creating account..."
                      : "Join CityPulse"}

                    {!loading && (
                      <ArrowRight size={16} />
                    )}
                  </button>
                </div>
              </form>

              <div
                className="mt-5 rounded-xl border px-4 py-3 flex gap-3"
                style={{
                  background:
                    "rgba(245,185,66,0.035)",
                  borderColor:
                    "rgba(245,185,66,0.10)",
                }}
              >
                <ShieldCheck
                  size={17}
                  className="shrink-0 mt-0.5"
                  style={{
                    color: "var(--gold)",
                  }}
                />

                <p
                  className="text-[11px] leading-relaxed"
                  style={{
                    color: "var(--muted-2)",
                  }}
                >
                  Your account is used only to connect your
                  civic reports and their progress within
                  CityPulse.
                </p>
              </div>
            </div>

            <p
              className="text-sm mt-6 text-center"
              style={{
                color: "var(--muted)",
              }}
            >
              Already have an account?{" "}
              <Link
                to="/login"
                className="focus-ring font-semibold"
                style={{
                  color: "var(--gold)",
                }}
              >
                Log in
              </Link>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}