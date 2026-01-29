"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  KeyboardEvent,
  PointerEvent,
} from "react";

interface ImageCompareSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeAlt?: string;
  afterAlt?: string;
  initialPosition?: number;
  fillContainer?: boolean;
}

export default function ImageCompareSlider({
  beforeImage,
  afterImage,
  beforeAlt = "Before image",
  afterAlt = "After image",
  initialPosition = 50,
  fillContainer = false,
}: ImageCompareSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(initialPosition);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateSliderPosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  const handlePointerDown = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(true);
      updateSliderPosition(e.clientX);
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
    },
    [updateSliderPosition]
  );

  const handlePointerMove = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      if (!isDragging) return;
      updateSliderPosition(e.clientX);
    },
    [isDragging, updateSliderPosition]
  );

  const handlePointerUp = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      setIsDragging(false);
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    },
    []
  );

  const handleKeyDown = useCallback((e: KeyboardEvent<HTMLDivElement>) => {
    const step = 2;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setSliderPosition((prev) => Math.max(0, prev - step));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setSliderPosition((prev) => Math.min(100, prev + step));
    }
  }, []);

  // Prevent text selection while dragging
  useEffect(() => {
    if (isDragging) {
      document.body.style.userSelect = "none";
    } else {
      document.body.style.userSelect = "";
    }
    return () => {
      document.body.style.userSelect = "";
    };
  }, [isDragging]);

  const containerClasses = fillContainer
    ? "absolute inset-0 cursor-ew-resize select-none"
    : "relative aspect-[16/10] w-full max-w-4xl overflow-hidden rounded-2xl shadow-2xl shadow-black/40 cursor-ew-resize select-none";

  return (
    <div
      ref={containerRef}
      className={containerClasses}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="slider"
      aria-label="Image comparison slider. Use left and right arrow keys to adjust."
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(sliderPosition)}
      aria-valuetext={`Showing ${Math.round(sliderPosition)}% of before image`}
    >
      {/* After Image (background layer) */}
      <div className="absolute inset-0">
        <Image
          src={afterImage}
          alt={afterAlt}
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
      </div>

      {/* Before Image (foreground layer with clip) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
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

      {/* Slider Handle */}
      <div
        className="absolute top-0 bottom-0 z-30 w-1 bg-white/90 backdrop-blur-sm"
        style={{ left: `${sliderPosition}%`, transform: "translateX(-50%)" }}
      >
        {/* Handle Circle */}
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-white shadow-xl shadow-black/30 flex items-center justify-center transition-transform duration-150 ${
            isDragging ? "scale-110" : "hover:scale-105"
          }`}
        >
          {/* Arrow Icons */}
          <svg
            className="w-5 h-5 sm:w-6 sm:h-6 text-slate-700"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M8 7l-4 5 4 5M16 7l4 5-4 5"
            />
          </svg>
        </div>

        {/* Vertical line extensions */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-[calc(50%-28px)] sm:h-[calc(50%-35px)] bg-white/70 rounded-full" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0.5 h-[calc(50%-28px)] sm:h-[calc(50%-35px)] bg-white/70 rounded-full" />
      </div>

      {/* Labels */}
      <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 z-20 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-black/50 backdrop-blur-md text-white text-xs sm:text-sm font-medium tracking-wide">
        Before
      </div>
      <div className="absolute bottom-4 sm:bottom-6 right-4 sm:right-6 z-20 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-black/50 backdrop-blur-md text-white text-xs sm:text-sm font-medium tracking-wide">
        After
      </div>

      {/* Focus Ring - only visible on keyboard focus */}
      <div className="absolute inset-0 rounded-2xl sm:rounded-3xl ring-0 ring-cyan-400/60 focus-within:ring-4 pointer-events-none transition-all duration-200" />
    </div>
  );
}
