import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Award, BookOpen, ShieldCheck, Newspaper } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { profileData } from '../../data/profile';
import { HeroVisual } from './HeroVisual';
import { TechStackBar } from './TechStackBar';

export const HeroSection: React.FC = () => {
  const { t } = useLanguage();
  const [roleIndex, setRoleIndex] = useState(0);

  const roles = [
    'Full-Stack Software Engineer',
    'Cisco Certified Network Specialist (CCNA)',
    'Huawei Certified AI Associate (HCIA-AI)',
    'IEEE Distributed Systems Researcher'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [roles.length]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 md:py-32 flex items-center overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-[300px] h-[300px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Introduction & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Positioning Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-xs font-mono font-medium backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse-subtle" />
              <span>{t('COMPUTER ENGINEERING • UNDIP 2023', 'TEKNIK KOMPUTER • UNDIP 2023')}</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
                {t('Hi, I’m', 'Halo, Saya')}{' '}
                <span className="bg-gradient-to-r from-purple-400 via-indigo-300 to-cyan-300 bg-clip-text text-transparent">
                  {profileData.name}
                </span>
              </h1>

              {/* Dynamic Role Rotator */}
              <div className="h-9 flex items-center">
                <span className="text-base sm:text-xl font-mono text-cyan-400 flex items-center gap-2">
                  <span className="text-brand-purple font-bold">&gt;</span>
                  <span className="transition-all duration-300 font-semibold text-slate-100">
                    {roles[roleIndex]}
                  </span>
                  <span className="inline-block w-2 h-4 sm:h-5 bg-cyan-400 animate-pulse" />
                </span>
              </div>
            </div>

            {/* Subtitle & Professional Intro */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl font-light leading-relaxed text-justify">
              {profileData.tagline}
            </p>

            <p className="text-sm sm:text-base text-slate-400 max-w-xl leading-relaxed text-justify">
              {t(profileData.bio.en, profileData.bio.id)}
            </p>

            {/* Quick Proof Badges */}
            <div className="flex flex-wrap gap-2 pt-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/[0.04] border border-cyan-500/20 text-xs font-mono text-cyan-300 shadow-sm">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span>3 Certifications (Cisco/Huawei)</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/[0.04] border border-purple-500/20 text-xs font-mono text-purple-300 shadow-sm">
                <BookOpen className="w-3.5 h-3.5 text-purple-400" />
                <span>1 Forthcoming IEEE Paper</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/[0.04] border border-amber-500/20 text-xs font-mono text-amber-300 shadow-sm">
                <Newspaper className="w-3.5 h-3.5 text-amber-400" />
                <span>2 Media Publications</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-sm shadow-glow hover:shadow-glow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>{t('View Projects & Media', 'Lihat Proyek & Media')}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => scrollTo('certifications')}
                className="inline-flex items-center gap-2 px-4.5 py-3 rounded-xl border border-cyan-500/30 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 font-medium text-sm transition-all hover:border-cyan-400/50"
              >
                <Award className="w-4 h-4 text-cyan-400" />
                <span>{t('Certifications', 'Sertifikasi')}</span>
              </button>

              <button
                onClick={() => scrollTo('research')}
                className="inline-flex items-center gap-2 px-4.5 py-3 rounded-xl border border-white/[0.12] bg-[#0F1524]/80 hover:bg-[#18223D] text-slate-200 hover:text-white font-medium text-sm transition-all hover:border-purple-500/40"
              >
                <BookOpen className="w-4 h-4 text-purple-400" />
                <span>{t('IEEE Paper', 'Publikasi IEEE')}</span>
              </button>
            </div>

            {/* Technologies Bar */}
            <TechStackBar />
          </div>

          {/* Right Column: Purple Circle Halo + Developer Visual + Code Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end pt-6 lg:pt-0">
            <HeroVisual />
          </div>

        </div>
      </div>
    </section>
  );
};
