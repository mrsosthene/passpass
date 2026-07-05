import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const sansFont = Poppins({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Pass-Pass Restaurant | Cuisine Sénégalaise & Fast Food",
  description: "Découvrez le restaurant Pass-Pass : plats sénégalais authentiques (Tiebou Diène, Yassa, C'Bon), poulet frit croustillant, burgers gourmets, salades fraîches, cocktails et smoothies. Commandez en ligne !",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={sansFont.variable}>
      <body>{children}</body>
    </html>
  );
}
