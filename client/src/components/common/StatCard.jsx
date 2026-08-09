function StatCard({ title, value, description, icon }) {
  return (
    <div className="min-h-[140px] rounded-[24px] border border-white/10 bg-[rgba(255,255,255,0.03)] p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[var(--text-muted)]">{title}</p>
          <p className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">{value}</p>
        </div>
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/8 text-[var(--text-secondary)]">{icon}</div>
      </div>
      <p className="mt-4 text-sm leading-6 text-[var(--text-secondary)]">{description}</p>
    </div>
  );
}

export default StatCard;
