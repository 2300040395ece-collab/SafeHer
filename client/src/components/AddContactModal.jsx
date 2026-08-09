import { useEffect, useState } from "react";
import { FaTimes, FaUserShield } from "react-icons/fa";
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
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[rgba(2,6,23,0.84)] p-4">
      <div className="w-full max-w-lg overflow-y-auto rounded-[28px] border border-white/10 bg-[rgba(7,11,22,0.96)] p-6 shadow-[0_30px_100px_rgba(2,6,23,0.45)] max-h-[calc(100vh-2rem)] pb-[calc(env(safe-area-inset-bottom)+1rem)]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-sky-200"><FaUserShield /> <span className="text-sm font-semibold">Emergency contact</span></div>
            <h2 className="mt-3 text-2xl font-semibold text-[var(--text-primary)]">{editContact ? "Edit contact" : "Add contact"}</h2>
            <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">Securely manage the people who will receive your SOS alerts.</p>
          </div>
          <button onClick={onClose} className="rounded-2xl border border-white/10 bg-white/6 p-2 text-[var(--text-secondary)]"><FaTimes /></button>
        </div>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text-secondary)]">Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="input-glass" placeholder="Contact name" />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text-secondary)]">Phone number</label>
            <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} className="input-glass" placeholder="Phone number" />
          </div>
          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <button type="button" onClick={onClose} className="w-full rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-sm font-semibold text-[var(--text-primary)]">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="w-full rounded-2xl border border-sky-400/20 bg-gradient-to-r from-sky-500 via-blue-500 to-violet-500 px-4 py-3 text-sm font-semibold text-white">
              {loading ? "Saving..." : "Save contact"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddContactModal;
