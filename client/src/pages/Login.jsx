import { useNavigate, Link } from "react-router-dom";
import { useState, useContext } from "react";
import { motion } from "framer-motion";
import { FaShieldAlt, FaLock, FaArrowRight } from "react-icons/fa";
import { AuthContext } from "../context/AuthContext";
import toast from "react-hot-toast";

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
    <div className="relative min-h-screen overflow-hidden text-[var(--text-primary)]">
      <div className="page-shell" />
      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center justify-center px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid w-full gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="rounded-[32px] border border-white/10 bg-[rgba(255,255,255,0.035)] p-8 shadow-[0_20px_80px_rgba(2,6,23,0.28)] backdrop-blur-[18px] sm:p-10 lg:p-12">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-400/20 bg-[rgba(79,140,255,0.14)] text-sky-200"><FaShieldAlt /></div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[var(--text-muted)]">SAFEHER</p>
                <p className="text-sm font-semibold text-[var(--text-primary)]">Secure access</p>
              </div>
            </div>
            <div className="mt-8 max-w-xl">
              <h1 className="text-4xl font-semibold leading-[1] tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">Your safety, always connected.</h1>
              <p className="mt-4 text-base leading-7 text-[var(--text-secondary)] sm:text-lg">Access your emergency network, live location tools, and secure alerts from one refined control point.</p>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[24px] border border-white/10 bg-white/6 p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[var(--text-muted)]">Trusted alerts</p>
                <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">Dispatch SOS requests with GPS and Telegram notifications in a single tap.</p>
              </div>
              <div className="rounded-[24px] border border-white/10 bg-white/6 p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[var(--text-muted)]">Premium protection</p>
                <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">A calm, professional experience built for emergency readiness and clarity.</p>
              </div>
            </div>
          </motion.section>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.06 }} className="rounded-[32px] border border-white/10 bg-[rgba(255,255,255,0.035)] p-8 shadow-[0_20px_80px_rgba(2,6,23,0.28)] backdrop-blur-[18px] sm:p-10">
            <div className="flex items-center gap-2 text-[var(--text-muted)]"><FaLock /> <span className="text-sm">Secure sign in</span></div>
            <h2 className="mt-5 text-3xl font-semibold text-[var(--text-primary)]">Welcome back</h2>
            <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">Enter your email and password to access your safety network.</p>
            <form onSubmit={handleLogin} className="mt-8 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-[var(--text-secondary)]">Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-glass" placeholder="hello@example.com" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-[var(--text-secondary)]">Password</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="input-glass" placeholder="********" />
              </div>
              <button type="submit" disabled={loading} className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-sky-400/20 bg-gradient-to-r from-sky-500 via-blue-500 to-violet-500 px-4 py-3 text-sm font-semibold text-white shadow-[0_18px_45px_rgba(59,130,246,0.28)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70">
                {loading ? "Signing in..." : "Sign in"}
                <FaArrowRight />
              </button>
            </form>
            <p className="mt-6 text-center text-sm text-[var(--text-secondary)]">Don’t have an account? <Link className="font-semibold text-sky-200" to="/register">Create account</Link></p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Login;
