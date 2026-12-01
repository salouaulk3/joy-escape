"use client";

import dynamic from "next/dynamic";

const ScrollCanvas = dynamic(() => import("./ScrollCanvas"), { ssr: false });

export default function CanvasWrapper({ onOpenBooking }: { onOpenBooking?: () => void }) {
  return <ScrollCanvas onOpenBooking={onOpenBooking} />;
}
