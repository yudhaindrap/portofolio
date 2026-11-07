import React from 'react';
import { CodeCard } from './CodeCard';

export const HeroVisual: React.FC = () => {
  return (
    <div className="relative flex items-center justify-center w-full max-w-[520px] mx-auto select-none">
      {/* Decorative dot matrix grid behind circle */}
      <div className="absolute -top-6 -right-6 w-36 h-36 bg-grid-pattern opacity-40 pointer-events-none" />

      {/* Main Purple / Indigo Circular Halo Backdrop */}
      <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full bg-gradient-to-tr from-indigo-700 via-purple-600 to-violet-800 p-1 shadow-glow-lg flex items-center justify-center overflow-hidden">
        {/* Inner ambient soft glow */}
        <div className="absolute inset-0 bg-radial-glow from-purple-400/20 via-transparent to-transparent pointer-events-none" />

        {/* Developer Silhouette & Workstation Illustration */}
        <svg
          viewBox="0 0 400 400"
          className="w-full h-full object-cover translate-y-3"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="hoodieGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1E2337" />
              <stop offset="100%" stopColor="#0B0E17" />
            </linearGradient>
            <linearGradient id="laptopGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#2A334E" />
              <stop offset="100%" stopColor="#121826" />
            </linearGradient>
            <linearGradient id="screenGlow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#818CF8" />
              <stop offset="100%" stopColor="#C084FC" />
            </linearGradient>
          </defs>

          {/* Body & Dark Hoodie */}
          <path
            d="M 90 400 C 90 310, 140 280, 200 280 C 260 280, 310 310, 310 400 Z"
            fill="url(#hoodieGrad)"
          />
          {/* Hoodie Collar & Zip */}
          <path d="M 175 280 L 200 330 L 225 280" stroke="#334155" strokeWidth="3" fill="#111827" />
          <line x1="200" y1="330" x2="200" y2="400" stroke="#475569" strokeWidth="2" strokeDasharray="4 2" />

          {/* Neck */}
          <rect x="180" y="240" width="40" height="45" rx="10" fill="#E2B196" />

          {/* Head */}
          <ellipse cx="200" cy="205" rx="46" ry="54" fill="#F4C6A9" />

          {/* Dark Modern Hair */}
          <path
            d="M 150 195 C 148 140, 185 130, 220 135 C 255 140, 255 175, 250 195 C 240 160, 225 155, 195 155 C 165 155, 155 170, 150 195 Z"
            fill="#1E1B2E"
          />
          {/* Glasses Frame */}
          <rect x="168" y="195" width="26" height="18" rx="4" stroke="#0F172A" strokeWidth="3.5" fill="rgba(255,255,255,0.2)" />
          <rect x="206" y="195" width="26" height="18" rx="4" stroke="#0F172A" strokeWidth="3.5" fill="rgba(255,255,255,0.2)" />
          <line x1="194" y1="202" x2="206" y2="202" stroke="#0F172A" strokeWidth="3.5" />

          {/* Eyes behind lenses */}
          <circle cx="181" cy="204" r="2.5" fill="#1E293B" />
          <circle cx="219" cy="204" r="2.5" fill="#1E293B" />

          {/* Subtle Beard / Jaw */}
          <path d="M 172 225 C 185 248, 215 248, 228 225" stroke="#334155" strokeWidth="2.5" fill="none" />

          {/* Modern Laptop Lid & Screen Glow in foreground */}
          <rect x="120" y="340" width="160" height="70" rx="8" fill="url(#laptopGrad)" stroke="#475569" strokeWidth="2" />
          <path d="M 195 365 L 205 365" stroke="url(#screenGlow)" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>

      {/* Hand-drawn whimsical doodle arrow (left) */}
      <div className="absolute -left-6 sm:-left-8 top-1/2 -translate-y-1/2 pointer-events-none hidden sm:block">
        <svg width="70" height="70" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M 20 80 Q 40 20, 85 45"
            stroke="#A78BFA"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
            strokeDasharray="4 4"
          />
          <path
            d="M 75 35 L 87 46 L 73 53"
            stroke="#A78BFA"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      </div>

      {/* Floating Interactive Code Terminal Card (Bottom-Right overlay) */}
      <div className="absolute -bottom-8 -right-4 sm:-right-8 md:-right-12 z-20 transform hover:-translate-y-1 transition-transform">
        <CodeCard />
      </div>
    </div>
  );
};
