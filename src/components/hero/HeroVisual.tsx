import React, { useState, useRef } from 'react';
import { Network, Brain, Award } from 'lucide-react';
import { CodeCard } from './CodeCard';

export const HeroVisual: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setRotate({
      x: -(y / (rect.height / 2)) * 10,
      y: (x / (rect.width / 2)) * 10,
    });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex flex-col items-center justify-center w-full max-w-[500px] mx-auto select-none transition-transform duration-200 ease-out"
      style={{ perspective: '1200px' }}
    >
      <div
        className="relative flex items-center justify-center transition-transform duration-300 ease-out"
        style={{
          transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        <div className="absolute -inset-4 bg-gradient-to-r from-brand-purple/20 via-brand-cyan/20 to-brand-indigo/20 rounded-full blur-2xl pointer-events-none" />

        {/* Outer Rotating Conic Neon Halo */}
        <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-92 md:h-92 rounded-full p-[3px] bg-gradient-to-tr from-brand-purple via-brand-cyan to-brand-indigo animate-spin-slower shadow-glow-lg flex items-center justify-center">
          <div className="w-full h-full rounded-full bg-[#070A12] p-2 flex items-center justify-center">
            <div className="relative w-full h-full rounded-full overflow-hidden border border-white/20 group">
              <img
                src="/images/yudha-profile.jpg"
                alt="Yudha Indra Praja"
                className="w-full h-full object-cover object-top scale-105 group-hover:scale-110 transition-transform duration-700 filter brightness-95 contrast-105"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-purple/15 to-transparent h-12 w-full animate-scanline pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070A12]/90 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 inset-x-0 text-center pointer-events-none">
                <span className="text-[11px] font-mono tracking-widest uppercase text-slate-300 font-semibold px-2 py-0.5 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/10">
                  Yudha Indra Praja
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Badge 1: Cisco CCNA */}
        <div
          className="absolute -top-3 -left-4 sm:-left-8 z-30 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#090D1A]/90 backdrop-blur-md border border-cyan-500/30 shadow-glow-cyan animate-float"
          style={{ transform: 'translateZ(40px)' }}
        >
          <div className="w-6 h-6 rounded-lg bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
            <Network className="w-3.5 h-3.5" />
          </div>
          <div className="text-left">
            <div className="text-[10px] font-mono text-cyan-400 font-semibold">Cisco CCNA</div>
            <div className="text-[9px] text-slate-400">Certified SRWE</div>
          </div>
        </div>

        {/* Floating Badge 2: Huawei HCIA-AI */}
        <div
          className="absolute top-1/3 -right-4 sm:-right-8 z-30 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#090D1A]/90 backdrop-blur-md border border-purple-500/30 shadow-glow animate-float-delayed"
          style={{ transform: 'translateZ(50px)' }}
        >
          <div className="w-6 h-6 rounded-lg bg-purple-500/20 border border-purple-400/40 flex items-center justify-center text-purple-300">
            <Brain className="w-3.5 h-3.5" />
          </div>
          <div className="text-left">
            <div className="text-[10px] font-mono text-purple-400 font-semibold">Huawei HCIA-AI</div>
            <div className="text-[9px] text-slate-400">Machine Learning</div>
          </div>
        </div>

        {/* Floating Badge 3: IEEE Author */}
        <div
          className="absolute -bottom-4 -left-3 sm:-left-6 z-30 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#090D1A]/90 backdrop-blur-md border border-emerald-500/30 shadow-glow-emerald animate-float"
          style={{ transform: 'translateZ(45px)' }}
        >
          <div className="w-6 h-6 rounded-lg bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
            <Award className="w-3.5 h-3.5" />
          </div>
          <div className="text-left">
            <div className="text-[10px] font-mono text-emerald-400 font-semibold">IEEE Author</div>
            <div className="text-[9px] text-slate-400">In Press / Forthcoming</div>
          </div>
        </div>
      </div>

      <div className="mt-8 z-20 w-full flex justify-center transform hover:-translate-y-1 transition-transform">
        <CodeCard />
      </div>
    </div>
  );
};
