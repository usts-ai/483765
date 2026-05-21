import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { metrics, chartData } from "../data/mockData";

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const display =
    suffix === "%"
      ? value.toFixed(1)
      : value >= 1000000
        ? (value / 1000000).toFixed(1) + "M"
        : value >= 1000
          ? (value / 1000).toFixed(1) + "k"
          : value.toString();

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      className="text-3xl sm:text-4xl font-black text-white"
    >
      {isInView ? display : "0"}
      {suffix}
    </motion.span>
  );
}

export default function StatsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const maxChart = Math.max(...chartData);

  return (
    <section id="resultats" ref={ref} className="relative py-24 md:py-32 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span className="text-[#4CAF50] text-sm font-bold uppercase tracking-widest">
            Performances
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white mt-4">
            Des resultats qui parlent
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="grid grid-cols-2 gap-4">
            {metrics.map((metric, i) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.03, borderColor: metric.color }}
                className="p-5 sm:p-6 rounded-2xl bg-white/5 border border-white/10 transition-colors"
              >
                <p className="text-xs sm:text-sm text-white/50 mb-2">{metric.label}</p>
                <AnimatedNumber value={metric.value} suffix={metric.suffix} />
                <div
                  className="mt-3 h-1 rounded-full overflow-hidden bg-white/10"
                >
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: metric.color }}
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${60 + i * 10}%` } : {}}
                    transition={{ delay: 0.5 + i * 0.1, duration: 1 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-white">Evolution des ventes</h3>
              <span className="text-[#4CAF50] text-sm font-semibold flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
                +34%
              </span>
            </div>
            <div className="flex items-end justify-between gap-1 sm:gap-2 h-40 sm:h-48">
              {chartData.map((val, i) => (
                <motion.div
                  key={i}
                  className="flex-1 rounded-t-md origin-bottom"
                  style={{
                    background: `linear-gradient(to top, #E60023, #FF6F00)`,
                  }}
                  initial={{ scaleY: 0 }}
                  animate={isInView ? { scaleY: val / maxChart } : {}}
                  transition={{ delay: 0.4 + i * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ scaleY: (val / maxChart) * 1.1, filter: "brightness(1.2)" }}
                />
              ))}
            </div>
            <div className="flex justify-between mt-4 text-xs text-white/40">
              {["Jan", "Fev", "Mar", "Avr", "Mai", "Jun", "Jul", "Aou", "Sep", "Oct", "Nov", "Dec"].map(
                (m, i) => (
                  <span key={m} className={i % 2 === 0 ? "" : "hidden sm:inline"}>
                    {m}
                  </span>
                )
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
