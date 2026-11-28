import React from 'react';
import { Award } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { certificationsData } from '../../data/certifications';
import { CertificationCard } from './CertificationCard';

export const CertificationsSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="certifications" className="py-24 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-left space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-xs font-mono font-medium">
            <Award className="w-3.5 h-3.5" />
            <span>{t('VERIFIED CREDENTIALS', 'KREDENSIAL TERVERIFIKASI')}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t('Industry Certifications & Competencies', 'Sertifikasi Industri & Kompetensi')}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl font-light text-justify">
            {t(
              'Officially accredited professional certifications in enterprise network switching/routing, artificial intelligence architectures, and hardware systems.',
              'Sertifikasi profesional terakreditasi resmi dalam infrastruktur jaringan enterprise, arsitektur kecerdasan buatan, serta pemeliharaan hardware sistem.'
            )}
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certificationsData.map((cert) => (
            <CertificationCard key={cert.id} cert={cert} />
          ))}
        </div>
      </div>
    </section>
  );
};
