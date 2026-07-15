import React from 'react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#141413]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center gap-16">
        <div className="w-full lg:w-1/2 relative">
           <div className="aspect-square lg:aspect-[4/3] overflow-hidden">
             <img src="https://images.unsplash.com/photo-1572120360610-d971b9d7767c?auto=format&fit=crop&w=1200&q=80" alt="Interior design" className="w-full h-full object-cover" />
           </div>
           <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-theme-bg hidden md:flex flex-col items-center justify-center p-8 border border-[#2a2a28] shadow-2xl z-10">
             <p className="font-serif text-4xl italic text-theme-accent mb-2">15+</p>
             <p className="uppercase tracking-widest text-[10px] text-theme-muted">Years Exp.</p>
           </div>
        </div>
        <div className="w-full lg:w-1/2">
          <div className="flex items-center gap-4 text-theme-muted uppercase tracking-[0.15em] text-[10px] md:text-xs font-medium mb-6">
            <span className="w-10 h-[1px] bg-theme-line"></span>
            <span>Our Philosophy</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight mb-8">Elevating the <span className="italic text-theme-accent">standard</span> of real estate.</h2>
          <div className="space-y-6 text-theme-muted font-light leading-relaxed">
            <p>
              At forms.JamilJS, we believe that buying or selling a home is more than a transaction; it is a life-changing experience. Our team of highly-seasoned real estate professionals is dedicated to providing exceptional, personalized service for all of our clients.
            </p>
            <p>
              We take great pride in the relationships we build and always work relentlessly on the client’s behalf to help them achieve their real estate goals. Our philosophy is simple: clients come first.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
