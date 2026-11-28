import React from 'react';
import { X, ExternalLink, CheckCircle2, AlertCircle, Wrench, Info, Newspaper } from 'lucide-react';
import { Github } from '../common/Icons';
import { useLanguage } from '../../context/LanguageContext';
import type { ProjectItem } from '../../data/projectTypes';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose }) => {
  const { t } = useLanguage();
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md">
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0D1220] border border-white/[0.12] p-5 sm:p-6 shadow-2xl text-left"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-400">
          <X className="w-5 h-5" />
        </button>

        <div className="mb-4 pr-8">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300">
              PROJECT {project.number}
            </span>
            <span className="text-xs text-slate-400 font-mono">{project.category}</span>
          </div>
          <h2 className="text-xl font-bold text-white">{project.title}</h2>
          <p className="text-xs text-purple-300/80 font-mono">{t(project.context.en, project.context.id)}</p>
        </div>

        <div className="space-y-4 text-xs text-slate-300">
          <div className="p-3 rounded-xl bg-[#131A2E] border border-white/[0.08]">
            <h3 className="text-xs font-mono uppercase text-slate-400 mb-1">{t('OVERVIEW', 'RINGKASAN')}</h3>
            <p className="leading-relaxed text-justify">{t(project.overview.en, project.overview.id)}</p>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase text-purple-400 mb-1.5 flex items-center gap-1">
              <Wrench className="w-3.5 h-3.5" />
              <span>{t('INDIVIDUAL ROLE', 'PERAN PRIBADI')}</span>
            </h3>
            <div className="space-y-1">
              {project.individualRole.en.map((role, idx) => (
                <div key={idx} className="flex items-start gap-1.5 p-1.5 rounded bg-white/[0.02]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                  <span>{t(role, project.individualRole.id[idx])}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-purple-950/20 border border-purple-500/30 flex items-start gap-2 text-[11px] text-purple-200">
            <Info className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-purple-300">{t('Scope Note: ', 'Catatan Lingkup: ')}</span>
              {t(project.architecturalNote.en, project.architecturalNote.id)}
            </div>
          </div>

          {project.challengesAndSolutions.length > 0 && (
            <div>
              <h3 className="text-xs font-mono uppercase text-slate-400 mb-1.5 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
                <span>{t('KEY CHALLENGE & SOLUTION', 'TANTANGAN & SOLUSI')}</span>
              </h3>
              {project.challengesAndSolutions.map((cs, idx) => (
                <div key={idx} className="p-2 rounded bg-white/[0.02] border border-white/[0.06] space-y-1">
                  <p className="text-rose-300 text-justify"><span className="text-slate-400">Problem: </span>{t(cs.challenge.en, cs.challenge.id)}</p>
                  <p className="text-emerald-300 text-justify"><span className="text-slate-400">Solution: </span>{t(cs.solution.en, cs.solution.id)}</p>
                </div>
              ))}
            </div>
          )}

          <div>
            <h3 className="text-xs font-mono uppercase text-slate-400 mb-1">{t('TECH STACK', 'TEKNOLOGI')}</h3>
            <div className="flex flex-wrap gap-1">
              {project.technologies.map((tech) => (
                <span key={tech} className="px-2 py-0.5 rounded text-[11px] font-mono bg-purple-500/10 text-purple-300">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5 pt-3 border-t border-white/[0.08] flex items-center justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {project.pressUrl && (
              <a href={project.pressUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 text-xs font-semibold">
                <Newspaper className="w-3.5 h-3.5" />
                <span>{project.pressSource || t('Media Press', 'Liputan Media')}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold">
                <span>{t('Live App', 'Aplikasi Aktif')}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/[0.05] text-slate-300 text-xs border border-white/[0.1]">
                <Github className="w-3 h-3" />
                <span>{t('Repository', 'Repositori')}</span>
              </a>
            )}
          </div>
          <button onClick={onClose} className="px-3 py-1.5 rounded text-xs text-slate-400 hover:text-white">
            {t('Close', 'Tutup')}
          </button>
        </div>
      </div>
    </div>
  );
};
