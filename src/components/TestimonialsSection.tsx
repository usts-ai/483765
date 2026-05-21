import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { testimonials } from "../data/mockData";

export default function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[#E60023]/5 via-black to-[#FF6F00]/5" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-3xl sm:text-4xl font-black text-white text-center mb-12 md:mb-16"
        >
          Ils ont transforme leur{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E60023] to-[#FF6F00]">
            business
          </span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={t.author}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.15 }}
              whileHover={{ y: -8, boxShadow: "0 20px 60px rgba(230,0,35,0.15)" }}
              className="relative p-8 sm:p-10 rounded-3xl bg-white/5 border border-white/10"
            >
              <svg className="w-10 h-10 text-[#E60023]/40 mb-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 2.731-9.57 6.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-7.983zm-14.017 0v-7.391c0-5.704 2.748-9.57 7-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-7.983z" />
              </svg>
              <p className="text-white/80 text-lg leading-relaxed mb-6">{t.quote}</p>
              <footer>
                <cite className="not-italic">
                  <span className="text-white font-bold block">{t.author}</span>
                  <span className="text-white/50 text-sm">{t.role}</span>
                </cite>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
