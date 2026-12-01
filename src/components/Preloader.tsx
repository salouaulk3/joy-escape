"use client";

import { useEffect, useState } from "react";

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => setVisible(false), 900);
    }, 2600);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div style={{
      position: "fixed",
      inset: 0,
      zIndex: 9999,
      background: "#070b14",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      opacity: fadeOut ? 0 : 1,
      transition: "opacity 0.9s cubic-bezier(0.4,0,0.2,1)",
      pointerEvents: fadeOut ? "none" : "all",
    }}>

      {/* Radial glow bg */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(37,99,235,0.18) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* Penguin Logo with Surfboard */}
      <div style={{
        animation: "preloader-rise 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s forwards",
        opacity: 0,
        marginBottom: "24px",
      }}>
        <div style={{
          width: "90px",
          height: "90px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          filter: "drop-shadow(0 8px 24px rgba(37,99,235,0.45))",
        }}>
          <img
            src="/logo-penguin.png"
            alt="Joy Escape Penguin"
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </div>
      </div>

      {/* Joy Escape Wordmark */}
      <div style={{
        animation: "preloader-rise 1s cubic-bezier(0.16,1,0.3,1) 0.25s forwards",
        opacity: 0,
        textAlign: "center",
        marginBottom: "6px",
      }}>
        <h1 style={{
          fontFamily: "var(--font-sans)",
          fontSize: "clamp(2.6rem, 7vw, 4.8rem)",
          fontWeight: 800,
          letterSpacing: "0.08em",
          color: "transparent",
          backgroundImage: "linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.7) 40%, #93c5fd 60%, #fff 100%)",
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          backgroundSize: "200% 100%",
          animation: "preloader-shimmer 2.5s ease 0.5s infinite, preloader-rise 1s cubic-bezier(0.16,1,0.3,1) 0.15s forwards",
          margin: 0,
          lineHeight: 1.1,
        }}>
          Joy Escape
        </h1>
      </div>

      {/* Divider line */}
      <div style={{
        width: "160px",
        height: "1px",
        background: "linear-gradient(to right, transparent, rgba(96,165,250,0.5), transparent)",
        margin: "14px 0",
        animation: "preloader-rise 0.8s ease 0.4s forwards",
        opacity: 0,
      }} />

      {/* Subtitle */}
      <p style={{
        fontFamily: "var(--font-sans)",
        fontSize: "10px",
        fontWeight: 700,
        letterSpacing: "0.45em",
        textTransform: "uppercase",
        color: "#60a5fa",
        animation: "preloader-rise 0.8s ease 0.5s forwards",
        opacity: 0,
        margin: 0,
        marginBottom: "40px",
      }}>
        Travel Agency
      </p>

      {/* Progress bar */}
      <div style={{
        width: "150px",
        height: "2px",
        background: "rgba(255,255,255,0.08)",
        position: "relative",
        overflow: "hidden",
        animation: "preloader-rise 0.8s ease 0.6s forwards",
        opacity: 0,
        borderRadius: "2px",
      }}>
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to right, var(--color-blue), #60a5fa)",
          transformOrigin: "left",
          animation: "preloader-bar 2.2s cubic-bezier(0.4,0,0.2,1) 0.3s forwards",
          transform: "scaleX(0)",
        }} />
      </div>

      <style>{`
        @keyframes preloader-shimmer {
          0%   { background-position: 200% center; }
          100% { background-position: -200% center; }
        }
      `}</style>
    </div>
  );
}
