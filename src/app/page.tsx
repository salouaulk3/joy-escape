"use client";

import { useState } from "react";
import CanvasWrapper from "@/components/CanvasWrapper";
import Preloader from "@/components/Preloader";
import FeatureCards from "@/components/FeatureCards";
import ThirdCanvasWrapper from "@/components/ThirdCanvasWrapper";
import FifthCanvasWrapper from "@/components/FifthCanvasWrapper";
import NightlifeBento from "@/components/NightlifeBento";
import PoolGallery from "@/components/PoolGallery";
import AboutStats from "@/components/AboutStats";
import Navbar from "@/components/Navbar";
import BookingModal from "@/components/BookingModal";

const FEATURE_CARDS = [
  {
    label: "Sunset Gastronomy",
    title: "Authentic\nMoroccan Dining",
    desc: "Traditional candlelit tajines, fresh seafood and oceanfront gastronomy served overlooking sunset waves.",
    img: "/custom/mirleft-dining.jpg",
    price: "Included",
    priceNote: "All culinary experiences",
  },
  {
    label: "Private Villa",
    title: "Mirleft Coastal\nSanctuary",
    desc: "Infinity pools, traditional terracotta architecture and tranquil private terraces along the Atlantic cliffs.",
    img: "/custom/mirleft-pool.jpg",
    price: "Exclusive",
    priceNote: "Luxury suites & villas",
  },
  {
    label: "Atlantic Surf",
    title: "Ocean Waves\n& Surf Coaching",
    desc: "Pristine surf breaks, tailored coaching from beginners to advanced riders, and premium equipment provided.",
    img: "/custom/surf-activity.jpg",
    price: "Included",
    priceNote: "Daily guided sessions",
  },
  {
    label: "Ocean Lounge",
    title: "Panoramic\nCliffside Suites",
    desc: "Floor-to-ceiling panoramic views, artisan Berber decor, and unobstructed vistas of the Atlantic horizon.",
    img: "/custom/mirleft-ocean.png",
    price: "Included",
    priceNote: "All ocean suites",
  },
];

