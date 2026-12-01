"use client";

import { useState } from "react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "Mirleft Coastal Sanctuary",
    date: "",
    guests: "2",
    notes: "",
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      // Allow user to see confirmation before auto-closing
    }, 500);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
        background: "rgba(3, 7, 18, 0.78)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        animation: "bookingFadeIn 0.3s ease",
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "540px",
          background: "linear-gradient(145deg, rgba(17, 24, 39, 0.95), rgba(10, 15, 30, 0.98))",
          borderRadius: "24px",
          border: "1px solid rgba(255, 255, 255, 0.12)",
          boxShadow: "0 25px 60px rgba(0, 0, 0, 0.6), 0 0 40px rgba(59, 130, 246, 0.15)",
          padding: "36px 32px",
          color: "#fff",
          maxHeight: "92vh",
          overflowY: "auto",
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "20px",
            right: "20px",
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            background: "rgba(255, 255, 255, 0.08)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            color: "#fff",
            fontSize: "18px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255, 255, 255, 0.2)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255, 255, 255, 0.08)")}
        >
          ✕
        </button>

        {submitted ? (
          <div style={{ textAlign: "center", padding: "40px 10px" }}>
            <div
              style={{
                width: "64px",
                height: "64px",
                margin: "0 auto 20px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #2563eb, #60a5fa)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px",
                boxShadow: "0 8px 24px rgba(37, 99, 235, 0.4)",
              }}
            >
              ✓
            </div>
            <h3
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "1.6rem",
                fontWeight: 800,
                marginBottom: "12px",
                letterSpacing: "-0.02em",
              }}
            >
              Réservation Reçue !
            </h3>
            <p
              style={{
                color: "rgba(240, 244, 255, 0.7)",
                fontSize: "0.9rem",
                lineHeight: 1.6,
                maxWidth: "380px",
                margin: "0 auto 28px",
              }}
            >
              Merci <strong>{formData.name || "cher voyageur"}</strong>. Notre équipe Joy Escape Travel Agency prend en charge votre demande et vous contactera très rapidement pour finaliser votre séjour.
            </p>
            <button
              onClick={handleReset}
              style={{
                background: "#2563eb",
                color: "#fff",
                border: "none",
                borderRadius: "10px",
                padding: "12px 32px",
                fontWeight: 600,
                fontSize: "13px",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                cursor: "pointer",
              }}
            >
              Fermer
            </button>
          </div>
        ) : (
          <>
            {/* Header with Penguin Logo */}
            <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "24px" }}>
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "12px",
                  background: "rgba(37, 99, 235, 0.2)",
                  border: "1px solid rgba(59, 130, 246, 0.4)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                  padding: "6px",
                }}
              >
                <img
                  src="/logo-penguin.png"
                  alt="Joy Escape"
                  style={{ width: "100%", height: "100%", objectFit: "contain" }}
                />
              </div>
              <div>
                <p
                  style={{
                    color: "#60a5fa",
                    fontSize: "10px",
                    fontWeight: 700,
                    letterSpacing: "0.25em",
                    textTransform: "uppercase",
                    margin: 0,
                  }}
                >
                  Joy Escape · Travel Agency
                </p>
                <h2
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "1.45rem",
                    fontWeight: 800,
                    margin: "2px 0 0",
                    letterSpacing: "-0.02em",
                  }}
                >
                  Book Your Voyage
                </h2>
              </div>
            </div>

            <p style={{ color: "rgba(240, 244, 255, 0.6)", fontSize: "0.82rem", marginBottom: "24px", lineHeight: 1.5 }}>
              Remplissez les détails ci-dessous pour réserver votre expérience exclusive ou votre escapade sur-mesure.
            </p>

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div>
                <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "rgba(240, 244, 255, 0.75)", marginBottom: "6px" }}>
                  Nom complet *
                </label>
                <input
                  required
                  type="text"
                  placeholder="Ex: Youssef El Mansouri"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={{
                    width: "100%",
                    background: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(255, 255, 255, 0.15)",
                    borderRadius: "10px",
                    padding: "12px 14px",
                    color: "#fff",
                    fontSize: "13px",
                    outline: "none",
                  }}
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "rgba(240, 244, 255, 0.75)", marginBottom: "6px" }}>
                    Email *
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="contact@exemple.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{
                      width: "100%",
                      background: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid rgba(255, 255, 255, 0.15)",
                      borderRadius: "10px",
                      padding: "12px 14px",
                      color: "#fff",
                      fontSize: "13px",
                      outline: "none",
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "rgba(240, 244, 255, 0.75)", marginBottom: "6px" }}>
                    Téléphone *
                  </label>
                  <input
                    required
                    type="tel"
                    placeholder="+212 6XX-XXXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    style={{
                      width: "100%",
                      background: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid rgba(255, 255, 255, 0.15)",
                      borderRadius: "10px",
                      padding: "12px 14px",
                      color: "#fff",
                      fontSize: "13px",
                      outline: "none",
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "rgba(240, 244, 255, 0.75)", marginBottom: "6px" }}>
                  Destination / Expérience
                </label>
                <select
                  value={formData.destination}
                  onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                  style={{
                    width: "100%",
                    background: "#111827",
                    border: "1px solid rgba(255, 255, 255, 0.15)",
                    borderRadius: "10px",
                    padding: "12px 14px",
                    color: "#fff",
                    fontSize: "13px",
                    outline: "none",
                  }}
                >
                  <option value="Mirleft Coastal Sanctuary">Mirleft Coastal Sanctuary & Villa</option>
                  <option value="Atlantic Surf Expedition">Atlantic Surf Expedition (Mirleft / Taghazout)</option>
                  <option value="Luxury Ocean Cruise">Luxury Ocean Cruise 7 Days</option>
                  <option value="Sunset Private Charter">Sunset Private Yacht Charter</option>
                  <option value="Chef Table & Gastronomy">Chef Table & Fine Dining Experience</option>
                </select>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "rgba(240, 244, 255, 0.75)", marginBottom: "6px" }}>
                    Date souhaitée
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    style={{
                      width: "100%",
                      background: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid rgba(255, 255, 255, 0.15)",
                      borderRadius: "10px",
                      padding: "12px 14px",
                      color: "#fff",
                      fontSize: "13px",
                      outline: "none",
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "rgba(240, 244, 255, 0.75)", marginBottom: "6px" }}>
                    Voyageurs
                  </label>
                  <select
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    style={{
                      width: "100%",
                      background: "#111827",
                      border: "1px solid rgba(255, 255, 255, 0.15)",
                      borderRadius: "10px",
                      padding: "12px 14px",
                      color: "#fff",
                      fontSize: "13px",
                      outline: "none",
                    }}
                  >
                    <option value="1">1 Personne</option>
                    <option value="2">2 Personnes</option>
                    <option value="3-4">3 - 4 Personnes</option>
                    <option value="5+">5+ Personnes (Groupe)</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: "block", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "rgba(240, 244, 255, 0.75)", marginBottom: "6px" }}>
                  Notes ou demandes spéciales
                </label>
                <textarea
                  rows={3}
                  placeholder="Préférences de chambre, cours de surf, régimes alimentaires..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  style={{
                    width: "100%",
                    background: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(255, 255, 255, 0.15)",
                    borderRadius: "10px",
                    padding: "10px 14px",
                    color: "#fff",
                    fontSize: "13px",
                    outline: "none",
                    resize: "none",
                  }}
                />
              </div>

              <button
                type="submit"
                style={{
                  marginTop: "8px",
                  background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
                  color: "#fff",
                  border: "none",
                  borderRadius: "12px",
                  padding: "14px",
                  fontWeight: 700,
                  fontSize: "12px",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  boxShadow: "0 6px 20px rgba(37, 99, 235, 0.4)",
                  transition: "all 0.25s ease",
                }}
              >
                Confirmer la Demande de Voyage
              </button>
            </form>
          </>
        )}
      </div>

      <style>{`
        @keyframes bookingFadeIn {
          from { opacity: 0; transform: scale(0.96); }
          to   { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
