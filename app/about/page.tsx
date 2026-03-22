"use client";

import { motion } from "framer-motion";

const fadeIn = {
  initial: { opacity: 0, y: 24, filter: "blur(4px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, ease: [0.32, 0.72, 0, 1] },
};

const TIMELINE = [
  {
    year: "1966",
    title: "Gründung",
    description:
      "Glasermeister Adolf Luhr gründet den Betrieb in Ditzingen-Schöckingen. Mit handwerklicher Präzision und persönlichem Einsatz legt er den Grundstein für ein Familienunternehmen, das bis heute Bestand hat.",
  },
  {
    year: "1996",
    title: "Die nächste Generation",
    description:
      "Volker Luhr (Glasermeister) und Armin Luhr (Maschinenbaumechanikermeister) übernehmen den Betrieb. Zwei Meister, die ihr Handwerk von Grund auf gelernt haben — und die Werte ihres Vaters weiterführen.",
  },
  {
    year: "2004",
    title: "Spezialisierung",
    description:
      "Der Betrieb spezialisiert sich auf Fenstermontage in der Renovierung. Statt alles ein bisschen, eine Sache richtig — mit der Erfahrung und dem Know-how, das nur Jahrzehnte im Handwerk bringen.",
  },
];

const VALUES = [
  {
    title: "Ein Ansprechpartner",
    description:
      "Vom ersten Anruf bis zur letzten Anschlussfuge haben Sie nur einen Ansprechpartner. Keine Weiterleitungen, kein Hin und Her — direkte Kommunikation mit dem, der Ihr Projekt betreut.",
  },
  {
    title: "Meisterliche Qualität",
    description:
      "Zwei Meister führen den Betrieb. Volker als Glasermeister und Armin als Maschinenbaumechanikermeister bringen jeweils ihre Expertise ein — für Ergebnisse, die handwerklich überzeugen.",
  },
  {
    title: "Ehrliches Handwerk",
    description:
      "Wir sagen, was machbar ist, was es kostet und wie lange es dauert. Keine versteckten Kosten, keine leeren Versprechen. Bei uns zählt das Ergebnis, nicht der Verkaufsprospekt.",
  },
  {
    title: "Regional verwurzelt",
    description:
      "Seit über 60 Jahren in Ditzingen-Schöckingen zu Hause. Wir kennen die Häuser, die Bausubstanz und die Menschen in der Region — und sie kennen uns.",
  },
];

export default function AboutPage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative z-10 bg-background pt-40 pb-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div {...fadeIn}>
            <span className="inline-block rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-medium bg-black/[0.04] border border-black/[0.06] text-muted-foreground mb-6">
              Über uns
            </span>
            <h1 className="text-5xl lg:text-7xl font-bold text-foreground tracking-tight mb-8">
              Handwerk mit Geschichte
            </h1>
            <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Seit 1966 steht Luhr Fensterbau für ehrliches Handwerk in
              Ditzingen-Schöckingen. Was als Ein-Mann-Betrieb von Glasermeister
              Adolf Luhr begann, wird heute in zweiter Generation von seinen
              Söhnen Volker und Armin weitergeführt — mit denselben Werten und
              derselben Sorgfalt.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="relative z-10 bg-background py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeIn} className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
              Unsere Geschichte
            </h2>
          </motion.div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-border hidden lg:block" />

            <div className="space-y-12 lg:space-y-24">
              {TIMELINE.map((item, i) => (
                <motion.div
                  key={item.year}
                  {...fadeIn}
                  transition={{
                    ...fadeIn.transition,
                    delay: i * 0.15,
                  }}
                  className={`flex flex-col lg:flex-row items-center gap-8 ${
                    i % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  <div className="flex-1">
                    <div className="bg-black/[0.02] ring-1 ring-black/[0.05] p-1.5 rounded-[1.5rem]">
                      <div className="bg-black/[0.03] rounded-[calc(1.5rem-0.375rem)] p-8 shadow-[inset_0_1px_1px_rgba(0,0,0,0.04)]">
                        <span className="text-sm font-medium text-primary uppercase tracking-wider">
                          {item.year}
                        </span>
                        <h3 className="text-2xl font-bold text-foreground mt-2 mb-4">
                          {item.title}
                        </h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="hidden lg:flex items-center justify-center w-12 shrink-0">
                    <div className="w-4 h-4 rounded-full bg-primary ring-4 ring-background" />
                  </div>

                  <div className="flex-1 hidden lg:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="relative z-10 bg-background py-24 px-4 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeIn} className="text-center mb-16">
            <span className="inline-block rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-medium bg-black/[0.04] border border-black/[0.06] text-muted-foreground mb-6">
              Wofür wir stehen
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
              Unsere Werte
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {VALUES.map((value, i) => (
              <motion.div
                key={value.title}
                {...fadeIn}
                transition={{
                  ...fadeIn.transition,
                  delay: i * 0.1,
                }}
              >
                <div className="bg-black/[0.02] ring-1 ring-black/[0.05] p-1.5 rounded-[1.5rem] h-full">
                  <div className="bg-black/[0.03] rounded-[calc(1.5rem-0.375rem)] p-8 shadow-[inset_0_1px_1px_rgba(0,0,0,0.04)] h-full">
                    <h3 className="text-xl font-semibold text-foreground mb-3">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 bg-background py-32 px-4 border-t border-border">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div {...fadeIn}>
            <h2 className="text-4xl lg:text-6xl font-bold text-foreground tracking-tight mb-6">
              Lernen Sie uns kennen
            </h2>
            <p className="text-lg text-muted-foreground mb-12 max-w-xl mx-auto">
              Wir beraten Sie gerne persönlich — rufen Sie an oder schreiben Sie
              uns. Unkompliziert und direkt, wie unser Handwerk.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="/contact"
                className="px-10 py-5 bg-primary text-primary-foreground text-lg font-semibold rounded-full hover:scale-[1.02] active:scale-[0.98] transition-all duration-500 shadow-[0_4px_20px_rgba(43,108,176,0.2)]"
                style={{
                  transitionTimingFunction: "cubic-bezier(0.32, 0.72, 0, 1)",
                }}
              >
                Kontakt aufnehmen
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
