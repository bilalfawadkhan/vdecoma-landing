"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeAlt?: string;
  afterAlt?: string;
  beforeLabel?: string;
  afterLabel?: string;
  initialPosition?: number;
}

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeAlt = "Before image",
  afterAlt = "After image",
  beforeLabel = "Before",
  afterLabel = "After",
  initialPosition = 50,
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(initialPosition);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const getPositionFromEvent = useCallback((clientX: number) => {
    if (!containerRef.current) return sliderPosition;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    return Math.max(0, Math.min(100, (x / rect.width) * 100));
  }, [sliderPosition]);

  const handleStart = useCallback((clientX: number) => {
    setIsDragging(true);
    setSliderPosition(getPositionFromEvent(clientX));
  }, [getPositionFromEvent]);

  const handleMove = useCallback((clientX: number) => {
    if (!isDragging) return;
    setSliderPosition(getPositionFromEvent(clientX));
  }, [isDragging, getPositionFromEvent]);

  const handleEnd = useCallback(() => {
    setIsDragging(false);
  }, []);

  const onMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    handleStart(e.clientX);
  }, [handleStart]);

  const onTouchStart = useCallback((e: React.TouchEvent) => {
    handleStart(e.touches[0].clientX);
  }, [handleStart]);

  const onTouchMove = useCallback((e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  }, [handleMove]);

  useEffect(() => {
    if (!isDragging) return;

    const onMouseMove = (e: MouseEvent) => handleMove(e.clientX);
    const onMouseUp = () => handleEnd();

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [isDragging, handleMove, handleEnd]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    const step = 2;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setSliderPosition((prev) => Math.max(0, prev - step));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setSliderPosition((prev) => Math.min(100, prev + step));
    }
  }, []);

  useEffect(() => {
    if (isDragging) {
      document.body.style.userSelect = "none";
      document.body.style.cursor = "ew-resize";
    } else {
      document.body.style.userSelect = "";
      document.body.style.cursor = "";
    }
    return () => {
      document.body.style.userSelect = "";
      document.body.style.cursor = "";
    };
  }, [isDragging]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 cursor-ew-resize select-none touch-pan-y"
      onMouseDown={onMouseDown}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={handleEnd}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="slider"
      aria-label="Image comparison slider"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(sliderPosition)}
    >
      {/* After Image */}
      <div className="absolute inset-0">
        <Image
          src={afterImage}
          alt={afterAlt}
          fill
          className="object-cover pointer-events-none"
          sizes="100vw"
          priority
          draggable={false}
        />
      </div>

      {/* Before Image */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <Image
          src={beforeImage}
          alt={beforeAlt}
          fill
          className="object-cover pointer-events-none"
          sizes="100vw"
          priority
          draggable={false}
        />
      </div>

      {/* Slight grey overlay */}
      <div className="absolute inset-0 bg-gray-900/20 pointer-events-none" />

      {/* Minimal Dark Slider Handle */}
      <div
        className="absolute top-0 bottom-0 z-20 pointer-events-none"
        style={{ left: `${sliderPosition}%`, transform: "translateX(-50%)" }}
      >
        {/* Thin dark line */}
        <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[2px] bg-black/70" />
        
        {/* Minimal circle handle */}
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-transform duration-150 ${
            isDragging ? "scale-110" : ""
          }`}
        >
          <div className="w-9 h-9 rounded-full bg-black/80 backdrop-blur-sm flex items-center justify-center">
            <svg
              className="w-4 h-4 text-white/90"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h8M12 8v8" />
            </svg>
          </div>
        </div>
      </div>

      {/* Minimal Labels */}
      <div className="absolute bottom-5 left-5 z-10 px-3 py-1.5 text-xs font-medium text-white/70 bg-black/40 rounded-md pointer-events-none">
        {beforeLabel}
      </div>
      <div className="absolute bottom-5 right-5 z-10 px-3 py-1.5 text-xs font-medium text-white/70 bg-black/40 rounded-md pointer-events-none">
        {afterLabel}
      </div>
    </div>
  );
}
