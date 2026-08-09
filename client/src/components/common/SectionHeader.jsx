function SectionHeader({ eyebrow, title, description, align = "left", action }) {
  return (
    <div className={`flex flex-col gap-4 ${align === "right" ? "items-end text-right" : "items-start"}`}>
      {eyebrow ? <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[var(--text-muted)]">{eyebrow}</p> : null}
      {title ? <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-3xl">{title}</h2> : null}
      {description ? <p className="max-w-2xl text-sm leading-6 text-[var(--text-secondary)] sm:text-[15px]">{description}</p> : null}
      {action ? <div className="mt-2">{action}</div> : null}
    </div>
  );
}

export default SectionHeader;
