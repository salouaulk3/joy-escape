"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 300;
const FRAME_PATH = (n: number) =>
  `/hero%20section%20scroll/ezgif-frame-${String(n).padStart(3, "0")}.jpg`;

function preloadImages(): Promise<HTMLImageElement[]> {
  const images: HTMLImageElement[] = new Array(TOTAL_FRAMES);
  let loaded = 0;
  return new Promise((resolve) => {
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = FRAME_PATH(i + 1);
      img.onload = img.onerror = () => {
        loaded++;
        if (loaded === TOTAL_FRAMES) resolve(images);
      };
      images[i] = img;
    }
  });
}

export default function ScrollCanvas({ onOpenBooking }: { onOpenBooking?: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef({ index: 0 });
  const imagesRef = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    const overlay = overlayRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    function resize() {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drawFrame(frameRef.current.index);
    }

    function drawFrame(index: number) {
      if (!canvas || !ctx) return;
      const img = imagesRef.current[index];
      if (!img?.complete || !img.naturalWidth) return;
      const scale = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
    }

    window.addEventListener("resize", resize);
    resize();

    // Draw first frame as it loads
    const firstImg = new Image();
    firstImg.src = FRAME_PATH(1);
    firstImg.onload = () => {
      imagesRef.current[0] = firstImg;
      drawFrame(0);
    };

    // Background preload rest
    preloadImages().then((images) => {
      imagesRef.current = images;
      drawFrame(frameRef.current.index);
    });

    // Scroll-driven frame advance (NO text popups during scroll as requested)
    const st = ScrollTrigger.create({
      trigger: container,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.5,
      onUpdate(self) {
        const next = Math.min(TOTAL_FRAMES - 1, Math.floor(self.progress * (TOTAL_FRAMES - 1)));
        if (next !== frameRef.current.index) {
          frameRef.current.index = next;
          drawFrame(next);
        }
      },
    });

    // Fade hero overlay out as scroll starts
    if (overlay) {
      gsap.to(overlay, {
        opacity: 0,
        y: -40,
        ease: "power2.in",
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "8% top",
          scrub: true,
        },
      });
    }

    return () => {
      window.removeEventListener("resize", resize);
      st.kill();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative" style={{ height: "500vh" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

        {/* Subtle left gradient for text legibility */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "linear-gradient(to right, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.18) 50%, transparent 100%)" }}
        />

        {/* Subtle bottom vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.3) 0%, transparent 35%)" }}
        />

        {/* Hero overlay — fades on scroll */}
        <div
          ref={overlayRef}
          className="absolute inset-0 flex flex-col justify-center z-10 hero-text-overlay"
          style={{ paddingTop: "80px", paddingLeft: "6vw", paddingRight: "45%" }}
        >
          {/* Logo Mark + Agency label */}
          <div className="flex items-center gap-3.5 mb-5">
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: "12px",
                background: "rgba(37,99,235,0.22)",
                border: "1px solid rgba(96,165,250,0.4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "6px",
                boxShadow: "0 4px 16px rgba(37,99,235,0.35)",
              }}
            >
              <img
                src="/logo-penguin.png"
                alt="Joy Escape"
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>
            <div>
              <p style={{
                color: "#60a5fa",
                fontFamily: "var(--font-sans)",
                fontSize: "10px",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                fontWeight: 700,
                margin: 0,
              }}>
                Joy Escape · Travel Agency
              </p>
              <p style={{
                color: "rgba(240,244,255,0.5)",
                fontFamily: "var(--font-sans)",
                fontSize: "9px",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                margin: 0,
              }}>
                Luxury Escapes &amp; Coastal Sanctuaries
              </p>
            </div>
          </div>

          {/* Main headline */}
          <h1
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 800,
              color: "#fff",
              fontSize: "clamp(2rem, 3.8vw, 3.6rem)",
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              marginBottom: "1.4rem",
              textShadow: "0 2px 40px rgba(0,0,0,0.6)",
              textTransform: "uppercase",
            }}
          >
            Escape to<br />
            the <span style={{ color: "var(--color-blue-light)" }}>Extraordinary</span>
          </h1>

          {/* Rule */}
          <div style={{ width: 56, height: 2, background: "var(--color-blue)", marginBottom: "1.4rem" }} />

          {/* Subtitle */}
          <p
            className="hero-subtitle"
            style={{
              color: "rgba(240,244,255,0.7)",
              fontFamily: "var(--font-sans)",
              fontSize: "0.85rem",
              lineHeight: 1.8,
              maxWidth: "380px",
              marginBottom: "2.4rem",
              letterSpacing: "0.01em",
            }}
          >
            Experience the untamed beauty of Mirleft, world-class Atlantic surf, private villa retreats, and bespoke voyages crafted for you.
          </p>

          {/* CTAs */}
          <div className="flex gap-3.5 flex-wrap" style={{ marginBottom: "3rem" }}>
            <button
              onClick={onOpenBooking}
              className="hero-btn"
              style={{
                padding: "14px 36px",
                background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
                color: "#fff",
                fontFamily: "var(--font-sans)",
                fontSize: "10px",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                fontWeight: 700,
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                boxShadow: "0 4px 24px rgba(37,99,235,0.55)",
                transition: "all 0.2s ease",
              }}
            >
              Book a Voyage
            </button>
            <a
              href="#about"
              className="hero-btn"
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "14px 32px",
                background: "rgba(255,255,255,0.06)",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                color: "rgba(240,244,255,0.9)",
                fontFamily: "var(--font-sans)",
                fontSize: "10px",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                fontWeight: 600,
                border: "1px solid rgba(240,244,255,0.22)",
                borderRadius: "8px",
                cursor: "pointer",
                textDecoration: "none",
              }}
            >
              Discover Mirleft
            </a>
          </div>

          {/* Scroll dots */}
          <div className="flex gap-2">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                style={{
                  width: i === 0 ? 24 : 8,
                  height: 6,
                  borderRadius: 99,
                  background: i === 0 ? "var(--color-blue)" : "rgba(255,255,255,0.25)",
                }}
              />
            ))}
          </div>
        </div>

        {/* Notice: story caption popups have been removed as requested */}
      </div>
    </div>
  );
}
