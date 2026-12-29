import type { Metadata } from "next";
import { connection } from "next/server";
import Welcome from "@/components/Welcome";

// Même contenu que l'accueil : Google ne retient que l'adresse principale.
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function Page() {
  // Le menu suit la scène d'accueil : il est rendu à la demande, comme sur l'accueil.
  await connection();
  return <Welcome />;
}
