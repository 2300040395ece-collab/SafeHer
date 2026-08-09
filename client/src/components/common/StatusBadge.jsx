function StatusBadge({ children, tone = "default", className = "" }) {
  const toneClasses = {
    default: "border-white/10 bg-white/6 text-[var(--text-secondary)]",
    success: "border-emerald-400/20 bg-emerald-500/12 text-emerald-200",
    danger: "border-rose-400/25 bg-rose-500/12 text-rose-200",
    accent: "border-sky-400/20 bg-sky-500/12 text-sky-200",
  };

  return (
    <span className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.25em] ${toneClasses[tone] || toneClasses.default} ${className}`}>
      <span className={`h-2.5 w-2.5 rounded-full ${tone === "danger" ? "bg-rose-400" : tone === "success" ? "bg-emerald-400" : tone === "accent" ? "bg-sky-400" : "bg-slate-400"}`} />
      {children}
    </span>
  );
}

export default StatusBadge;
