import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { funnelSteps } from "../data/mockData";

export default function ConversionFunnel() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="conversion" ref={ref} className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#1a0508] to-black" />
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#FFC0CB]/20 rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[#E60023] text-sm font-bold uppercase tracking-widest">
              Conversion
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mt-4 mb-6 leading-tight">
              Optimisez chaque etape de votre{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6F00] to-[#FFC0CB]">
                tunnel d achat
              </span>
            </h2>
            <p className="text-white/60 text-lg mb-8 leading-relaxed">
              Visualisez le parcours client en temps reel et recevez des recommandations
              personnalisees pour maximiser vos taux de conversion a chaque etape.
            </p>
            <div className="flex flex-wrap gap-3">
              {["A/B Testing", "Heatmaps", "Analytics"].map((tag, i) => (
                <motion.span
                  key={tag}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  whileHover={{ scale: 1.05, backgroundColor: "#E60023" }}
                  className="px-4 py-2 rounded-full text-sm font-medium text-white bg-white/10 border border-white/20 cursor-default"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="relative"
          >
            <div className="space-y-3 sm:space-y-4">
              {funnelSteps.map((step, i) => (
                <motion.div
                  key={step.label}
                  initial={{ opacity: 0, x: 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.12 }}
                  className="relative"
                >
                  <div className="flex items-center justify-between mb-2 px-2">
                    <span className="text-white font-semibold text-sm sm:text-base">{step.label}</span>
                    <span className="text-white/50 text-xs sm:text-sm">{step.count}</span>
                  </div>
                  <div className="relative h-12 sm:h-14 rounded-xl overflow-hidden bg-white/5 border border-white/10">
                    <motion.div
                      className="absolute inset-y-0 left-0 rounded-xl flex items-center justify-end pr-4"
                      style={{
                        background: `linear-gradient(90deg, ${step.color}88, ${step.color})`,
                        width: `${step.value}%`,
                      }}
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${step.value}%` } : {}}
                      transition={{ delay: 0.5 + i * 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : {}}
                        transition={{ delay: 1 + i * 0.1 }}
                        className="text-white font-bold text-sm sm:text-base"
                      >
                        {step.value}%
                      </motion.span>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.2 }}
              className="mt-8 p-5 rounded-2xl bg-[#4CAF50]/20 border border-[#4CAF50]/40 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-[#4CAF50] flex items-center justify-center shrink-0">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div>
                <p className="text-white font-bold">+28% de conversion</p>
                <p className="text-white/60 text-sm">Recommandation IA appliquee ce mois</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
