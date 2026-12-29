"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { isDirectLink } from "@/data/categories";
import HomePage from "./HomePage";
import Intro from "./Intro";

/** Page d'entrée : la scène d'accueil, puis le menu juste en dessous. */
export default function Welcome() {
  const params = useSearchParams();
  // Un lien vers un plat précis ou vers le bar y mène sans détour.
  const [direct] = useState(() => isDirectLink(params));

  useEffect(() => {
    delete document.documentElement.dataset.gate;
  }, []);

  const onMenu = useCallback(() => sessionStorage.setItem("passpass_welcome_seen", "true"), []);

  return (
    <>
      {!direct && <Intro onMenu={onMenu} />}
      <div style={{ position: "relative" }}>
        <HomePage behind />
      </div>
    </>
  );
}
