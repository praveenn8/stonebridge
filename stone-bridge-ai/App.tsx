
import React, { useEffect, useState, useRef } from 'react';
import { Instagram } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { RevenueGap } from './components/RevenueGap';
import { ProblemSection } from './components/ProblemSection';
import { IntelligenceLayer } from './components/IntelligenceLayer';
import { ROISection } from './components/ROISection';
import { BookingSection } from './components/BookingSection';
import { NeuralBackground } from './components/NeuralBackground';

const App: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-indigo-500/30">
      {/* Background Layers */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <NeuralBackground />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-900/5 to-transparent opacity-20" />
      </div>

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="relative z-10">
        <Hero scrollY={scrollY} />
        <RevenueGap />
        <ProblemSection />
        <IntelligenceLayer />
        <ROISection />
        <BookingSection />
      </main>

      {/* Footer Minimal */}
      <footer className="relative z-10 py-20 border-t border-white/5 bg-[#030305]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-12">
          {/* Corrected Brand Logo */}
          <div className="flex items-center gap-3 opacity-60 hover:opacity-100 transition-opacity duration-500">
            <svg viewBox="0 0 100 60" className="w-8 h-5" fill="currentColor" aria-hidden="true">
              <path d="M10 35 L28 15 L40 32 L22 52 Z" />
              <path d="M43 42 L57 42 L62 10 L38 10 Z" />
              <path d="M90 35 L72 15 L60 32 L78 52 Z" />
            </svg>
            <span className="font-heading font-bold text-sm tracking-widest uppercase">Stone Bridge</span>
          </div>

          {/* Contact & Socials - Highlighted Details */}
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
            <div className="flex items-center gap-10">
              <a 
                href="mailto:praveen@stonebridgexai.com" 
                className="text-white/40 hover:text-indigo-400 text-[11px] tracking-[0.2em] uppercase transition-all duration-300 font-medium"
              >
                praveen@stonebridgexai.com
              </a>
              <a 
                href="https://www.instagram.com/stonebridgexai" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white/40 hover:text-indigo-400 transition-all duration-300 transform hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram size={16} strokeWidth={1.5} />
              </a>
            </div>
            {/* Copyright removed per request */}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
