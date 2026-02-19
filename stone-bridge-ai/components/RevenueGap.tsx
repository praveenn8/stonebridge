
import React from 'react';

export const RevenueGap: React.FC = () => {
  const tiers = [
    { label: "Modest", missed: "5", annual: "$164,250" },
    { label: "Busy", missed: "8", annual: "$262,800" },
    { label: "Intensive", missed: "10", annual: "$328,500" },
  ];

  return (
    <section className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <span className="text-indigo-500 font-medium tracking-[0.3em] uppercase text-[10px] mb-4 inline-block">
            The Honest Math
          </span>
          <h2 className="font-heading text-4xl md:text-6xl tracking-tight-custom">
            The Revenue Gap.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map((tier, idx) => (
            <div key={idx} className="glass group p-12 rounded-[2rem] hover:border-indigo-500/30 transition-all duration-500">
              <div className="text-white/40 text-xs uppercase tracking-widest mb-12 font-light">
                {tier.label}
              </div>
              <div className="mb-8">
                <span className="text-7xl font-heading tracking-tight-custom block mb-2">{tier.missed}</span>
                <span className="text-white/20 text-sm uppercase tracking-widest">Missed / Day</span>
              </div>
              <div className="w-full h-[1px] bg-white/10 mb-8" />
              <div className="text-4xl font-heading text-indigo-500 mb-2">
                {tier.annual}
              </div>
              <div className="text-white/40 text-xs font-light">
                Lost Revenue Annually
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
