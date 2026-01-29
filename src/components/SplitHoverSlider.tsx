"use client";

import Image from "next/image";
import { useState, useCallback } from "react";

interface SplitHoverSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeAlt?: string;
  afterAlt?: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export default function SplitHoverSlider({
  beforeImage,
  afterImage,
  beforeAlt = "Before image",
  afterAlt = "After image",
  beforeLabel = "Concept",
  afterLabel = "Reality",
}: SplitHoverSliderProps) {
  // 'before' = left emphasized, 'after' = right emphasized, null = neutral
  const [emphasized, setEmphasized] = useState<"before" | "after" | null>(null);
  // Mobile tap state
  const [mobileEmphasized, setMobileEmphasized] = useState<"before" | "after" | null>(null);

  const handleMouseEnterLeft = useCallback(() => {
    setEmphasized("before");
  }, []);

  const handleMouseEnterRight = useCallback(() => {
    setEmphasized("after");
  }, []);

  const handleMouseLeave = useCallback(() => {
    setEmphasized(null);
  }, []);

  // Mobile tap handlers
  const handleTapLeft = useCallback(() => {
    setMobileEmphasized((prev) => (prev === "before" ? null : "before"));
  }, []);

  const handleTapRight = useCallback(() => {
    setMobileEmphasized((prev) => (prev === "after" ? null : "after"));
  }, []);

  // Get opacity classes based on emphasis state
  const getLeftOpacity = (isMobile: boolean) => {
    const state = isMobile ? mobileEmphasized : emphasized;
    if (state === "before") return "opacity-100";
    if (state === "after") return "opacity-50";
    return "opacity-100"; // neutral
  };

  const getRightOpacity = (isMobile: boolean) => {
    const state = isMobile ? mobileEmphasized : emphasized;
    if (state === "after") return "opacity-100";
    if (state === "before") return "opacity-50";
    return "opacity-100"; // neutral
  };

  const getLeftScale = (isMobile: boolean) => {
    const state = isMobile ? mobileEmphasized : emphasized;
    if (state === "before") return "scale-[1.02]";
    return "scale-100";
  };

  const getRightScale = (isMobile: boolean) => {
    const state = isMobile ? mobileEmphasized : emphasized;
    if (state === "after") return "scale-[1.02]";
    return "scale-100";
  };

  return (
    <div className="relative w-full h-full">
      {/* Desktop: Hover-based interaction */}
      <div
        className="hidden sm:flex relative w-full h-full rounded-2xl lg:rounded-3xl overflow-hidden bg-white/5"
        onMouseLeave={handleMouseLeave}
      >
        {/* Left Image (Before/Concept) */}
        <div
          className="relative flex-1 overflow-hidden cursor-pointer"
          onMouseEnter={handleMouseEnterLeft}
        >
          <div
            className={`relative w-full h-full transition-all duration-300 ease-out ${getLeftOpacity(false)} ${getLeftScale(false)}`}
          >
            <Image
              src={beforeImage}
              alt={beforeAlt}
              fill
              className="object-cover"
              sizes="50vw"
              priority
            />
          </div>
          
          {/* Label */}
          <div
            className={`absolute bottom-4 left-4 lg:bottom-6 lg:left-6 px-4 py-2 rounded-full bg-black/40 backdrop-blur-sm text-white text-sm font-medium transition-all duration-300 ${
              emphasized === "before" ? "opacity-100 scale-100" : "opacity-70 scale-95"
            }`}
          >
            {beforeLabel}
          </div>
        </div>

        {/* Center Divider */}
        <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-white/20 z-10" />

        {/* Right Image (After/Reality) */}
        <div
          className="relative flex-1 overflow-hidden cursor-pointer"
          onMouseEnter={handleMouseEnterRight}
        >
          <div
            className={`relative w-full h-full transition-all duration-300 ease-out ${getRightOpacity(false)} ${getRightScale(false)}`}
          >
            <Image
              src={afterImage}
              alt={afterAlt}
              fill
              className="object-cover"
              sizes="50vw"
              priority
            />
          </div>
          
          {/* Label */}
          <div
            className={`absolute bottom-4 right-4 lg:bottom-6 lg:right-6 px-4 py-2 rounded-full bg-black/40 backdrop-blur-sm text-white text-sm font-medium transition-all duration-300 ${
              emphasized === "after" ? "opacity-100 scale-100" : "opacity-70 scale-95"
            }`}
          >
            {afterLabel}
          </div>
        </div>

        {/* Hover hint (center, visible when neutral) */}
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none transition-opacity duration-300 ${
            emphasized === null ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/50 backdrop-blur-md text-white text-sm font-medium">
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
      <div className="sm:hidden relative w-full h-full flex rounded-2xl overflow-hidden bg-white/5">
        {/* Left Image (Before/Concept) */}
        <button
          type="button"
          className="relative flex-1 overflow-hidden focus:outline-none"
          onClick={handleTapLeft}
          aria-label={`Show ${beforeLabel} emphasized`}
        >
          <div
            className={`relative w-full h-full transition-all duration-300 ease-out ${getLeftOpacity(true)} ${getLeftScale(true)}`}
          >
            <Image
              src={beforeImage}
              alt={beforeAlt}
              fill
              className="object-cover"
              sizes="50vw"
              priority
            />
          </div>
          
          {/* Label */}
          <div
            className={`absolute bottom-3 left-3 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-sm text-white text-xs font-medium transition-all duration-300 ${
              mobileEmphasized === "before" ? "opacity-100 scale-100" : "opacity-70 scale-95"
            }`}
          >
            {beforeLabel}
          </div>
        </button>

        {/* Center Divider */}
        <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-white/20 z-10" />

        {/* Right Image (After/Reality) */}
        <button
          type="button"
          className="relative flex-1 overflow-hidden focus:outline-none"
          onClick={handleTapRight}
          aria-label={`Show ${afterLabel} emphasized`}
        >
          <div
            className={`relative w-full h-full transition-all duration-300 ease-out ${getRightOpacity(true)} ${getRightScale(true)}`}
          >
            <Image
              src={afterImage}
              alt={afterAlt}
              fill
              className="object-cover"
              sizes="50vw"
              priority
            />
          </div>
          
          {/* Label */}
          <div
            className={`absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-sm text-white text-xs font-medium transition-all duration-300 ${
              mobileEmphasized === "after" ? "opacity-100 scale-100" : "opacity-70 scale-95"
            }`}
          >
            {afterLabel}
          </div>
        </button>

        {/* Tap hint (center, visible when neutral) */}
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none transition-opacity duration-300 ${
            mobileEmphasized === null ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-md text-white text-xs font-medium">
            Tap to compare
          </div>
        </div>
      </div>
    </div>
  );
}
