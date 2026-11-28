import React, { useState } from 'react';
import { Terminal, Check, Copy, Network, Cpu } from 'lucide-react';

export const CodeCard: React.FC = () => {
  const [tab, setTab] = useState<'dev' | 'ccna' | 'ai'>('dev');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const text = tab === 'dev'
      ? `const engineer = {\n  name: "Yudha Indra Praja",\n  dept: "Teknik Komputer UNDIP '23",\n  certifications: ["CCNA", "HCIA-AI"]\n};`
      : tab === 'ccna'
      ? `interface GigabitEthernet0/0.20\n encapsulation dot1Q 20\n ip address 10.20.0.1 255.255.255.0`
      : `model = XGBRegressor(n_estimators=300, lr=0.03)\nmodel.fit(X_train, y_train)`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="w-full max-w-[350px] sm:max-w-[370px] rounded-xl bg-[#090D1A]/95 backdrop-blur-xl border border-white/[0.14] shadow-glow-lg p-3.5 font-mono text-xs select-none">
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/[0.08]">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
        </div>

        <div className="flex items-center gap-1 bg-white/[0.05] p-0.5 rounded-md border border-white/[0.08]">
          <button
            onClick={() => setTab('dev')}
            className={`px-2 py-0.5 rounded text-[10px] flex items-center gap-1 transition-all ${
              tab === 'dev' ? 'bg-brand-purple text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Terminal className="w-2.5 h-2.5" />
            <span>dev.ts</span>
          </button>
          <button
            onClick={() => setTab('ccna')}
            className={`px-2 py-0.5 rounded text-[10px] flex items-center gap-1 transition-all ${
              tab === 'ccna' ? 'bg-brand-cyan text-slate-950 font-semibold' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Network className="w-2.5 h-2.5" />
            <span>ccna.cfg</span>
          </button>
          <button
            onClick={() => setTab('ai')}
            className={`px-2 py-0.5 rounded text-[10px] flex items-center gap-1 transition-all ${
              tab === 'ai' ? 'bg-brand-indigo text-white font-medium' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Cpu className="w-2.5 h-2.5" />
            <span>ai.py</span>
          </button>
        </div>

        <button
          onClick={handleCopy}
          aria-label="Copy snippet"
          className="text-slate-400 hover:text-white p-1 rounded hover:bg-white/[0.08] transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
        </button>
      </div>

      {tab === 'dev' && (
        <div className="space-y-1 text-left leading-relaxed text-[11px]">
          <div><span className="text-purple-400">const</span> <span className="text-indigo-300">engineer</span> = {'{'}</div>
          <div className="pl-3.5"><span className="text-slate-400">name:</span> <span className="text-amber-300">"Yudha Indra Praja"</span>,</div>
          <div className="pl-3.5"><span className="text-slate-400">dept:</span> <span className="text-emerald-300">"Teknik Komputer UNDIP '23"</span>,</div>
          <div className="pl-3.5"><span className="text-slate-400">certs:</span> [<span className="text-cyan-300">"CCNA"</span>, <span className="text-cyan-300">"HCIA-AI"</span>],</div>
          <div className="pl-3.5"><span className="text-slate-400">stack:</span> [<span className="text-violet-300">"React"</span>, <span className="text-violet-300">"Node"</span>, <span className="text-violet-300">"PostgreSQL"</span>],</div>
          <div className="pl-3.5"><span className="text-slate-400">research:</span> <span className="text-rose-300">"IEEE Offline-First Sync"</span></div>
          <div>{'}'};</div>
        </div>
      )}

      {tab === 'ccna' && (
        <div className="space-y-0.5 text-left leading-relaxed text-[11px] text-cyan-200/90">
          <div className="text-slate-500">! Cisco CCNA Sub-interface</div>
          <div><span className="text-cyan-400">interface</span> GigabitEthernet0/0.20</div>
          <div className="pl-3 text-indigo-300">encapsulation <span className="text-emerald-400">dot1Q 20</span></div>
          <div className="pl-3 text-slate-300">ip address <span className="text-amber-300">10.20.0.1 255.255.255.0</span></div>
          <div className="text-slate-500 pt-0.5">! Gateway Routing Protocol</div>
          <div><span className="text-cyan-400">ip route</span> <span className="text-slate-300">0.0.0.0 0.0.0.0 192.168.1.1</span></div>
        </div>
      )}

      {tab === 'ai' && (
        <div className="space-y-0.5 text-left leading-relaxed text-[11px]">
          <div className="text-slate-500"># Huawei HCIA-AI Pipeline</div>
          <div><span className="text-purple-400">import</span> <span className="text-cyan-300">xgboost</span> <span className="text-purple-400">as</span> <span className="text-indigo-300">xgb</span></div>
          <div><span className="text-slate-300">model = xgb.</span><span className="text-emerald-300">XGBRegressor</span>(n_est=300, lr=0.03)</div>
          <div><span className="text-slate-300">model.</span><span className="text-amber-300">fit</span>(X_train, y_train)</div>
          <div><span className="text-indigo-300">score</span> = <span className="text-emerald-400">r2_score(y_val, preds)</span></div>
        </div>
      )}
    </div>
  );
};
