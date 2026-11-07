import React from 'react';
import { X, GraduationCap, Cpu, Layers, CheckCircle2 } from 'lucide-react';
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

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-mono text-purple-400 uppercase tracking-wider">
              {t('Academic Profile', 'Profil Akademik')}
            </span>
            <h3 className="text-xl font-bold text-white">{profileData.name}</h3>
          </div>
        </div>

        <div className="space-y-6 text-sm text-slate-300 leading-relaxed">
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
              <span>{t('Core Focus Areas', 'Fokus Bidang Utama')}</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {[
                t('Software Engineering & Full-Stack Web', 'Software Engineering & Web Full-Stack'),
                t('IoT Telemetry & MQTT Integration', 'Telemetri IoT & Integrasi MQTT'),
                t('Edge-Cloud Resilient Synchronization', 'Sinkronisasi Tangguh Edge-Cloud'),
                t('Database Systems (Postgres & SQLite)', 'Sistem Basis Data (PostgreSQL & SQLite)'),
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 p-2.5 rounded-lg bg-white/[0.03] border border-white/[0.05]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider font-mono flex items-center gap-2">
              <Cpu className="w-4 h-4 text-purple-400" />
              <span>{t('Development Philosophy', 'Filosofi Rekayasa')}</span>
            </h4>
            <p className="text-slate-400 text-xs sm:text-sm">
              {t(
                'Focusing on reliable software architectures that connect the physical and digital domains. Through academic research and practical project builds, every layer from sensor telemetry to frontend state is engineered for resilience, data completeness, and usability.',
                'Berfokus pada arsitektur perangkat lunak yang andal untuk menghubungkan domain fisik dan digital. Dari telemetri sensor hingga state frontend, setiap lapisan dirancang untuk ketangguhan, kelengkapan data, dan kemudahan penggunaan.'
              )}
            </p>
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
