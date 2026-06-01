import React from 'react';
import { 
  Maximize2, 
  ShieldCheck, 
  ShieldAlert, 
  Shield, 
  ShieldOff, 
  Lock, 
  Unlock,
  Warehouse
} from 'lucide-react';
import { SECURITY_MODES } from '../constants';

export default function SensorCard({ sensors, mode, setMode, onExpand }) {
  
  const currentMode = SECURITY_MODES.find(m => m.id === mode) || SECURITY_MODES[0];

  const getSensorStatus = (name) => {
    const s = sensors.find(s => s.name.includes(name));
    if (!s) return 'Unknown';
    if (s.type === 'garage') return s.isOpen ? 'Open' : 'Closed';
    if (s.type === 'door') return s.isOpen ? 'Unlocked' : 'Locked';
    return s.isOpen ? 'Active' : 'Clear';
  };

  const ModeIcon = currentMode.icon;

  return (
    <div className="bg-[#1c1c1e]/60 backdrop-blur-2xl border border-white/5 rounded-[2.5rem] p-8 h-full flex flex-col group relative transition-all hover:bg-[#1c1c1e]/80 overflow-hidden">
      
      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-2xl font-semibold text-white/90">Security</h3>
          <div className="text-xs text-white/40 mt-1 uppercase tracking-widest font-bold">
            {sensors.filter(s => s.isOpen).length} Active Sensors
          </div>
        </div>
        <button 
          onClick={onExpand}
          className="p-3 bg-white/5 rounded-full text-white/40 hover:text-white hover:bg-white/10 transition-all"
        >
          <Maximize2 size={20} />
        </button>
      </div>

      {/* Mode Selection Bar (Using shortLabel) */}
      <div className="flex gap-2 mb- overflow-x-auto custom-scrollbar pb-2">
        {SECURITY_MODES.map((m) => (
          <button
            key={m.id}
            onClick={() => setMode(m.id)}
            className={`px-5 py-2 rounded-full text-[10px] font-black tracking-[0.2em] transition-all border whitespace-nowrap ${
              mode === m.id
                ? 'bg-white text-black border-white'
                : 'bg-white/5 text-white/30 border-white/5 hover:border-white/20'
            }`}
          >
            {m.shortLabel}
          </button>
        ))}
      </div>

      {/* Hero Section */}
      <div className="flex-1 flex flex-col items-center justify-center relative">
        <div className={`absolute inset-0 m-auto w-32 h-32 blur-[60px] rounded-full transition-colors duration-700 opacity-40 ${
          mode === 'stay' ? 'bg-green-500' : 
          mode === 'away' ? 'bg-red-500' : 
          mode === 'night' ? 'bg-blue-500' : 
          mode === 'disarmed' ? 'bg-white/10' : 'bg-gray-500'
        }`} />

        <div className={`relative z-10 flex flex-col items-center transition-all duration-700 ${currentMode.color}`}>
          <ModeIcon size={120} strokeWidth={1.5} className="drop-shadow-[0_0_15px_currentColor]" />
          <div className="mt-6 text-3xl font-black uppercase tracking-[0.1em] text-center">
            {currentMode.label}
          </div>
        </div>
      </div>

      {/* Quick Status Footer */}
      <div className="mt-8 pt-6 border-t border-white/5 space-y-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg bg-white/5 ${getSensorStatus('Front Door') === 'Locked' ? 'text-blue-400' : 'text-orange-500'}`}>
              <Lock size={14} />
            </div>
            <span className="text-sm font-medium text-white/70">Front Door</span>
          </div>
          <span className={`text-xs font-bold uppercase tracking-widest ${getSensorStatus('Front Door') === 'Locked' ? 'text-white/40' : 'text-orange-500'}`}>
            {getSensorStatus('Front Door')}
          </span>
        </div>

        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg bg-white/5 ${getSensorStatus('Garage') === 'Closed' ? 'text-green-400' : 'text-orange-500'}`}>
              <Warehouse size={14} />
            </div>
            <span className="text-sm font-medium text-white/70">Garage</span>
          </div>
          <span className={`text-xs font-bold uppercase tracking-widest ${getSensorStatus('Garage') === 'Closed' ? 'text-white/40' : 'text-orange-500'}`}>
            {getSensorStatus('Garage')}
          </span>
        </div>
      </div>
    </div>
  );
}