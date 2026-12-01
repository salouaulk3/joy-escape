"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 240;
const FRAME_PATH = (n: number) =>
  `/frames/hero/${String(n).padStart(4, "0")}.jpg`;

const STORY_SCENES = [
  {
    from: 1, to: 59,
    label: "Setting Sail",
    heading: "Where the\nHorizon Begins",
    text: "Every great voyage starts with a single moment — when the dock fades and open water stretches endlessly ahead of you.",
    align: "left" as const,
  },
  {
    from: 60, to: 119,
    label: "Life On Board",
    heading: "A World\nWithin a Ship",
    text: "From sunrise yoga on the deck to candlelit dinners under the stars — Joy Escape voyages are built to make every hour extraordinary.",
    align: "right" as const,
  },
  {
    from: 120, to: 178,
    label: "The Experience",
    heading: "Crafted for\nThose Who Know",
    text: "Curated interiors, Michelin-inspired menus, and a crew trained to anticipate every need before it's spoken.",
    align: "left" as const,
  },
  {
    from: 179, to: 240,
    label: "Your Vessel",
    heading: "Built Around\nYour Vision",
    text: "No two Joy Escape journeys are alike. Every detail — from the coastal itinerary to the cabin lighting — is shaped around you.",
    align: "right" as const,
  },
];

function buildCoarseToFineOrder(total: number): number[] {
  const order: number[] = [];
  const seen = new Uint8Array(total);
  for (const step of [8, 4, 2, 1]) {
    for (let i = 0; i < total; i += step) {
      if (!seen[i]) {
        seen[i] = 1;
        order.push(i);
      }
    }
  }
  return order;
}

function preloadImages(
  images: HTMLImageElement[],
  onFrameLoad: (index: number) => void,
  cancelled: { current: boolean }
) {
  const order = buildCoarseToFineOrder(TOTAL_FRAMES);
  let cursor = 0;
  const concurrency = 6;

  function next() {
    if (cancelled.current || cursor >= order.length) return;
    const idx = order[cursor++];
    const img = new Image();
    img.onload = () => {
      images[idx] = img;
      if (!cancelled.current) onFrameLoad(idx);
      next();
    };
    img.onerror = () => next();
    img.src = FRAME_PATH(idx + 1);
  }

  for (let i = 0; i < concurrency; i++) next();
}

export default function ThirdScrollCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef({ index: 0 });
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const activeStoryRef = useRef(-1);
  const [storyIdx, setStoryIdx] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cancelled = { current: false };

    function resize() {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      drawFrame(frameRef.current.index);
    }

    function drawFrame(index: number) {
      if (!canvas || !ctx) return;
      let img: HTMLImageElement | undefined;
      for (let i = index; i >= 0; i--) {
        const candidate = imagesRef.current[i];
        if (candidate?.complete && candidate.naturalWidth) {
          img = candidate;
          break;
        }
      }
      if (!img) return;
      const scale = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
    }

    window.addEventListener("resize", resize);
    resize();

    imagesRef.current = new Array(TOTAL_FRAMES);
    preloadImages(
      imagesRef.current,
      (loadedIdx) => {
        if (loadedIdx <= frameRef.current.index) {
          drawFrame(frameRef.current.index);
        }
      },
      cancelled
    );

    const st = ScrollTrigger.create({
      trigger: container,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.6,
      onUpdate(self) {
        const next = Math.min(TOTAL_FRAMES - 1, Math.round(self.progress * (TOTAL_FRAMES - 1)));
        if (next !== frameRef.current.index) {
          frameRef.current.index = next;
          drawFrame(next);
        }
        const frame = next + 1;
        const newIdx = STORY_SCENES.findIndex((s) => frame >= s.from && frame <= s.to);
        if (newIdx !== -1 && newIdx !== activeStoryRef.current) {
          activeStoryRef.current = newIdx;
          setStoryIdx(newIdx);
        }
      },
    });

    const ro = new ResizeObserver(() => {
      ScrollTrigger.refresh();
    });
    ro.observe(document.body);
    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      cancelled.current = true;
      window.clearTimeout(refreshId);
      ro.disconnect();
      window.removeEventListener("resize", resize);
      st.kill();
    };
  }, []);

  const scene = STORY_SCENES[storyIdx];

  return (
    <div ref={containerRef} className="relative" style={{ height: "500vh" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">

        {/* Canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

        {/* Dark vignette overlays */}
        <div className="absolute inset-0 pointer-events-none" style={{
          background: "linear-gradient(to right, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.1) 50%, transparent 100%)"
        }} />
        <div className="absolute inset-0 pointer-events-none" style={{
          background: "linear-gradient(to top, rgba(0,0,0,0.35) 0%, transparent 40%)"
        }} />

        {/* Top section label */}
        <div className="absolute top-10 left-0 right-0 flex items-center justify-center z-20 pointer-events-none">
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ width: 32, height: 1, background: "rgba(255,255,255,0.4)" }} />
            <p style={{
              color: "rgba(255,255,255,0.55)",
              fontFamily: "var(--font-sans)",
              fontSize: "9px",
              fontWeight: 600,
              letterSpacing: "0.42em",
              textTransform: "uppercase",
            }}>
              The Joy Escape Experience
            </p>
            <div style={{ width: 32, height: 1, background: "rgba(255,255,255,0.4)" }} />
          </div>
        </div>

        {/* Story panel */}
        {scene && (
          <div
            key={storyIdx}
            className="absolute z-20 pointer-events-none"
            style={{
              bottom: "14%",
              ...(scene.align === "right" ? { right: "6vw", textAlign: "right" } : { left: "6vw", textAlign: "left" }),
              maxWidth: "380px",
              animation: "third-story-in 0.55s cubic-bezier(0.4,0,0.2,1) forwards",
            }}
          >
            <p style={{
              color: "var(--color-blue-light)",
              fontFamily: "var(--font-sans)",
              fontSize: "9px",
              fontWeight: 700,
              letterSpacing: "0.38em",
              textTransform: "uppercase",
              marginBottom: "12px",
            }}>
              {scene.label}
            </p>
            <div style={{
              width: 28, height: 2,
              background: "var(--color-blue-light)",
              marginBottom: "16px",
              marginLeft: scene.align === "right" ? "auto" : 0,
            }} />
            <h2 style={{
              color: "#fff",
              fontFamily: "var(--font-sans)",
              fontWeight: 900,
              fontSize: "clamp(1.6rem, 2.8vw, 2.6rem)",
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              marginBottom: "14px",
              textShadow: "0 2px 30px rgba(0,0,0,0.7)",
              whiteSpace: "pre-line",
            }}>
              {scene.heading}
            </h2>
            <p style={{
              color: "rgba(240,244,255,0.7)",
              fontFamily: "var(--font-sans)",
              fontSize: "0.82rem",
              lineHeight: 1.85,
              textShadow: "0 1px 12px rgba(0,0,0,0.5)",
            }}>
              {scene.text}
            </p>
          </div>
        )}

        {/* Progress dots */}
        <div className="absolute z-20 pointer-events-none" style={{
          bottom: "8%",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: "8px",
          alignItems: "center",
        }}>
          {STORY_SCENES.map((_, i) => (
            <div key={i} style={{
              width: i === storyIdx ? 24 : 7,
              height: 7,
              borderRadius: 99,
              background: i === storyIdx ? "var(--color-blue-light)" : "rgba(255,255,255,0.25)",
              transition: "width 0.4s ease, background 0.4s ease",
            }} />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes third-story-in {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
