import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { leads } from "../data/mockData";

const statusColors: Record<string, string> = {
  Qualifie: "#4CAF50",
  "En cours": "#FF6F00",
  Nouveau: "#E60023",
  Converti: "#FFC0CB",
};

export default function LeadsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="leads" ref={ref} className="relative py-24 md:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12 md:mb-16"
        >
          <span className="text-[#FFC0CB] text-sm font-bold uppercase tracking-widest">
            Leads
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white mt-4 mb-4">
            Pipeline de leads en temps reel
          </h2>
          <p className="text-white/60 max-w-xl mx-auto">
            Traitement automatise, scoring intelligent et alertes instantanees pour ne jamais manquer une opportunite.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-6 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 relative rounded-3xl overflow-hidden min-h-[280px]"
          >
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80"
              alt="Equipe commerciale"
              className="w-full h-full object-cover absolute inset-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
            <div className="absolute bottom-0 p-6 sm:p-8">
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#4CAF50]/30 border border-[#4CAF50] text-[#4CAF50] text-xs font-bold mb-3"
              >
                <span className="w-2 h-2 rounded-full bg-[#4CAF50] animate-pulse" />
                12 leads actifs
              </motion.div>
              <h3 className="text-xl font-bold text-white">Automatisation complete</h3>
              <p className="text-white/70 text-sm mt-2">
                Emails, notifications et assignation automatique a votre equipe commerciale.
              </p>
            </div>
          </motion.div>

          <div className="lg:col-span-3 space-y-3 sm:space-y-4">
            {leads.map((lead, i) => (
              <motion.div
                key={lead.name}
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                whileHover={{ x: 8, backgroundColor: "rgba(255,255,255,0.08)" }}
                className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 transition-colors cursor-default"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full shrink-0 flex items-center justify-center text-white font-bold text-sm"
                    style={{
                      background: `linear-gradient(135deg, ${statusColors[lead.status]}, #333)`,
                    }}
                  >
                    {lead.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div className="min-w-0">
                    <p className="text-white font-semibold truncate">{lead.name}</p>
                    <p className="text-white/50 text-xs sm:text-sm">{lead.source}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 sm:gap-4 justify-between sm:justify-end">
                  <span
                    className="px-3 py-1 rounded-full text-xs font-bold"
                    style={{
                      backgroundColor: `${statusColors[lead.status]}33`,
                      color: statusColors[lead.status],
                    }}
                  >
                    {lead.status}
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="w-16 sm:w-20 h-2 rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: statusColors[lead.status] }}
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${lead.score}%` } : {}}
                        transition={{ delay: 0.6 + i * 0.1, duration: 0.8 }}
                      />
                    </div>
                    <span className="text-white/70 text-xs font-mono w-8">{lead.score}</span>
                  </div>
                  <span className="text-white/40 text-xs">{lead.time}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
