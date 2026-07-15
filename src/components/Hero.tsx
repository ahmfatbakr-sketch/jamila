import React from 'react';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex flex-col lg:flex-row pt-20 lg:pt-0">
      {/* Image Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 lg:pr-6 h-[50vh] lg:h-screen lg:pt-24 pb-0 lg:pb-12">
        <div className="w-full h-full relative overflow-hidden shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
            alt="Modern luxury home exterior"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        </div>
      </div>

      {/* Content Section */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center p-8 md:p-16 lg:p-20 xl:p-32">
        <div className="max-w-xl">
          {/* Overline */}
          <div className="flex items-center gap-4 text-theme-muted uppercase tracking-[0.15em] text-[10px] md:text-xs font-medium mb-10">
            <span className="w-10 h-[1px] bg-theme-line"></span>
            <span>THE JAMILJS APPROACH</span>
          </div>

          {/* Headline */}
          <h1 className="font-serif text-theme-text text-6xl md:text-7xl lg:text-[5.5rem] leading-[1.05] tracking-tight mb-10">
            Clear
            <br />
            advice.
            <br />
            <span className="italic text-theme-accent pr-4">
              Quiet
              <br />
              confidence.
            </span>
          </h1>

          {/* Body Text */}
          <p className="text-theme-muted text-base md:text-lg lg:text-[1.1rem] leading-relaxed font-light max-w-[420px]">
            Whether you are moving across town or entering the Arizona market for the first time, you get senior-level attention from the first conversation to the final signature.
          </p>
        </div>
      </div>
    </section>
  );
}
