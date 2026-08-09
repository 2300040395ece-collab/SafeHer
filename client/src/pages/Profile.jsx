import { useContext, useEffect, useState } from "react";
import { FaUserCircle, FaSave } from "react-icons/fa";
import { AuthContext } from "../context/AuthContext";
import { updateProfile } from "../services/profileService";
import PageContainer from "../components/common/PageContainer";
import GlassSurface from "../components/common/GlassSurface";
import SectionHeader from "../components/common/SectionHeader";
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
    <PageContainer>
      <GlassSurface className="p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader eyebrow="My profile" title="Account settings" description="Keep your identity and contact details current for your emergency network." />
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3.5 py-2 text-sm font-semibold text-emerald-200">
            <FaUserCircle /> Secure connection
          </div>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-[24px] border border-white/10 bg-white/6 p-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-sky-500/12 text-2xl text-sky-100">
              <FaUserCircle />
            </div>
            <h3 className="mt-6 text-2xl font-semibold text-[var(--text-primary)]">{user?.name || "SafeHer User"}</h3>
            <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">Your profile is protected, and updates are reflected across your dashboard immediately.</p>
          </div>
          <form className="space-y-4 rounded-[24px] border border-white/10 bg-white/6 p-6" onSubmit={handleSave}>
            <div>
              <label className="mb-2 block text-sm font-medium text-[var(--text-secondary)]">Name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="input-glass" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-[var(--text-secondary)]">Email</label>
              <input type="email" value={user?.email || ""} disabled className="input-glass cursor-not-allowed bg-white/4 text-[var(--text-muted)]" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-[var(--text-secondary)]">Phone</label>
              <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} className="input-glass" />
            </div>
            <button type="submit" disabled={saving} className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-sky-400/20 bg-gradient-to-r from-sky-500 via-blue-500 to-violet-500 px-4 py-3 text-sm font-semibold text-white shadow-[0_18px_45px_rgba(59,130,246,0.28)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70">
              <FaSave /> {saving ? "Saving..." : "Save changes"}
            </button>
          </form>
        </div>
      </GlassSurface>
    </PageContainer>
  );
}

export default Profile;
