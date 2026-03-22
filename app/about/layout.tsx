import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Über uns — Drei Generationen Handwerk",
  description:
    "Seit 1966 steht Luhr Fensterbau für ehrliches Handwerk in Ditzingen-Schöckingen. Geführt von Glasermeister Volker Luhr und Maschinenbaumechanikermeister Armin Luhr — meisterliche Qualität in zweiter Generation.",
  openGraph: {
    title: "Über uns — Luhr Fensterbau GbR",
    description:
      "Seit 1966 Familienbetrieb in Ditzingen-Schöckingen. Drei Generationen Handwerk — vom Gründer Adolf Luhr bis heute.",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
