import React from 'react';
import { BookOpen, Network, Database, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { featuredResearch } from '../../data/research';

export const ResearchSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="research" className="py-20 relative border-t border-white/[0.06] bg-[#0A0E18]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Pill */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="px-3.5 py-1 rounded-full text-xs font-mono font-medium tracking-wider text-purple-300 bg-purple-500/10 border border-purple-500/20 uppercase">
            {t('RESEARCH & PUBLICATIONS', 'RISET & PUBLIKASI')}
          </span>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            {t('Academic Research Focus', 'Fokus Riset Akademik')}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 font-light">
            {t(
              'Software architecture and real-time telemetry protocols for resilient edge-cloud IoT systems.',
              'Arsitektur perangkat lunak dan protokol telemetri real-time untuk sistem IoT edge-cloud yang tangguh.'
            )}
          </p>
        </div>

        {/* Featured Research Card */}
        <div className="rounded-2xl bg-[#0D1220]/90 border border-white/[0.08] p-6 sm:p-8 backdrop-blur-md shadow-2xl text-left">
          
          {/* Status & Category */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-4 border-b border-white/[0.08]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse-subtle" />
              <span className="text-xs font-mono font-semibold text-cyan-300">
                {t(featuredResearch.status.en, featuredResearch.status.id)}
              </span>
            </div>
            <span className="text-xs font-mono text-slate-400">
              {featuredResearch.category}
            </span>
          </div>

          {/* Research Title */}
          <div className="mb-5 space-y-2">
            <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
              {featuredResearch.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
              {t(featuredResearch.abstract.en, featuredResearch.abstract.id)}
            </p>
          </div>

          {/* Research Topics Tags */}
          <div className="mb-6 flex flex-wrap gap-1.5">
            {featuredResearch.topics.map((topic, i) => (
              <span
                key={i}
                className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20"
              >
                {topic}
              </span>
            ))}
          </div>

          {/* Technical Architecture Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mb-6">
            {featuredResearch.technicalApproach.map((item, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-[#131A2E] border border-white/[0.06] space-y-1.5"
              >
                <div className="flex items-center gap-2 text-purple-400 text-xs font-mono font-bold">
                  {idx === 0 && <Network className="w-4 h-4" />}
                  {idx === 1 && <BookOpen className="w-4 h-4" />}
                  {idx === 2 && <Database className="w-4 h-4" />}
                  <span>{item.protocol}</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed font-light">
                  {t(item.description.en, item.description.id)}
                </p>
              </div>
            ))}
          </div>

          {/* Verified Audit Findings */}
          <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/30">
            <h4 className="text-xs font-mono font-bold uppercase text-purple-300 mb-2 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>{t('VERIFIED EMPIRICAL AUDIT RESULTS', 'HASIL AUDIT EMPIRIS TERVERIFIKASI')}</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              {featuredResearch.verifiedFindings.en.map((finding, idx) => (
                <div key={idx} className="flex items-start gap-2 text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-[11px] leading-relaxed">
                    {t(finding, featuredResearch.verifiedFindings.id[idx])}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
