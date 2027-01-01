import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { countries, phones, site } from "@/lib/site";

const title = "شركة الشمال للاستقدام | استقدام العمالة المنزلية والسائقين";
const description = `استقدام العمالة المنزلية والسائقين من ${countries
  .map((c) => c.name.ar)
  .join(" و")}. واتساب واتصال: ${phones[0].number}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | شركة الشمال للاستقدام" },
  description,
  openGraph: {
    title,
    description,
    siteName: site.name.ar,
    locale: "ar_SA",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = { themeColor: "#0B2C56" };

const structuredData = {
  "@context": "https://schema.org",
  "@type": "EmploymentAgency",
  name: site.name.en,
  alternateName: site.name.ar,
  url: site.url,
  logo: `${site.url}/logo.svg`,
  telephone: phones.map((p) => `+966${p.number.slice(1)}`),
  address: {
    "@type": "PostalAddress",
    streetAddress: "Floor 2, 6547 Uthman Ibn Affan Branch Rd, Al Izdihar",
    addressLocality: "Riyadh",
    postalCode: "12485",
    addressCountry: "SA",
  },
  openingHours: "Su-Th 10:00-18:00",
  sameAs: [site.instagram.url],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <LanguageProvider>
          <Navbar />
          <main className="min-h-[70vh]">{children}</main>
          <Footer />
        </LanguageProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
