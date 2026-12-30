"use client";

import React, { useCallback, useLayoutEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { isDirectLink } from "@/data/categories";
import HomePage from "./HomePage";
import Intro from "./Intro";

const SEEN = "passpass_welcome_seen";

/** Accueil : la scène d'entrée à la première visite, puis le menu juste en dessous. */
export default function Welcome() {
  const params = useSearchParams();
  // Un lien vers un plat précis ou vers le bar y mène sans détour.
  const [intro, setIntro] = useState(() => !isDirectLink(params));

  useLayoutEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sessionStorage n'existe pas au rendu serveur
    if (sessionStorage.getItem(SEEN)) setIntro(false);
    delete document.documentElement.dataset.vu;
  }, []);

  const onMenu = useCallback(() => sessionStorage.setItem(SEEN, "true"), []);

  return (
    <>
      {intro && (
        <div className="pp-accueil">
          <Intro onMenu={onMenu} />
        </div>
      )}
      <div style={{ position: "relative" }}>
        <HomePage />
      </div>
    </>
  );
}
