import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-theme-bg/95 backdrop-blur-sm py-4 border-b border-[#2a2a28]' : 'bg-transparent py-6 lg:py-8'} px-6 lg:px-12 flex justify-between items-center text-theme-text`}>
       <div className="font-serif text-xl md:text-2xl tracking-wider z-50 relative">forms.JamilJS</div>
       
       {/* Desktop Nav */}
       <div className="hidden md:flex gap-8 text-xs tracking-widest uppercase font-medium">
          <a href="#home" className="hover:text-theme-accent transition-colors">Home</a>
          <a href="#properties" className="hover:text-theme-accent transition-colors">Properties</a>
          <a href="#about" className="hover:text-theme-accent transition-colors">About</a>
          <a href="#contact" className="hover:text-theme-accent transition-colors">Contact</a>
       </div>

       {/* Mobile Menu Toggle */}
       <button 
         className="md:hidden z-50 relative p-2 -mr-2 text-theme-text"
         onClick={() => setIsOpen(!isOpen)}
         aria-label="Toggle menu"
       >
         {isOpen ? <X size={24} /> : <Menu size={24} />}
       </button>

       {/* Mobile Nav */}
       <div className={`fixed inset-0 bg-theme-bg flex flex-col items-center justify-center gap-8 transition-transform duration-500 ease-in-out ${isOpen ? 'translate-y-0' : '-translate-y-full'} md:hidden`}>
          <a href="#home" onClick={() => setIsOpen(false)} className="font-serif text-4xl hover:text-theme-accent transition-colors">Home</a>
          <a href="#properties" onClick={() => setIsOpen(false)} className="font-serif text-4xl hover:text-theme-accent transition-colors">Properties</a>
          <a href="#about" onClick={() => setIsOpen(false)} className="font-serif text-4xl hover:text-theme-accent transition-colors">About</a>
          <a href="#contact" onClick={() => setIsOpen(false)} className="font-serif text-4xl hover:text-theme-accent transition-colors">Contact</a>
       </div>
    </nav>
  );
}
