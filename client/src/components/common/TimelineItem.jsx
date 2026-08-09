function TimelineItem({ title, meta, description, tone = "default" }) {
  const toneClasses = {
    default: "border-white/10 bg-white/6",
    success: "border-emerald-400/20 bg-emerald-500/10",
    danger: "border-rose-400/25 bg-rose-500/10",
  };

  return (
    <div className={`rounded-[22px] border p-4 ${toneClasses[tone] || toneClasses.default}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[15px] font-semibold text-[var(--text-primary)]">{title}</p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">{meta}</p>
        </div>
        <span className="text-[11px] uppercase tracking-[0.3em] text-[var(--text-muted)]">{tone === "danger" ? "Critical" : tone === "success" ? "Delivered" : "Info"}</span>
      </div>
      {description ? <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">{description}</p> : null}
    </div>
  );
}

export default TimelineItem;
