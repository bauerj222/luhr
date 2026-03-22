"use client";

import { motion } from "framer-motion";
import ScrollAnimation from "@/components/ScrollAnimation";

const fadeIn = {
  initial: { opacity: 0, y: 24, filter: "blur(4px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, ease: [0.32, 0.72, 0, 1] },
};

const STATS = [
  { value: "1966", label: "Gegründet" },
  { value: "60+", label: "Jahre Erfahrung" },
  { value: "1", label: "Ansprechpartner" },
  { value: "100%", label: "Handwerk" },
];

const SERVICES = [
  {
    icon: "⬜",
    title: "Fenster",
    description:
      "Kunststoff, Holz & Holz-Alu in verschiedenen Bautiefen. Wärme-, Schall- und Einbruchschutz nach Ihren Wünschen.",
  },
  {
    icon: "🚪",
    title: "Haustüren",
    description:
      "Von klassisch über rustikal bis modern. Ihr Eingangsbereich — individuell gestaltet mit höchster Qualität.",
  },
  {
    icon: "◻️",
    title: "Glas & Verglasung",
    description:
      "Reparatur- und Neuverglasung. Energieeinsparung, Wärmeschutz, Schallschutz und Sichtschutz.",
  },
  {
    icon: "▦",
    title: "Rollläden",
    description:
      "Vorbau-, Aufbau- und Mauerkastenrollläden. Gerne rüsten wir auf elektrischen Antrieb um.",
  },
  {
    icon: "☀️",
    title: "Sonnenschutz",
    description:
      "Markisen und Außenjalousien in vielfältigen Farben und Formen — für jeden Bedarf die passende Lösung.",
  },
  {
    icon: "🔧",
    title: "Reparatur & Service",
    description:
      "Glas-, Beschlag- und Rollladenreparaturen. Nachjustierung und neue Dichtungen — fachgerecht und termingenau.",
  },
];

export default function Home() {
  return (
    <main>
      {/* Hero — Scroll Animation */}
      <ScrollAnimation />

      {/* Stats Bar — first thing after the animation */}
      <section className="relative z-10 bg-background">
        <div className="max-w-7xl mx-auto px-4 py-20 lg:py-28">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                {...fadeIn}
                transition={{
                  ...fadeIn.transition,
                  delay: i * 0.1,
                }}
              >
                <div className="text-center py-8 px-4 border border-border/60 rounded-2xl bg-card/50">
                  <span className="text-4xl lg:text-6xl font-bold text-foreground tracking-tight block">
                    {stat.value}
                  </span>
                  <p className="text-muted-foreground text-xs mt-2 font-medium uppercase tracking-wider">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <div className="border-t border-border" />
      </div>

      {/* Services Section */}
      <section className="relative z-10 bg-background py-24 lg:py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeIn} className="mb-16">
            <span className="inline-block rounded-full px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] font-medium bg-primary/10 text-primary mb-5">
              Leistungen
            </span>
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground tracking-tight max-w-xl">
              Alles aus einer Hand
            </h2>
            <p className="text-muted-foreground mt-4 max-w-lg text-base lg:text-lg">
              Von der Beratung über die Fertigung bis zur Montage — sechs Jahrzehnte Erfahrung in jedem Detail.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((service, i) => (
              <motion.div
                key={service.title}
                {...fadeIn}
                transition={{
                  ...fadeIn.transition,
                  delay: i * 0.08,
                }}
              >
                <div className="group p-6 lg:p-8 rounded-2xl border border-border/60 bg-card/30 hover:bg-card/80 hover:border-border hover:shadow-lg transition-all duration-500" style={{ transitionTimingFunction: "cubic-bezier(0.32, 0.72, 0, 1)" }}>
                  <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeIn} className="mt-12 text-center">
            <a
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors duration-300"
            >
              Alle Leistungen ansehen
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="transition-transform duration-300 group-hover:translate-x-1">
                <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="relative z-10 bg-card/40 border-y border-border py-24 lg:py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div {...fadeIn}>
              <span className="inline-block rounded-full px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] font-medium bg-primary/10 text-primary mb-5">
                Über uns
              </span>
              <h2 className="text-3xl lg:text-5xl font-bold text-foreground tracking-tight mb-6">
                Drei Generationen Handwerk
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Gegründet 1966 von Glasermeister Adolf Luhr, geführt seit 1996 von
                seinen Söhnen Volker und Armin. Seit 2004 spezialisiert auf
                Fenstermontage in der Renovierung.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Bei uns haben Sie vom ersten Anruf bis zur letzten Anschlussfuge
                nur einen Ansprechpartner. Das ist unser Versprechen seit über 60 Jahren.
              </p>
              <a
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 border border-foreground/20 text-foreground text-sm font-medium rounded-full hover:bg-foreground/5 hover:border-foreground/40 transition-all duration-500"
                style={{
                  transitionTimingFunction: "cubic-bezier(0.32, 0.72, 0, 1)",
                }}
              >
                Mehr über uns
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </motion.div>

            <motion.div
              {...fadeIn}
              transition={{ ...fadeIn.transition, delay: 0.2 }}
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 rounded-2xl border border-border/60 bg-background text-center">
                  <span className="text-3xl lg:text-4xl font-bold text-primary block">60+</span>
                  <span className="text-xs text-muted-foreground mt-1 block uppercase tracking-wider">Jahre</span>
                </div>
                <div className="p-6 rounded-2xl border border-border/60 bg-background text-center">
                  <span className="text-3xl lg:text-4xl font-bold text-primary block">3</span>
                  <span className="text-xs text-muted-foreground mt-1 block uppercase tracking-wider">Generationen</span>
                </div>
                <div className="p-6 rounded-2xl border border-border/60 bg-background text-center">
                  <span className="text-3xl lg:text-4xl font-bold text-primary block">1</span>
                  <span className="text-xs text-muted-foreground mt-1 block uppercase tracking-wider">Ansprechpartner</span>
                </div>
                <div className="p-6 rounded-2xl border border-border/60 bg-background text-center">
                  <span className="text-3xl lg:text-4xl font-bold text-primary block">100%</span>
                  <span className="text-xs text-muted-foreground mt-1 block uppercase tracking-wider">Handwerk</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 bg-background py-24 lg:py-32 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div {...fadeIn}>
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground tracking-tight mb-5">
              Ihr Fenster-Projekt starten
            </h2>
            <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
              Ob ein einzelnes Fenster oder die komplette Renovierung — wir
              beraten Sie persönlich vor Ort.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="/contact"
                className="px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-full hover:scale-[1.02] active:scale-[0.98] transition-all duration-500 shadow-[0_4px_20px_rgba(43,108,176,0.15)]"
                style={{
                  transitionTimingFunction: "cubic-bezier(0.32, 0.72, 0, 1)",
                }}
              >
                Kostenlose Beratung anfragen
              </a>
              <a
                href="tel:071568932"
                className="px-8 py-4 border border-foreground/20 text-foreground font-medium rounded-full hover:bg-foreground/5 hover:border-foreground/40 transition-all duration-500"
                style={{
                  transitionTimingFunction: "cubic-bezier(0.32, 0.72, 0, 1)",
                }}
              >
                07156 / 89 32
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
