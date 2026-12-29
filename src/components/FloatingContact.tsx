"use client";

import React, { useState, useEffect, useRef } from "react";

interface FloatingContactProps {
  onOrderToggle: () => void;
}

const KEEP_CLEAR = "[data-keep-clear]";

export default function FloatingContact({ onOrderToggle }: FloatingContactProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isCovering, setIsCovering] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Le bouton s'efface dès qu'il se trouverait par-dessus un prix ou un bouton.
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const own = containerRef.current?.querySelector(".floating-contact-btn")?.getBoundingClientRect();
      if (!own) return;
      const margin = 6;
      const covering = Array.from(document.querySelectorAll<HTMLElement>(KEEP_CLEAR)).some((el) => {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.bottom < own.top - margin || r.top > own.bottom + margin) return false;
        if (r.right < own.left - margin || r.left > own.right + margin) return false;
        return getComputedStyle(el).visibility !== "hidden";
      });
      setIsCovering(covering);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
    };
  }, []);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const toggleMenu = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsOpen(!isOpen);
  };

  return (
    <div className={`floating-contact-container ${isCovering && !isOpen ? "is-covering" : ""}`} ref={containerRef}>
      {/* Contact Menu Card */}
      <div className={`floating-contact-menu ${isOpen ? "open" : ""}`}>
        <h3 className="floating-contact-menu-title">Nous contacter</h3>
        <div className="floating-contact-list">
          {/* WhatsApp */}
          <a
            href="https://wa.me/221773824848"
            target="_blank"
            rel="noopener noreferrer"
            className="floating-contact-item whatsapp"
            onClick={() => setIsOpen(false)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
            <div>
              <div style={{ fontWeight: 600 }}>WhatsApp</div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Chatter en direct</div>
            </div>
          </a>

          {/* Phone Call */}
          <a
            href="tel:+221773824848"
            className="floating-contact-item phone"
            onClick={() => setIsOpen(false)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <div>
              <div style={{ fontWeight: 600 }}>Appeler</div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>+221 77 382 48 48</div>
            </div>
          </a>

          {/* Commander / Réserver */}
          <button
            className="floating-contact-item floating-order-btn"
            style={{ width: "100%", textAlign: "left", background: "none", border: "1px solid rgba(255, 255, 255, 0.03)" }}
            onClick={() => {
              setIsOpen(false);
              onOrderToggle();
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <div>
              <div style={{ fontWeight: 600 }}>Commander</div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Faire une réservation</div>
            </div>
          </button>
        </div>
      </div>

      {/* Main Floating Button */}
      <button
        onClick={toggleMenu}
        className={`floating-contact-btn ${isOpen ? "menu-open" : ""}`}
        aria-label="Options de contact"
        aria-expanded={isOpen}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {isOpen ? (
            <>
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </>
          ) : (
            <>
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </>
          )}
        </svg>
        <span>Contactez-nous</span>
      </button>
    </div>
  );
}
