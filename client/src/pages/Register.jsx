import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaShieldAlt, FaUserShield, FaArrowRight } from "react-icons/fa";
import { AuthContext } from "../context/AuthContext";
import toast from "react-hot-toast";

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
    <div className="relative min-h-screen overflow-hidden text-[var(--text-primary)]">
      <div className="page-shell" />
      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center justify-center px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid w-full gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="rounded-[32px] border border-white/10 bg-[rgba(255,255,255,0.035)] p-8 shadow-[0_20px_80px_rgba(2,6,23,0.28)] backdrop-blur-[18px] sm:p-10 lg:p-12">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-400/20 bg-[rgba(79,140,255,0.14)] text-sky-200"><FaShieldAlt /></div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[var(--text-muted)]">SAFEHER</p>
                <p className="text-sm font-semibold text-[var(--text-primary)]">Create your account</p>
              </div>
            </div>
            <div className="mt-8 max-w-xl">
              <h1 className="text-4xl font-semibold leading-[1] tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">Build your emergency network.</h1>
              <p className="mt-4 text-base leading-7 text-[var(--text-secondary)] sm:text-lg">Your details are protected and only used to keep your trusted contacts connected to your safety system.</p>
            </div>
            <div className="mt-8 rounded-[24px] border border-white/10 bg-white/6 p-5">
              <div className="flex items-center gap-3 text-sky-200"><FaUserShield /> <span className="text-sm font-semibold">Protected registration</span></div>
              <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">Set up your account quickly, then connect contacts and activate Telegram support for instant emergency reach.</p>
            </div>
          </motion.section>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.06 }} className="rounded-[32px] border border-white/10 bg-[rgba(255,255,255,0.035)] p-8 shadow-[0_20px_80px_rgba(2,6,23,0.28)] backdrop-blur-[18px] sm:p-10">
            <h2 className="text-3xl font-semibold text-[var(--text-primary)]">Register securely</h2>
            <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">Start building your trusted safety network today.</p>
            <form onSubmit={handleRegister} className="mt-8 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-[var(--text-secondary)]">Full name</label>
                  <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="input-glass" placeholder="Jane Doe" />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-[var(--text-secondary)]">Email</label>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-glass" placeholder="hello@example.com" />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-[var(--text-secondary)]">Phone number</label>
                  <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} className="input-glass" placeholder="+1 234 567 890" />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-[var(--text-secondary)]">Password</label>
                  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="input-glass" placeholder="********" />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-[var(--text-secondary)]">Confirm password</label>
                  <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="input-glass" placeholder="********" />
                </div>
              </div>
              <button type="submit" disabled={loading} className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-sky-400/20 bg-gradient-to-r from-sky-500 via-blue-500 to-violet-500 px-4 py-3 text-sm font-semibold text-white shadow-[0_18px_45px_rgba(59,130,246,0.28)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70">
                {loading ? "Creating account..." : "Create account"}
                <FaArrowRight />
              </button>
            </form>
            <p className="mt-6 text-center text-sm text-[var(--text-secondary)]">Already have an account? <Link className="font-semibold text-sky-200" to="/">Login</Link></p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Register;
