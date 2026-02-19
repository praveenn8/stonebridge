
import React from 'react';

export const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6">
      <div className="max-w-7xl w-full flex justify-between items-center glass px-6 py-3 rounded-full">
        {/* Abstract 3-block arch logo derived from provided image */}
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 100 60" className="w-10 h-6" fill="currentColor" aria-hidden="true">
            {/* Left Block */}
            <path d="M10 35 L28 15 L40 32 L22 52 Z" />
            {/* Middle Block */}
            <path d="M43 42 L57 42 L62 10 L38 10 Z" />
            {/* Right Block */}
            <path d="M90 35 L72 15 L60 32 L78 52 Z" />
          </svg>
          <span className="font-heading font-bold text-lg tracking-tight-custom">STONE BRIDGE</span>
        </div>

        <button 
          onClick={() => document.getElementById('booking')?.scrollIntoView()}
          className="bg-white text-black px-6 py-2 rounded-full text-xs font-medium hover:bg-indigo-500 hover:text-white transition-all duration-300"
        >
          Book Your Appointment
        </button>
      </div>
    </nav>
  );
};
