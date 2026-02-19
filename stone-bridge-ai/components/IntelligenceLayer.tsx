
import React, { useState } from 'react';

const benefits = [
  { 
    title: "Zero Latency", 
    desc: "200ms response cycles ensure conversation fluidity indistinguishable from human reception." 
  },
  { 
    title: "After-Hours Capture", 
    desc: "Autonomous revenue recovery operating 24/7. No missed opportunities, regardless of hour." 
  },
  { 
    title: "FAQ Handling", 
    desc: "The AI answers common questions. Free up your staff while improving patient experience." 
  },
];

export const IntelligenceLayer: React.FC = () => {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="py-20 md:py-32 px-4 md:px-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16 md:mb-24 text-center md:text-left">
          <span className="text-indigo-500 font-medium tracking-[0.3em] uppercase text-[10px] mb-4 inline-block">
            The Intelligence Layer
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl tracking-tight-custom leading-[1.1]">
            Solutions.
          </h2>
        </div>

        <div className="space-y-8 md:space-y-12">
          {benefits.map((benefit, idx) => (
            <div 
              key={idx} 
              className="group cursor-default relative"
              onMouseEnter={() => setHovered(idx)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => setHovered(hovered === idx ? null : idx)} // Toggle for touch
            >
              <div className="flex flex-col md:flex-row items-start gap-4 md:gap-8 py-6 md:py-8 border-t border-white/5 group-hover:border-indigo-500/30 transition-all duration-700">
                <div className="flex flex-col">
                  <span className="text-white/20 text-[9px] md:text-[10px] font-bold mb-2 md:mb-4">0{idx + 1}</span>
                  <div className="relative">
                    <h3 className={`font-heading text-3xl sm:text-4xl md:text-5xl tracking-tight-custom transition-all duration-500 ${hovered === idx ? 'text-white translate-x-2 md:translate-x-4' : 'text-white/40'}`}>
                      {benefit.title}
                    </h3>
                    <div className={`absolute -left-4 md:-left-6 top-1/2 -translate-y-1/2 w-1.5 md:w-2 h-1.5 md:h-2 bg-indigo-500 rounded-full blur-[2px] transition-all duration-500 opacity-0 ${hovered === idx ? 'opacity-100' : ''}`} />
                  </div>
                </div>
                
                <div className={`flex-1 pt-2 md:pt-8 transition-all duration-700 ${hovered === idx ? 'opacity-100 translate-x-0' : 'opacity-0 md:-translate-x-4 h-0 md:h-auto overflow-hidden'}`}>
                  <p className="text-white/50 text-base md:text-lg font-light max-w-md leading-relaxed">
                    {benefit.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
          <div className="border-t border-white/5" />
        </div>
      </div>
    </section>
  );
};
