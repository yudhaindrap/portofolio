import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Terminal, Globe } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const { lang, toggleLang, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'hero', label: t('Home', 'Beranda') },
    { id: 'about', label: t('About', 'Tentang') },
    { id: 'skills', label: t('Skills', 'Keahlian') },
    { id: 'certifications', label: t('Certifications', 'Sertifikasi') },
    { id: 'projects', label: t('Projects', 'Proyek') },
    { id: 'research', label: t('Research', 'Riset') },
    { id: 'contact', label: t('Contact', 'Kontak') },
  ];

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-[#080B14]/90 backdrop-blur-md border-b border-white/[0.08] py-3.5 shadow-2xl' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <button onClick={() => scrollTo('hero')} className="flex items-center gap-2 group text-left focus:outline-none">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-glow group-hover:scale-105 transition-transform">
              <Terminal className="w-5 h-5" />
            </div>
            <span className="font-mono text-base font-bold text-white tracking-tight flex items-center gap-1">
              <span className="text-purple-400">&lt;/&gt;</span> Yudha.dev
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-1 bg-[#0F1524]/60 border border-white/[0.08] px-4 py-1.5 rounded-full backdrop-blur-sm">
            {navLinks.map((link) => {
              const active = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`relative px-4 py-1.5 text-sm font-medium transition-colors rounded-full focus:outline-none ${
                    active ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-gradient-to-r from-purple-400 to-indigo-400 rounded-full shadow-glow" />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={toggleLang}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/[0.08] bg-[#0F1524]/70 hover:bg-[#18223D] text-xs font-mono text-slate-300 transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-purple-400" />
              <span>{lang.toUpperCase()}</span>
            </button>

            <button
              onClick={() => scrollTo('contact')}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-sm font-semibold shadow-glow transition-all hover:-translate-y-0.5"
            >
              <span>{t('Contact Me', 'Hubungi Saya')}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <button onClick={toggleLang} className="p-2 rounded-lg border border-white/[0.08] bg-[#0F1524] text-xs font-mono text-slate-300">
              {lang.toUpperCase()}
            </button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 rounded-lg border border-white/[0.08] bg-[#0F1524] text-slate-300">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0B0F1A]/95 backdrop-blur-xl border-b border-white/[0.08] px-4 pt-3 pb-6 space-y-2">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium ${
                activeSection === link.id ? 'bg-purple-600/20 text-purple-300 border border-purple-500/30' : 'text-slate-300'
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="pt-2">
            <button
              onClick={() => scrollTo('contact')}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium text-sm shadow-glow"
            >
              <span>{t('Contact Me', 'Hubungi Saya')}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
