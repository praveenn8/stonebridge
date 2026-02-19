
import React from 'react';
import { BarChart, Bar, ResponsiveContainer, XAxis, Tooltip, Cell } from 'recharts';

const data = [
  { time: '08', calls: 12, capacity: 10 },
  { time: '10', calls: 42, capacity: 10 },
  { time: '12', calls: 35, capacity: 10 },
  { time: '14', calls: 28, capacity: 10 },
  { time: '16', calls: 45, capacity: 10 },
  { time: '18', calls: 15, capacity: 10 },
];

export const ProblemSection: React.FC = () => {
  return (
    <section className="py-20 md:py-32 px-4 md:px-6">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 md:gap-24 items-center">
        <div className="lg:w-1/2 text-center lg:text-left">
          <span className="text-indigo-500 font-medium tracking-[0.3em] uppercase text-[10px] mb-4 md:mb-6 inline-block">
            Clinical Volatility
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl tracking-tight-custom leading-[1] md:leading-[0.95] mb-6 md:mb-8">
            The Answering <br/><span className="text-white/20">Wall.</span>
          </h2>
          <div className="space-y-4 md:space-y-6 text-white/50 text-base md:text-lg font-light leading-relaxed max-w-md mx-auto lg:mx-0">
            <p>
              Patient inquiries are non-linear. They cluster during the very hours your clinical staff is most engaged.
            </p>
            <p className="text-white/80 border-l border-indigo-500 pl-4 md:pl-6 italic text-sm md:text-base">
              "The problem is timing, not marketing."
            </p>
          </div>
        </div>

        <div className="lg:w-1/2 w-full shadcn-card p-6 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-3 md:p-4">
             <span className="text-[8px] md:text-[10px] text-indigo-500 font-bold tracking-widest uppercase opacity-50">Operational Logic Unit</span>
          </div>
          
          <div className="h-[250px] md:h-[300px] w-full mt-6 md:mt-8">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 0, right: 0, left: -40, bottom: 0 }}>
                <XAxis 
                  dataKey="time" 
                  axisLine={false}
                  tickLine={false}
                  fontSize={10} 
                  tick={{fill: 'rgba(255,255,255,0.2)'}} 
                />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{ backgroundColor: '#030305', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '10px' }}
                />
                <Bar dataKey="calls" radius={[2, 2, 0, 0]} barSize={25}>
                  {data.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.calls > entry.capacity ? '#6366f1' : 'rgba(255,255,255,0.05)'} 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          <div className="mt-8 md:mt-12 flex flex-col sm:flex-row items-center justify-between text-[8px] md:text-[10px] tracking-[0.15em] md:tracking-[0.2em] text-white/20 uppercase font-bold gap-4 sm:gap-0">
            <div className="flex items-center gap-2 md:gap-3">
              <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
              <span>Revenue Leakage</span>
            </div>
            <div className="flex items-center gap-2 md:gap-3">
              <div className="w-1.5 h-1.5 bg-white/10 rounded-full" />
              <span>System Capacity</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
