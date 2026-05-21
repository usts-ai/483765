import { motion } from "framer-motion";

const brands = [
  "LuxeMode",
  "TechRetail",
  "FashionHub",
  "GreenMarket",
  "UrbanStyle",
  "DigitalShop",
  "NovaStore",
  "PrimeCart",
];

export default function MarqueeSection() {
  return (
    <section className="py-12 bg-black border-y border-white/5 overflow-hidden">
      <div className="flex">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="flex shrink-0 gap-12 sm:gap-16 px-6"
        >
          {[...brands, ...brands].map((brand, i) => (
            <span
              key={`${brand}-${i}`}
              className="text-white/30 hover:text-[#E60023] font-bold text-lg sm:text-xl whitespace-nowrap transition-colors cursor-default"
            >
              {brand}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
