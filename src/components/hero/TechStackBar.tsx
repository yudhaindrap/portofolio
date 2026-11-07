import React from 'react';
import { 
  Atom, 
  Server, 
  Database, 
  Radio, 
  Zap, 
  Container, 
  Terminal,
  Layers
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const TechStackBar: React.FC = () => {
  const { t } = useLanguage();

  const technologies = [
    { name: 'React', icon: Atom, color: 'from-cyan-500/20 to-blue-500/10 text-cyan-400 border-cyan-500/30' },
    { name: 'Node.js', icon: Server, color: 'from-emerald-500/20 to-green-500/10 text-emerald-400 border-emerald-500/30' },
    { name: 'PostgreSQL', icon: Database, color: 'from-sky-500/20 to-indigo-500/10 text-sky-400 border-sky-500/30' },
    { name: 'SQLite', icon: Layers, color: 'from-blue-500/20 to-indigo-500/10 text-blue-400 border-blue-500/30' },
    { name: 'MQTT', icon: Radio, color: 'from-purple-500/20 to-pink-500/10 text-purple-400 border-purple-500/30' },
    { name: 'Socket.IO', icon: Zap, color: 'from-amber-500/20 to-orange-500/10 text-amber-400 border-amber-500/30' },
    { name: 'Docker', icon: Container, color: 'from-blue-500/20 to-cyan-500/10 text-blue-400 border-blue-500/30' },
    { name: 'Python', icon: Terminal, color: 'from-yellow-500/20 to-emerald-500/10 text-yellow-400 border-yellow-500/30' },
  ];

  return (
    <div className="pt-6 sm:pt-8 border-t border-white/[0.08]">
      <p className="text-[11px] font-mono tracking-widest text-slate-400 uppercase mb-3.5">
        {t('TECHNOLOGIES I WORK WITH', 'TEKNOLOGI YANG SAYA GUNAKAN')}
      </p>
      <div className="flex flex-wrap items-center gap-2">
        {technologies.map((tech) => {
          const Icon = tech.icon;
          return (
            <div
              key={tech.name}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border bg-gradient-to-r ${tech.color} text-xs font-mono font-medium backdrop-blur-sm transition-all hover:scale-105 select-none`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{tech.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
