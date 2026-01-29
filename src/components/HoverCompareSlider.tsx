"use client";

import Image from "next/image";
import { useState, useCallback } from "react";

interface HoverCompareSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeAlt?: string;
  afterAlt?: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export default function HoverCompareSlider({
  beforeImage,
  afterImage,
  beforeAlt = "Before image",
  afterAlt = "After image",
  beforeLabel = "Concept",
  afterLabel = "Reality",
}: HoverCompareSliderProps) {
  // null = neutral state (split view), 'before' = left dominant, 'after' = right dominant
  const [activeImage, setActiveImage] = useState<"before" | "after" | null>(null);
  // For mobile tap interaction
  const [mobileActive, setMobileActive] = useState<"before" | "after">("after");

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const isLeftHalf = x < rect.width / 2;
    setActiveImage(isLeftHalf ? "before" : "after");
  }, []);

  const handleMouseLeave = useCallback(() => {
    setActiveImage(null);
  }, []);

  // Mobile tap handler
  const handleTap = useCallback((side: "before" | "after") => {
    setMobileActive(side);
  }, []);

  // Determine visibility based on hover state (desktop) or tap state (mobile)
  const getBeforeOpacity = () => {
    if (activeImage === "before") return 1;
    if (activeImage === "after") return 0;
    return 0; // neutral shows after by default
  };

  const getAfterOpacity = () => {
    if (activeImage === "after") return 1;
    if (activeImage === "before") return 0;
    return 1; // neutral shows after by default
  };

  return (
    <div className="relative w-full h-full">
      {/* Desktop: Hover-based interaction */}
      <div
        className="hidden sm:block relative w-full h-full cursor-pointer"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* After Image (base layer) */}
        <div
          className="absolute inset-0 transition-opacity duration-300 ease-out"
          style={{ opacity: getAfterOpacity() }}
        >
          <Image
            src={afterImage}
            alt={afterAlt}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
        </div>

        {/* Before Image (overlay layer) */}
        <div
          className="absolute inset-0 transition-opacity duration-300 ease-out"
          style={{ opacity: getBeforeOpacity() }}
        >
          <Image
            src={beforeImage}
            alt={beforeAlt}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
        </div>

        {/* Hover zone indicators (subtle) */}
        <div className="absolute inset-0 flex pointer-events-none">
          {/* Left zone indicator */}
          <div
            className={`flex-1 flex items-center justify-center transition-all duration-300 ${
              activeImage === "before" ? "bg-black/5" : ""
            }`}
          >
            <div
              className={`px-4 py-2 rounded-full bg-black/40 backdrop-blur-sm text-white text-sm font-medium transition-all duration-300 ${
                activeImage === "before"
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-95"
              }`}
            >
              {beforeLabel}
            </div>
          </div>
          {/* Right zone indicator */}
          <div
            className={`flex-1 flex items-center justify-center transition-all duration-300 ${
              activeImage === "after" ? "bg-black/5" : ""
            }`}
          >
            <div
              className={`px-4 py-2 rounded-full bg-black/40 backdrop-blur-sm text-white text-sm font-medium transition-all duration-300 ${
                activeImage === "after" || activeImage === null
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-95"
              }`}
            >
              {afterLabel}
            </div>
          </div>
        </div>

        {/* Center divider hint (visible on neutral) */}
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 pointer-events-none ${
            activeImage === null ? "opacity-60" : "opacity-0"
          }`}
        >
          <div className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-black/50 backdrop-blur-md text-white text-sm font-medium">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Hover to compare</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Mobile: Tap-based interaction */}
      <div className="sm:hidden relative w-full h-full">
        {/* After Image (base layer) */}
        <div
          className={`absolute inset-0 transition-opacity duration-300 ease-out ${
            mobileActive === "after" ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={afterImage}
            alt={afterAlt}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
        </div>

        {/* Before Image (overlay layer) */}
        <div
          className={`absolute inset-0 transition-opacity duration-300 ease-out ${
            mobileActive === "before" ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={beforeImage}
            alt={beforeAlt}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
        </div>

        {/* Tap zones (invisible but interactive) */}
        <div className="absolute inset-0 flex">
          <button
            type="button"
            className="flex-1 focus:outline-none"
            onClick={() => handleTap("before")}
            aria-label="Show concept image"
          />
          <button
            type="button"
            className="flex-1 focus:outline-none"
            onClick={() => handleTap("after")}
            aria-label="Show reality image"
          />
        </div>

        {/* Mobile toggle indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1 p-1 rounded-full bg-black/50 backdrop-blur-md">
          <button
            type="button"
            onClick={() => handleTap("before")}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
              mobileActive === "before"
                ? "bg-white text-slate-900"
                : "text-white/70 hover:text-white"
            }`}
          >
            {beforeLabel}
          </button>
          <button
            type="button"
            onClick={() => handleTap("after")}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
              mobileActive === "after"
                ? "bg-white text-slate-900"
                : "text-white/70 hover:text-white"
            }`}
          >
            {afterLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
