import React, { useState } from 'react';
import { ArrowUpRight, Mail, MapPin, Quote, Copy, Check } from 'lucide-react';
import { Github, Linkedin, Instagram } from '../common/Icons';
import { useLanguage } from '../../context/LanguageContext';
import { profileData } from '../../data/profile';
import { ContactModal } from './ContactModal';

export const ContactSection: React.FC = () => {
  const { t } = useLanguage();
  const [modalOpen, setModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(profileData.socials.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-20 relative border-t border-white/[0.06] bg-[#080B14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          
          <div className="p-5 rounded-2xl bg-[#0F1524]/80 border border-white/[0.08] flex flex-col justify-between text-left">
            <div className="space-y-2">
              <span className="text-[10px] font-mono tracking-widest text-purple-400 uppercase">
                {t("LET'S WORK TOGETHER", 'KOLABORASI')}
              </span>
              <h3 className="text-xl font-bold text-white tracking-tight">
                {t('Have a project in mind?', 'Tertarik Berkolaborasi?')}
              </h3>
              <p className="text-xs text-slate-400 font-light leading-relaxed text-justify">
                {t(
                  "I'm open to discussing full-stack web platforms, enterprise networking, AI solutions, distributed systems research, and potential collaborations. Use the contact form to prepare an email, or reach out through Instagram.",
                  'Saya terbuka untuk berdiskusi tentang platform web full-stack, jaringan enterprise, solusi AI, riset sistem terdistribusi, dan peluang kolaborasi. Gunakan formulir kontak untuk menyiapkan email atau hubungi saya melalui Instagram.'
                )}
              </p>
            </div>

            <div className="pt-4">
              <button
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs shadow-glow"
              >
                <span>{t('Get In Touch', 'Kirim Pesan')}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#111728]/90 border border-white/[0.08] flex flex-col justify-between text-left">
            <div className="space-y-2.5">
              <div className="w-7 h-7 rounded-lg bg-purple-500/15 flex items-center justify-center text-purple-400">
                <Quote className="w-3.5 h-3.5" />
              </div>
              <blockquote className="text-xs text-slate-200 font-light italic leading-relaxed">
                "{profileData.tagline}"
              </blockquote>
            </div>

            <div className="pt-3 flex items-center gap-2 border-t border-white/[0.06]">
              <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-600 flex items-center justify-center text-white font-mono text-[10px] font-bold">
                Y
              </div>
              <div>
                <p className="text-xs font-bold text-white">{profileData.name}</p>
                <p className="text-[10px] text-slate-400 font-mono">Teknik Komputer UNDIP</p>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#0F1524]/80 border border-white/[0.08] flex flex-col justify-between text-left">
            <div className="space-y-2.5">
              <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase">
                {t('CONNECT & SOCIAL', 'JARINGAN')}
              </span>

              <div className="flex items-center gap-2">
                <a href={profileData.socials.instagram} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-pink-500/10 text-pink-300 border border-pink-500/20 hover:text-white hover:bg-pink-500/20 transition-colors" title="Instagram">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href={profileData.socials.github} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-white/[0.04] text-slate-300 border border-white/[0.08] hover:text-white transition-colors" title="GitHub">
                  <Github className="w-4 h-4" />
                </a>
                <a href={profileData.socials.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-white/[0.04] text-slate-300 border border-white/[0.08] hover:text-white transition-colors" title="LinkedIn">
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>

              <div className="space-y-1.5 pt-1">
                <div className="flex items-center justify-between p-2 rounded-lg bg-white/[0.03] border border-white/[0.05]">
                  <div className="flex items-center gap-1.5 text-xs text-slate-300 truncate">
                    <Mail className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                    <span className="truncate font-mono text-[11px]">{profileData.socials.email}</span>
                  </div>
                  <button onClick={copyEmail} className="p-1 rounded text-slate-400 hover:text-white">
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                <div className="flex items-center gap-1.5 text-[11px] text-slate-400 px-1 font-mono">
                  <MapPin className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                  <span>{profileData.socials.location}</span>
                </div>
              </div>
            </div>

            <div className="pt-2 text-[10px] text-slate-500 font-mono flex items-center">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 mr-2 animate-pulse" />
              <span>{t('Available for collaborative projects', 'Terbuka untuk kolaborasi')}</span>
            </div>
          </div>

        </div>
      </div>

      <ContactModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
};
