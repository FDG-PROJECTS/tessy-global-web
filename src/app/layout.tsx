import type { Metadata, Viewport } from "next";
import { Newsreader, Manrope } from "next/font/google";
// @ts-ignore -- Next.js provides CSS module declarations through its generated environment types.
import "./globals.css";
import { getPublicSiteData } from "@/lib/storage";

const display = Newsreader({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  style: ["normal", "italic"],
  adjustFontFallback: false,
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  adjustFontFallback: false,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#D90429",
};

export async function generateMetadata(): Promise<Metadata> {
  const data = await getPublicSiteData();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://tessy-global.vercel.app";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${data.company.name} — Formation de closers, digitalisation et vente | Yaoundé`,
      template: `%s | ${data.company.name}`,
    },
    description: data.company.heroDescription,
    alternates: { canonical: "/" },
    authors: [{ name: data.company.name }],
    creator: data.company.name,
    icons: {
      icon: [{ url: "/images/logo.jpeg", type: "image/jpeg" }],
      shortcut: "/images/logo.jpeg",
      apple: "/images/logo.jpeg",
    },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      url: siteUrl,
      siteName: data.company.name,
      title: `${data.company.name} — ${data.company.heroTitle}`,
      description: data.company.heroDescription,
      images: [
        {
          url: "/images/affiche.jpeg",
          width: 1280,
          height: 480,
          alt: `${data.company.name} - ${data.company.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${data.company.name} | ${data.company.subtitle}`,
      description: data.company.heroDescription,
      images: ["/images/affiche.jpeg"],
    },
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
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const data = await getPublicSiteData();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://tessy-global.vercel.app";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${data.company.name} - ${data.company.subtitle}`,
    image: `${siteUrl}/images/logo.jpeg`,
    url: siteUrl,
    description: data.company.heroDescription,
    telephone: `+${data.company.whatsappNumber}`,
    email: data.company.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Biyem-Assi - Etoug-Ebe, Entrée CNPS, montée du Centre des Handicapés",
      addressLocality: "Yaoundé",
      addressCountry: "CM",
    },
    areaServed: "CM",
    knowsAbout: data.services.map((s) => s.title),
  };

  return (
    <html lang="fr">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${display.variable} ${body.variable} font-sans antialiased`}
        style={
          {
            "--color-primary": data.theme.primaryColor,
            "--color-dark": data.theme.darkColor,
            "--color-light": data.theme.lightColor,
            "--color-accent": data.theme.accentColor,
          } as React.CSSProperties
        }
      >
        {children}
      </body>
    </html>
  );
}