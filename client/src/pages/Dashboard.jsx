import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaShieldAlt, FaUsers, FaBell, FaPlus, FaChevronRight, FaBroadcastTower, FaPhoneAlt } from "react-icons/fa";
import PageContainer from "../components/common/PageContainer";
import SectionHeader from "../components/common/SectionHeader";
import GlassSurface from "../components/common/GlassSurface";
import StatusBadge from "../components/common/StatusBadge";
import PrimaryButton from "../components/common/PrimaryButton";
import StatCard from "../components/common/StatCard";
import LiveMap from "../components/dashboard/LiveMap";
import AlertHistory from "../components/dashboard/AlertHistory";
import NearbyServices from "../components/dashboard/NearbyServices";
import AddContactModal from "../components/AddContactModal";
import SOSButton from "../components/SOSButton";
import { getContacts, deleteContact, getTelegramLink, getTelegramStatus, disconnectTelegram } from "../services/contactService";
import { getAlertHistory } from "../services/alertService";
import api from "../services/api";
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
    } catch {
      toast.error("Failed to load contacts");
    }
  };

  const loadAlerts = async () => {
    try {
      const data = await getAlertHistory();
      setAlerts(data);
    } catch {
      toast.error("Failed to load alerts");
    }
  };

  const connectedCount = contacts.filter((item) => item.telegramChatId).length;
  const statusText = connectedCount > 0 ? "SAFE" : "SETUP";

  const handleDelete = async (contactId) => {
    try {
      await deleteContact(contactId);
      toast.success("Contact deleted successfully");
      loadContacts();
    } catch {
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
          toast.success("Telegram connected!");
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

  const [sosLoading, setSosLoading] = useState(false);
  const [sosState, setSosState] = useState("idle");

  const handleSOS = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported.");
      return;
    }

    setSosLoading(true);
    setSosState("active");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          await api.post("/alert/send", {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
          setSosState("sent");
          toast.success("🚨 SOS Alert Sent Successfully!");
        } catch (error) {
          setSosState("idle");
          toast.error(error.response?.data?.message || "Failed to send SOS");
        } finally {
          setSosLoading(false);
        }
      },
      () => {
        setSosState("idle");
        toast.error("Location permission denied.");
        setSosLoading(false);
      }
    );
  };

  const stats = [
    { title: "Emergency Contacts", value: contacts.length || 0, description: "Trusted contacts remain ready", icon: <FaUsers /> },
    { title: "Alerts Sent", value: alerts.length || 0, description: "Recent SOS notifications", icon: <FaBell /> },
    { title: "Safety Status", value: statusText, description: "System readiness", icon: <FaShieldAlt /> },
  ];

  return (
    <PageContainer>
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-center lg:gap-16"
      >
        <div className="max-w-[650px]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[var(--text-muted)]">PERSONAL SAFETY SYSTEM</p>
          <h1 className="mt-4 text-[clamp(2.6rem,4.8vw,4rem)] font-semibold leading-[0.96] tracking-[-0.03em] text-[var(--text-primary)]">
            Your Safety,
            <br />
            Connected.
          </h1>
          <p className="mt-5 max-w-[560px] text-[16px] leading-7 text-[var(--text-secondary)]">
            Secure emergency contacts, live location sharing, and instant SOS dispatch in one calm, professional command center.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <PrimaryButton onClick={() => setShowModal(true)}><FaPlus /> Add contact</PrimaryButton>
            <button type="button" onClick={() => document.getElementById("live-location")?.scrollIntoView({ behavior: "smooth" })} className="inline-flex h-11 items-center gap-2 rounded-2xl border border-white/10 bg-white/6 px-4 text-sm font-semibold text-[var(--text-primary)] transition hover:bg-white/10">
              View live map <FaChevronRight />
            </button>
          </div>
        </div>
        <div className="lg:justify-self-end">
          <GlassSurface className="w-full max-w-[420px] p-8 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[var(--text-muted)]">Emergency trigger</p>
                <h2 className="mt-2 text-2xl font-semibold text-[var(--text-primary)]">SOS ready</h2>
              </div>
              <StatusBadge tone="danger">Instant</StatusBadge>
            </div>
            <div className="mt-8">
              <SOSButton onSOS={handleSOS} loading={sosLoading} sosState={sosState} />
            </div>
          </GlassSurface>
        </div>
      </motion.section>

      <section className="mt-16">
        <div className="flex items-end justify-between gap-4">
          <SectionHeader eyebrow="Network status" title="Connected readiness" description="A calm pulse of the services that keep your emergency network responsive." />
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <div className="rounded-[24px] border border-white/10 bg-[rgba(255,255,255,0.035)] p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[var(--text-muted)]">GPS</p>
            <p className="mt-3 text-2xl font-semibold text-[var(--text-primary)]">READY</p>
            <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">Location sharing is active and up to date.</p>
          </div>
          <div className="rounded-[24px] border border-white/10 bg-[rgba(255,255,255,0.035)] p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[var(--text-muted)]">Telegram</p>
            <p className="mt-3 text-2xl font-semibold text-[var(--text-primary)]">READY</p>
            <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{connectedCount} linked contacts can receive updates.</p>
          </div>
          <div className="rounded-[24px] border border-white/10 bg-[rgba(255,255,255,0.035)] p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[var(--text-muted)]">Emergency network</p>
            <p className="mt-3 text-2xl font-semibold text-[var(--text-primary)]">{contacts.length || 0} contacts</p>
            <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">Your trusted circle stays connected when it matters most.</p>
          </div>
        </div>
      </section>

      <section className="mt-8 rounded-[24px] border border-white/10 bg-[rgba(255,255,255,0.025)] p-4 sm:p-5">
        <div className="flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3.5 py-2 text-[12px] font-semibold uppercase tracking-[0.28em] text-emerald-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400" /> System online
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-500/10 px-3.5 py-2 text-[12px] font-semibold uppercase tracking-[0.28em] text-sky-200">
            <span className="h-2 w-2 rounded-full bg-sky-400" /> GPS ready
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3.5 py-2 text-[12px] font-semibold uppercase tracking-[0.28em] text-[var(--text-secondary)]">
            <span className="h-2 w-2 rounded-full bg-white/60" /> {connectedCount} emergency contacts
          </span>
        </div>
      </section>

      <section className="mt-16">
        <div className="flex items-end justify-between gap-4">
          <SectionHeader eyebrow="Safety overview" title="What matters most" description="A compact view of your current protection posture." />
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {stats.map((stat, index) => (
            <motion.div key={stat.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: index * 0.08 }}>
              <StatCard title={stat.title} value={stat.value} description={stat.description} icon={stat.icon} />
            </motion.div>
          ))}
        </div>
      </section>

      <motion.section id="live-location" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }} className="mt-20">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeader eyebrow="Live location" title="Your current position" description="A dedicated map section with one clear status marker and room to breathe." />
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3.5 py-2 text-sm font-semibold text-emerald-200">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" /> GPS active
          </div>
        </div>
        <div className="mt-6 overflow-hidden rounded-[24px] border border-white/10 bg-[rgba(2,6,23,0.8)] p-2">
          <LiveMap />
        </div>
      </motion.section>

      <section className="mt-20 grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <GlassSurface className="p-6 sm:p-8">
          <SectionHeader eyebrow="Emergency network" title="Trusted contacts" description="Your key support people stay close at hand." />
          <div className="mt-6 grid gap-3">
            {contacts.length === 0 ? (
              <div className="rounded-[22px] border border-dashed border-white/10 bg-white/6 p-6 text-sm text-[var(--text-secondary)]">
                No emergency contacts yet. Add someone you trust to complete your network.
              </div>
            ) : (
              contacts.slice(0, 3).map((contact) => (
                <div key={contact._id} className="rounded-[22px] border border-white/10 bg-white/6 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[15px] font-semibold text-[var(--text-primary)]">{contact.name}</p>
                      <p className="mt-1 text-sm text-[var(--text-secondary)]">{contact.phone}</p>
                    </div>
                    <StatusBadge tone={contact.telegramChatId ? "success" : "default"}>{contact.telegramChatId ? "Connected" : "Pending"}</StatusBadge>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {!contact.telegramChatId ? (
                      <button onClick={() => handleConnectTelegram(contact)} disabled={connecting[contact._id]} className="rounded-2xl border border-sky-400/20 bg-sky-500/10 px-3.5 py-2 text-sm font-semibold text-sky-200 transition hover:bg-sky-500/15">
                        {connecting[contact._id] ? "Connecting..." : "Connect"}
                      </button>
                    ) : (
                      <button onClick={() => handleDisconnectTelegram(contact._id)} className="rounded-2xl border border-rose-400/20 bg-rose-500/10 px-3.5 py-2 text-sm font-semibold text-rose-200 transition hover:bg-rose-500/15">
                        Disconnect
                      </button>
                    )}
                    <button onClick={() => handleDelete(contact._id)} className="rounded-2xl border border-white/10 bg-white/6 px-3.5 py-2 text-sm font-semibold text-[var(--text-secondary)] transition hover:bg-white/10">
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </GlassSurface>

        <GlassSurface className="p-6 sm:p-8">
          <SectionHeader eyebrow="Recent activity" title="Latest alerts" description="A focused timeline of your most recent emergency events." />
          <div className="mt-6">
            <AlertHistory />
          </div>
        </GlassSurface>
      </section>

      <section className="mt-20">
        <GlassSurface className="p-6 sm:p-8">
          <SectionHeader eyebrow="Nearby services" title="Quick response" description="Useful support locations near your current area." />
          <div className="mt-6">
            <NearbyServices />
          </div>
        </GlassSurface>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-50 md:hidden">
        <div className="mx-auto flex max-w-[1600px] items-center justify-center border-t border-white/10 bg-[rgba(3,7,18,0.95)] px-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-4 backdrop-blur-xl">
          <button
            type="button"
            onClick={handleSOS}
            className="inline-flex h-14 min-h-[44px] min-w-[220px] items-center justify-center rounded-full bg-gradient-to-r from-red-600 via-red-700 to-red-500 px-6 text-lg font-semibold text-white shadow-[0_20px_60px_rgba(239,68,68,0.35)]"
          >
            🚨 SOS
          </button>
        </div>
      </div>
      {showModal && <AddContactModal onClose={() => setShowModal(false)} onContactAdded={loadContacts} />}
    </PageContainer>
  );
}

export default Dashboard;
