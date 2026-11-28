import React from 'react';
import { BookOpen, Network, Database, ShieldCheck, CheckCircle2, Award } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { featuredResearch } from '../../data/research';
import { InteractiveSyncSimulator } from './InteractiveSyncSimulator';

export const ResearchSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="research" className="py-24 relative border-t border-white/[0.06] bg-[#070A12] overflow-hidden">
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[400px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Pill */}
        <div className="text-left max-w-3xl mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-medium tracking-wider text-purple-300 bg-purple-500/10 border border-purple-500/20 uppercase">
            <Award className="w-3.5 h-3.5" />
            <span>{t('IEEE RESEARCH PUBLICATION', 'PUBLIKASI RISET IEEE')}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t('Distributed Systems & Synchronization Protocols', 'Sistem Terdistribusi & Protokol Sinkronisasi')}
          </h2>
          <p className="text-sm sm:text-base text-slate-400 font-light max-w-2xl text-justify">
            {t(
              'Peer-reviewed systems engineering research evaluating offline-first data reconciliation, dependency-ordered SQLite buffering, and idempotent cloud PostgreSQL UPSERT under network partitions.',
              'Penelitian rekayasa sistem peer-reviewed yang mengevaluasi rekonsiliasi data offline-first, buffer SQLite berurutan, dan UPSERT PostgreSQL idempoten saat pemadaman jaringan.'
            )}
          </p>
        </div>

        {/* Featured Research Card */}
        <div className="rounded-2xl bg-[#0B1020]/90 border border-white/[0.1] p-6 sm:p-8 backdrop-blur-xl shadow-glow-lg text-left mb-8">
          {/* Status & Venue */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-white/[0.08]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-mono font-bold text-emerald-300">
                {t(featuredResearch.status.en, featuredResearch.status.id)}
              </span>
            </div>
            <span className="text-xs font-mono text-purple-300 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 font-semibold">
              {featuredResearch.venue}
            </span>
          </div>

          {/* Research Title */}
          <div className="mb-5 space-y-3">
            <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
              {featuredResearch.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light text-justify">
              {t(featuredResearch.abstract.en, featuredResearch.abstract.id)}
            </p>
          </div>

          {/* Research Topics Tags */}
          <div className="mb-6 flex flex-wrap gap-1.5">
            {featuredResearch.topics.map((topic, i) => (
              <span
                key={i}
                className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-white/[0.04] text-slate-300 border border-white/[0.08]"
              >
                {topic}
              </span>
            ))}
          </div>

          {/* Technical Architecture Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {featuredResearch.technicalApproach.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-[#0F162A] border border-white/[0.06] space-y-2 hover:border-purple-500/30 transition-colors"
              >
                <div className="flex items-center gap-2 text-cyan-300 text-xs font-mono font-bold">
                  {idx === 0 && <Database className="w-4 h-4 text-purple-400" />}
                  {idx === 1 && <Network className="w-4 h-4 text-cyan-400" />}
                  {idx === 2 && <BookOpen className="w-4 h-4 text-emerald-400" />}
                  <span>{item.protocol}</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed font-light text-justify">
                  {t(item.description.en, item.description.id)}
                </p>
              </div>
            ))}
          </div>

          {/* Verified Audit Findings */}
          <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/30 mb-8">
            <h4 className="text-xs font-mono font-bold uppercase text-purple-300 mb-2.5 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>{t('VERIFIED EMPIRICAL AUDIT RESULTS (150 RUNS)', 'HASIL AUDIT EMPIRIS TERVERIFIKASI (150 RUNS)')}</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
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

          {/* Interactive Simulator Section */}
          <div className="pt-2">
            <InteractiveSyncSimulator />
          </div>
        </div>

      </div>
    </section>
  );
};

