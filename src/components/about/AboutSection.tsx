import React, { useState } from 'react';
import { Calendar, Code2, Cpu, ShieldCheck, User, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { profileData } from '../../data/profile';
import { AboutModal } from './AboutModal';

export const AboutSection: React.FC = () => {
  const { t } = useLanguage();
  const [modalOpen, setModalOpen] = useState(false);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'calendar':
        return <Calendar className="w-5 h-5 text-purple-400" />;
      case 'code':
        return <Code2 className="w-5 h-5 text-indigo-400" />;
      case 'cpu':
        return <Cpu className="w-5 h-5 text-cyan-400" />;
      case 'shield':
        return <ShieldCheck className="w-5 h-5 text-emerald-400" />;
      default:
        return <Code2 className="w-5 h-5 text-purple-400" />;
    }
  };

  return (
    <section id="about" className="py-24 relative border-t border-white/[0.06] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Pill Subhead */}
        <div className="mb-4">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-mono font-medium tracking-wider text-purple-300 bg-purple-500/10 border border-purple-500/20 uppercase">
            {t('ABOUT ME', 'TENTANG SAYA')}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Heading, Narrative, and CTA */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              {t(
                'Engineering robust web platforms, intelligent networks, and distributed systems',
                'Membangun platform web tangguh, jaringan cerdas, dan sistem terdistribusi'
              )}
            </h2>

            <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed font-light text-justify">
              <p>
                {t(profileData.narrative.en[0], profileData.narrative.id[0])}
              </p>
              <p className="text-slate-400 text-sm">
                {t(profileData.narrative.en[1], profileData.narrative.id[1])}
              </p>
              <p className="text-slate-400 text-sm">
                {t(profileData.narrative.en[2], profileData.narrative.id[2])}
              </p>
            </div>

            <div className="pt-2">
              <button
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/[0.12] bg-[#0F1524]/80 hover:bg-[#18223D] text-white text-sm font-medium transition-all hover:border-purple-500/40 group"
              >
                <User className="w-4 h-4 text-purple-400" />
                <span>{t('Learn More About Me', 'Pelajari Lebih Lanjut')}</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right Column: 2x2 Metric Cards Grid (Matching Reference Image) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {profileData.metrics.map((metric, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl bg-[#0F1524]/70 border border-white/[0.08] hover:border-purple-500/30 hover:bg-[#141C30]/80 transition-all duration-300 shadow-lg text-left group"
              >
                <div className="w-11 h-11 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  {getIcon(metric.icon)}
                </div>

                <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-1 font-mono">
                  {metric.value}
                </div>

                <div className="text-sm font-medium text-slate-200 mb-1">
                  {t(metric.label.en, metric.label.id)}
                </div>

                <div className="text-xs text-slate-400 font-light">
                  {t(metric.sublabel.en, metric.sublabel.id)}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      <AboutModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
};
