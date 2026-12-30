import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import JsonLd from "@/components/JsonLd";
import { restaurantData, SITE, SITE_NAME } from "@/data/site";
import "./globals.css";

const sansFont = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  applicationName: SITE_NAME,
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export const viewport: Viewport = { themeColor: "#7e1433" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={sansFont.variable} suppressHydrationWarning>
      <body>
        <JsonLd data={restaurantData} />
        {children}
      </body>
    </html>
  );
}
