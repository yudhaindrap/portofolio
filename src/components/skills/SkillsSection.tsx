import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { skillCategories, type ImplementationLevel } from '../../data/skills';

export const SkillsSection: React.FC = () => {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: t('All Skills', 'Semua') },
    ...skillCategories.map(cat => ({ id: cat.id, label: t(cat.title.en, cat.title.id) }))
  ];

  const displayedCategories = selectedCategory === 'all'
    ? skillCategories
    : skillCategories.filter(cat => cat.id === selectedCategory);

  const getBadge = (level: ImplementationLevel) => {
    switch (level) {
      case 'Certified Expertise':
        return <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300">{t('Certified', 'Sertifikasi')}</span>;
      case 'Direct Implementation':
        return <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300">{t('Direct', 'Langsung')}</span>;
      case 'Research Evaluated':
        return <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300">{t('Research', 'Riset')}</span>;
      case 'Development Tool':
        return <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300">{t('Tool', 'Alat')}</span>;
    }
  };

  const getGradient = (level: ImplementationLevel) => {
    switch (level) {
      case 'Certified Expertise':
        return 'w-full bg-gradient-to-r from-cyan-500 to-blue-500 shadow-glow-cyan';
      case 'Direct Implementation':
        return 'w-full bg-gradient-to-r from-indigo-500 to-purple-500 shadow-glow';
      case 'Research Evaluated':
        return 'w-full bg-gradient-to-r from-purple-500 to-pink-500 shadow-glow';
      case 'Development Tool':
        return 'w-full bg-gradient-to-r from-amber-500 to-indigo-500';
    }
  };

  return (
    <section id="skills" className="py-20 relative border-t border-white/[0.06] bg-[#080B14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <span className="px-3.5 py-1 rounded-full text-xs font-mono font-medium tracking-wider text-purple-300 bg-purple-500/10 border border-purple-500/20 uppercase">
            {t('MY SKILLS', 'KEAHLIAN SAYA')}
          </span>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            {t('Technologies & Core Capabilities', 'Teknologi & Kompetensi Inti')}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 font-light text-justify">
            {t(
              'Distinguishing direct implementation, research benchmarks, and collaborative engineering.',
              'Membedakan implementasi langsung, tolok ukur riset, dan rekayasa kolaboratif.'
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                selectedCategory === cat.id
                  ? 'bg-purple-600 text-white shadow-glow'
                  : 'bg-[#0F1524] text-slate-400 hover:text-white border border-white/[0.08]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="space-y-6">
          {displayedCategories.map((category) => (
            <div key={category.id} className="rounded-2xl bg-[#0D1220]/80 border border-white/[0.08] p-5 sm:p-6 backdrop-blur-sm">
              <div className="pb-3 mb-4 border-b border-white/[0.08]">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-400" />
                  <span>{t(category.title.en, category.title.id)}</span>
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="p-3 rounded-xl bg-[#12182B]/80 border border-white/[0.06] hover:border-purple-500/30 hover:bg-[#161F38] transition-all text-left flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-xs font-semibold text-white">{skill.name}</span>
                        {getBadge(skill.level)}
                      </div>
                      <p className="text-[11px] text-slate-400 font-light mb-2 text-justify">{skill.highlight}</p>
                    </div>

                    <div>
                      <div className="h-1.5 w-full bg-[#1E293B] rounded-full overflow-hidden mb-1.5">
                        <div className={`h-full rounded-full ${getGradient(skill.level)}`} />
                      </div>
                      <div className="flex flex-wrap items-center gap-1">
                        {skill.projectContext.map((ctx, idx) => (
                          <span key={idx} className="text-[9px] font-mono px-1 py-0.5 rounded bg-white/[0.04] text-slate-300">
                            {ctx}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
