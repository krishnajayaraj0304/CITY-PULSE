import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  LayoutGrid,
  Map,
  BarChart3,
  Sparkles,
  LogOut,
  ArrowLeftCircle,
  ShieldCheck,
} from "lucide-react";

const LINKS = [
  {
    to: "/admin",
    label: "Dashboard",
    icon: LayoutGrid,
    end: true,
    accent: "var(--red)",
  },
  {
    to: "/admin/heatmap",
    label: "Civic Heatmap",
    icon: Map,
    accent: "var(--gold)",
  },
  {
    to: "/admin/intelligence",
    label: "Intelligence",
    icon: Sparkles,
    accent: "#E5484D",
  },
  {
    to: "/admin/analytics",
    label: "Analytics",
    icon: BarChart3,
    accent: "#F5B942",
  },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <aside
      className="hidden md:flex flex-col w-64 shrink-0 border-r px-4 py-5 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, rgba(16,10,9,0.98) 0%, rgba(8,8,8,0.99) 65%, rgba(12,8,7,0.99) 100%)",
        borderColor: "rgba(245,185,66,0.16)",
      }}
    >
      {/* Decorative glow */}
      <div
        className="absolute -top-24 -left-16 w-56 h-56 rounded-full pointer-events-none"
        style={{
          background: "rgba(215,25,32,0.12)",
          filter: "blur(55px)",
        }}
      />

      <div
        className="absolute bottom-20 -right-20 w-48 h-48 rounded-full pointer-events-none"
        style={{
          background: "rgba(245,185,66,0.07)",
          filter: "blur(55px)",
        }}
      />

      {/* Brand */}
      <div className="relative z-10">
        <div className="flex items-center gap-3 px-2 mb-2">
          <div
            className="relative w-12 h-12 rounded-2xl overflow-hidden shrink-0"
            style={{
              background: "#090909",
              border: "1px solid rgba(245,185,66,0.30)",
              boxShadow:
                "0 0 24px rgba(215,25,32,0.18), inset 0 0 16px rgba(245,185,66,0.04)",
            }}
          >
            <img
              src="/CITYPULSE.png"
              alt="CityPulse logo"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="min-w-0">
            <div
              className="font-display font-bold text-xl leading-none"
              style={{
                background:
                  "linear-gradient(90deg, #FFF7EA 0%, #F5B942 45%, #E73939 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              CityPulse
            </div>

            <div
              className="text-[10px] mt-1 tracking-[0.16em] uppercase"
              style={{ color: "var(--muted-2)" }}
            >
              Tamil Nadu Civic Network
            </div>
          </div>
        </div>

        <div className="city-pulse-line my-4" />

        {/* Identity strip */}
        <div
          className="mx-2 mb-6 rounded-xl px-3 py-2.5 border"
          style={{
            background:
              "linear-gradient(135deg, rgba(215,25,32,0.10), rgba(245,185,66,0.04))",
            borderColor: "rgba(215,25,32,0.22)",
          }}
        >
          <div className="flex items-center gap-2">
            <ShieldCheck
              size={14}
              style={{ color: "var(--gold)" }}
            />

            <span
              className="text-[11px] font-semibold"
              style={{ color: "var(--text)" }}
            >
              Admin Control Room
            </span>
          </div>

          <div
            className="text-[10px] mt-1"
            style={{ color: "var(--muted-2)" }}
          >
            மக்கள் • புகார் • நடவடிக்கை
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex flex-col gap-2">
        {LINKS.map(({ to, label, icon: Icon, end, accent }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className="focus-ring group flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all duration-200"
            style={({ isActive }) => ({
              background: isActive
                ? "linear-gradient(90deg, rgba(215,25,32,0.16), rgba(245,185,66,0.05))"
                : "transparent",
              border: isActive
                ? "1px solid rgba(215,25,32,0.22)"
                : "1px solid transparent",
              color: isActive
                ? "var(--text)"
                : "var(--muted)",
              boxShadow: isActive
                ? "0 8px 22px rgba(0,0,0,0.18)"
                : "none",
            })}
          >
            {({ isActive }) => (
              <>
                <span
                  className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200"
                  style={{
                    background: isActive
                      ? `${accent}22`
                      : "rgba(255,255,255,0.025)",
                    color: isActive
                      ? accent
                      : "var(--muted-2)",
                    border: isActive
                      ? `1px solid ${accent}44`
                      : "1px solid rgba(255,255,255,0.03)",
                  }}
                >
                  <Icon size={16} />
                </span>

                <span className="flex-1">
                  {label}
                </span>

                {isActive && (
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{
                      background: accent,
                      boxShadow: `0 0 10px ${accent}`,
                    }}
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="relative z-10 mt-auto flex flex-col gap-2">
        <div className="city-pulse-line mb-2 opacity-50" />

        <button
          onClick={() => navigate("/")}
          className="focus-ring flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition-all duration-200"
          style={{
            color: "var(--muted)",
            background: "rgba(255,255,255,0.02)",
          }}
        >
          <ArrowLeftCircle
            size={17}
            style={{ color: "var(--gold)" }}
          />
          Citizen App
        </button>

        <button
          onClick={() => {
            logout();
            navigate("/login");
          }}
          className="focus-ring flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition-all duration-200"
          style={{
            color: "var(--muted)",
            background: "rgba(255,255,255,0.02)",
          }}
        >
          <LogOut
            size={17}
            style={{ color: "var(--red-bright)" }}
          />
          Log out
        </button>

        <div
          className="mt-2 rounded-xl border px-3 py-3"
          style={{
            background: "rgba(255,255,255,0.02)",
            borderColor: "rgba(245,185,66,0.10)",
          }}
        >
          <div
            className="text-[10px] uppercase tracking-wider"
            style={{ color: "var(--muted-2)" }}
          >
            Active Administrator
          </div>

          <div
            className="text-xs mt-1 font-semibold truncate"
            style={{ color: "var(--text)" }}
          >
            {user?.name || "City Admin"}
          </div>

          <div
            className="text-[10px] mt-1"
            style={{ color: "var(--gold)" }}
          >
            மக்கள் சேவைக்காக
          </div>
        </div>
      </div>
    </aside>
  );
}