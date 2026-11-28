import React from 'react';
import { X, Layers, CheckCircle2 } from 'lucide-react';
import { Github, Linkedin, Instagram } from '../common/Icons';
import { useLanguage } from '../../context/LanguageContext';
import { profileData } from '../../data/profile';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0D1220] border border-white/[0.12] p-6 sm:p-8 shadow-2xl text-left"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-purple-500/40 shrink-0 shadow-glow">
            <img src="/images/yudha-profile.jpg" alt={profileData.name} className="w-full h-full object-cover" />
          </div>
          <div>
            <span className="text-xs font-mono text-purple-400 uppercase tracking-wider">
              {t('Academic Profile', 'Profil Akademik')}
            </span>
            <h3 className="text-xl font-bold text-white">{profileData.name}</h3>
            <p className="text-xs text-cyan-300 font-mono">UNDIP Computer Engineering (2023)</p>
          </div>
        </div>

        <div className="space-y-6 text-sm text-slate-300 leading-relaxed text-justify">
          <div className="p-4 rounded-xl bg-[#131A2E] border border-white/[0.08] space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-purple-300 font-semibold">{profileData.university}</span>
              <span className="text-slate-400">{t('Class of 2023', 'Angkatan 2023')}</span>
            </div>
            <p className="text-white font-medium">{profileData.major}</p>
            <p className="text-xs text-slate-400">{profileData.faculty}</p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider font-mono flex items-center gap-2">
              <Layers className="w-4 h-4 text-purple-400" />
              <span>{t('Core Focus Areas & Certifications', 'Fokus Bidang Utama & Sertifikasi')}</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {[
                t('Software Engineering & Full-Stack Web', 'Software Engineering & Web Full-Stack'),
                t('Cisco CCNA (Switching, Routing, WLAN)', 'Cisco CCNA (Switching, Routing, WLAN)'),
                t('Huawei HCIA-AI (Machine Learning)', 'Huawei HCIA-AI (Machine Learning)'),
                t('Database Systems & Idempotent Sync', 'Sistem Basis Data & Sinkronisasi Idempoten'),
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 p-2.5 rounded-lg bg-white/[0.03] border border-white/[0.05]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Social Links including Instagram */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href={profileData.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gradient-to-r from-pink-500/10 to-purple-500/10 border border-pink-500/30 text-pink-300 text-xs font-mono hover:bg-pink-500/20 transition-colors"
            >
              <Instagram className="w-4 h-4 text-pink-400" />
              <span>Instagram</span>
            </a>
            <a
              href={profileData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-300 text-xs font-mono hover:bg-white/[0.08] transition-colors"
            >
              <Github className="w-4 h-4 text-white" />
              <span>GitHub</span>
            </a>
            <a
              href={profileData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-300 text-xs font-mono hover:bg-white/[0.08] transition-colors"
            >
              <Linkedin className="w-4 h-4 text-cyan-400" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <div className="mt-8 pt-4 border-t border-white/[0.08] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold"
          >
            {t('Close', 'Tutup')}
          </button>
        </div>
      </div>
    </div>
  );
};
