
import React, { useState, useEffect, useRef } from 'react';

interface HeroProps {
  scrollY: number;
}

export const Hero: React.FC<HeroProps> = ({ scrollY }) => {
  const [revenue, setRevenue] = useState(164250);
  const haloRef = useRef<HTMLDivElement>(null);
  const [vantaEffect, setVantaEffect] = useState<any>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setRevenue(prev => prev + Math.floor(Math.random() * 5));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!vantaEffect && haloRef.current && (window as any).VANTA?.HALO) {
      setVantaEffect(
        (window as any).VANTA.HALO({
          el: haloRef.current,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.00,
          minWidth: 200.00,
          baseColor: 0x030305,
          backgroundColor: 0x030305,
          amplitudeFactor: 1.2,
          size: 1.2,
          xOffset: 0
        })
      );
    }
    return () => {
      if (vantaEffect) vantaEffect.destroy();
    };
  }, [vantaEffect]);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex flex-col items-center justify-center px-4 md:px-6 overflow-hidden">
      {/* Vanta Halo Middle Background */}
      <div 
        ref={haloRef}
        className="absolute inset-0 w-full h-full opacity-30 pointer-events-none mix-blend-screen"
      />

      <div className="max-w-6xl w-full text-center relative z-10 pt-24 md:pt-32">
        <div className="reveal-item flex flex-col items-center px-4">
          <span className="text-indigo-500 font-medium tracking-[0.2em] md:tracking-[0.3em] uppercase text-[9px] md:text-[10px] mb-4 md:mb-6 inline-block">
            The Capture
          </span>
          <h1 className="font-heading text-4xl sm:text-6xl md:text-8xl lg:text-[9rem] leading-[0.95] md:leading-[0.9] text-white tracking-tight-custom mb-8 md:mb-12">
            Capture Every <br />
            <span className="text-white/20">Missed Call.</span>
          </h1>
        </div>

        <div className="reveal-item mt-4 md:mt-8 flex flex-col items-center px-2">
          <div className="shadcn-card px-6 py-8 md:px-8 md:py-10 max-w-xl w-full backdrop-blur-md">
            <div className="text-white/40 text-[9px] md:text-xs uppercase tracking-widest mb-2 font-light">
              Live Annual Revenue Recovery Potential
            </div>
            <div className="text-4xl sm:text-5xl md:text-6xl font-heading tracking-tight-custom mb-4 md:mb-6 text-white tabular-nums">
              {formatCurrency(revenue)}
            </div>
            <div className="w-full bg-white/5 h-[1px] mb-4 md:mb-6" />
            <p className="text-white/40 text-[11px] md:text-sm font-light leading-relaxed">
              5 Missed Calls × 15% Conversion × $600 Avg Patient Value.
            </p>
          </div>
        </div>

        <div className="hidden md:block mt-16 animate-bounce opacity-20">
          <div className="w-[1px] h-12 bg-white mx-auto" />
        </div>
      </div>
    </section>
  );
};
