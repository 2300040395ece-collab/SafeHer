import { motion } from "framer-motion";

function StatsCard({ title, value, subtitle, icon, accent }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="glass-card p-6 border border-white/10"
    >
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-slate-400">{title}</p>
          <h2 className="text-4xl font-semibold text-white mt-3">{value}</h2>
        </div>
        <div className={`w-12 h-12 rounded-3xl flex items-center justify-center ${accent}`}>
          {icon}
        </div>
      </div>
      <p className="text-sm text-slate-400">{subtitle}</p>
    </motion.div>
  );
}

export default StatsCard;
