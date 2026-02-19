
import React, { useRef, useEffect, useState } from 'react';

declare global {
  interface Window {
    VANTA: any;
  }
}

export const NeuralBackground: React.FC = () => {
  const vantaRef = useRef<HTMLDivElement>(null);
  const [vantaEffect, setVantaEffect] = useState<any>(null);

  useEffect(() => {
    if (!vantaEffect && vantaRef.current && window.VANTA?.FOG) {
      setVantaEffect(
        window.VANTA.FOG({
          el: vantaRef.current,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.0,
          minWidth: 200.0,
          highlightColor: 0x1a1a3a,
          midtoneColor: 0x030305,
          lowlightColor: 0x030305,
          baseColor: 0x030305,
          blurFactor: 0.6,
          speed: 1.0,
          zoom: 1.0
        })
      );
    }
    return () => {
      if (vantaEffect) vantaEffect.destroy();
    };
  }, [vantaEffect]);

  return (
    <div 
      ref={vantaRef} 
      className="fixed inset-0 w-full h-full pointer-events-none z-[-1]"
    />
  );
};
