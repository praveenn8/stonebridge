
import React, { useEffect, useState } from 'react';

export const BookingSection: React.FC = () => {
  const [target, setTarget] = useState('');
  
  useEffect(() => {
    // b64 for: https://calendly.com/praveenkumar-8109n/new-meeting
    const data = "aHR0cHM6Ly9jYWxlbmRseS5jb20vcHJhdmVlbmt1bWFyLTgxMDluL25ldy1tZWV0aW5n";
    setTarget(atob(data));
  }, []);

  return (
    <section id="booking" className="py-20 md:py-32 px-4 md:px-6">
      <div className="max-w-4xl mx-auto text-center mb-12 md:mb-16">
        <span className="text-indigo-500 font-medium tracking-[0.3em] uppercase text-[10px] mb-4 inline-block">
          Final Decision
        </span>
        <h2 className="font-heading text-4xl sm:text-5xl md:text-7xl tracking-tight-custom mb-4">
          Revenue Audit.
        </h2>
        <p className="text-white/40 text-lg md:text-xl font-light">
          Discuss your capture potential with an engineering specialist.
        </p>
      </div>

      <div className="max-w-6xl mx-auto shadcn-card overflow-hidden bg-black/40 backdrop-blur-xl h-[650px] sm:h-[750px] md:h-[800px] flex flex-col relative group">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent opacity-50" />
        
        {target && (
          <iframe
            src={`${target}?hide_event_type_details=1&hide_gdpr_banner=1&background_color=030305&text_color=ffffff&primary_color=6366f1`}
            width="100%"
            height="100%"
            frameBorder="0"
            loading="lazy"
            className="filter grayscale-[0.8] hover:grayscale-0 transition-all duration-1000"
            title="Revenue Audit"
          ></iframe>
        )}
        
        <div className="absolute bottom-0 left-0 w-full p-4 md:p-6 flex justify-center pointer-events-none">
           <div className="glass px-3 py-1.5 md:px-4 md:py-2 rounded-full text-[8px] md:text-[10px] text-white/30 tracking-widest uppercase bg-black/50">
             Secure Booking Tunnel
           </div>
        </div>
      </div>
      
      {/* Footer text (HIPAA/GDPR/AES) removed per request */}
    </section>
  );
};
