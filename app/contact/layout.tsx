import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kontakt — Beratung & Terminvereinbarung",
  description:
    "Kontaktieren Sie Luhr Fensterbau in Ditzingen-Schöckingen: Telefon 07156 / 89 32, E-Mail luhrfensterbau@arcor.de. Waldstraße 9, 71254 Ditzingen-Schöckingen. Persönliche Beratung vor Ort.",
  openGraph: {
    title: "Kontakt — Luhr Fensterbau GbR",
    description:
      "Rufen Sie uns an unter 07156 / 89 32 oder schreiben Sie uns. Persönliche Beratung in Ditzingen-Schöckingen.",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
