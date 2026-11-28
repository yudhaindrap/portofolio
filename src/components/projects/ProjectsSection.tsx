import React, { useState } from 'react';
import { ArrowUpRight, ExternalLink, Newspaper } from 'lucide-react';
import { Github } from '../common/Icons';
import { useLanguage } from '../../context/LanguageContext';
import { projectsData } from '../../data/projects';
import type { ProjectItem } from '../../data/projectTypes';
import { ProjectDetailModal } from './ProjectDetailModal';

export const ProjectsSection: React.FC = () => {
  const { t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="py-20 relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="px-3.5 py-1 rounded-full text-xs font-mono font-medium tracking-wider text-purple-300 bg-purple-500/10 border border-purple-500/20 uppercase">
            {t('FEATURED PROJECTS & MEDIA', 'PROYEK UNGGULAN & MEDIA')}
          </span>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            {t('Engineered Systems & Community Impact', 'Sistem Rekayasa & Dampak Nyata')}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 font-light text-justify">
            {t(
              'Production web platforms, intelligent prediction services, and public systems featured in verified media.',
              'Platform web produksi, layanan prediksi cerdas, dan sistem informasi yang diliput media pers terverifikasi.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projectsData.map((project) => (
            <div
              key={project.id}
              className="rounded-2xl bg-[#0D1220]/90 border border-white/[0.08] hover:border-purple-500/40 overflow-hidden flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1 text-left"
            >
              <div className="relative h-44 w-full bg-[#141B2D] overflow-hidden border-b border-white/[0.06]">
                <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-lg bg-black/70 text-xs font-mono font-bold text-white border border-white/[0.1]">
                    {project.number}
                  </span>
                  {Boolean(project.pressUrl) && (
                    <span className="px-2 py-0.5 rounded-lg bg-amber-500/20 border border-amber-500/30 text-amber-300 text-[10px] font-mono font-semibold flex items-center gap-1 backdrop-blur-md">
                      <Newspaper className="w-2.5 h-2.5" />
                      <span>{project.pressSource ? project.pressSource : 'Media'}</span>
                    </span>
                  )}
                </div>
                {Boolean(project.image) && (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-all duration-500"
                    loading="lazy"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1220] via-transparent to-transparent pointer-events-none" />
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <p className="text-[10px] font-mono text-purple-400 uppercase tracking-wider">{project.category.split('|')[0]}</p>
                  <h3 className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">{project.title}</h3>
                  <p className="text-xs text-slate-400 font-light line-clamp-2 text-justify">{t(project.shortDescription.en, project.shortDescription.id)}</p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1 mb-2.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span key={tech} className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/[0.04] text-slate-300">{tech}</span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="text-[10px] font-mono px-1 py-0.5 rounded bg-purple-500/10 text-purple-300">+{project.technologies.length - 4}</span>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-2.5 border-t border-white/[0.06]">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-purple-400 hover:text-purple-300"
                    >
                      <span>{t('View Project', 'Lihat Proyek')}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                    <div className="flex items-center gap-2">
                      {Boolean(project.pressUrl) && (
                        <a
                          href={project.pressUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={'Press: ' + (project.pressSource || 'Media')}
                          className="p-1 rounded text-amber-400 hover:text-amber-300"
                        >
                          <Newspaper className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {Boolean(project.githubUrl) && (
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="p-1 rounded text-slate-400 hover:text-white">
                          <Github className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {Boolean(project.liveUrl) && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="p-1 rounded text-slate-400 hover:text-white">
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-2 mt-7">
          <span className="w-2 h-2 rounded-full bg-purple-500" />
          <span className="w-2 h-2 rounded-full bg-slate-700" />
          <span className="w-2 h-2 rounded-full bg-slate-700" />
        </div>

      </div>

      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};
