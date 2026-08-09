import { motion, useReducedMotion } from "framer-motion";
import Topbar from "../layout/Topbar";

function PageContainer({ children, className = "", showTopbar = true }) {
  const shouldReduceMotion = useReducedMotion();

  const motionProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6, ease: "easeOut" },
      };

  return (
    <div className="relative min-h-screen overflow-x-hidden text-[var(--text-primary)]">
      <div className="page-shell" />
      <div className="relative z-10">
        {showTopbar ? <Topbar /> : null}
        <motion.main
          {...motionProps}
          className={`mx-auto flex w-full max-w-[1280px] flex-col px-4 pb-24 pt-6 sm:px-6 sm:pt-8 lg:px-10 lg:pb-28 xl:px-[40px] ${className}`}
        >
          {children}
        </motion.main>
      </div>
    </div>
  );
}

export default PageContainer;
