import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Leistungen — Fenster, Haustüren, Rollläden & mehr",
  description:
    "Fenster, Haustüren, Glas & Verglasung, Rollläden, Sonnenschutz, Insektenschutz und Reparaturen — alle Leistungen von Luhr Fensterbau in Ditzingen-Schöckingen. Persönliche Beratung und meisterliche Montage.",
  openGraph: {
    title: "Leistungen — Luhr Fensterbau GbR",
    description:
      "Von Fenstern über Haustüren bis zu Rollläden und Reparaturen. Alles aus einer Hand seit 1966.",
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
