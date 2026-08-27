import {
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  Home,
  FileText,
  User,
  LogOut,
  ShieldCheck,
} from "lucide-react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const navItem = (
    to,
    label,
    Icon,
    accent = "var(--gold)"
  ) => {
    const active = location.pathname === to;

    return (
      <Link
        to={to}
        className="focus-ring relative flex flex-col items-center gap-1 px-4 py-2 rounded-2xl text-[10px] font-semibold transition-all duration-200"
        style={{
          color: active
            ? accent
            : "var(--muted-2)",
          background: active
            ? `${accent}10`
            : "transparent",
          border: active
            ? `1px solid ${accent}22`
            : "1px solid transparent",
        }}
      >
        {active && (
          <span
            className="absolute -top-[1px] left-[28%] right-[28%] h-[2px] rounded-full"
            style={{
              background: accent,
              boxShadow: `0 0 10px ${accent}`,
            }}
          />
        )}

        <Icon
          size={19}
          strokeWidth={active ? 2.4 : 1.8}
        />

        <span>{label}</span>
      </Link>
    );
  };

  return (
    <>
      {/* TOP NAVBAR */}
      <header
        className="sticky top-0 z-30 flex items-center justify-between px-4 sm:px-5 py-3 border-b backdrop-blur-xl"
        style={{
          background:
            "linear-gradient(90deg, rgba(12,8,7,0.96), rgba(8,8,8,0.94))",
          borderColor:
            "rgba(245,185,66,0.12)",
          boxShadow:
            "0 8px 30px rgba(0,0,0,0.24)",
        }}
      >
        {/* BRAND */}
        <Link
          to="/"
          className="focus-ring flex items-center gap-3"
        >
          <div
            className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-2xl overflow-hidden shrink-0"
            style={{
              background: "#090909",
              border:
                "1px solid rgba(245,185,66,0.25)",
              boxShadow:
                "0 0 24px rgba(215,25,32,0.18)",
            }}
          >
            <img
              src="/CITYPULSE.png"
              alt="CityPulse"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="min-w-0">
            <div
              className="font-display font-bold text-lg sm:text-xl leading-none"
              style={{
                background:
                  "linear-gradient(90deg, #FFF7EA 0%, #F5B942 55%, #E53339 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              CityPulse
            </div>

            <div
              className="text-[9px] mt-1 tracking-[0.14em] hidden sm:block"
              style={{
                color: "var(--muted-2)",
              }}
            >
              மக்கள் குரல் • நகரத்தின் மாற்றம்
            </div>
          </div>
        </Link>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-2 sm:gap-3">
          {(user?.role === "ADMIN" ||
            user?.role === "AUTHORITY") && (
            <Link
              to="/admin"
              className="focus-ring hidden sm:flex items-center gap-2 text-xs font-semibold px-3 py-2 rounded-xl border"
              style={{
                background:
                  "rgba(215,25,32,0.06)",
                borderColor:
                  "rgba(215,25,32,0.18)",
                color: "#FF777B",
              }}
            >
              <ShieldCheck size={14} />
              Admin
            </Link>
          )}

          <div className="hidden sm:block text-right max-w-[160px]">
            <div
              className="text-[9px] uppercase tracking-wider"
              style={{
                color: "var(--muted-2)",
              }}
            >
              Citizen
            </div>

            <div
              className="text-xs font-semibold truncate mt-0.5"
              style={{
                color: "var(--text)",
              }}
            >
              {user?.name || "CityPulse User"}
            </div>
          </div>

          <button
            onClick={() => {
              logout();
              navigate("/login");
            }}
            className="focus-ring w-9 h-9 rounded-xl flex items-center justify-center transition-all"
            style={{
              background:
                "rgba(215,25,32,0.05)",
              border:
                "1px solid rgba(215,25,32,0.12)",
            }}
            title="Log out"
          >
            <LogOut
              size={16}
              style={{
                color: "var(--red-bright)",
              }}
            />
          </button>
        </div>
      </header>

      {/* MOBILE / PWA BOTTOM NAV */}
      <nav
        className="fixed bottom-3 left-3 right-3 z-30 sm:hidden rounded-[24px] border backdrop-blur-xl px-2 py-2"
        style={{
          background:
            "linear-gradient(145deg, rgba(19,13,11,0.97), rgba(8,8,8,0.98))",
          borderColor:
            "rgba(245,185,66,0.15)",
          boxShadow:
            "0 18px 45px rgba(0,0,0,0.42), 0 0 25px rgba(215,25,32,0.08)",
        }}
      >
        <div className="flex items-center justify-around">
          {navItem(
            "/",
            "Home",
            Home,
            "var(--gold)"
          )}

          {navItem(
            "/report",
            "Report",
            FileText,
            "var(--red-bright)"
          )}

          {navItem(
            "/my-reports",
            "My Reports",
            User,
            "#E7C67C"
          )}
        </div>
      </nav>
    </>
  );
}