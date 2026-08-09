function IconButton({ children, className = "", ...props }) {
  return (
    <button
      type="button"
      className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/6 text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default IconButton;
