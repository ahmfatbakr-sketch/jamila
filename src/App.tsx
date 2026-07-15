import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Properties from './components/Properties';
import About from './components/About';
import Contact from './components/Contact';

export default function App() {
  return (
    <div className="min-h-screen bg-theme-bg font-sans text-theme-text selection:bg-theme-accent selection:text-white">
      <Navigation />
      <Hero />
      <Properties />
      <About />
      <Contact />
    </div>
  );
}
