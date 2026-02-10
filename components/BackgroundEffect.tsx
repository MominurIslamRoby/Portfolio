import React from 'react';

const BackgroundEffect: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden bg-[#02040a]">
      {/* Expansive Atmospheric Nebula Layers - Full Page Coverage */}
      <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] bg-blue-600/5 rounded-full blur-[200px] animate-pulse-slow mix-blend-screen opacity-60"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[110%] h-[110%] bg-purple-600/5 rounded-full blur-[220px] animate-pulse-slow mix-blend-screen opacity-50" style={{ animationDelay: '3s' }}></div>
      <div className="absolute top-[25%] right-[5%] w-[80%] h-[80%] bg-cyan-400/5 rounded-full blur-[180px] animate-pulse-slow mix-blend-screen opacity-40" style={{ animationDelay: '1.5s' }}></div>
      
      {/* Drifting Subtle Grid Texture */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{ 
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)',
          backgroundSize: '60px 60px'
        }}
      ></div>

      {/* Global Gradient Wash to unify sections */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/5 via-transparent to-purple-900/5"></div>
      
      {/* Deep Vignette to hide viewport edges */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#02040a_90%)] opacity-40"></div>
    </div>
  );
};

export default BackgroundEffect;