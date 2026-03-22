"use client";

import { motion } from "framer-motion";

const fadeIn = {
  initial: { opacity: 0, y: 24, filter: "blur(4px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, ease: [0.32, 0.72, 0, 1] },
};

const SERVICES = [
  {
    title: "Fenster",
    subtitle: "Kunststoff, Holz & Holz-Alu",
    description:
      "Fenster in verschiedenen Materialien und Bautiefen — passend zu Ihrem Gebäude und Ihren Anforderungen. Ob Kunststoff für ein optimales Preis-Leistungs-Verhältnis, Holz für natürliche Wärme oder Holz-Alu für maximale Langlebigkeit. Wir beraten Sie zu Wärme-, Schall- und Einbruchschutz und finden die Lösung, die zu Ihrem Zuhause passt.",
    features: [
      "Kunststoff-, Holz- und Holz-Alu-Profile",
      "Verschiedene Bautiefen verfügbar",
      "Wärme-, Schall- und Einbruchschutz",
      "Fachgerechte Montage in der Renovierung",
    ],
  },
  {
    title: "Haustüren",
    subtitle: "Der erste Eindruck zählt",
    description:
      "Ihre Haustür ist die Visitenkarte Ihres Zuhauses. Von klassisch über rustikal bis modern — wir finden die Tür, die zu Ihrem Haus passt. Höchste Qualität bei Material und Verarbeitung, individuell konfiguriert nach Ihren Vorstellungen. Sicherheit, Wärmedämmung und Design in einem.",
    features: [
      "Klassische, rustikale und moderne Designs",
      "Individuelle Konfiguration",
      "Hochwertige Sicherheitsausstattung",
      "Optimale Wärmedämmung",
    ],
  },
  {
    title: "Glas & Verglasung",
    subtitle: "Reparatur und Neuverglasung",
    description:
      "Ob Reparaturverglasung oder komplett neue Verglasung — wir liefern und montieren Glas für jeden Einsatzzweck. Energieeinsparung durch moderne Wärmeschutzgläser, besserer Komfort durch Schallschutzglas oder mehr Privatsphäre durch Sichtschutzlösungen. Schnell, sauber und fachgerecht.",
    features: [
      "Wärmeschutzglas für Energieeinsparung",
      "Schallschutzglas für mehr Ruhe",
      "Sichtschutzlösungen",
      "Schnelle Reparaturverglasung",
    ],
  },
  {
    title: "Rollläden",
    subtitle: "Vorbau, Aufbau & Mauerkästen",
    description:
      "Rollläden schützen vor Hitze, Kälte, Lärm und Einbruch. Wir bieten Vorbau-, Aufbau- und Mauerkastenrollläden — passend zu jedem Fenster und jeder Einbausituation. Gerne rüsten wir bestehende Rollläden auf elektrischen Antrieb um, damit Sie den Komfort moderner Bedienung genießen.",
    features: [
      "Vorbau-, Aufbau- und Mauerkastenrollläden",
      "Nachrüstung elektrischer Antriebe",
      "Wärme- und Schallschutz",
      "Einbruchschutz",
    ],
  },
  {
    title: "Sonnenschutz",
    subtitle: "Markisen & Außenjalousien",
    description:
      "Genießen Sie Ihr Zuhause auch an heißen Tagen. Markisen und Außenjalousien in vielfältigen Farben und Formen — für Terrasse, Balkon oder Fenster. Wir finden die passende Lösung für jeden Bedarf und jede Fassade, fachgerecht montiert und langlebig verarbeitet.",
    features: [
      "Markisen für Terrasse und Balkon",
      "Außenjalousien",
      "Vielfältige Farben und Formen",
      "Fachgerechte Montage",
    ],
  },
  {
    title: "Insektenschutz",
    subtitle: "Frische Luft ohne Insekten",
    description:
      "Lüften ohne ungebetene Gäste. Unsere Insektenschutzlösungen passen sich nahtlos in Ihre Fenster und Türen ein — ob als Spannrahmen, Drehrahmen, Schiebetür oder Rollo. Maßgefertigt, unauffällig und langlebig.",
    features: [
      "Spann- und Drehrahmen",
      "Schiebetüren",
      "Insektenschutz-Rollos",
      "Maßanfertigung für jedes Fenster",
    ],
  },
  {
    title: "Reparaturen & Service",
    subtitle: "Schnell, fachgerecht, zuverlässig",
    description:
      "Nicht alles muss neu — oft reicht eine fachgerechte Reparatur. Wir reparieren Glas, Beschläge und Rollläden, justieren Fenster und Türen nach und erneuern Dichtungen. Termingenau und sauber, damit Ihr Zuhause schnell wieder in Ordnung ist.",
    features: [
      "Glasreparaturen",
      "Beschlagreparaturen",
      "Rollladenreparaturen",
      "Nachjustierung und neue Dichtungen",
    ],
  },
];

export default function ServicesPage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative z-10 bg-background pt-40 pb-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div {...fadeIn}>
            <span className="inline-block rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-medium bg-black/[0.04] border border-black/[0.06] text-muted-foreground mb-6">
              Leistungen
            </span>
            <h1 className="text-5xl lg:text-7xl font-bold text-foreground tracking-tight mb-8">
              Alles aus einer Hand
            </h1>
            <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Von Fenstern über Haustüren bis hin zu Rollläden und Reparaturen —
              wir decken das gesamte Spektrum rund um Fenster und Fassade ab.
              Immer mit persönlicher Beratung und meisterlicher Ausführung.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="relative z-10 bg-background py-24 px-4">
        <div className="max-w-7xl mx-auto space-y-8">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              {...fadeIn}
              transition={{
                ...fadeIn.transition,
                delay: i * 0.05,
              }}
            >
              <div className="bg-black/[0.02] ring-1 ring-black/[0.05] p-1.5 rounded-[1.5rem]">
                <div className="bg-black/[0.03] rounded-[calc(1.5rem-0.375rem)] p-8 lg:p-12 shadow-[inset_0_1px_1px_rgba(0,0,0,0.04)]">
                  <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                    <div className="lg:col-span-3">
                      <span className="text-sm font-medium text-primary uppercase tracking-wider">
                        {service.subtitle}
                      </span>
                      <h2 className="text-3xl lg:text-4xl font-bold text-foreground mt-2 mb-4">
                        {service.title}
                      </h2>
                      <p className="text-muted-foreground leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                    <div className="lg:col-span-2">
                      <div className="bg-black/[0.03] rounded-2xl p-6 border border-black/[0.04]">
                        <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
                          Leistungen im Detail
                        </h4>
                        <ul className="space-y-3">
                          {service.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-3 text-sm text-muted-foreground"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 bg-background py-32 px-4 border-t border-border">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div {...fadeIn}>
            <h2 className="text-4xl lg:text-6xl font-bold text-foreground tracking-tight mb-6">
              Ihr Projekt besprechen
            </h2>
            <p className="text-lg text-muted-foreground mb-12 max-w-xl mx-auto">
              Ob ein einzelnes Fenster oder die komplette Renovierung — wir
              beraten Sie persönlich und finden die beste Lösung für Ihr
              Zuhause.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="/contact"
                className="px-10 py-5 bg-primary text-primary-foreground text-lg font-semibold rounded-full hover:scale-[1.02] active:scale-[0.98] transition-all duration-500 shadow-[0_4px_20px_rgba(43,108,176,0.2)]"
                style={{
                  transitionTimingFunction: "cubic-bezier(0.32, 0.72, 0, 1)",
                }}
              >
                Beratung anfragen
              </a>
              <a
                href="tel:071568932"
                className="px-10 py-5 border-2 border-foreground/20 text-foreground text-lg font-medium rounded-full hover:bg-foreground/5 hover:border-foreground/40 transition-all duration-500"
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
