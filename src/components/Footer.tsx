import { motion } from "framer-motion";
import { socialLinks } from "../data/mockData";

const footerLinks = [
  {
    title: "Produit",
    links: ["Fonctionnalites", "Tarifs", "Integrations", "API"],
  },
  {
    title: "Ressources",
    links: ["Blog", "Documentation", "Webinaires", "Support"],
  },
  {
    title: "Entreprise",
    links: ["A propos", "Carrieres", "Presse", "Contact"],
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-black border-t border-white/10 pt-16 pb-8">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-px bg-gradient-to-r from-transparent via-[#E60023] to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2 mb-4">
              <span className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#E60023] to-[#FF6F00] flex items-center justify-center text-white font-black">
                BD
              </span>
              <span className="text-white font-bold text-xl">
                Commerce<span className="text-[#E60023]">Pro</span>
              </span>
            </motion.div>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              La plateforme e-commerce qui propulse votre croissance commerciale et optimise chaque conversion.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ y: -4, scale: 1.1, backgroundColor: "#E60023" }}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:text-white transition-colors"
                  aria-label={social.label}
                >
                  <span className="text-xs font-bold">{social.label[0]}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {footerLinks.map((col) => (
            <div key={col.title}>
              <h4 className="text-white font-bold mb-4">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 4, color: "#E60023" }}
                      className="text-white/50 hover:text-white text-sm transition-colors inline-block"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs sm:text-sm text-center sm:text-left">
            2026 CommercePro. Tous droits reserves.
          </p>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {["Mentions legales", "Confidentialite", "CGU", "Cookies"].map((item) => (
              <motion.a
                key={item}
                href="#"
                whileHover={{ color: "#FFC0CB" }}
                className="text-white/40 hover:text-white text-xs sm:text-sm transition-colors"
              >
                {item}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
