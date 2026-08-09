from pathlib import Path

files = {
    "src/App.jsx": '''import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Contacts from "./pages/Contacts";
import Alerts from "./pages/Alerts";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: "rgba(15, 23, 42, 0.96)",
            color: "#f8fafc",
            border: "1px solid rgba(236, 72, 153, 0.18)",
            backdropFilter: "blur(18px)",
          },
          success: {
            icon: '✅',
          },
          error: {
            icon: '⚠️',
          },
          loading: {
            icon: '⏳',
          },
        }}
      />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/alerts" element={<Alerts />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
''',
    "src/index.css": '''@import "tailwindcss";

:root {
  color-scheme: dark;
  font-family: "Inter", sans-serif;
  --surface: rgba(255, 255, 255, 0.06);
  --surface-soft: rgba(255, 255, 255, 0.04);
  --surface-strong: rgba(255, 255, 255, 0.12);
  --border: rgba(255, 255, 255, 0.14);
  --shadow: 0 30px 90px rgba(0, 0, 0, 0.35);
  --accent: #ec4899;
  --accent-soft: rgba(236, 72, 153, 0.16);
  --danger: #ef4444;
  --success: #10b981;
  --info: #7c3aed;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  min-height: 100vh;
  font-family: "Inter", sans-serif;
  color: #f8fafc;
  background: radial-gradient(circle at 15% 12%, rgba(236, 72, 153, 0.09), transparent 16%),
    radial-gradient(circle at 88% 8%, rgba(59, 130, 246, 0.08), transparent 14%),
    radial-gradient(circle at 80% 90%, rgba(148, 163, 184, 0.05), transparent 20%),
    linear-gradient(180deg, #050611 0%, #0c1224 100%);
}

body::before {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  background-image: radial-gradient(circle at 10% 10%, rgba(236, 72, 153, 0.08), transparent 20%),
    radial-gradient(circle at 70% 18%, rgba(59, 130, 246, 0.07), transparent 16%),
    radial-gradient(circle at 88% 85%, rgba(167, 139, 250, 0.06), transparent 18%);
  opacity: 0.75;
}

body::after {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  background-image: radial-gradient(circle, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 110px 110px;
  opacity: 0.18;
}

button,
input,
textarea,
select {
  font: inherit;
}

::selection {
  background: rgba(236, 72, 153, 0.35);
  color: white;
}

::-webkit-scrollbar {
  width: 10px;
}

::-webkit-scrollbar-thumb {
  background: rgba(236, 72, 153, 0.38);
  border-radius: 999px;
}

.glass-card,
.glass-panel,
.glass-shell {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.14);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  box-shadow: var(--shadow);
}

.glass-card {
  border-radius: 28px;
}

.glass-panel {
  border-radius: 32px;
}

.glass-button {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.16);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  transition: transform 200ms ease, box-shadow 200ms ease, background-color 200ms ease;
}

.glass-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 18px 60px rgba(236, 72, 153, 0.18);
}

.input-glass {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: #f8fafc;
}

.input-glass:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(236, 72, 153, 0.16);
  border-color: rgba(236, 72, 153, 0.35);
}

.btn-primary {
  background: linear-gradient(135deg, rgba(236, 72, 153, 0.95), rgba(168, 85, 247, 0.95));
  color: white;
}

.btn-danger {
  background: linear-gradient(135deg, rgba(239, 68, 68, 0.95), rgba(244, 63, 94, 0.95));
  color: white;
}

.badge-glow {
  background: rgba(236, 72, 153, 0.14);
  color: #f8fafc;
  box-shadow: 0 12px 30px rgba(236, 72, 153, 0.15);
}

.txt-glow {
  text-shadow: 0 20px 60px rgba(236, 72, 153, 0.18);
}
''',
    "src/components/layout/Sidebar.jsx": '''import { NavLink, useNavigate } from "react-router-dom";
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
''',
    "src/components/layout/Topbar.jsx": '''import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { FaShieldAlt, FaBell } from "react-icons/fa";

function Topbar() {
  const { user } = useContext(AuthContext);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="glass-panel p-6 rounded-3xl mb-8 flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
      <div className="space-y-2">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{greeting}, {user?.name || "Guardian"}</p>
        <h1 className="text-4xl font-semibold text-white">Your Safety Dashboard</h1>
        <p className="max-w-2xl text-slate-300">Monitor your emergency network, send help instantly, and stay protected with premium security insights.</p>
      </div>
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        <div className="glass-button px-5 py-4 rounded-3xl flex items-center gap-3 text-sm text-white">
          <FaShieldAlt className="text-pink-400" />
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">System</p>
            <p className="text-sm font-semibold">Protected</p>
          </div>
        </div>
        <button className="glass-button px-5 py-4 rounded-3xl flex items-center gap-3 text-sm text-white">
          <FaBell className="text-slate-300" />
          Notifications
        </button>
      </div>
    </div>
  );
}

export default Topbar;
''',
    "src/components/dashboard/StatsCard.jsx": '''import { motion } from "framer-motion";

function StatsCard({ title, value, subtitle, icon, accent }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="glass-card p-6 border border-white/10"
    >
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-slate-400">{title}</p>
          <h2 className="text-4xl font-semibold text-white mt-3">{value}</h2>
        </div>
        <div className={`w-12 h-12 rounded-3xl flex items-center justify-center ${accent}`}>
          {icon}
        </div>
      </div>
      <p className="text-sm text-slate-400">{subtitle}</p>
    </motion.div>
  );
}

export default StatsCard;
''',
    "src/components/dashboard/LiveMap.jsx": '''import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { FaMapMarkerAlt } from "react-icons/fa";

function LiveMap() {
  const [position, setPosition] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (location) => {
        setPosition([location.coords.latitude, location.coords.longitude]);
      },
      () => {
        setError("Location permission denied");
      }
    );
  }, []);

  return (
    <div className="glass-card p-6 rounded-3xl">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between mb-6">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Live Location</p>
          <h2 className="text-3xl font-semibold text-white mt-3">GPS Active</h2>
          <p className="mt-2 text-slate-300">Your current position updates automatically as you move.</p>
        </div>
        <div className="glass-button px-4 py-2 rounded-3xl border-white/10 flex items-center gap-2 text-sm text-white">
          <FaMapMarkerAlt /> GPS Active
        </div>
      </div>
      {error ? (
        <div className="rounded-3xl border border-red-500/20 bg-red-500/10 p-8 text-red-200">{error}</div>
      ) : (
        <div className="rounded-3xl overflow-hidden border border-white/10 shadow-xl">
          {position ? (
            <MapContainer center={position} zoom={15} scrollWheelZoom={false} style={{ height: 420, width: '100%' }}>
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <Marker position={position}>
                <Popup>You are here</Popup>
              </Marker>
            </MapContainer>
          ) : (
            <div className="flex h-96 items-center justify-center text-slate-400">Loading map...</div>
          )}
        </div>
      )}
    </div>
  );
}

export default LiveMap;
''',
    "src/components/dashboard/NearbyServices.jsx": '''import { useEffect, useState } from "react";
import { FaHospital, FaShieldAlt, FaPrescriptionBottleAlt, FaAmbulance } from "react-icons/fa";

function NearbyServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!navigator.geolocation) {
      setServices([]);
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      const query = `
      [out:json];
      (
        node["amenity"="hospital"](around:5000,${lat},${lon});
        node["amenity"="police"](around:5000,${lat},${lon});
        node["amenity"="pharmacy"](around:5000,${lat},${lon});
      );
      out center;
      `;

      try {
        const response = await fetch("https://overpass-api.de/api/interpreter", { method: "POST", body: query });
        const data = await response.json();
        setServices(data.elements.slice(0, 6));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    });
  }, []);

  const iconMap = {
    hospital: <FaHospital className="text-red-400" />,
    police: <FaShieldAlt className="text-blue-400" />,
    pharmacy: <FaPrescriptionBottleAlt className="text-emerald-400" />,
  };

  return (
    <div className="glass-card p-6 rounded-3xl">
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Nearby Services</p>
          <h2 className="text-3xl font-semibold text-white mt-3">Emergency Resources</h2>
        </div>
        <span className="badge-glow px-4 py-2 rounded-3xl text-sm">Radius 5km</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {loading ? (
          <div className="glass-panel p-8 text-slate-400">Discovering nearby services…</div>
        ) : services.length === 0 ? (
          <div className="glass-panel p-8 text-slate-400">No nearby services found yet.</div>
        ) : (
          services.map((service) => {
            const type = service.tags.amenity;
            return (
              <div key={service.id} className="glass-panel p-5 rounded-3xl border-white/10">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-3xl bg-white/10 flex items-center justify-center text-2xl">
                    {iconMap[type] || <FaAmbulance className="text-pink-400" />}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white">{service.tags.name || type}</h3>
                    <p className="text-slate-400 text-sm">{type} service</p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-4 text-sm text-slate-300">
                  <span>{service.tags.distance ? `${service.tags.distance} km` : `Location available`}</span>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${service.lat},${service.lon}`}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-button px-4 py-2 rounded-3xl text-sm text-white"
                  >
                    Navigate
                  </a>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default NearbyServices;
''',
    "src/components/dashboard/AlertHistory.jsx": '''import { useEffect, useState } from "react";
import { getAlertHistory } from "../../services/alertService";

function AlertHistory() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const loadAlerts = async () => {
      try {
        const data = await getAlertHistory();
        setAlerts(data.slice(0, 6));
      } catch (error) {
        console.error(error);
      }
    };

    loadAlerts();
  }, []);

  return (
    <div className="glass-card p-6 rounded-3xl">
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Alert History</p>
          <h2 className="text-3xl font-semibold text-white mt-3">Recent SOS Events</h2>
        </div>
        <span className="badge-glow px-4 py-2 rounded-3xl text-sm">Live</span>
      </div>
      <div className="space-y-4">
        {alerts.length === 0 ? (
          <div className="glass-panel p-6 text-slate-400">No recent alerts yet.</div>
        ) : (
          alerts.map((alert) => (
            <div key={alert._id} className="glass-panel p-5 rounded-3xl border-white/10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xl font-semibold text-white">🚨 SOS Alert</div>
                  <p className="text-slate-400 text-sm mt-1">{new Date(alert.createdAt).toLocaleString()}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${alert.status === 'Sent' ? 'bg-emerald-500/15 text-emerald-200' : 'bg-rose-500/15 text-rose-300'}`}>
                  {alert.status}
                </span>
              </div>
              <div className="mt-4 text-slate-300 text-sm">
                Location shared with emergency contacts.
              </div>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm text-slate-400">
                <div>
                  <p className="text-slate-300">Latitude</p>
                  <p>{alert.latitude}</p>
                </div>
                <div>
                  <p className="text-slate-300">Longitude</p>
                  <p>{alert.longitude}</p>
                </div>
                <div>
                  <p className="text-slate-300">Telegram Sent</p>
                  <p>{alert.telegramSent}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default AlertHistory;
''',
    "src/components/AddContactModal.jsx": '''import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { addContact, updateContact } from "../services/contactService";

function AddContactModal({ onClose, onContactAdded, editContact }) {
  const [name, setName] = useState(editContact?.name || "");
  const [phone, setPhone] = useState(editContact?.phone || "");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setName(editContact?.name || "");
    setPhone(editContact?.phone || "");
  }, [editContact]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !phone) {
      toast.error("Name and phone are required");
      return;
    }

    try {
      setLoading(true);
      if (editContact) {
        await updateContact(editContact._id, { name, phone });
        toast.success("Contact Updated Successfully");
      } else {
        await addContact({ name, phone });
        toast.success("Contact Added Successfully");
      }
      onContactAdded();
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to save contact");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4">
      <div className="glass-panel w-full max-w-lg rounded-[28px] border-white/10 p-8 shadow-2xl">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-3xl font-semibold text-white">{editContact ? "Edit Emergency Contact" : "Add Emergency Contact"}</h2>
            <p className="mt-2 text-slate-400">Securely manage the people who will receive your SOS alerts.</p>
          </div>
          <button onClick={onClose} className="text-slate-300 hover:text-white text-2xl">×</button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5">
          <label className="block text-slate-300 text-sm">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input-glass w-full rounded-3xl px-5 py-4 text-white"
            placeholder="Contact Name"
          />
          <label className="block text-slate-300 text-sm">Phone Number</label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="input-glass w-full rounded-3xl px-5 py-4 text-white"
            placeholder="Phone Number"
          />
          <div className="flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={onClose} className="glass-button w-full rounded-3xl px-5 py-4 text-sm text-slate-200">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-primary w-full rounded-3xl px-5 py-4 text-sm font-semibold">
              {loading ? "Saving..." : "Save Contact"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddContactModal;
''',
    "src/components/SOSButton.jsx": '''import { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import api from "../services/api";

function SOSButton() {
  const [loading, setLoading] = useState(false);

  const sendSOS = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported.");
      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          await api.post("/alert/send", {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
          toast.success("🚨 SOS Alert Sent Successfully!");
        } catch (error) {
          toast.error(error.response?.data?.message || "Failed to send SOS");
        } finally {
          setLoading(false);
        }
      },
      () => {
        toast.error("Location permission denied.");
        setLoading(false);
      }
    );
  };

  return (
    <div className="glass-card p-8 rounded-3xl border-white/10 shadow-2xl">
      <div className="text-center mb-5">
        <p className="text-sm uppercase tracking-[0.4em] text-slate-400">Emergency SOS</p>
        <h2 className="text-4xl font-semibold text-white mt-3">Need Immediate Help?</h2>
        <p className="mt-3 text-slate-300">Your location will be shared with your emergency contacts.</p>
      </div>

      <div className="relative flex justify-center">
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={sendSOS}
          disabled={loading}
          className="relative flex h-56 w-56 items-center justify-center rounded-full bg-red-500 text-white text-3xl font-bold shadow-[0_0_0_18px_rgba(239,68,68,0.16)] hover:shadow-[0_0_0_36px_rgba(239,68,68,0.14)] transition-all duration-300"
        >
          {loading ? "Sending..." : "SOS"}
        </motion.button>
        <span className="pointer-events-none absolute inset-0 rounded-full border border-red-500/20 animate-pulse"></span>
      </div>

      <div className="mt-6 text-center text-slate-300">
        Hold or click to send an emergency alert to your network.
      </div>
    </div>
  );
}

export default SOSButton;
''',
    "src/pages/Dashboard.jsx": '''import { useEffect, useState } from "react";
import {
  FaShieldAlt,
  FaUsers,
  FaBell,
} from "react-icons/fa";
import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import StatsCard from "../components/dashboard/StatsCard";
import LiveMap from "../components/dashboard/LiveMap";
import NearbyServices from "../components/dashboard/NearbyServices";
import AlertHistory from "../components/dashboard/AlertHistory";
import AddContactModal from "../components/AddContactModal";
import SOSButton from "../components/SOSButton";
import {
  getContacts,
  deleteContact,
  getTelegramLink,
  getTelegramStatus,
  disconnectTelegram,
} from "../services/contactService";
import { getAlertHistory } from "../services/alertService";
import { FaTrash, FaPlus } from "react-icons/fa";
import toast from "react-hot-toast";

function Dashboard() {
  const [contacts, setContacts] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [connecting, setConnecting] = useState({});

  useEffect(() => {
    loadContacts();
    loadAlerts();
  }, []);

  const loadContacts = async () => {
    try {
      const data = await getContacts();
      setContacts(data);
    } catch (error) {
      toast.error("Failed to load contacts");
    }
  };

  const loadAlerts = async () => {
    try {
      const data = await getAlertHistory();
      setAlerts(data);
    } catch (error) {
      toast.error("Failed to load alerts");
    }
  };

  const connectedCount = contacts.filter((item) => item.telegramChatId).length;
  const statusText = connectedCount > 0 ? "SAFE & PROTECTED" : "SETUP REQUIRED";

  const handleDelete = async (contactId) => {
    try {
      await deleteContact(contactId);
      toast.success("Contact Deleted Successfully");
      loadContacts();
    } catch (error) {
      toast.error("Failed to delete contact");
    }
  };

  const pollTelegramConnection = async (contactId) => {
    const maxAttempts = 12;
    const delayMs = 5000;

    for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
      try {
        const status = await getTelegramStatus(contactId);
        if (status.connected) {
          toast.success("Telegram Connected!");
          await loadContacts();
          return true;
        }
      } catch {
        // ignore and retry
      }

      if (attempt < maxAttempts - 1) {
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }
    }

    toast.error("Telegram connection was not completed. Please press START in Telegram and retry.");
    return false;
  };

  const handleConnectTelegram = async (contact) => {
    try {
      setConnecting((prev) => ({ ...prev, [contact._id]: true }));
      const { telegramUrl } = await getTelegramLink(contact._id);
      window.open(telegramUrl, "_blank");
      toast.success("Open Telegram and press START to complete connection.");
      await pollTelegramConnection(contact._id);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to generate Telegram link");
    } finally {
      setConnecting((prev) => ({ ...prev, [contact._id]: false }));
    }
  };

  const handleDisconnectTelegram = async (contactId) => {
    try {
      await disconnectTelegram(contactId);
      toast.success("Telegram disconnected successfully");
      loadContacts();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to disconnect Telegram");
    }
  };

  return (
    <div className="min-h-screen text-white">
      <div className="flex flex-col xl:flex-row">
        <Sidebar />
        <main className="flex-1 p-6 xl:p-8">
          <Topbar />

          <section className="glass-panel p-8 rounded-[36px] mb-8 border-white/10 shadow-2xl">
            <div className="grid gap-6 lg:grid-cols-[1.7fr_1fr] items-center">
              <div className="space-y-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-pink-500/15 px-4 py-2 text-xs uppercase tracking-[0.35em] text-pink-200">Premium Protection</span>
                <h2 className="text-5xl font-semibold text-white leading-tight">Your Safety, Connected.</h2>
                <p className="max-w-2xl text-slate-300 text-lg">Monitor your emergency network and stay protected wherever you go with real-time location alerts and connected contacts.</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="glass-card p-5 rounded-3xl border-white/10">
                    <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Status</p>
                    <p className="mt-4 text-3xl font-semibold text-white">{statusText}</p>
                  </div>
                  <div className="glass-card p-5 rounded-3xl border-white/10">
                    <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Contacts Connected</p>
                    <p className="mt-4 text-3xl font-semibold text-white">{connectedCount}</p>
                  </div>
                </div>
              </div>
              <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-white/5 to-white/10 p-8 shadow-2xl">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-slate-400">System Protected</p>
                    <h3 className="text-2xl font-semibold text-white">Live SOS Control</h3>
                  </div>
                  <div className="badge-glow px-3 py-2 rounded-3xl text-xs uppercase">Stable</div>
                </div>
                <div className="space-y-4 text-slate-300">
                  <p><span className="text-white font-semibold">Emergency alerts</span> are fully operational.</p>
                  <p><span className="text-white font-semibold">Telegram integration</span> is available for connected contacts.</p>
                  <p><span className="text-white font-semibold">GPS</span> will share your exact location securely.</p>
                </div>
              </div>
            </div>
          </section>

          <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
            <div className="space-y-6">
              <div className="grid gap-6 md:grid-cols-3">
                <StatsCard title="Emergency Contacts" value={contacts.length || 0} subtitle="People ready to respond" icon={<FaUsers />} accent="bg-pink-500/20 text-pink-100" />
                <StatsCard title="Alerts Sent" value={alerts.length || 0} subtitle="Recent SOS notifications" icon={<FaBell />} accent="bg-rose-500/20 text-rose-100" />
                <StatsCard title="Current Status" value={statusText.split(" ")[0]} subtitle="Security system health" icon={<FaShieldAlt />} accent="bg-emerald-500/15 text-emerald-200" />
              </div>

              <LiveMap />
              <NearbyServices />
            </div>

            <div className="space-y-6">
              <SOSButton />
              <AlertHistory />
              <div className="glass-panel p-6 rounded-3xl border-white/10 shadow-2xl">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Quick Actions</p>
                    <h2 className="text-2xl font-semibold text-white mt-2">Emergency Contacts</h2>
                  </div>
                  <button onClick={() => setShowModal(true)} className="btn-primary glass-button px-4 py-3 rounded-3xl text-sm font-semibold">+ Add Contact</button>
                </div>
                <div className="space-y-4">
                  {contacts.length === 0 ? (
                    <div className="glass-panel p-5 rounded-3xl text-slate-400">No contacts available. Add someone to your emergency network.</div>
                  ) : (
                    contacts.slice(0, 4).map((contact) => (
                      <div key={contact._id} className="glass-panel p-5 rounded-3xl border-white/10">
                        <div className="flex items-center justify-between gap-4">
                          <div>
                            <p className="text-lg font-semibold text-white">{contact.name}</p>
                            <p className="text-slate-400 text-sm">{contact.phone}</p>
                          </div>
                          <span className={`px-3 py-2 rounded-full text-xs font-semibold ${contact.telegramChatId ? 'bg-emerald-500/10 text-emerald-200' : 'bg-slate-500/10 text-slate-300'}`}>
                            {contact.telegramChatId ? 'Telegram Connected' : 'Not Connected'}
                          </span>
                        </div>
                        <div className="mt-4 flex flex-wrap gap-3">
                          {!contact.telegramChatId ? (
                            <button onClick={() => handleConnectTelegram(contact)} disabled={connecting[contact._id]} className="glass-button px-4 py-3 rounded-3xl text-sm text-white">
                              {connecting[contact._id] ? 'Connecting...' : 'Connect Telegram'}
                            </button>
                          ) : (
                            <button onClick={() => handleDisconnectTelegram(contact._id)} className="glass-button px-4 py-3 rounded-3xl text-sm text-white bg-red-500/15 border-red-500/20">
                              Disconnect
                            </button>
                          )}
                          <button onClick={() => handleDelete(contact._id)} className="glass-button px-4 py-3 rounded-3xl text-sm text-white border-red-500/20 text-red-300">
                            Delete
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
      {showModal && <AddContactModal onClose={() => setShowModal(false)} onContactAdded={loadContacts} />}
    </div>
  );
}

export default Dashboard;
''',
    "src/pages/Contacts.jsx": '''import { useEffect, useState } from "react";
import { FaTrash, FaEdit, FaPlus } from "react-icons/fa";
import AddContactModal from "../components/AddContactModal";
import {
  getContacts,
  deleteContact,
  getTelegramLink,
  getTelegramStatus,
  disconnectTelegram,
} from "../services/contactService";
import toast from "react-hot-toast";

function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [connecting, setConnecting] = useState({});

  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = async () => {
    try {
      const data = await getContacts();
      setContacts(data);
    } catch (error) {
      toast.error("Failed to load contacts");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteContact(id);
      toast.success("Contact deleted");
      loadContacts();
    } catch (error) {
      toast.error("Failed to delete contact");
    }
  };

  const handleEdit = (contact) => {
    setEditing(contact);
    setShowModal(true);
  };

  const handleUpdated = () => {
    setEditing(null);
    setShowModal(false);
    loadContacts();
  };

  const pollTelegramConnection = async (contactId) => {
    const maxAttempts = 12;
    const delayMs = 5000;

    for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
      try {
        const status = await getTelegramStatus(contactId);
        if (status.connected) {
          toast.success("Telegram Connected!");
          await loadContacts();
          return true;
        }
      } catch {
        // ignore and retry
      }

      if (attempt < maxAttempts - 1) {
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }
    }

    toast.error("Telegram connection was not completed. Please press START in Telegram and retry.");
    return false;
  };

  const handleConnectTelegram = async (contact) => {
    try {
      setConnecting((prev) => ({ ...prev, [contact._id]: true }));
      const { telegramUrl } = await getTelegramLink(contact._id);
      window.open(telegramUrl, "_blank");
      toast.success("Open Telegram and press START to complete connection.");
      await pollTelegramConnection(contact._id);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to generate Telegram link");
    } finally {
      setConnecting((prev) => ({ ...prev, [contact._id]: false }));
    }
  };

  const handleDisconnectTelegram = async (contactId) => {
    try {
      await disconnectTelegram(contactId);
      toast.success("Telegram disconnected successfully");
      loadContacts();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to disconnect Telegram");
    }
  };

  return (
    <div className="min-h-screen p-6 xl:px-10 text-white">
      <div className="glass-panel p-8 rounded-[36px] border-white/10 shadow-2xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Emergency Contacts</p>
            <h1 className="text-4xl font-semibold text-white mt-3">Connected Guardians</h1>
            <p className="mt-3 text-slate-300 max-w-2xl">Manage your trusted emergency network and connect contacts to Telegram for instant alerts.</p>
          </div>
          <button onClick={() => { setEditing(null); setShowModal(true); }} className="btn-primary glass-button rounded-3xl px-6 py-4 text-sm font-semibold">
            <FaPlus className="mr-2" /> Add Contact
          </button>
        </div>
      </div>

      <div className="grid gap-6 mt-8 md:grid-cols-2 xl:grid-cols-3">
        {contacts.length === 0 && (
          <div className="glass-panel col-span-full p-10 text-slate-400 rounded-[32px]">No emergency contacts yet. Add someone you trust to complete your network.</div>
        )}
        {contacts.map((contact) => (
          <div key={contact._id} className="glass-panel p-6 rounded-[32px] border-white/10 shadow-2xl">
            <div className="flex items-center justify-between gap-4 mb-5">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-3xl bg-pink-500/15 flex items-center justify-center text-xl text-pink-100 font-semibold">
                  {contact.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <h2 className="text-2xl font-semibold text-white">{contact.name}</h2>
                  <p className="text-slate-400">{contact.phone}</p>
                </div>
              </div>
              <span className={`px-3 py-2 rounded-full text-xs font-semibold ${contact.telegramChatId ? 'bg-emerald-500/15 text-emerald-200' : 'bg-slate-500/15 text-slate-300'}`}>
                {contact.telegramChatId ? '🟢 Telegram Connected' : '⚪ Not Connected'}
              </span>
            </div>
            <div className="grid gap-3">
              {!contact.telegramChatId ? (
                <button onClick={() => handleConnectTelegram(contact)} disabled={connecting[contact._id]} className="glass-button px-4 py-3 rounded-3xl text-sm text-white">
                  {connecting[contact._id] ? 'Connecting...' : 'Connect Telegram'}
                </button>
              ) : (
                <button onClick={() => handleDisconnectTelegram(contact._id)} className="glass-button px-4 py-3 rounded-3xl text-sm text-white bg-red-500/15 border-red-500/20">
                  Disconnect Telegram
                </button>
              )}
              <div className="flex gap-3 flex-wrap">
                <button onClick={() => handleEdit(contact)} className="glass-button px-4 py-3 rounded-3xl text-sm text-white border-white/10">
                  <FaEdit className="mr-2" /> Edit
                </button>
                <button onClick={() => handleDelete(contact._id)} className="glass-button px-4 py-3 rounded-3xl text-sm text-white border-red-500/20 text-red-300">
                  <FaTrash className="mr-2" /> Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <AddContactModal
          onClose={() => {
            setShowModal(false);
            setEditing(null);
          }}
          onContactAdded={handleUpdated}
          editContact={editing}
        />
      )}
    </div>
  );
}

export default Contacts;
''',
    "src/pages/Alerts.jsx": '''import AlertHistory from "../components/dashboard/AlertHistory";

function Alerts() {
  return (
    <div className="min-h-screen p-6 xl:px-10 text-white">
      <div className="glass-panel p-8 rounded-[36px] border-white/10 shadow-2xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Alert History</p>
            <h1 className="text-4xl font-semibold text-white mt-3">SOS Timeline</h1>
            <p className="text-slate-300 mt-2">Review your emergency activations and delivery status in one premium timeline.</p>
          </div>
        </div>
        <AlertHistory />
      </div>
    </div>
  );
}

export default Alerts;
''',
    "src/pages/Login.jsx": '''import { useNavigate, Link } from "react-router-dom";
import { useState, useContext } from "react";
import { motion } from "framer-motion";
import { AuthContext } from "../context/AuthContext";
import toast, { Toaster } from "react-hot-toast";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Email and password are required");
      return;
    }
    try {
      setLoading(true);
      await login({ email, password });
      toast.success("Login Successful!");
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen overflow-hidden relative text-white">
      <Toaster position="top-right" />
      <div className="absolute inset-0 opacity-70 bg-[radial-gradient(circle_at_top_left,_rgba(236,72,153,0.18),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.16),_transparent_20%)]"></div>
      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center justify-center px-4 py-12">
        <div className="grid w-full gap-10 lg:grid-cols-[1.2fr_0.9fr]">
          <section className="glass-panel rounded-[36px] border-white/10 p-10 shadow-2xl">
            <div className="max-w-xl">
              <p className="text-sm uppercase tracking-[0.4em] text-slate-400">SafeHer Security</p>
              <h1 className="mt-6 text-5xl font-semibold text-white">Welcome Back</h1>
              <p className="mt-5 text-slate-300 text-lg">Your safety dashboard is waiting. Login securely and stay connected to your emergency network.</p>
              <div className="mt-10 grid gap-4">
                <div className="glass-card rounded-3xl p-6 border-white/10">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Trusted Alerts</p>
                  <p className="mt-3 text-white">Send instant SOS alerts with location tracking and Telegram notifications.</p>
                </div>
                <div className="glass-card rounded-3xl p-6 border-white/10">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Premium Protection</p>
                  <p className="mt-3 text-white">Designed for reliable safety, connectivity, and emergency preparedness.</p>
                </div>
              </div>
            </div>
          </section>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="glass-panel rounded-[36px] border-white/10 p-10 shadow-2xl">
            <h2 className="text-3xl font-semibold text-white">Sign In Securely</h2>
            <p className="mt-2 text-slate-400">Enter your email and password to access the dashboard.</p>
            <form onSubmit={handleLogin} className="mt-8 space-y-5">
              <div>
                <label className="block text-slate-300 text-sm mb-2">Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-glass w-full rounded-3xl px-5 py-4 text-white" placeholder="hello@example.com" />
              </div>
              <div>
                <label className="block text-slate-300 text-sm mb-2">Password</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="input-glass w-full rounded-3xl px-5 py-4 text-white" placeholder="********" />
              </div>
              <button type="submit" disabled={loading} className="btn-primary glass-button w-full rounded-3xl px-5 py-4 text-base font-semibold">
                {loading ? "Signing in..." : "Sign In Securely"}
              </button>
            </form>
            <p className="mt-6 text-center text-slate-400">Don't have an account? <Link className="text-pink-400 hover:text-pink-300" to="/register">Create account</Link></p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Login;
''',
    "src/pages/Register.jsx": '''import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { AuthContext } from "../context/AuthContext";
import toast, { Toaster } from "react-hot-toast";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!name || !email || !password || !confirmPassword) {
      toast.error("All fields are required");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    try {
      setLoading(true);
      await register({ name, email, password, phone });
      toast.success("Account created successfully!");
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen overflow-hidden relative text-white">
      <Toaster position="top-right" />
      <div className="absolute inset-0 opacity-70 bg-[radial-gradient(circle_at_top_left,_rgba(236,72,153,0.18),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.16),_transparent_20%)]"></div>
      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center justify-center px-4 py-12">
        <div className="grid w-full gap-10 lg:grid-cols-[1.2fr_0.9fr]">
          <section className="glass-panel rounded-[36px] border-white/10 p-10 shadow-2xl">
            <div className="max-w-xl">
              <p className="text-sm uppercase tracking-[0.4em] text-slate-400">SafeHer Security</p>
              <h1 className="mt-6 text-5xl font-semibold text-white">Create your account</h1>
              <p className="mt-5 text-slate-300 text-lg">Your information is protected and used only to keep your emergency network connected.</p>
              <div className="mt-10 grid gap-4">
                <div className="glass-card rounded-3xl p-6 border-white/10">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Connected Alerts</p>
                  <p className="mt-3 text-white">Keep your safety network ready with Telegram notifications and real-time SOS alerts.</p>
                </div>
                <div className="glass-card rounded-3xl p-6 border-white/10">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Privacy First</p>
                  <p className="mt-3 text-white">We only use your data to protect you and keep your network informed during emergencies.</p>
                </div>
              </div>
            </div>
          </section>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="glass-panel rounded-[36px] border-white/10 p-10 shadow-2xl">
            <h2 className="text-3xl font-semibold text-white">Register Securely</h2>
            <p className="mt-2 text-slate-400">Start protecting your emergency network today.</p>
            <form onSubmit={handleRegister} className="mt-8 space-y-5">
              <div>
                <label className="block text-slate-300 text-sm mb-2">Full Name</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="input-glass w-full rounded-3xl px-5 py-4 text-white" placeholder="Jane Doe" />
              </div>
              <div>
                <label className="block text-slate-300 text-sm mb-2">Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-glass w-full rounded-3xl px-5 py-4 text-white" placeholder="hello@example.com" />
              </div>
              <div>
                <label className="block text-slate-300 text-sm mb-2">Phone Number</label>
                <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} className="input-glass w-full rounded-3xl px-5 py-4 text-white" placeholder="+1 234 567 890" />
              </div>
              <div>
                <label className="block text-slate-300 text-sm mb-2">Password</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="input-glass w-full rounded-3xl px-5 py-4 text-white" placeholder="********" />
              </div>
              <div>
                <label className="block text-slate-300 text-sm mb-2">Confirm Password</label>
                <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="input-glass w-full rounded-3xl px-5 py-4 text-white" placeholder="********" />
              </div>
              <button type="submit" disabled={loading} className="btn-primary glass-button w-full rounded-3xl px-5 py-4 text-base font-semibold">
                {loading ? "Creating account..." : "Create Account"}
              </button>
            </form>
            <p className="mt-6 text-center text-slate-400">Already have an account? <Link className="text-pink-400 hover:text-pink-300" to="/">Login</Link></p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Register;
''',
    "src/pages/Profile.jsx": '''import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { updateProfile } from "../services/profileService";
import toast from "react-hot-toast";

function Profile() {
  const { user, updateUser } = useContext(AuthContext);
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setName(user?.name || "");
    setPhone(user?.phone || "");
  }, [user]);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!name || !phone) {
      toast.error("Name and phone are required");
      return;
    }
    try {
      setSaving(true);
      const data = await updateProfile({ name, phone });
      updateUser(data.user);
      toast.success("Profile updated successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen p-6 xl:px-10 text-white">
      <div className="glass-panel rounded-[36px] border-white/10 p-10 shadow-2xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between mb-10">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">My Profile</p>
            <h1 className="text-4xl font-semibold text-white mt-3">Account Settings</h1>
            <p className="mt-3 text-slate-300 max-w-2xl">Update your profile details and keep your account information current.</p>
          </div>
          <div className="badge-glow px-4 py-3 rounded-3xl text-sm">Secure Connection</div>
        </div>
        <form className="grid gap-6 max-w-3xl" onSubmit={handleSave}>
          <div>
            <label className="block text-slate-300 text-sm mb-2">Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="input-glass w-full rounded-3xl px-5 py-4 text-white" />
          </div>
          <div>
            <label className="block text-slate-300 text-sm mb-2">Email</label>
            <input type="email" value={user?.email || ""} disabled className="input-glass w-full rounded-3xl px-5 py-4 text-slate-300 bg-white/5" />
          </div>
          <div>
            <label className="block text-slate-300 text-sm mb-2">Phone</label>
            <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} className="input-glass w-full rounded-3xl px-5 py-4 text-white" />
          </div>
          <button type="submit" disabled={saving} className="btn-primary glass-button w-full rounded-3xl px-5 py-4 text-base font-semibold">
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Profile;
''',
}

for path, content in files.items():
    path_obj = Path(path)
    path_obj.write_text(content, encoding="utf-8")
print("All files updated")
''