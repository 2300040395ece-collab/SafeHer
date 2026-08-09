function GlassSurface({ children, className = "", as: Component = "div" }) {
  return (
    <Component className={`rounded-[28px] border border-white/10 bg-[rgba(255,255,255,0.03)] shadow-[0_12px_40px_rgba(2,6,23,0.18)] backdrop-blur-[16px] ${className}`}>
      {children}
    </Component>
  );
}

export default GlassSurface;
