"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const fadeIn = {
  initial: { opacity: 0, y: 24, filter: "blur(4px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, ease: [0.32, 0.72, 0, 1] },
};

const CONTACT_INFO = [
  {
    label: "Telefon",
    value: "07156 / 89 32",
    href: "tel:071568932",
    hint: "Am schnellsten erreichen Sie uns telefonisch.",
  },
  {
    label: "E-Mail",
    value: "luhrfensterbau@arcor.de",
    href: "mailto:luhrfensterbau@arcor.de",
    hint: "Wir antworten in der Regel innerhalb eines Werktags.",
  },
  {
    label: "Adresse",
    value: "Waldstraße 9, 71254 Ditzingen-Schöckingen",
    href: "https://maps.google.com/?q=Waldstraße+9,+71254+Ditzingen-Schöckingen",
    hint: "Besuchen Sie uns vor Ort — nach Terminvereinbarung.",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission placeholder
  };

  return (
    <main>
      {/* Hero Section */}
      <section className="relative z-10 bg-background pt-40 pb-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div {...fadeIn}>
            <span className="inline-block rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-medium bg-black/[0.04] border border-black/[0.06] text-muted-foreground mb-6">
              Kontakt
            </span>
            <h1 className="text-5xl lg:text-7xl font-bold text-foreground tracking-tight mb-8">
              Sprechen Sie mit uns
            </h1>
            <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Ob Frage, Beratungswunsch oder konkretes Projekt — wir sind für
              Sie da. Persönlich, direkt und unkompliziert.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="relative z-10 bg-background py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CONTACT_INFO.map((info, i) => (
              <motion.div
                key={info.label}
                {...fadeIn}
                transition={{
                  ...fadeIn.transition,
                  delay: i * 0.1,
                }}
              >
                <a
                  href={info.href}
                  target={info.label === "Adresse" ? "_blank" : undefined}
                  rel={
                    info.label === "Adresse"
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="block h-full"
                >
                  <div className="bg-black/[0.02] ring-1 ring-black/[0.05] p-1.5 rounded-[1.5rem] h-full hover:-translate-y-1 hover:ring-black/[0.1] transition-all duration-500" style={{ transitionTimingFunction: "cubic-bezier(0.32, 0.72, 0, 1)" }}>
                    <div className="bg-black/[0.03] rounded-[calc(1.5rem-0.375rem)] p-8 shadow-[inset_0_1px_1px_rgba(0,0,0,0.04)] h-full">
                      <span className="text-sm font-medium text-primary uppercase tracking-wider">
                        {info.label}
                      </span>
                      <p className="text-xl font-semibold text-foreground mt-2 mb-3">
                        {info.value}
                      </p>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {info.hint}
                      </p>
                    </div>
                  </div>
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Form & Map Section */}
      <section className="relative z-10 bg-background py-24 px-4 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Form */}
            <motion.div {...fadeIn}>
              <div className="bg-black/[0.02] ring-1 ring-black/[0.05] p-1.5 rounded-[1.5rem] h-full">
                <div className="bg-black/[0.03] rounded-[calc(1.5rem-0.375rem)] p-8 lg:p-12 shadow-[inset_0_1px_1px_rgba(0,0,0,0.04)] h-full">
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    Nachricht senden
                  </h2>
                  <p className="text-muted-foreground text-sm mb-8">
                    Beschreiben Sie kurz Ihr Anliegen — wir melden uns bei
                    Ihnen.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-foreground mb-2"
                      >
                        Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Ihr Name"
                        className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-foreground mb-2"
                        >
                          E-Mail
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="ihre@email.de"
                          className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-sm font-medium text-foreground mb-2"
                        >
                          Telefon
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="Ihre Telefonnummer"
                          className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-foreground mb-2"
                      >
                        Nachricht
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={5}
                        placeholder="Beschreiben Sie Ihr Anliegen..."
                        className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-full hover:scale-[1.02] active:scale-[0.98] transition-all duration-500 shadow-[0_4px_20px_rgba(43,108,176,0.2)]"
                      style={{
                        transitionTimingFunction:
                          "cubic-bezier(0.32, 0.72, 0, 1)",
                      }}
                    >
                      Nachricht senden
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>

            {/* Map Placeholder & Opening Hours */}
            <motion.div
              {...fadeIn}
              transition={{ ...fadeIn.transition, delay: 0.15 }}
              className="flex flex-col gap-8"
            >
              {/* Map Placeholder */}
              <div className="bg-black/[0.02] ring-1 ring-black/[0.05] p-1.5 rounded-[1.5rem] flex-1">
                <div className="bg-black/[0.03] rounded-[calc(1.5rem-0.375rem)] shadow-[inset_0_1px_1px_rgba(0,0,0,0.04)] h-full min-h-[300px] flex items-center justify-center">
                  <div className="text-center px-8">
                    <div className="w-16 h-16 rounded-full bg-black/[0.04] border border-black/[0.06] flex items-center justify-center mx-auto mb-4">
                      <svg
                        className="w-7 h-7 text-muted-foreground"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                        />
                      </svg>
                    </div>
                    <p className="text-foreground font-semibold mb-1">
                      Waldstraße 9
                    </p>
                    <p className="text-muted-foreground text-sm">
                      71254 Ditzingen-Schöckingen
                    </p>
                    <a
                      href="https://maps.google.com/?q=Waldstraße+9,+71254+Ditzingen-Schöckingen"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-4 text-sm font-medium text-primary hover:underline"
                    >
                      In Google Maps öffnen
                    </a>
                  </div>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="bg-black/[0.02] ring-1 ring-black/[0.05] p-1.5 rounded-[1.5rem]">
                <div className="bg-black/[0.03] rounded-[calc(1.5rem-0.375rem)] p-8 shadow-[inset_0_1px_1px_rgba(0,0,0,0.04)]">
                  <h3 className="text-xl font-semibold text-foreground mb-4">
                    Erreichbarkeit
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    Als Handwerksbetrieb sind wir häufig bei Kunden vor Ort
                    unterwegs. Am besten erreichen Sie uns telefonisch — wir
                    rufen auch gerne zurück, falls wir gerade auf einer
                    Baustelle sind.
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Mo — Fr</span>
                      <span className="text-foreground font-medium">
                        Telefonisch erreichbar
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Termine</span>
                      <span className="text-foreground font-medium">
                        Nach Vereinbarung
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
