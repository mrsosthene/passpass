import type { Metadata } from "next";
import { connection } from "next/server";
import Welcome from "@/components/Welcome";
import { pageMetadata } from "@/data/site";

export const metadata: Metadata = pageMetadata(
  "/",
  "Pass-Pass Restaurant à Saly | Cuisine sénégalaise & fast-food",
  "Restaurant en bord de plage à Saly, Sénégal : Tiebou Diène, Yassa, poulet frit croustillant, burgers, pizzas, brunchs et jus frais. Sur place, à emporter ou en livraison."
);

// Exécuté avant le premier affichage : la scène d'accueil n'est pas rejouée
// si elle a déjà été vue pendant la visite.
const seenGate = `try{if(sessionStorage.getItem("passpass_welcome_seen"))document.documentElement.dataset.vu="1"}catch(e){}`;

export default async function Page() {
  // Rendu à la demande : les plats et les prix de la catégorie (?tab=) sont dans le HTML.
  await connection();
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: seenGate }} />
      <Welcome />
    </>
  );
}
