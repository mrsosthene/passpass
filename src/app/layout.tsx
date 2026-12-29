import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const sansFont = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const SITE = "https://passpassrestaurant.com";

export const metadata: Metadata = {
  title: "Pass-Pass Restaurant | Cuisine Sénégalaise & Fast Food",
  description: "Découvrez le restaurant Pass-Pass : plats sénégalais authentiques (Tiebou Diène, Yassa, C'Bon), poulet frit croustillant, burgers gourmets, salades fraîches, cocktails et smoothies. Commandez en ligne !",
  applicationName: "Pass-Pass Restaurant",
  metadataBase: new URL(SITE),
};

// Nom, logo et coordonnées du restaurant, dans le format lu par Google.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", name: "Pass-Pass Restaurant", alternateName: "Pass-Pass", url: `${SITE}/` },
    {
      "@type": "Restaurant",
      name: "Pass-Pass Restaurant",
      url: `${SITE}/`,
      logo: `${SITE}/logo/logo-512.png`,
      image: `${SITE}/logo/logo-512.png`,
      telephone: "+221773824848",
      address: { "@type": "PostalAddress", streetAddress: "Mermoz, Avenue Cheikh Anta Diop", addressLocality: "Dakar", addressCountry: "SN" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={sansFont.variable} suppressHydrationWarning>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
        {children}
      </body>
    </html>
  );
}
