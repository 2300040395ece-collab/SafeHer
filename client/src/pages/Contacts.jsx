import { useEffect, useState } from "react";
import { FaTrash, FaEdit, FaPlus, FaPhoneAlt } from "react-icons/fa";
import PageContainer from "../components/common/PageContainer";
import SectionHeader from "../components/common/SectionHeader";
import GlassSurface from "../components/common/GlassSurface";
import StatusBadge from "../components/common/StatusBadge";
import PrimaryButton from "../components/common/PrimaryButton";
import AddContactModal from "../components/AddContactModal";
import { getContacts, deleteContact, getTelegramLink, getTelegramStatus, disconnectTelegram } from "../services/contactService";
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

  const connectedCount = contacts.filter((contact) => contact.telegramChatId).length;

  return (
    <PageContainer>
      <GlassSurface className="p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader eyebrow="Emergency network" title="Your trusted contacts" description="Keep your most important safety contacts organized, connected, and ready for alerts." />
          <PrimaryButton onClick={() => { setEditing(null); setShowModal(true); }}><FaPlus /> Add emergency contact</PrimaryButton>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-[24px] border border-white/10 bg-white/6 p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[var(--text-muted)]">Total contacts</p>
            <p className="mt-3 text-3xl font-semibold text-[var(--text-primary)]">{contacts.length || 0}</p>
          </div>
          <div className="rounded-[24px] border border-white/10 bg-white/6 p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[var(--text-muted)]">Telegram linked</p>
            <p className="mt-3 text-3xl font-semibold text-[var(--text-primary)]">{connectedCount}</p>
          </div>
        </div>
      </GlassSurface>

      <div className="mt-8 grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
        {contacts.length === 0 && (
          <div className="rounded-[24px] border border-dashed border-white/10 bg-white/6 p-10 text-sm text-[var(--text-secondary)] lg:col-span-2 xl:col-span-3">
            No emergency contacts yet. Add someone you trust to complete your network.
          </div>
        )}
        {contacts.map((contact) => (
          <div key={contact._id} className="rounded-[24px] border border-white/10 bg-[rgba(255,255,255,0.035)] p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/12 text-lg font-semibold text-sky-100">
                  {contact.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <h2 className="text-[15px] font-semibold text-[var(--text-primary)]">{contact.name}</h2>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">{contact.phone}</p>
                </div>
              </div>
              <StatusBadge tone={contact.telegramChatId ? "success" : "default"}>{contact.telegramChatId ? "Connected" : "Pending"}</StatusBadge>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {!contact.telegramChatId ? (
                <button onClick={() => handleConnectTelegram(contact)} disabled={connecting[contact._id]} className="rounded-2xl border border-sky-400/20 bg-sky-500/10 px-3.5 py-2 text-sm font-semibold text-sky-200 transition hover:bg-sky-500/15">
                  {connecting[contact._id] ? "Connecting..." : "Connect"}
                </button>
              ) : (
                <button onClick={() => handleDisconnectTelegram(contact._id)} className="rounded-2xl border border-rose-400/20 bg-rose-500/10 px-3.5 py-2 text-sm font-semibold text-rose-200 transition hover:bg-rose-500/15">
                  Disconnect
                </button>
              )}
              <button onClick={() => handleEdit(contact)} className="rounded-2xl border border-white/10 bg-white/6 px-3.5 py-2 text-sm font-semibold text-[var(--text-secondary)] transition hover:bg-white/10">
                <FaEdit className="mr-2 inline" /> Edit
              </button>
              <button onClick={() => handleDelete(contact._id)} className="rounded-2xl border border-white/10 bg-white/6 px-3.5 py-2 text-sm font-semibold text-[var(--text-secondary)] transition hover:bg-white/10">
                <FaTrash className="mr-2 inline" /> Delete
              </button>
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
    </PageContainer>
  );
}

export default Contacts;
