import BeforeAfterSlider from "./BeforeAfterSlider";

export default function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Slider fills entire viewport */}
      <BeforeAfterSlider
        beforeImage="/img/House-main.png"
        afterImage="/img/House-sketch.png"
        beforeAlt="Realistic house visualization"
        afterAlt="House sketch concept"
        beforeLabel="Reality"
        afterLabel="Concept"
        initialPosition={50}
      />

      {/* Dark gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/40 pointer-events-none z-10" />

      {/* Header Content - Overlaying the slider */}
      <div className="absolute top-0 left-0 right-0 z-20 px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 lg:pt-20">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white tracking-tight leading-[1.1]">
            Build your dream house
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 bg-clip-text text-transparent">
              from IDEA
            </span>
          </h1>
          <p className="mt-4 sm:mt-6 text-lg sm:text-xl md:text-2xl text-white/80 max-w-2xl mx-auto font-light leading-relaxed">
            Design, visualize, and refine your house concept in minutes.
          </p>
        </div>
      </div>

      {/* CTA Button - Bottom of viewport */}
      <div className="absolute bottom-8 sm:bottom-12 left-0 right-0 z-20 flex justify-center px-4">
        <a
          href="#designer"
          className="group relative inline-flex items-center justify-center px-8 sm:px-10 py-3.5 sm:py-4 text-base sm:text-lg font-semibold text-white rounded-full overflow-hidden transition-all duration-300 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        >
          {/* Button gradient background */}
          <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-teal-500 to-emerald-500" />
          
          {/* Hover overlay */}
          <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Button text */}
          <span className="relative flex items-center gap-2">
            Go to Designer
            <svg 
              className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M13 7l5 5m0 0l-5 5m5-5H6" 
              />
            </svg>
          </span>
        </a>
      </div>
    </section>
  );
}
