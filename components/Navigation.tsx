"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "Leistungen", href: "/services" },
  { label: "Über uns", href: "/about" },
  { label: "Kontakt", href: "/contact" },
];

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-white/80 backdrop-blur-2xl border border-black/[0.06] rounded-full px-6 py-3 shadow-[0_2px_16px_rgba(0,0,0,0.06)]">
        <div className="flex items-center gap-8">
          <a href="/" className="text-foreground font-bold text-sm tracking-tight">
            LUHR
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-muted-foreground text-sm font-medium hover:text-foreground transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="tel:071568932"
            className="hidden md:block text-sm font-semibold text-primary-foreground bg-primary px-5 py-2 rounded-full hover:scale-[1.02] active:scale-[0.98] transition-all duration-500"
            style={{
              transitionTimingFunction: "cubic-bezier(0.32, 0.72, 0, 1)",
            }}
          >
            Anrufen
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-1"
            aria-label="Menu"
          >
            <span
              className={`w-5 h-[1.5px] bg-foreground transition-transform duration-300 ${
                menuOpen ? "rotate-45 translate-y-[4.5px]" : ""
              }`}
            />
            <span
              className={`w-5 h-[1.5px] bg-foreground transition-transform duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-[1.5px]" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-3xl flex flex-col items-center justify-center gap-8"
          >
            {NAV_LINKS.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                onClick={() => setMenuOpen(false)}
                className="text-3xl font-semibold text-foreground"
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="tel:071568932"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="mt-4 px-10 py-4 bg-primary text-primary-foreground text-lg font-semibold rounded-full"
            >
              07156 / 89 32
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
