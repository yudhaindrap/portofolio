import React, { useState } from 'react';
import { Wifi, WifiOff, RefreshCw, CheckCircle2, Database, Server, ArrowRight, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const InteractiveSyncSimulator: React.FC = () => {
  const { t } = useLanguage();
  const [isOnline, setIsOnline] = useState(true);
  const [bufferedCount, setBufferedCount] = useState(4);
  const [syncedCount, setSyncedCount] = useState(2801);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastEvent, setLastEvent] = useState('Protocol active: SQLite buffer ready');

  const toggleNetwork = () => {
    const next = !isOnline;
    setIsOnline(next);
    if (!next) {
      setBufferedCount(c => c + 3);
      setLastEvent('WAN Partition: Off-grid buffering in local SQLite');
    } else {
      setLastEvent('Network restored: Ingress ready for replay');
    }
  };

  const handleSync = () => {
    if (!isOnline || bufferedCount === 0) return;
    setIsSyncing(true);
    setLastEvent(`Transmitting ${bufferedCount} ordered rows via UPSERT...`);
    setTimeout(() => {
      setSyncedCount(c => c + bufferedCount);
      setBufferedCount(0);
      setIsSyncing(false);
      setLastEvent('Reconciliation 100% complete: 0 duplicates, 0 FK errors');
    }, 900);
  };

  return (
    <div className="w-full rounded-2xl bg-[#090E1C]/90 backdrop-blur-xl border border-white/[0.12] p-5 sm:p-6 shadow-glow-lg font-mono text-xs select-none">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-4 border-b border-white/[0.08]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-brand-cyan animate-pulse" />
          <span className="font-bold text-white text-xs sm:text-sm">
            {t('IEEE Sync Protocol Simulation', 'Simulasi Protokol Sinkronisasi IEEE')}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={toggleNetwork}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-all ${
              isOnline ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
            }`}
          >
            {isOnline ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
            <span>{isOnline ? 'Online' : 'Offline'}</span>
          </button>
          <button
            onClick={() => { setBufferedCount(c => c + 2); setLastEvent('Telemetry sampled: 31.4°C, 72% RH buffered'); }}
            className="px-2.5 py-1 rounded-lg border border-purple-500/30 bg-purple-500/10 text-purple-300 hover:bg-purple-500/20 text-[11px]"
          >
            + Telemetry
          </button>
          <button
            onClick={handleSync}
            disabled={isSyncing || bufferedCount === 0 || !isOnline}
            className="flex items-center gap-1 px-3 py-1 rounded-lg bg-gradient-to-r from-brand-purple to-brand-cyan text-white text-[11px] font-semibold disabled:opacity-40 shadow-sm"
          >
            <RefreshCw className={`w-3 h-3 ${isSyncing ? 'animate-spin' : ''}`} />
            <span>Replay</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4 items-center">
        <div className="rounded-xl bg-[#0D1528] border border-white/[0.08] p-3 text-center">
          <Database className="w-4 h-4 mx-auto text-purple-400 mb-1" />
          <div className="font-bold text-white text-xs">Edge SQLite Buffer</div>
          <div className="text-[10px] text-slate-400">Queue: <span className="text-amber-300 font-bold">{bufferedCount} rows</span></div>
        </div>
        <div className="flex flex-col items-center p-2 text-center">
          <div className="text-[10px] text-slate-400 mb-1">Ordered Replay Pipeline</div>
          <div className="w-full flex items-center justify-center gap-1">
            <div className={`h-[2px] w-full ${isOnline ? 'bg-gradient-to-r from-purple-500 to-cyan-500' : 'bg-rose-500/40'}`} />
            <ArrowRight className={`w-3.5 h-3.5 ${isOnline ? 'text-cyan-400' : 'text-rose-400'}`} />
          </div>
          <div className="text-[9px] text-slate-400 mt-1">{isOnline ? 'Link OK (18ms)' : 'Partition Active'}</div>
        </div>
        <div className="rounded-xl bg-[#0D1528] border border-white/[0.08] p-3 text-center">
          <Server className="w-4 h-4 mx-auto text-cyan-400 mb-1" />
          <div className="font-bold text-white text-xs">Cloud PostgreSQL</div>
          <div className="text-[10px] text-slate-400">Total: <span className="text-emerald-300 font-bold">{syncedCount} rows</span></div>
        </div>
      </div>

      <div className="flex items-center justify-between p-2 rounded-lg bg-white/[0.02] border border-white/[0.06] text-[11px] text-slate-300">
        <div className="flex items-center gap-1 text-emerald-400">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Completeness: 100%</span>
        </div>
        <div className="flex items-center gap-1 text-cyan-300">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Duplicates: 0</span>
        </div>
        <div className="text-slate-400 truncate max-w-[260px]">
          &gt; {lastEvent}
        </div>
      </div>
    </div>
  );
};
