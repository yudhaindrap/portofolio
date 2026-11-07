import React from 'react';
import { Terminal } from 'lucide-react';

export const CodeCard: React.FC = () => {
  return (
    <div className="w-full max-w-[340px] sm:max-w-[360px] rounded-xl bg-[#0D1220]/90 backdrop-blur-xl border border-white/[0.12] shadow-2xl p-4 font-mono text-xs select-none">
      {/* Window Title Bar */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/[0.08]">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 inline-block" />
          </div>
          <span className="text-[11px] text-slate-400 flex items-center gap-1 ml-1">
            <Terminal className="w-3 h-3 text-purple-400" />
            <span>developer.ts</span>
          </span>
        </div>
        <span className="text-[10px] text-emerald-400 font-medium px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>ready</span>
        </span>
      </div>

      {/* Code Body */}
      <div className="space-y-1.5 text-left leading-relaxed">
        <div>
          <span className="text-purple-400">const</span>{' '}
          <span className="text-indigo-300">developer</span>{' '}
          <span className="text-slate-400">=</span>{' '}
          <span className="text-slate-300">{'{'}</span>
        </div>

        <div className="pl-4">
          <span className="text-slate-400">name:</span>{' '}
          <span className="text-amber-300">"Yudha Indra Praja"</span>
          <span className="text-slate-500">,</span>
        </div>

        <div className="pl-4">
          <span className="text-slate-400">origin:</span>{' '}
          <span className="text-emerald-300">"Teknik Komputer UNDIP"</span>
          <span className="text-slate-500">,</span>
        </div>

        <div className="pl-4">
          <span className="text-slate-400">stack:</span>{' '}
          <span className="text-slate-300">[</span>
          <span className="text-cyan-300">"React"</span>
          <span className="text-slate-500">, </span>
          <span className="text-cyan-300">"Node"</span>
          <span className="text-slate-500">, </span>
          <span className="text-cyan-300">"PostgreSQL"</span>
          <span className="text-slate-500">, </span>
          <span className="text-cyan-300">"MQTT"</span>
          <span className="text-slate-300">]</span>
          <span className="text-slate-500">,</span>
        </div>

        <div className="pl-4">
          <span className="text-slate-400">focus:</span>{' '}
          <span className="text-amber-300">"Edge-Cloud & IoT Systems"</span>
          <span className="text-slate-500">,</span>
        </div>

        <div className="pl-4">
          <span className="text-slate-400">passion:</span>{' '}
          <span className="text-purple-300">"Connecting software & devices"</span>
        </div>

        <div>
          <span className="text-slate-300">{'}'}</span>
          <span className="text-slate-500">;</span>
        </div>
      </div>
    </div>
  );
};
