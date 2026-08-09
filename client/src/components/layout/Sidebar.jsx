import { NavLink, useNavigate } from "react-router-dom";
import { FaHome, FaUsers, FaMapMarkerAlt, FaBell, FaUser, FaSignOutAlt } from "react-icons/fa";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

function Sidebar() {
  const navigate = useNavigate();
  const { logout, user } = useContext(AuthContext);

  const menus = [
    { icon: <FaHome />, title: "Dashboard", path: "/dashboard" },
    { icon: <FaUsers />, title: "Contacts", path: "/contacts" },
    { icon: <FaMapMarkerAlt />, title: "Live Map", path: "/dashboard" },
    { icon: <FaBell />, title: "Alerts", path: "/alerts" },
    { icon: <FaUser />, title: "Profile", path: "/profile" },
  ];

  return (
    <aside className="hidden xl:flex flex-col w-80 h-screen sticky top-0 px-6 py-8">
      <div className="glass-card flex h-full flex-col p-6 gap-8">
        <div>
          <div className="inline-flex items-center gap-3 px-4 py-3 rounded-3xl bg-white/10 border border-white/10 mb-10">
            <div className="w-11 h-11 rounded-2xl bg-pink-500/20 flex items-center justify-center text-pink-100 text-xl shadow-lg shadow-pink-500/15">
              🚨
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">SafeHer</p>
              <h1 className="text-2xl font-semibold text-white">Security Dashboard</h1>
            </div>
          </div>

          <nav className="space-y-3">
            {menus.map((item) => (
              <NavLink
                key={item.title}
                to={item.path}
                className={({ isActive }) =>
                  `group flex items-center gap-4 rounded-3xl px-4 py-4 transition-all duration-200 ${
                    isActive
                      ? "bg-pink-500/15 text-pink-100 shadow-[0_18px_40px_rgba(236,72,153,0.18)]"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                <span className="text-lg">{item.icon}</span>
                <span className="text-sm font-medium">{item.title}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="mt-auto pt-4 border-t border-white/10">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-3xl bg-white/10 border border-white/10 flex items-center justify-center text-xl text-pink-100">
              {user?.name?.slice(0, 1) || "S"}
            </div>
            <div>
              <div className="text-sm font-semibold text-white">{user?.name || "User"}</div>
              <p className="text-xs text-slate-400">Protected Account</p>
            </div>
          </div>
          <button
            onClick={() => {
              logout();
              navigate("/");
            }}
            className="glass-button w-full px-4 py-3 rounded-3xl text-sm font-semibold text-white hover:bg-red-500/20"
          >
            <FaSignOutAlt className="inline-block mr-2" /> Logout
          </button>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
