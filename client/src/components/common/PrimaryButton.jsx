function PrimaryButton({ children, className = "", ...props }) {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-2 rounded-2xl border border-sky-400/20 bg-gradient-to-r from-sky-500 via-blue-500 to-violet-500 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_18px_45px_rgba(59,130,246,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_24px_60px_rgba(59,130,246,0.32)] disabled:cursor-not-allowed disabled:opacity-70 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default PrimaryButton;
