
import React from 'react';
import { ArrowRight } from 'lucide-react';

export const ROISection: React.FC = () => {
  const steps = [
    { label: "Missed call", value: "Competitor opportunity" },
    { label: "Competitor answers", value: "Patient books there" },
    { label: "You lose", value: "Visit + LTV + Referrals" },
  ];

  return (
    <section className="py-20 md:py-32 px-4 md:px-6">
      <div className="max-w-7xl mx-auto shadcn-card bg-[#030305] border border-white/5 rounded-[2rem] md:rounded-[3rem] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Header Block */}
          <div className="lg:col-span-4 p-10 md:p-16 border-b lg:border-b-0 lg:border-r border-white/5">
            <span className="text-indigo-500 text-[10px] uppercase tracking-widest block mb-8">Economic Reality</span>
            <h2 className="font-heading text-5xl md:text-6xl tracking-tight-custom leading-[0.9] mb-8">
              The Domino <br/>Effect.
            </h2>
            <p className="text-white/30 text-sm font-light leading-relaxed">
              In a high-intent market, a missed call isn't a delay—it's a direct transfer of wealth to your neighbor.
            </p>
          </div>

          {/* Logic Block */}
          <div className="lg:col-span-8 p-10 md:p-16 flex flex-col justify-center">
            <div className="flex flex-col gap-8 md:gap-12 relative">
              {steps.map((step, idx) => (
                <div key={idx} className="flex items-center gap-6 group">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border border-white/10 flex items-center justify-center text-[10px] text-white/20 font-bold">
                    0{idx + 1}
                  </div>
                  <div className="flex-1 flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <span className="text-xl md:text-2xl font-heading text-white/40 group-hover:text-white transition-colors duration-500">
                      {step.label}
                    </span>
                    <div className="hidden md:block flex-1 border-b border-dashed border-white/10 mx-6 opacity-50" />
                    <div className="flex items-center gap-3">
                      <ArrowRight size={14} className="text-indigo-500 opacity-50" />
                      <span className="text-sm md:text-base text-white/60 font-light">{step.value}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 pt-12 border-t border-white/5">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <span className="text-white/20 text-[10px] uppercase tracking-widest block mb-4">The True Cost</span>
                  <div className="text-4xl md:text-6xl font-heading tracking-tight-custom text-white">
                    $4,500 <span className="text-white/20">—</span> $22,000
                  </div>
                </div>
                <div className="pb-1 text-right">
                   <p className="text-indigo-500 text-xs font-medium uppercase tracking-widest">Per Missed Patient</p>
                   <p className="text-white/20 text-[10px]">Calculated Lifetime Value</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
