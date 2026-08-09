import { useContext, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { FaBell, FaBars, FaTimes, FaShieldAlt } from "react-icons/fa";

const navLinks = [
  { label: "Dashboard", to: "/dashboard" },
  { label: "Contacts", to: "/contacts" },
  { label: "Live", to: "#live-location", anchor: true },
  { label: "Alerts", to: "/alerts" },
  { label: "Profile", to: "/profile" },
];

function Topbar() {
  const { user, logout } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="mx-auto mt-5 w-full max-w-[1280px] px-4 sm:px-6 lg:px-10 xl:px-[40px]">
      <div className="flex h-[72px] items-center justify-between gap-4 rounded-[24px] border border-white/10 bg-[rgba(7,11,22,0.8)] px-4 shadow-[0_18px_60px_rgba(2,6,23,0.28)] backdrop-blur-2xl sm:px-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-sky-400/20 bg-[rgba(79,140,255,0.14)] text-lg font-semibold text-sky-100">
            <FaShieldAlt />
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[var(--text-muted)]">SAFEHER</p>
            <p className="text-sm font-semibold text-[var(--text-primary)]">Personal Safety System</p>
          </div>
        </div>

        <button
          onClick={() => setMenuOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/6 text-[var(--text-primary)] md:hidden"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <nav className="hidden items-center gap-2 md:flex">
          {navLinks.map((item) =>
            item.anchor ? (
              <a
                key={item.label}
                href={item.to}
                className="rounded-2xl px-3.5 py-2 text-sm font-medium text-[var(--text-secondary)] transition hover:bg-white/8 hover:text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            ) : (
              <NavLink
                key={item.label}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-2xl px-3.5 py-2 text-sm font-medium transition ${
                    isActive ? "bg-[rgba(79,140,255,0.16)] text-sky-100" : "text-[var(--text-secondary)] hover:bg-white/8 hover:text-[var(--text-primary)]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/12 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-emerald-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400" /> Protected
          </span>
          <button className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/6 text-[var(--text-secondary)]">
            <FaBell />
          </button>
          <div className="flex h-10 min-w-[42px] items-center justify-center rounded-2xl border border-white/10 bg-white/8 text-sm font-semibold text-[var(--text-primary)]">
            {user?.name?.slice(0, 1) || "S"}
          </div>
          <button onClick={handleLogout} className="rounded-2xl border border-white/10 bg-white/6 px-3.5 py-2 text-sm font-semibold text-[var(--text-primary)] transition hover:bg-white/10">
            Logout
          </button>
        </div>
      </div>

      <div className={`${menuOpen ? "max-h-[320px] opacity-100" : "max-h-0 opacity-0"} overflow-hidden transition-[max-height,opacity] duration-300 md:hidden`}>
        <div className="mt-4 flex flex-col gap-2 rounded-[22px] border border-white/10 bg-[rgba(7,11,22,0.8)] p-3">
          {navLinks.map((item) =>
            item.anchor ? (
              <a
                key={item.label}
                href={item.to}
                className="rounded-2xl px-3.5 py-3 text-sm font-medium text-[var(--text-secondary)] transition hover:bg-white/8 hover:text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            ) : (
              <NavLink
                key={item.label}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-2xl px-3.5 py-3 text-sm font-medium transition ${
                    isActive ? "bg-[rgba(79,140,255,0.16)] text-sky-100" : "text-[var(--text-secondary)] hover:bg-white/8 hover:text-[var(--text-primary)]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            )
          )}
          <div className="mt-2 flex items-center gap-2">
            <button onClick={handleLogout} className="rounded-2xl border border-white/10 bg-white/6 px-3.5 py-3 text-sm font-semibold text-[var(--text-primary)]">
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
