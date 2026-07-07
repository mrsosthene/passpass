"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function WelcomePage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleEnter = () => {
    if (typeof window !== "undefined") {
      sessionStorage.setItem("passpass_welcome_seen", "true");
    }
    setIsExiting(true);
    setTimeout(() => {
      router.push("/");
    }, 600); // Allow fade-out animation to play
  };

  if (!mounted) {
    return (
      <div style={{ backgroundColor: "#5ec4e2", minHeight: "100vh" }} />
    );
  }

  const verticalText = "PASS-PASS RESTAURANT • GOÛT UNIQUE • CUISINE SÉNÉGALAISE • POULET FRIT CROUSTILLANT • AUTHENTIQUE TERANGA";

  return (
    <div
      className={`flyer-welcome-container ${isExiting ? "exiting" : ""}`}
      onClick={handleEnter}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          handleEnter();
        }
      }}
      aria-label="Entrer dans le restaurant Pass-Pass"
    >
      {/* Palm leaf shadow overlay for depth */}
      <div className="leaf-overlay" />

      {/* Vertical Borders */}
      <div className="vertical-border-text border-left">
        <span>{verticalText}</span>
      </div>
      <div className="vertical-border-text border-right">
        <span>{verticalText}</span>
      </div>

      {/* Poster Main Content Area */}
      <div className="poster-content">



        {/* Big Background Letters: "PASS" and "PASS" */}
        <div className="giant-text-bg">
          <div className="giant-word word-top">PASS</div>
          <div className="giant-word word-bottom">PASS</div>
        </div>

        {/* Central Showcase Plate (overlaying the text) */}
        <div className="poster-plate-container">
          <img
            src="/background/platYassa.png"
            alt="Plat sénégalais authentique"
            className="poster-plate-img"
          />
        </div>

        {/* Bottom Information Columns */}
        <footer className="poster-footer">
          <div className="footer-columns">
            <div className="footer-col">
              <span className="col-label">OPEN DAILY</span>
              <span className="col-val">7J/7</span>
            </div>
            <div className="footer-col">
              <span className="col-label">HORAIRES</span>
              <span className="col-val">12H - 00H</span>
            </div>
            <div className="footer-col">
              <span className="col-label">SUR PLACE</span>
              <span className="col-val">DÉGUSTATION</span>
            </div>
            <div className="footer-col">
              <span className="col-label">À EMPORTER</span>
              <span className="col-val">DISPONIBLE</span>
            </div>
            <div className="footer-col">
              <span className="col-label">LIVRAISON</span>
              <span className="col-val">À DOMICILE</span>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
}
