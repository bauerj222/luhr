import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-geist",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2B6CB0",
};

export const metadata: Metadata = {
  title: {
    default: "Luhr Fensterbau GbR — Fenster, Haustüren & Sonnenschutz seit 1966",
    template: "%s | Luhr Fensterbau GbR",
  },
  description:
    "Familienbetrieb in Ditzingen-Schöckingen. Fenster, Haustüren, Rollläden & Sonnenschutz — vom ersten Anruf bis zur letzten Anschlussfuge nur ein Ansprechpartner.",
  keywords:
    "Fensterbau, Fenster, Haustüren, Rollläden, Sonnenschutz, Ditzingen, Schöckingen, Renovierung, Glaserei, Verglasung, Reparatur",
  authors: [{ name: "Luhr Fensterbau GbR" }],
  creator: "Luhr Fensterbau GbR",
  publisher: "Luhr Fensterbau GbR",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: "Luhr Fensterbau GbR",
    title: "Luhr Fensterbau GbR — Fenster, Haustüren & Sonnenschutz seit 1966",
    description:
      "Familienbetrieb in Ditzingen-Schöckingen. Fenster, Haustüren, Rollläden & Sonnenschutz — vom ersten Anruf bis zur letzten Anschlussfuge nur ein Ansprechpartner.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Luhr Fensterbau GbR — Fenster, Haustüren & Sonnenschutz seit 1966",
    description:
      "Familienbetrieb in Ditzingen-Schöckingen. Fenster, Haustüren, Rollläden & Sonnenschutz — seit 1966.",
  },
  alternates: {
    canonical: "/",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "#luhr-fensterbau",
  name: "Luhr Fensterbau GbR",
  description:
    "Familienbetrieb in Ditzingen-Schöckingen seit 1966. Fenster, Haustüren, Rollläden, Sonnenschutz und Reparaturen — meisterliche Qualität aus einer Hand.",
  url: "https://www.luhr-fensterbau.de",
  telephone: "+49-7156-8932",
  email: "luhrfensterbau@arcor.de",
  foundingDate: "1966",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Waldstraße 9",
    addressLocality: "Ditzingen-Schöckingen",
    postalCode: "71254",
    addressRegion: "Baden-Württemberg",
    addressCountry: "DE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 48.8267,
    longitude: 9.0567,
  },
  founders: [
    {
      "@type": "Person",
      name: "Volker Luhr",
      jobTitle: "Glasermeister",
    },
    {
      "@type": "Person",
      name: "Armin Luhr",
      jobTitle: "Maschinenbaumechanikermeister",
    },
  ],
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Fenster" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Haustüren" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Glas & Verglasung" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Rollläden" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Sonnenschutz" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Reparaturen & Service" } },
  ],
  areaServed: {
    "@type": "GeoCircle",
    geoMidpoint: {
      "@type": "GeoCoordinates",
      latitude: 48.8267,
      longitude: 9.0567,
    },
    geoRadius: "30000",
  },
  priceRange: "$$",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "07:00",
    closes: "18:00",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className={jakarta.variable}>
      <body className="font-sans antialiased">
        <Navigation />
        {children}
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
