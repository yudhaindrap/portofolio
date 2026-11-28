import React from 'react';
import { ShieldCheck, ExternalLink, Network, Brain, Cpu, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import type { CertificationItem } from '../../data/certifications';

interface Props {
  cert: CertificationItem;
}

export const CertificationCard: React.FC<Props> = ({ cert }) => {
  const { t } = useLanguage();

  const Icon = cert.id.includes('ccna') ? Network : cert.id.includes('ai') ? Brain : Cpu;
  const isCcna = cert.id.includes('ccna');
  const isAi = cert.id.includes('ai');

  const badgeBg = isCcna
    ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30'
    : isAi
    ? 'bg-purple-500/10 text-purple-300 border-purple-500/30'
    : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30';

  const hoverGlow = isCcna
    ? 'hover:border-cyan-500/50 hover:shadow-glow-cyan'
    : isAi
    ? 'hover:border-purple-500/50 hover:shadow-glow'
    : 'hover:border-emerald-500/50 hover:shadow-glow-emerald';

  const iconBg = isCcna
    ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20'
    : isAi
    ? 'bg-purple-500/10 text-purple-400 border-purple-500/20'
    : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';

  return (
    <div
      className={`relative group rounded-2xl bg-[#0B1020]/80 backdrop-blur-xl border border-white/[0.08] p-6 flex flex-col justify-between transition-all duration-300 transform hover:-translate-y-1.5 ${hoverGlow}`}
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className={`w-11 h-11 rounded-xl flex items-center justify-center border ${iconBg}`}>
            <Icon className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-mono text-slate-400 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.06]">
            {cert.date}
          </span>
        </div>

        <span className={`inline-block text-[10px] font-mono font-medium px-2.5 py-0.5 rounded-full border mb-3 ${badgeBg}`}>
          {cert.category}
        </span>

        <h3 className="text-lg font-bold text-white group-hover:text-cyan-200 transition-colors leading-snug mb-2">
          {cert.title}
        </h3>

        <p className="text-xs text-slate-400 font-mono mb-4">
          {cert.issuer}
        </p>

        {cert.image && (
          <div className="mb-4 rounded-xl overflow-hidden border border-white/10 group-hover:border-purple-500/40 transition-colors relative max-h-36">
            <img
              src={cert.image}
              alt={cert.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-2">
              <span className="text-[10px] font-mono text-slate-300">
                Huawei ICT Academy Official Preview
              </span>
            </div>
          </div>
        )}

        <p className="text-xs text-slate-300 leading-relaxed font-light mb-4 text-justify">
          {t(cert.description.en, cert.description.id)}
        </p>

        <div className="space-y-1.5 mb-6">
          <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
            {t('Key Competencies', 'Kompetensi Utama')}:
          </div>
          <div className="flex flex-wrap gap-1.5">
            {cert.skills.map((skill) => (
              <span
                key={skill}
                className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.06] text-slate-300 flex items-center gap-1"
              >
                <CheckCircle2 className="w-2.5 h-2.5 text-emerald-400 shrink-0" />
                <span>{skill}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-white/[0.08]">
        <a
          href={cert.driveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.12] hover:border-cyan-400/40 text-xs font-medium text-slate-200 hover:text-white transition-all shadow-sm"
        >
          <ShieldCheck className="w-4 h-4 text-cyan-400" />
          <span>{t('Verify Certificate Document', 'Verifikasi Dokumen Sertifikat')}</span>
          <ExternalLink className="w-3.5 h-3.5 text-slate-400 ml-auto" />
        </a>
      </div>
    </div>
  );
};
