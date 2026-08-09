import { motion, useReducedMotion } from "framer-motion";

function SOSButton({ onSOS, loading, sosState }) {
  const shouldReduceMotion = useReducedMotion();

  const titleText =
    sosState === "sent"
      ? "ALERT SENT"
      : sosState === "active"
      ? "SOS ACTIVE"
      : "EMERGENCY SOS";
  const subtitleText =
    sosState === "sent"
      ? "Location shared. Contacts and Telegram notified."
      : sosState === "active"
      ? "Dispatching your emergency alert..."
      : "One tap sends location and alerts to your network.";

  const motionProps = shouldReduceMotion
    ? {}
    : { whileHover: { scale: 1.03 }, whileTap: { scale: 0.96 } };

  return (
    <div className="relative overflow-hidden rounded-[30px] border border-rose-400/20 bg-[rgba(8,12,20,0.9)] p-8 sm:p-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(248,113,113,0.16),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(99,102,241,0.14),transparent_28%)]" />
      <div className="relative z-10 flex min-h-[360px] flex-col items-center justify-center gap-7 text-center">
        <div className="space-y-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-rose-200/80">Emergency trigger</p>
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[var(--text-muted)]">{titleText}</p>
        </div>
        <div className="relative flex h-[160px] w-[160px] items-center justify-center">
          <motion.div
            className="absolute inset-0 rounded-full border border-rose-400/25"
            animate={{ scale: [1, 1.08, 1], opacity: [0.3, 0.08, 0.3] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.button
            {...motionProps}
            onClick={onSOS}
            disabled={loading}
            className="relative flex h-[140px] w-[140px] items-center justify-center rounded-full border border-rose-300/20 bg-gradient-to-br from-red-600 via-red-500 to-rose-500 text-center text-[24px] font-semibold tracking-[0.18em] text-white shadow-[0_24px_70px_rgba(239,68,68,0.35)] transition disabled:cursor-not-allowed disabled:opacity-85"
          >
            {loading ? "SENDING" : "SOS"}
          </motion.button>
        </div>
        <p className={`max-w-[280px] text-sm leading-6 ${sosState === "sent" ? "text-emerald-200" : "text-[var(--text-secondary)]"}`}>{subtitleText}</p>
      </div>
    </div>
  );
}

export default SOSButton;
