import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumb, pageMetadata } from "@/data/site";

export const metadata: Metadata = pageMetadata(
  "/contact",
  "Contact, adresse et horaires | Pass-Pass Restaurant, Saly",
  "Pass-Pass Restaurant, plage de la Résidence Cristalline à Saly (Mbour). Ouvert 7j/7. Téléphone et WhatsApp : +221 77 382 48 48."
);

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", ...breadcrumb(["Contact", "/contact"]) }} />
      {children}
    </>
  );
}