export default function Home() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <main style={{ background: "var(--color-navy)" }}>
      <Preloader />

      {/* ── Smart Hide/Show Navbar ─────────────────────────────────── */}
      <Navbar onOpenBooking={() => setIsBookingOpen(true)} />

      {/* ── Booking Form Modal ─────────────────────────────────────── */}
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />

      {/* ── Hero Scroll Canvas ───────────────────────────────────────── */}
      <CanvasWrapper onOpenBooking={() => setIsBookingOpen(true)} />

      {/* Note: Blue moving ticker bar removed as requested */}

      {/* ── Feature Cards Row ────────────────────────────────────────── */}
      <section id="experience" style={{ background: "#ffffff", padding: "80px 0 72px" }}>

        {/* Section heading */}
        <div className="flex items-end justify-between" style={{ padding: "0 56px", marginBottom: "28px" }}>
          <div>
            <p style={{ color: "var(--color-blue)", fontFamily: "var(--font-sans)", fontSize: "9px", fontWeight: 600, letterSpacing: "0.35em", textTransform: "uppercase", marginBottom: "10px" }}>
              Curated Escapes
            </p>
            <h2 style={{ fontFamily: "var(--font-sans)", fontWeight: 800, fontSize: "clamp(1.6rem, 3vw, 2.4rem)", color: "#0a0e1a", lineHeight: 1.15, letterSpacing: "-0.02em" }}>
              Everything You Need<br />At Sea &amp; On Coast
            </h2>
          </div>
          <p style={{ color: "rgba(10,14,26,0.5)", fontFamily: "var(--font-sans)", fontSize: "0.82rem", lineHeight: 1.75, maxWidth: "320px", textAlign: "right" }}>
            Hover over each experience to discover what makes a Joy Escape journey unlike anything else.
          </p>
        </div>

        {/* Cards */}
        <div style={{ padding: "0 56px" }}>
          <FeatureCards cards={FEATURE_CARDS} />
        </div>

        {/* Navigation arrows */}
        <div className="flex justify-end items-center gap-2" style={{ padding: "16px 56px 0" }}>
          <button style={{ width: 40, height: 40, borderRadius: "50%", background: "transparent", border: "1.5px solid rgba(10,14,26,0.2)", color: "#0a0e1a", fontSize: "16px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>←</button>
          <button style={{ width: 40, height: 40, borderRadius: "50%", background: "var(--color-blue)", border: "none", color: "#fff", fontSize: "16px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>→</button>
        </div>
      </section>

      {/* ── Pool & Lifestyle Gallery ─────────────────────────────────── */}
      <section style={{ background: "var(--color-blue)", padding: "80px 56px 80px" }}>
        <div className="max-w-7xl mx-auto">

          {/* Heading */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p style={{ color: "rgba(255,255,255,0.7)", fontFamily: "var(--font-sans)", fontSize: "9px", fontWeight: 600, letterSpacing: "0.35em", textTransform: "uppercase", marginBottom: "10px" }}>
                Coastal Living
              </p>
              <h2 style={{ fontFamily: "var(--font-sans)", fontWeight: 800, fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", color: "#fff", lineHeight: 1.1, letterSpacing: "-0.02em" }}>
                Swimming Pool &amp; Sunsets —<br />Enjoy Every Moment
              </h2>
            </div>
            <p style={{ color: "rgba(255,255,255,0.75)", fontFamily: "var(--font-sans)", fontSize: "0.82rem", lineHeight: 1.8, maxWidth: "340px" }}>
              Unwind with handcrafted cocktails by the infinity pool as the Atlantic ocean stretches endlessly around you. Every voyage is a celebration.
            </p>
          </div>

          <PoolGallery />
        </div>
      </section>

      {/* ── Fifth Section Scroll ─────────────────────────────────────── */}
      <FifthCanvasWrapper />

      {/* ── Dining Gallery — Looping Cards ──────────────────────────── */}
      <section style={{ background: "#0a0e1a", padding: "80px 0" }}>

        {/* Heading */}
        <div style={{ padding: "0 56px", marginBottom: "48px" }}>
          <div className="flex items-end justify-between">
            <div>
              <p style={{ color: "var(--color-blue-light)", fontFamily: "var(--font-sans)", fontSize: "9px", fontWeight: 600, letterSpacing: "0.35em", textTransform: "uppercase", marginBottom: "10px" }}>
                Gastronomy &amp; Flavours
              </p>
              <h2 style={{ fontFamily: "var(--font-sans)", fontWeight: 800, fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", color: "#fff", lineHeight: 1.1, letterSpacing: "-0.02em" }}>
                Fine Dining at Sea &amp; Coast
              </h2>
            </div>
            <p style={{ color: "rgba(240,244,255,0.45)", fontFamily: "var(--font-sans)", fontSize: "0.82rem", lineHeight: 1.8, maxWidth: "300px", textAlign: "right" }}>
              World-class cuisine crafted with fresh local ingredients — served as the ocean stretches endlessly around you.
            </p>
          </div>
        </div>

        {/* Single looping marquee row */}
        <div style={{ overflow: "hidden" }}>
          <div style={{ display: "flex", gap: "14px", animation: "dining-scroll-left 36s linear infinite", width: "max-content" }}>
            {[
              "3e89e2427357de51493acfd309f1080e",
              "45cebad721dcb1b6693c3c9b7a1b8102",
              "774a6771b7984b80244abae6159f7089",
              "ad26827251b614d261272b2a56a12feb",
              "ae6e894aa43df602520dd4546cad4a56",
              "b670992787657b215ff2bc419cd4e499",
              "dd174e58347bb25aa915950f7f26e429",
              "f88ab03826318f37d084e5f0f81d34b9",
              /* duplicate for seamless loop */
              "3e89e2427357de51493acfd309f1080e",
              "45cebad721dcb1b6693c3c9b7a1b8102",
              "774a6771b7984b80244abae6159f7089",
              "ad26827251b614d261272b2a56a12feb",
              "ae6e894aa43df602520dd4546cad4a56",
              "b670992787657b215ff2bc419cd4e499",
              "dd174e58347bb25aa915950f7f26e429",
              "f88ab03826318f37d084e5f0f81d34b9",
            ].map((file, i) => (
              <div key={i} style={{ width: "320px", height: "240px", borderRadius: "18px", overflow: "hidden", flexShrink: 0, position: "relative" }}>
                <img src={`/food/${file}.jpg`} alt="Dining" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 55%)" }} />
              </div>
            ))}
          </div>
        </div>

      </section>

      {/* ── Activities & Nightlife Bento ───────────────────────────── */}
      <section id="activities" style={{ background: "#07090f", padding: "80px 56px 80px" }}>

        {/* Heading */}
        <div style={{ marginBottom: "44px", display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div>
            <p style={{ color: "#a78bfa", fontFamily: "var(--font-sans)", fontSize: "9px", fontWeight: 600, letterSpacing: "0.4em", textTransform: "uppercase", marginBottom: "10px" }}>
              Ocean Adventures &amp; Nights
            </p>
            <h2 style={{ fontFamily: "var(--font-sans)", fontWeight: 900, fontSize: "clamp(2rem, 4vw, 3.2rem)", color: "#fff", lineHeight: 1.05, letterSpacing: "-0.03em" }}>
              Surf, Sound &amp; Sanctuaries
            </h2>
          </div>
          <p style={{ color: "rgba(200,200,255,0.45)", fontFamily: "var(--font-sans)", fontSize: "0.8rem", lineHeight: 1.8, maxWidth: "300px", textAlign: "right" }}>
            World-class surf sessions, rooftop parties, curated drinks — every day and night is an adventure.
          </p>
        </div>

        <NightlifeBento />
      </section>

      {/* ── About & Stats (Mirleft Ocean View) ────────────────────────── */}
      <AboutStats onOpenBooking={() => setIsBookingOpen(true)} />

      {/* ── Third Section Scroll ─────────────────────────────────────── */}
      <ThirdCanvasWrapper />

      {/* ── Plan Your Visit ──────────────────────────────────────────── */}
      <section id="plan" style={{ background: "#ffffff", padding: "80px 56px 80px" }}>

        {/* Top info row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "40px", paddingBottom: "56px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>

          <div>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "9px", fontWeight: 700, letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(0,0,0,0.35)", marginBottom: "10px" }}>Departures</p>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.88rem", color: "#111", lineHeight: 1.75 }}>
              Year-round departures<br />Mirleft, Taghazout &amp; Atlantic Coast<br />Custom private escapes
            </p>
          </div>

          <div>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "9px", fontWeight: 700, letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(0,0,0,0.35)", marginBottom: "10px" }}>Headquarters</p>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.88rem", color: "#111", lineHeight: 1.75 }}>
              Joy Escape Travel Agency<br />Atlantic Coastal Way<br />Mirleft / Casablanca, Morocco
            </p>
          </div>

          <div>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "9px", fontWeight: 700, letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(0,0,0,0.35)", marginBottom: "10px" }}>Reservations</p>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.88rem", color: "#111", lineHeight: 1.75 }}>
              +212 600 000000<br />contact@joyescape.com
            </p>
          </div>

          <div>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "9px", fontWeight: 700, letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(0,0,0,0.35)", marginBottom: "10px" }}>Inclusions</p>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.88rem", color: "rgba(0,0,0,0.5)", lineHeight: 1.75 }}>
              All accommodation, surf guidance, culinary tastings &amp; private transfers included.
            </p>
          </div>

        </div>

        {/* Big CTA card */}
        <div style={{ position: "relative", borderRadius: "24px", overflow: "hidden", height: "440px", marginTop: "40px" }}>
          <img
            src="/custom/mirleft-pool.jpg"
            alt="Joy Escape Mirleft Villa"
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 60%" }}
          />
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.35)" }} />

          {/* Text */}
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "20px" }}>
            <div style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              background: "rgba(255,255,255,0.15)",
              backdropFilter: "blur(12px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "16px",
              padding: "8px",
            }}>
              <img
                src="/logo-penguin.png"
                alt="Joy Escape"
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "10px", fontWeight: 700, letterSpacing: "0.4em", textTransform: "uppercase", color: "#93c5fd", marginBottom: "12px" }}>
              Joy Escape · Travel Agency
            </p>
            <h2 style={{ fontFamily: "var(--font-sans)", fontWeight: 900, fontSize: "clamp(2.2rem, 5vw, 4rem)", color: "#fff", letterSpacing: "-0.03em", lineHeight: 1.05, marginBottom: "12px" }}>
              Set Sail With Joy Escape
            </h2>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.95rem", color: "rgba(255,255,255,0.8)", marginBottom: "32px", maxWidth: "460px" }}>
              Reserve your coastal sanctuary and begin your luxury voyage at sea and beyond
            </p>
            <button
              onClick={() => setIsBookingOpen(true)}
              style={{
                background: "#fff",
                color: "#0a0e1a",
                border: "none",
                borderRadius: "10px",
                padding: "15px 38px",
                fontFamily: "var(--font-sans)",
                fontSize: "10.5px",
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                cursor: "pointer",
                boxShadow: "0 6px 30px rgba(0,0,0,0.4)",
                transition: "transform 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              Book a Voyage
            </button>
          </div>
        </div>
      </section>

    </main>
  );
}
