import { connection } from "next/server";
import HomePage from "@/components/HomePage";

// Exécuté avant le premier affichage : à la première visite, le menu reste masqué
// le temps de rejoindre /welcome. L'attribut est retiré par la page d'entrée.
const welcomeGate = `try{if(!sessionStorage.getItem("passpass_welcome_seen"))document.documentElement.dataset.gate="1"}catch(e){}`;

export default async function Page() {
  // Rendu à la demande : les plats et les prix de la catégorie (?tab=) sont dans le HTML.
  await connection();
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: welcomeGate }} />
      <HomePage />
    </>
  );
}
