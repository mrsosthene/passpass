"use client";

import React, { useState } from "react";

interface WelcomeScreenProps {
  onDismiss: () => void;
  onExitStart?: () => void;
}

export default function WelcomeScreen({ onDismiss, onExitStart }: WelcomeScreenProps) {
  const [isExiting, setIsExiting] = useState(false);

  const handleDismiss = () => {
    setIsExiting(true);
    if (onExitStart) {
      onExitStart();
    }
    // Wait for the exit animation (700ms) to complete before unmounting
    setTimeout(() => {
      onDismiss();
    }, 700);
  };

  return (
    <div
      className={`welcome-overlay ${isExiting ? "exiting" : ""}`}
      onClick={handleDismiss}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          handleDismiss();
        }
      }}
      aria-label="Entrer dans le restaurant Pass-Pass"
    >
      <div className="welcome-content">
        {/* Header Typography */}
        <div className="welcome-header">
          <span className="welcome-pretitle">BIENVENUE CHEZ</span>
        </div>

        {/* Large Plate Image Container */}
        <div className="welcome-image-container">
          <picture style={{ display: "contents" }}>
            <source media="(max-width: 768px)" srcSet="/welcome.png" />
            <img
              src="/destop-welcome1.png"
              alt="Plat de bienvenue Pass-Pass"
              className="welcome-plate-img"
            />
          </picture>
        </div>

        {/* Footer Typography & Tap Indicator with reveal masks */}
        <div className="welcome-footer">
          <div className="welcome-mask">
            <h1 className="welcome-brandtitle font-display">Pass-pass</h1>
          </div>
          <div className="welcome-mask">
            <p className="welcome-subtitle">Restaurant</p>
          </div>
          <div className="welcome-tap-indicator">
            Cliquez n'importe où pour entrer
          </div>
        </div>
      </div>
    </div>
  );
}

