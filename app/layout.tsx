import type { Metadata, Viewport } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { site } from "@/lib/site";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://good-shape-fitness-studio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "GOOD SHAPE Gym | Unisex Fitness Studio in Lakhimpur Kheri",
    template: "%s | GOOD SHAPE",
  },
  description:
    "Join GOOD SHAPE Health & Fitness Studio in Maharaj Nagar, Lakhimpur Kheri. Explore strength training, cardio, Zumba, personal training, and more.",
  applicationName: site.fullName,
  authors: [{ name: site.fullName }],
  creator: site.fullName,
  publisher: site.fullName,
  alternates: { canonical: "/" },
  category: "fitness",
  keywords: [
    "gym in Lakhimpur Kheri",
    "unisex gym Lakhimpur",
    "GOOD SHAPE gym",
    "GOOD SHAPE Health & Fitness Studio",
    "fitness studio Lakhimpur Kheri",
    "gym in Maharaj Nagar",
    "strength training Lakhimpur",
    "Zumba classes Lakhimpur Kheri",
    "personal training Lakhimpur",
    "gym near Vikas Bhawan Lakhimpur",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: site.fullName,
    title: "GOOD SHAPE Gym | Unisex Fitness Studio in Lakhimpur Kheri",
    description:
      "Transform your body. Elevate your life. Strength, cardio, Zumba, yoga and personal training at GOOD SHAPE in Maharaj Nagar, Lakhimpur Kheri.",
    images: [
      {
        url: "/images/hero.jpg",
        width: 2000,
        height: 1333,
        alt: "GOOD SHAPE gym in Lakhimpur Kheri.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GOOD SHAPE Gym | Unisex Fitness Studio in Lakhimpur Kheri",
    description:
      "Strength, cardio, Zumba, yoga and personal training at GOOD SHAPE in Maharaj Nagar, Lakhimpur Kheri.",
    images: ["/images/hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050605",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HealthClub",
  name: site.fullName,
  description:
    "GOOD SHAPE (Health & Fitness Studio) is a unisex gym and fitness studio in Maharaj Nagar, Lakhimpur Kheri, offering strength training, cardio, Zumba, yoga and conditioning, outdoor workouts, personal training and online fitness classes.",
  url: siteUrl,
  image: `${siteUrl}/images/hero.jpg`,
  telephone: "+918887597428",
  sameAs: [site.instagramUrl],
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Kheri Road, Near Vikas Bhawan and Style Bazaar, Maharaj Nagar",
    addressLocality: "Lakhimpur",
    addressRegion: "Uttar Pradesh",
    postalCode: "262701",
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "06:00",
      closes: "22:00",
    },
  ],
  hasMap: site.mapsDirectionsUrl,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={`${anton.variable} ${inter.variable}`}
    >
      <body className="font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-lime focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-ink"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <FloatingWhatsApp />
        <ScrollReveal />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
