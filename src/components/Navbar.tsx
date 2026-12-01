"use client";

import { useEffect, useState, useRef } from "react";

interface NavbarProps {
  onOpenBooking: () => void;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const pauseTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollDiff = currentScrollY - lastScrollY.current;

      // Always show when near the very top
      if (currentScrollY < 60) {
        setIsVisible(true);
        if (pauseTimeout.current) clearTimeout(pauseTimeout.current);
        lastScrollY.current = currentScrollY;
        return;
      }

      // Scrolling Down -> Hide immediately
      if (scrollDiff > 4) {
        setIsVisible(false);
        if (pauseTimeout.current) clearTimeout(pauseTimeout.current);
      }
      // Scrolling Up -> Show navbar, but hide again when user pauses!
      else if (scrollDiff < -4) {
        setIsVisible(true);

        // Reset the pause timer
        if (pauseTimeout.current) clearTimeout(pauseTimeout.current);
        pauseTimeout.current = setTimeout(() => {
          // If still scrolled down and user paused, hide the navbar
          if (window.scrollY >= 60) {
            setIsVisible(false);
          }
        }, 1600); // 1.6s pause hides the navbar
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (pauseTimeout.current) clearTimeout(pauseTimeout.current);
    };
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-14 py-3.5"
      style={{
        background: "rgba(10, 14, 26, 0.88)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
        transform: isVisible ? "translateY(0)" : "translateY(-100%)",
        transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease",
        opacity: isVisible ? 1 : 0,
        pointerEvents: isVisible ? "auto" : "none",
      }}
    >
      {/* Brand & Logo */}
      <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: "10px",
            background: "rgba(37, 99, 235, 0.18)",
            border: "1px solid rgba(59, 130, 246, 0.35)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "4px",
            boxShadow: "0 4px 14px rgba(37, 99, 235, 0.25)",
          }}
        >
          <img
            src="/logo-penguin.png"
            alt="Joy Escape Penguin Logo"
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </div>
        <div>
          <span
            style={{
              color: "#fff",
              fontFamily: "var(--font-sans)",
              fontWeight: 800,
              fontSize: "1.05rem",
              letterSpacing: "0.06em",
              display: "block",
              lineHeight: 1.15,
            }}
          >
            Joy Escape
          </span>
          <span
            style={{
              color: "#60a5fa",
              fontFamily: "var(--font-sans)",
              fontSize: "8.5px",
              letterSpacing: "0.26em",
              textTransform: "uppercase",
              fontWeight: 600,
              display: "block",
            }}
          >
            Travel Agency
          </span>
        </div>
      </div>

      {/* Nav Links */}
      <ul className="hidden md:flex items-center gap-8">
        {[
          { label: "Home", href: "#" },
          { label: "Voyages", href: "#experience" },
          { label: "Surf & Activities", href: "#activities" },
          { label: "Mirleft Sanctuary", href: "#about" },
          { label: "Contact", href: "#plan" },
        ].map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              className="text-[11px] uppercase tracking-[0.18em] hover:text-white transition-colors"
              style={{
                color: "rgba(240, 244, 255, 0.7)",
                fontFamily: "var(--font-sans)",
                fontWeight: 500,
              }}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>

      {/* CTA Button */}
      <button
        onClick={onOpenBooking}
        className="px-5 py-2.5 text-[10px] uppercase tracking-[0.2em] transition-all"
        style={{
          background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
          color: "#fff",
          borderRadius: "8px",
          fontFamily: "var(--font-sans)",
          fontWeight: 700,
          border: "none",
          cursor: "pointer",
          boxShadow: "0 4px 18px rgba(37, 99, 235, 0.4)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-1px)";
          e.currentTarget.style.boxShadow = "0 6px 22px rgba(37, 99, 235, 0.55)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 4px 18px rgba(37, 99, 235, 0.4)";
        }}
      >
        Book a Voyage
      </button>
    </nav>
  );
}
